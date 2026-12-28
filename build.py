#!/usr/bin/env python3
"""Parse questions/*.md, validate (see FORMAT.md), write data/questions.js, bump sw.js cache version."""
import glob, hashlib, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
TITLES = {
 "L01": "PCA", "L02": "Robust statistics, embeddings", "L03": "Density estimation",
 "L04": "Linear regression", "L05": "Ridge, lasso, compressed sensing",
 "L06": "Decision theory, QDA/LDA", "L07": "Trees, forests, CV", "L08": "Gaussian processes",
 "L09": "Logistic regression, GLM", "L10": "Multi-layer perceptrons",
 "L11": "Training NNs I", "L12": "SGD, Adam, backprop", "L13": "Uncertainty, calibration",
 "L14": "CNNs", "L15": "Representation learning, autoencoders", "L16": "Clustering",
 "L17": "GNNs", "L18": "Attention, transformers", "L19": "LLMs", "L20": "AI safety, interpretability",
 "L21": "Diffusion, score models", "L22": "Flows, flow matching", "L23": "Simulation-based inference",
 "L24": "Equivariant networks", "L25": "Molecular ML", "L26": "PINNs, neural operators",
 "SURVEY": "Method survey 方法清单",
 "A1": "Linear algebra", "A2": "Vector & matrix calculus", "A3": "Probability",
 "A4": "Bayesian inference", "A5": "Gaussian distribution", "A6": "Optimization, convexity",
 "A7": "Information theory", "A8": "SDEs, symmetry groups", "A9": "Fourier, graphs",
}
# The lectures were renumbered on 2026-12-07; MCQ files keep their old stem (IDs = stored progress), but are labelled
# with the current lecture: old L15 (PINNs) is now L26, old L16 (autoencoders, SSL) is now L15.
FILE_LEC = {"L15": "L26", "L16": "L15"}
TYPES = ("term", "calc", "pic")
CARD_TYPES = ("recall", "outline")
ALL_TYPES = CARD_TYPES + TYPES
# Only these types go into the app (2026-12-28). The MCQs were written before the exam style was known; they stay in
# questions/ and are still validated. To bring them back: PUBLISH_TYPES = ALL_TYPES.
PUBLISH_TYPES = CARD_TYPES
LEC_TAG = re.compile(r"^(L(0[1-9]|1\d|2[0-6])|SURVEY)$")
HABITS = ("definition", "mechanism", "both-directions", "goal", "example", "precise")
HDR = re.compile(r"^###\s+(\S+)\s*\|\s*(\w+)\s*\|\s*(\d+)\s*$")
errors, warnings = [], []

def err(f, ln, msg): errors.append(f"{os.path.relpath(f, ROOT)}:{ln}: {msg}")
def warn(f, ln, msg): warnings.append(f"{os.path.relpath(f, ROOT)}:{ln}: {msg}")

def sort_key(stem):
    if stem == "SURVEY": return (-1, 0)
    return (0 if stem[0] == "L" else 1, int(re.sub(r"\D", "", stem) or 0))

def math_segments(text):
    parts = text.split("$")
    return [p for i, p in enumerate(parts) if i % 2 == 1]

def parse_file(path, stem):
    out = []
    lines = open(path, encoding="utf-8").read().split("\n")
    blocks, cur = [], None
    for i, line in enumerate(lines, 1):
        if line.startswith("###"):
            cur = {"ln": i, "lines": []}; blocks.append(cur); cur["hdr"] = line
        elif cur is None:
            if line.strip() and not line.startswith("#"): err(path, i, "text before first question header")
        else:
            cur["lines"].append((i, line))
    for b in blocks:
        ln = b["ln"]
        m = HDR.match(b["hdr"].rstrip())
        if not m: err(path, ln, "bad header, expected '### <ID> | <type> | <level>'"); continue
        qid, typ, lvl = m.group(1), m.group(2), m.group(3)
        if typ not in TYPES: err(path, ln, f"{qid}: type must be one of {TYPES}, got '{typ}'")
        if lvl not in ("1", "2", "3"): err(path, ln, f"{qid}: level must be 1, 2 or 3")
        if not re.fullmatch(re.escape(stem) + r"-\d{3}", qid): err(path, ln, f"id '{qid}' must be {stem}-NNN (3 digits)")
        f = {"Q": [], "A": None, "B": None, "C": None, "D": None, "ANS": None, "WHY": [], "ZH": []}
        field = None
        for i, line in b["lines"]:
            if not line.strip(): field = None; continue
            mm = re.match(r"^(Q|WHY|ZH|ANS):\s?(.*)$", line)
            mc = re.match(r"^([A-D])\)\s?(.*)$", line)
            if mm:
                k = mm.group(1)
                if k == "ANS":
                    if f["ANS"] is not None: err(path, i, f"{qid}: duplicate ANS")
                    f["ANS"] = (i, mm.group(2).strip()); field = None
                else:
                    if f[k]: err(path, i, f"{qid}: duplicate {k}:")
                    f[k].append(mm.group(2)); field = k
            elif mc:
                k = mc.group(1)
                if f[k] is not None: err(path, i, f"{qid}: duplicate choice {k})")
                f[k] = (i, mc.group(2).strip()); field = None
            elif field in ("Q", "WHY", "ZH"):
                f[field].append(line)
            else:
                err(path, i, f"{qid}: unexpected line '{line[:40]}'")
        q = " ".join(s.strip() for s in f["Q"]).strip()
        why = " ".join(s.strip() for s in f["WHY"]).strip()
        zh = " ".join(s.strip() for s in f["ZH"]).strip()
        if not q: err(path, ln, f"{qid}: missing/empty Q:")
        if not why: err(path, ln, f"{qid}: missing/empty WHY:")
        if not zh: err(path, ln, f"{qid}: missing/empty ZH:")
        ch = []
        for k in "ABCD":
            if f[k] is None or not f[k][1]: err(path, ln, f"{qid}: missing/empty choice {k})"); ch.append("")
            else: ch.append(f[k][1])
        ans = None
        if f["ANS"] is None: err(path, ln, f"{qid}: missing ANS:")
        elif f["ANS"][1] not in list("ABCD"): err(path, f["ANS"][0], f"{qid}: ANS must be a single letter A-D, got '{f['ANS'][1]}'")
        else: ans = "ABCD".index(f["ANS"][1])
        for label, t in (("Q", q), ("A-D", " ".join(ch)), ("WHY", why), ("ZH", zh)):
            if "$$" in t: err(path, ln, f"{qid}: '$$' not allowed in {label}")
            if "\\$" in t: err(path, ln, f"{qid}: literal dollar not allowed in {label}")
        for label, t in [("Q", q), ("WHY", why), ("ZH", zh)] + [(k, c) for k, c in zip("ABCD", ch)]:
            if t.count("$") % 2: err(path, ln, f"{qid}: unbalanced $ in {label}")
        if len(q) > 300: warn(path, ln, f"{qid}: Q is {len(q)} chars (>300)")
        for k, c in zip("ABCD", ch):
            if len(c) > 90: warn(path, ln, f"{qid}: choice {k} is {len(c)} chars (>90)")
        if len(why) > 350: warn(path, ln, f"{qid}: WHY is {len(why)} chars (>350)")
        if len(zh) > 80: warn(path, ln, f"{qid}: ZH is {len(zh)} chars (>80)")
        if len(set(ch)) < 4 and all(ch): err(path, ln, f"{qid}: duplicate choices")
        for c in ch:
            if re.search(r"\b(all|none) of the above\b|\bA and B\b", c, re.I): err(path, ln, f"{qid}: forbidden 'all/none of the above' style choice")
        out.append({"id": qid, "lec": FILE_LEC.get(stem, stem), "type": typ, "level": int(lvl) if lvl.isdigit() else 0,
                    "q": q, "choices": ch, "answer": ans if ans is not None else 0, "why": why, "zh": zh, "_ln": ln, "_path": path})
    # numbering
    nums = [int(x["id"].rsplit("-", 1)[1]) for x in out if re.search(r"-\d{3}$", x["id"])]
    if nums and nums != list(range(1, len(nums) + 1)): warn(path, 1, "ids are not a running sequence 001..N")
    return out

def parse_cards(path, stem):
    """recall.md / outline-*.md: self-graded cards (see FORMAT.md). Missing or empty file -> []."""
    out = []
    lines = open(path, encoding="utf-8").read().split("\n")
    blocks, cur = [], None
    for i, line in enumerate(lines, 1):
        if line.startswith("### "):
            cur = {"ln": i, "hdr": line, "lines": []}; blocks.append(cur)
        elif cur is None:
            if line.strip() and not line.startswith("#") and not line.lstrip().startswith("<!--"): err(path, i, "text before first card header")
        else: cur["lines"].append((i, line))
    for b in blocks:
        ln = b["ln"]; parts = [x.strip() for x in b["hdr"][4:].split("|")]
        qid = parts[0] if parts else ""
        typ = parts[1] if len(parts) > 1 else ""
        want = 3 if stem == "recall" else 5
        if typ not in CARD_TYPES or len(parts) != (3 if typ == "recall" else 5):
            err(path, ln, "bad header, expected '### R-<tag>-<id> | recall | <LEC>' or '### O-<SRC>-<part> | outline | <LEC>[,<LEC2>] | <n>P | <Pattern>'"); continue
        if (typ == "recall") != (stem == "recall"): err(path, ln, f"{qid}: type {typ} not allowed in {stem}.md")
        if not re.fullmatch(r"R-[A-Z0-9]+-[0-9a-f]{6}" if typ == "recall" else r"O-[A-Za-z0-9]+-[0-9]+[a-z]*", qid):
            err(path, ln, f"bad id '{qid}'")
        lecs = [x.strip() for x in parts[2].split(",")]
        if not 1 <= len(lecs) <= 2 or not all(LEC_TAG.match(x) for x in lecs): err(path, ln, f"{qid}: lecture tag must be L01..L26 or SURVEY (max two, comma-separated), got '{parts[2]}'")
        pts = pat = None
        if typ == "outline":
            mp = re.fullmatch(r"(\d+(?:\.5)?)P", parts[3])
            if not mp: err(path, ln, f"{qid}: points must look like '6P' or '1.5P'")
            else: pts = float(mp.group(1)); pts = int(pts) if pts.is_integer() else pts
            pat = parts[4]
        names = ("Q", "A", "SRC") if typ == "recall" else ("Q", "TASK", "KEY", "TRAP", "HABIT", "SRC", "ZH")
        f = {k: [] for k in names}; seen_f = set(); field = None
        for i, line in b["lines"]:
            if not line.strip(): field = None if field != "KEY" else field; continue
            mm = re.match(r"^([A-Z]+):\s?(.*)$", line)
            if mm and mm.group(1) in names:
                field = mm.group(1)
                if field in seen_f: err(path, i, f"{qid}: duplicate {field}:")
                seen_f.add(field)
                if mm.group(2).strip(): f[field].append(mm.group(2))
            elif field == "KEY":
                if line.startswith("- "): f["KEY"].append(line[2:])
                else: f["KEY"][-1:] = [(f["KEY"][-1] + " " + line.strip()) if f["KEY"] else line.strip()]
            elif field: f[field].append(line)
            else: err(path, i, f"{qid}: unexpected line '{line[:40]}'")
        t = {k: " ".join(x.strip() for x in v).strip() for k, v in f.items() if k != "KEY"}
        req = ("Q", "A", "SRC") if typ == "recall" else ("Q", "TASK", "SRC")
        for k in req:
            if not t[k]: err(path, ln, f"{qid}: missing/empty {k}:")
        lim = {"Q": 300 if typ == "recall" else 500, "A": 700, "TASK": 200, "TRAP": 200, "ZH": 80}
        for k, v in t.items():
            if k in lim and len(v) > lim[k]: warn(path, ln, f"{qid}: {k} is {len(v)} chars (>{lim[k]})")
            if "$$" in v: err(path, ln, f"{qid}: '$$' not allowed in {k}")
            if v.count("$") % 2: err(path, ln, f"{qid}: unbalanced $ in {k}")
        rec = {"id": qid, "lec": lecs[0], "lecs": lecs, "type": typ, "level": 0, "q": t["Q"], "src": t["SRC"], "_ln": ln, "_path": path}
        if typ == "recall": rec["a"] = t["A"]
        else:
            key, tot = [], 0
            for item in f["KEY"]:
                mk = re.match(r"^(.*?)\s*\[(\d+(?:\.5)?)\]\s*$", item.strip())
                if not mk: err(path, ln, f"{qid}: KEY bullet without [n] points: '{item[:50]}'"); continue
                pv = float(mk.group(2)); pv = int(pv) if pv.is_integer() else pv
                key.append({"t": mk.group(1), "p": pv}); tot += pv
                if len(mk.group(1)) > 160: warn(path, ln, f"{qid}: KEY bullet {len(mk.group(1))} chars (>160)")
                if mk.group(1).count("$") % 2: err(path, ln, f"{qid}: unbalanced $ in KEY")
                if "$$" in mk.group(1): err(path, ln, f"{qid}: '$$' not allowed in KEY")
            if not key: err(path, ln, f"{qid}: missing/empty KEY:")
            if pts is not None and key and abs(tot - pts) > 1e-9: err(path, ln, f"{qid}: KEY points sum to {tot}, header says {pts}P")
            if sum(len(k["t"]) for k in key) > 700: warn(path, ln, f"{qid}: KEY is {sum(len(k['t']) for k in key)} chars (>700)")
            if t["HABIT"] and t["HABIT"] not in HABITS: err(path, ln, f"{qid}: HABIT must be one of {HABITS}")
            rec.update({"task": t["TASK"], "key": key, "points": pts or tot, "pattern": pat, "trap": t["TRAP"], "habit": t["HABIT"], "zh": t["ZH"]})
        out.append(rec)
    return out

def main():
    files = sorted(glob.glob(os.path.join(ROOT, "questions", "*.md")), key=lambda p: sort_key(os.path.basename(p)[:-3]))
    files = [p for p in files if not os.path.basename(p).startswith("_")]
    allq, seen, rows = [], {}, []
    for p in files:
        stem = os.path.basename(p)[:-3]
        iscard = stem == "recall" or stem.startswith("outline-")
        if stem not in TITLES and not iscard: warn(p, 1, f"unknown lecture stem '{stem}'")
        qs = parse_cards(p, stem) if iscard else parse_file(p, stem)
        for x in qs:
            if x["id"] in seen: err(p, x["_ln"], f"duplicate id {x['id']} (also {seen[x['id']]})")
            seen[x["id"]] = os.path.relpath(p, ROOT)
        if qs and not iscard:
            cnt = {a: sum(1 for x in qs if x["answer"] == a) for a in range(4)}
            for a, n in cnt.items():
                if n / len(qs) > 0.4 and len(qs) >= 5: warn(p, 1, f"answer letter {'ABCD'[a]} is {n}/{len(qs)} (>40%)")
        rows.append((stem, qs)); allq += qs
    # katex
    segs = []
    for x in allq:
        if x["type"] == "recall": fields = [("Q", x["q"]), ("A", x["a"])]
        elif x["type"] == "outline":
            fields = [("Q", x["q"]), ("TASK", x["task"]), ("TRAP", x["trap"]), ("ZH", x["zh"])] + [(f"K{i}", k["t"]) for i, k in enumerate(x["key"])]
        else: fields = [("Q", x["q"]), ("WHY", x["why"]), ("ZH", x["zh"])] + list(zip("ABCD", x["choices"]))
        for label, t in fields:
            if t.count("$") % 2 == 0:
                for s in math_segments(t):
                    segs.append({"id": f"{x['id']}.{label}", "tex": s})
    if segs:
        try:
            r = subprocess.run(["node", os.path.join(ROOT, "tools", "check_katex.js")], input=json.dumps(segs),
                               capture_output=True, text=True, timeout=300)
            if r.returncode != 0: errors.append("katex check failed to run: " + r.stderr.strip()[:300])
            else:
                lnmap = {x["id"]: x for x in allq}
                for bad in json.loads(r.stdout or "[]"):
                    x = lnmap[bad["id"].split(".")[0]]
                    err(x["_path"], x["_ln"], f"{bad['id']}: KaTeX error in '{bad['tex']}': {bad['error'][:120]}")
        except FileNotFoundError:
            errors.append("node not found; cannot validate KaTeX")
    # table
    print(f"{'file':<18}{'total':>6}" + "".join(f"{t:>8}" for t in ALL_TYPES))
    tot = {t: 0 for t in ALL_TYPES}
    for stem, qs in rows:
        c = {t: sum(1 for x in qs if x["type"] == t) for t in ALL_TYPES}
        for t in ALL_TYPES: tot[t] += c[t]
        print(f"{stem:<18}{len(qs):>6}" + "".join(f"{c[t]:>8}" for t in ALL_TYPES))
    print(f"{'TOTAL':<18}{len(allq):>6}" + "".join(f"{tot[t]:>8}" for t in ALL_TYPES))
    for w in warnings: print("warning:", w)
    if errors:
        for e in errors: print("error:", e, file=sys.stderr)
        print(f"\n{len(errors)} error(s); data not written.", file=sys.stderr)
        sys.exit(1)
    for x in allq: x.pop("_ln"); x.pop("_path")
    allq = [x for x in allq if x["type"] in PUBLISH_TYPES]
    stems = {t for x in allq for t in x.get("lecs", [x["lec"]])}
    lectures = [{"id": k, "title": v} for k, v in sorted(TITLES.items(), key=lambda kv: sort_key(kv[0])) if k in stems]
    for s in sorted(stems - set(TITLES), key=sort_key): lectures.append({"id": s, "title": s})
    data = ("window.QUESTIONS = " + json.dumps(allq, ensure_ascii=False, indent=0) + ";\n"
            "window.LECTURES = " + json.dumps(lectures, ensure_ascii=False) + ";\n")
    os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
    open(os.path.join(ROOT, "data", "questions.js"), "w", encoding="utf-8").write(data)
    h = hashlib.sha256(data.encode())
    for fn in ("index.html", "style.css", "app.js", "manifest.webmanifest"):
        with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), fn), "rb") as fh:
            h.update(fh.read())
    ver = h.hexdigest()[:12]
    # sw.js: version + precache list
    fonts = sorted(os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(ROOT, "vendor/katex/fonts/*.woff2")))
    pre = ["./", "index.html", "style.css", "app.js", "manifest.webmanifest", "apple-touch-icon.png", "icon-512.png",
           "data/questions.js", "vendor/katex/katex.min.js", "vendor/katex/katex.min.css"] + fonts
    swp = os.path.join(ROOT, "sw.js")
    sw = open(swp, encoding="utf-8").read()
    sw = re.sub(r'const CACHE_VERSION = "[^"]*";', f'const CACHE_VERSION = "{ver}";', sw)
    sw = re.sub(r"const PRECACHE = \[.*?\];", "const PRECACHE = " + json.dumps(pre) + ";", sw, flags=re.S)
    open(swp, "w", encoding="utf-8").write(sw)
    print(f"\nwrote data/questions.js ({len(allq)} questions, {len(warnings)} warnings), CACHE_VERSION={ver}")

if __name__ == "__main__":
    main()

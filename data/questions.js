window.QUESTIONS = [
{
"id": "R-SURVEY-941722",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Name three methods for classification and say whether it is supervised.",
"src": "exams/RECALL.md#21-method-lists-name-three-methods-for-task-x-is-it-supervised-f20-q1",
"a": "QDA/LDA; logistic regression; decision tree / random forest; $k$-NN; MLP/CNN with softmax · **supervised** (labels given)"
},
{
"id": "R-SURVEY-ea5850",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Name three methods for regression and say whether it is supervised.",
"src": "exams/RECALL.md#21-method-lists-name-three-methods-for-task-x-is-it-supervised-f20-q1",
"a": "OLS/ridge/lasso; Gaussian process (kriging); regression tree / random forest; Nadaraya-Watson / $k$-NN; MLP · **supervised** (real targets)"
},
{
"id": "R-SURVEY-85a9a6",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Name three methods for density estimation and say whether it is supervised.",
"src": "exams/RECALL.md#21-method-lists-name-three-methods-for-task-x-is-it-supervised-f20-q1",
"a": "histogram; kernel density estimate; Gaussian (mixture) model; normalising flow / diffusion model · **unsupervised** (only $x$)"
},
{
"id": "R-SURVEY-ebb05f",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Name three methods for clustering and say whether it is supervised.",
"src": "exams/RECALL.md#21-method-lists-name-three-methods-for-task-x-is-it-supervised-f20-q1",
"a": "$k$-means (Lloyd); Gaussian mixture (EM); mean shift; multicut / modularity; DBSCAN · **unsupervised**"
},
{
"id": "R-SURVEY-3941d3",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Name three methods for dimension reduction and say whether it is supervised.",
"src": "exams/RECALL.md#21-method-lists-name-three-methods-for-task-x-is-it-supervised-f20-q1",
"a": "PCA; autoencoder; t-SNE; UMAP; (MDS/Sammon) · **unsupervised** (LDA projection is the supervised exception)"
},
{
"id": "R-SURVEY-a3be77",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Name three methods for representation learning and say whether it is supervised.",
"src": "exams/RECALL.md#21-method-lists-name-three-methods-for-task-x-is-it-supervised-f20-q1",
"a": "autoencoder (bottleneck/denoising/masked); contrastive (InfoNCE, JetCLR); masked-token (BERT) and next-token (GPT) prediction; JEPA · **self-supervised** (labels made from $x$)"
},
{
"id": "R-SURVEY-27d005",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Name three methods for uncertainty of a prediction and say whether it is supervised.",
"src": "exams/RECALL.md#21-method-lists-name-three-methods-for-task-x-is-it-supervised-f20-q1",
"a": "OLS covariance $\\sigma^2(XX^T)^{-1}$ and predictive variance; bootstrap / ensemble; GP posterior variance; mean-variance network; quantile regression; conformal prediction ·"
},
{
"id": "R-SURVEY-ae5770",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Name three methods for robust location / regression and say whether it is supervised.",
"src": "exams/RECALL.md#21-method-lists-name-three-methods-for-task-x-is-it-supervised-f20-q1",
"a": "median ($\\ell_1$); Huber; Tukey / Cauchy (redescending); RANSAC; MAD for scale ·"
},
{
"id": "R-SURVEY-915308",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Name three methods for combat overfitting and say whether it is supervised.",
"src": "exams/RECALL.md#21-method-lists-name-three-methods-for-task-x-is-it-supervised-f20-q1",
"a": "weight decay ($\\ell_2$); early stopping; dropout; data augmentation; ensembles; more data / smaller net ·"
},
{
"id": "R-L07-f692b6",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "Random forest: how is it built and how does it predict?",
"src": "exams/RECALL.md#22-recipes-write-the-steps",
"a": "For $b=1..B$: bootstrap sample ($n$ draws with replacement); grow a deep unpruned tree, at **every split** only a random subset of $m_\\text{try}\\approx\\sqrt p$ features is considered. Predict: majority vote of the $B$ trees (or average class frequencies). Variance $\\rho\\sigma^2+\\frac{1-\\rho}B\\sigma^2$: feature subsampling lowers $\\rho$."
},
{
"id": "R-L07-0fd10c",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "$K$-fold CV for hyperparameters, without leakage",
"src": "exams/RECALL.md#22-recipes-write-the-steps",
"a": "Hold out a test set first. Split the rest into $K$ folds; for each setting and each fold: fit **all data-dependent steps** (scaling, feature selection, fitting) on the $K-1$ training folds only, score on the held-out fold; average; pick the best setting; retrain on all training data; report once on the test set. Correlated samples: split by group."
},
{
"id": "R-L07-840ca6",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "Two random-forest hyperparameters",
"src": "exams/RECALL.md#22-recipes-write-the-steps",
"a": "$m_\\text{try}$; max depth / min leaf size; number of trees $B$ (large is never worse); split criterion."
},
{
"id": "R-L16-6bd3c1",
"lec": "L16",
"lecs": [
"L16"
],
"type": "recall",
"level": 0,
"q": "Lloyd's algorithm ($k$-means)",
"src": "exams/RECALL.md#22-recipes-write-the-steps",
"a": "Objective $\\ell=\\sum_i\\lVert x_i-\\mu_{c_i}\\rVert^2$. Repeat: (1) assign each point to the nearest centre; (2) set each centre to the mean of its points. Never increases $\\ell$; ends in a local minimum, not necessarily the global one."
},
{
"id": "R-L16-795fb5",
"lec": "L16",
"lecs": [
"L16"
],
"type": "recall",
"level": 0,
"q": "$k$-means++ seeding",
"src": "exams/RECALL.md#22-recipes-write-the-steps",
"a": "First centre uniformly from the data; then pick each next centre $x_i$ with probability $D_i^2/\\sum_sD_s^2$ ($D_i$ = distance to nearest chosen centre); then run Lloyd. $\\mathbb E[\\ell_\\text{seed}]\\le8(\\ln k+2)\\ell_\\text{opt}$."
},
{
"id": "R-L13-a201b1",
"lec": "L13",
"lecs": [
"L13"
],
"type": "recall",
"level": 0,
"q": "Split conformal prediction",
"src": "exams/RECALL.md#22-recipes-write-the-steps",
"a": "Fit on the training set; compute scores $s_i=s(x_i,y_i)$ on $n_\\text{cal}$ held-out points; $\\hat q$ = the $m$-th largest score with $m=\\lfloor\\alpha(n_\\text{cal}+1)\\rfloor$; set $C(x)=\\{y:s(x,y)\\le\\hat q\\}$. Coverage $1-\\alpha\\le P\\le1-\\alpha+\\frac1{n_\\text{cal}+1}$, marginal, needs exchangeability."
},
{
"id": "R-L12-0443c8",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "Reverse-mode autodiff (backprop)",
"src": "exams/RECALL.md#22-recipes-write-the-steps",
"a": "(1) Forward pass, store all primals $v_i$. (2) Seed $\\bar\\ell=1$. (3) Backward in reverse order: $\\bar v_a=\\sum_{b\\in\\mathcal C(a)}\\bar v_b\\,\\partial v_b/\\partial v_a$ (sum over children). Gives all $\\partial\\ell/\\partial\\theta$ in one sweep, cost about 2-3 forward passes, price = memory."
},
{
"id": "R-L12-20060c",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "Forward-mode autodiff",
"src": "exams/RECALL.md#22-recipes-write-the-steps",
"a": "Seed an input tangent $\\dot x=1$ (others 0), propagate $\\dot v_b=\\sum_a\\frac{\\partial v_b}{\\partial v_a}\\dot v_a$ along the forward pass; one sweep per input."
},
{
"id": "R-L07-b815ee",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "Greedy CART split",
"src": "exams/RECALL.md#22-recipes-write-the-steps",
"a": "For each feature and each midpoint threshold $s$ maximise impurity decrease $G(s)=\\frac{\\lvert S\\rvert H(S)-\\lvert S_L\\rvert H(S_L)-\\lvert S_R\\rvert H(S_R)}n$; recurse; leaf = majority class (classification) or mean (regression)."
},
{
"id": "R-L01-0f30ce",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "PCA recipe",
"src": "exams/RECALL.md#22-recipes-write-the-steps",
"a": "Centre $X$; $C=\\frac1nXX^T$; eigen-decompose $C=\\sum\\lambda_ke_ke_k^T$ with $\\lambda_1\\ge\\lambda_2\\ge\\dots$; scores $e_k^Tx$; keep the top $q$; (standardise first if units differ). Or SVD $X=U\\Sigma V^T$: PCs $=U$, $\\lambda_k=\\sigma_k^2/n$."
},
{
"id": "R-L08-d2b587",
"lec": "L08",
"lecs": [
"L08"
],
"type": "recall",
"level": 0,
"q": "GP prediction",
"src": "exams/RECALL.md#22-recipes-write-the-steps",
"a": "$\\mu_*=k_*^T(K+\\tau^2I)^{-1}y$, $\\sigma_*^2=k_{**}-k_*^T(K+\\tau^2I)^{-1}k_*$."
},
{
"id": "R-L07-698290",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "Bootstrap / out-of-bag",
"src": "exams/RECALL.md#22-recipes-write-the-steps",
"a": "Draw $n$ with replacement; a point is left out with probability $(1-\\frac1n)^n\\to e^{-1}\\approx0.37$; predict it with the trees that did not see it: free validation error."
},
{
"id": "R-L12-aa0b8a",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "Training a net by SGD",
"src": "exams/RECALL.md#22-recipes-write-the-steps",
"a": "Sample a minibatch, backprop the gradient, update $\\theta\\leftarrow\\theta-\\eta\\nabla_\\theta\\hat{\\mathcal L}_\\text{batch}$; $\\eta$ (and batch size) sets the size of the loss fluctuations: lower $\\eta$ or larger batch to reduce them."
},
{
"id": "R-L06-0404c5",
"lec": "L06",
"lecs": [
"L06"
],
"type": "recall",
"level": 0,
"q": "Parameters of a 2-class QDA in $p$ dimensions",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "two means $2p$ + two symmetric covariances $p(p+1)$ + one prior $=\\ p^2+3p+1$ ($p^2+3p$ if priors known; say which). $K$ classes without priors: $K\\big(p+\\tfrac{p(p+1)}2\\big)$."
},
{
"id": "R-L06-cfd370",
"lec": "L06",
"lecs": [
"L06"
],
"type": "recall",
"level": 0,
"q": "Free entries of a symmetric $p\\times p$ matrix",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "$p(p+1)/2$"
},
{
"id": "R-L10-dd58f3",
"lec": "L10",
"lecs": [
"L10"
],
"type": "recall",
"level": 0,
"q": "Dense layer $d_\\text{in}\\to d_\\text{out}$",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "$(d_\\text{in}+1)\\,d_\\text{out}$"
},
{
"id": "R-L10-7aa0ae",
"lec": "L10",
"lecs": [
"L10"
],
"type": "recall",
"level": 0,
"q": "MLP parameters",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "sum of the layers' $(d_\\text{in}+1)d_\\text{out}$; independent of $n$ and batch size."
},
{
"id": "R-L14-99df94",
"lec": "L14",
"lecs": [
"L14"
],
"type": "recall",
"level": 0,
"q": "Conv layer $C_\\text{in}\\to C_\\text{out}$, kernel $K\\times K$",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "$C_\\text{out}(K^2C_\\text{in}+1)$, independent of image size."
},
{
"id": "R-L14-c7554f",
"lec": "L14",
"lecs": [
"L14"
],
"type": "recall",
"level": 0,
"q": "VGG16: input$\\to$1, 1$\\to$2, 9$\\to$10, 14$\\to$15",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "$64(27+1)=1\\,792$; $64(576+1)=36\\,928$; $512(4608+1)=2\\,359\\,808$; $4096^2+4096=16\\,781\\,312$."
},
{
"id": "R-L10-7508a7",
"lec": "L10",
"lecs": [
"L10"
],
"type": "recall",
"level": 0,
"q": "VGG16 total; the first dense layer",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "138 M; $7\\cdot7\\cdot512\\cdot4096+4096\\approx103$ M."
},
{
"id": "R-L14-4d4f30",
"lec": "L14",
"lecs": [
"L14"
],
"type": "recall",
"level": 0,
"q": "Output size of conv/pool per axis",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "$\\lfloor(N+2P-K)/S\\rfloor+1$"
},
{
"id": "R-L14-baba16",
"lec": "L14",
"lecs": [
"L14"
],
"type": "recall",
"level": 0,
"q": "Receptive field recursion",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "$r_l=r_{l-1}+(K_l-1)j_{l-1}$, $j_l=j_{l-1}S_l$, $r_0=j_0=1$ (VGG16 after pool5: 212)."
},
{
"id": "R-L18-7725af",
"lec": "L18",
"lecs": [
"L18"
],
"type": "recall",
"level": 0,
"q": "Attention parameters per head",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "$W_Q^h,W_K^h,W_V^h\\in\\mathbb R^{d_h\\times d}$: $3d_hd$ per head; $W_O\\in\\mathbb R^{d\\times Hd_h}$: $d\\,Hd_h$. With $Hd_h=d$: layer $=4d^2$."
},
{
"id": "R-L18-1e2f6d",
"lec": "L18",
"lecs": [
"L18"
],
"type": "recall",
"level": 0,
"q": "Transformer block parameters",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "attention $4d^2$ + MLP $d\\to4d\\to d$ ($8d^2$) $\\approx12d^2$ (no biases); independent of sequence length $n$; score matrices cost $O(n^2d_h)$."
},
{
"id": "R-L07-93d8cb",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "Regions of a tree with $k$ internal nodes",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "$k+1$ (any topology). A decision DAG counts paths: layers 1-2-2 give $2^3=8$ cells."
},
{
"id": "R-L10-0ca582",
"lec": "L10",
"lecs": [
"L10"
],
"type": "recall",
"level": 0,
"q": "Regions of a 1-hidden-layer ReLU net in 2-D with $n$ units",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "at most $1+n+\\binom n2$ ($n=24$: 301)."
},
{
"id": "R-L10-457a44",
"lec": "L10",
"lecs": [
"L10"
],
"type": "recall",
"level": 0,
"q": "Cover's function counting",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "$C(n,p)=2\\sum_{k=0}^{p-1}\\binom{n-1}k$ separable dichotomies; all $2^n$ for $n\\le p$; half at $n=2p$."
},
{
"id": "R-L17-49af6e",
"lec": "L17",
"lecs": [
"L17"
],
"type": "recall",
"level": 0,
"q": "Weights of a linear layer on $n$ nodes",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "$n^2$ dense; $n$ shift-equivariant (circulant, CNN); **2** permutation-equivariant (Deep Sets: diagonal + off-diagonal)."
},
{
"id": "R-SURVEY-bb549a",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Parameters of a DAG model (binary)",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "one number per parent configuration, e.g. $1+2+2+1+4=10$ vs $2^5-1=31$ for the full table (outside the 2026 syllabus)."
},
{
"id": "R-L01-b55ed3",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "Nonzero eigenvalues of $C$ for $n$ centred points in $p\\gg n$",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "at most $n-1$."
},
{
"id": "R-L03-d12bfd",
"lec": "L03",
"lecs": [
"L03"
],
"type": "recall",
"level": 0,
"q": "Uniform data: edge of a sub-cube holding a fraction $f$",
"src": "exams/RECALL.md#23-counts-derive-in-one-line-every-one-has-been-asked-or-is-a-standard-variant",
"a": "$f^{1/d}$ ($d=10$, $f=1\\%$: $0.63$)."
},
{
"id": "R-SURVEY-6e0527",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Standard trick \"Hyperplane, signed distance\": state the one-line move.",
"src": "exams/RECALL.md#24-standard-tricks-a10-one-line-each",
"a": "$v^Tu+b=0$: unit normal $n=v/\\lVert v\\rVert$, signed distance $(v^Tu+b)/\\lVert v\\rVert$; shifting $b$ by $\\Delta b$ moves the boundary by $\\Delta b/\\lVert v\\rVert$ against $n$; level $a=k$ lies at distance $k/\\lVert v\\rVert$."
},
{
"id": "R-SURVEY-85d1df",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Standard trick \"Factor out the dominant term\": state the one-line move.",
"src": "exams/RECALL.md#24-standard-tricks-a10-one-line-each",
"a": "for $T\\to0$, $\\lambda\\to\\infty$, $h\\to0$: divide by the largest exponential/eigenvalue, then every remaining term has a limit ($\\mathrm{softmax}\\to$ one-hot, ties share $1/m$)."
},
{
"id": "R-SURVEY-0a717e",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Standard trick \"Sandwich / squeeze\": state the one-line move.",
"src": "exams/RECALL.md#24-standard-tricks-a10-one-line-each",
"a": "bound the quantity between two things with the same limit, e.g. $\\max_ks_k\\le\\frac1\\beta\\ln\\sum e^{\\beta s_k}\\le\\max_ks_k+\\frac{\\ln K}\\beta$."
},
{
"id": "R-SURVEY-e325de",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Standard trick \"Log inequality, geometric recursion\": state the one-line move.",
"src": "exams/RECALL.md#24-standard-tricks-a10-one-line-each",
"a": "\"how many repeats\": $c^r\\le\\varepsilon\\iff r\\ge\\ln\\varepsilon/\\ln c$ (flip the inequality when dividing by $\\ln c<0$); recursion $m_r=cm_{r-1}\\Rightarrow m_r=c^rm_0$."
},
{
"id": "R-SURVEY-3ddf94",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Standard trick \"Counting toolkit\": state the one-line move.",
"src": "exams/RECALL.md#24-standard-tricks-a10-one-line-each",
"a": "list the unknowns (weights, biases), multiply, never forget the $+1$ bias; table in 2.3."
},
{
"id": "R-SURVEY-0f7126",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Standard trick \"Symmetry arguments\": state the one-line move.",
"src": "exams/RECALL.md#24-standard-tricks-a10-one-line-each",
"a": "if the energy is invariant under a transformation, the force is equivariant; invariance to translation/rotation/reflection but **not** scaling for pairwise-distance losses."
},
{
"id": "R-SURVEY-24cd87",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Standard trick \"Triangle inequality, Lipschitz composition\": state the one-line move.",
"src": "exams/RECALL.md#24-standard-tricks-a10-one-line-each",
"a": "$\\mathrm{Lip}(g\\circ f)\\le\\mathrm{Lip}(g)\\mathrm{Lip}(f)$; for a residual block $x+F(x)$: $\\le1+\\mathrm{Lip}(F)$."
},
{
"id": "R-SURVEY-3018b9",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Standard trick \"Counterexample in two minutes\": state the one-line move.",
"src": "exams/RECALL.md#24-standard-tricks-a10-one-line-each",
"a": "to refute \"always\": try $n=1$, 1-D, $0$ or $\\infty$, ties, two equal eigenvalues."
},
{
"id": "R-SURVEY-90f273",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "recall",
"level": 0,
"q": "Standard trick \"Cancel a common factor\": state the one-line move.",
"src": "exams/RECALL.md#24-standard-tricks-a10-one-line-each",
"a": "softmax is invariant to adding a constant to all scores; a sigmoid from Bayes: divide numerator and denominator by $p(x\\mid1)p(1)$."
},
{
"id": "R-L01-b3b74a",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "PCA objective (two equivalent forms)",
"src": "exams/RECALL.md#l01--pca",
"a": "$\\min\\sum_i\\lVert x_i-(w^Tx_i)w\\rVert^2\\iff\\max_w w^TCw$ s.t. $w^Tw=1$ (centred data), $C=\\frac1nXX^T$."
},
{
"id": "R-L01-bf7cda",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "Solution of PCA",
"src": "exams/RECALL.md#l01--pca",
"a": "Lagrangian $\\Rightarrow Cw=\\lambda w$; PC$_k$ = eigenvector of the $k$-th largest $\\lambda_k$; $V(e_k)=\\lambda_k$."
},
{
"id": "R-L01-99fa95",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "Variance retained by $q$ components",
"src": "exams/RECALL.md#l01--pca",
"a": "$\\sum_{j\\le q}\\lambda_j/\\sum_j\\lambda_j$, with $\\sum_j\\lambda_j=\\operatorname{tr}C$."
},
{
"id": "R-L01-1cfa41",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "Why are PCs orthogonal?",
"src": "exams/RECALL.md#l01--pca",
"a": "eigenvectors of a symmetric matrix (spectral theorem)."
},
{
"id": "R-L01-c3b138",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "PCA from SVD",
"src": "exams/RECALL.md#l01--pca",
"a": "$X=U\\Sigma V^T$; PCs $=U$; $\\lambda_k=\\sigma_k^2/n$; scores $U^TX=\\Sigma V^T$."
},
{
"id": "R-L01-8816a7",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "When must you standardise?",
"src": "exams/RECALL.md#l01--pca",
"a": "features in different units: $X\\to SX$ changes $C\\to SCS$ and rotates PC1; standardised PCA = PCA of the correlation matrix."
},
{
"id": "R-L01-8ef57d",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "Pitfalls",
"src": "exams/RECALL.md#l01--pca",
"a": "forgetting to centre; PCA directions are not \"the important features\" for classification; PCA is linear (a ring needs many PCs); sign of PCs is arbitrary."
},
{
"id": "R-L01-7f5836",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "$XX^T$ when a sample has a NaN",
"src": "exams/RECALL.md#l01--pca",
"a": "`numpy.matmul(X, X.T)`: every entry involving a feature that has a NaN in any sample is NaN."
},
{
"id": "R-L01-bb4333",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "Imputation: set of points compatible with a sample",
"src": "exams/RECALL.md#l01--pca",
"a": "one missing value: a line parallel to that coordinate axis; two: an axis-parallel plane."
},
{
"id": "R-L01-56efb8",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "Mean imputation: along rows or columns of $X$",
"src": "exams/RECALL.md#l01--pca",
"a": "along the **row** (same feature over all samples; features have different units), $\\hat x_{jn}=\\frac1{n_\\text{obs}}\\sum_{m\\text{ obs}}x_{jm}$."
},
{
"id": "R-L01-2627bb",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "Autoencoder = PCA? (linear, $p=4$, 2 latent)",
"src": "exams/RECALL.md#l01--pca",
"a": "$\\hat x=DEx$ (with biases $D(Ex+b_E)+b_D$), $E\\in\\mathbb R^{2\\times p}$, $D\\in\\mathbb R^{p\\times2}$, rank $\\le2$, no nonlinearity; reconstruction plane = span of the two **decoder columns**."
},
{
"id": "R-L01-0c1b33",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "Linear AE loss",
"src": "exams/RECALL.md#l01--pca",
"a": "$\\sum_i\\lVert x_i-\\hat x_i\\rVert^2=\\lVert X-DEX\\rVert_F^2$."
},
{
"id": "R-L01-ca0724",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "Does a trained linear AE find the PCA axes?",
"src": "exams/RECALL.md#l01--pca",
"a": "Same **plane** (spanned by the top-2 PCs, since $\\lambda_2>\\lambda_3$), but not the same axes: $D\\to DA^{-1}$, $E\\to AE$ for any invertible $A$ leaves $DE$ unchanged."
},
{
"id": "R-L01-d47e4e",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "Robust AE loss",
"src": "exams/RECALL.md#l01--pca",
"a": "replace the squared norm by $\\ell_1$, Huber, or a redescending loss (Cauchy/Tukey) on the residual norm."
},
{
"id": "R-L01-de56f5",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "Optimal decoder for a fixed encoder",
"src": "exams/RECALL.md#l01--pca",
"a": "the centroid $\\mathbb E[x\\mid\\text{code}=z]$ of the points sharing the code."
},
{
"id": "R-L01-b41f02",
"lec": "L01",
"lecs": [
"L01"
],
"type": "recall",
"level": 0,
"q": "One NaN in the data matrix: what happens to $XX^T$?",
"src": "exams/RECALL.md#l01--pca",
"a": "entry $x_{jk}=\\text{NaN}$ (feature $j$, sample $k$) makes the whole **row $j$ and column $j$** of $XX^T$ NaN (every entry $\\sum_m x_{jm}x_{lm}$ contains it). Fix: scatter from the pairs where both features are present, $S_{jl}=\\frac1{n_{jl}}\\sum_{m\\in\\text{both}}(x_{jm}-\\bar x_j)(x_{lm}-\\bar x_l)$ with the per-pair count $n_{jl}$ (or rescale $XX^T$ by $n/n_{jl}$)."
},
{
"id": "R-L02-88dbc1",
"lec": "L02",
"lecs": [
"L02"
],
"type": "recall",
"level": 0,
"q": "$\\ell_1$ loss $\\sum_i\\lvert x_i-\\mu\\rvert$: slope",
"src": "exams/RECALL.md#l02--robust-statistics-embeddings",
"a": "piecewise linear, slope $\\#\\{x_i<\\mu\\}-\\#\\{x_i>\\mu\\}$; minimiser = median; **convex**."
},
{
"id": "R-L02-960cd3",
"lec": "L02",
"lecs": [
"L02"
],
"type": "recall",
"level": 0,
"q": "Why convex?",
"src": "exams/RECALL.md#l02--robust-statistics-embeddings",
"a": "$\\lvert\\cdot\\rvert$ is convex, sums of convex functions and convex functions of affine maps are convex."
},
{
"id": "R-L02-61fead",
"lec": "L02",
"lecs": [
"L02"
],
"type": "recall",
"level": 0,
"q": "Loss for the $\\tau$-quantile (pinball)",
"src": "exams/RECALL.md#l02--robust-statistics-embeddings",
"a": "$\\rho_\\tau(r)=\\tau r$ for $r\\ge0$, $(\\tau-1)r$ for $r<0$, $r=y-\\mu$; fraction $\\tau$ of the data lies below the minimiser; $\\tau=\\frac12$ gives $\\frac12\\lvert r\\rvert$."
},
{
"id": "R-L02-7c9190",
"lec": "L02",
"lecs": [
"L02"
],
"type": "recall",
"level": 0,
"q": "Estimating equation and influence function",
"src": "exams/RECALL.md#l02--robust-statistics-embeddings",
"a": "$E(\\mu)=\\sum_i\\rho(x_i-\\mu)$; $\\sum_i\\psi(x_i-\\mu)=0$ with $\\psi=\\rho'$. Minimising $E$ = MLE for $p\\propto e^{-\\rho}$."
},
{
"id": "R-L02-b3ef24",
"lec": "L02",
"lecs": [
"L02"
],
"type": "recall",
"level": 0,
"q": "Catalogue: $\\ell_2$, $\\ell_1$, Huber, Tukey, Cauchy",
"src": "exams/RECALL.md#l02--robust-statistics-embeddings",
"a": "$\\ell_2$: $\\frac12r^2$, mean; $\\ell_1$: $\\lvert r\\rvert$, median; Huber: quadratic core, linear tails, convex; Tukey biweight: bounded $\\rho$, redescending $\\psi$, non-convex; Cauchy: $\\ln(1+r^2)$, $\\psi=\\frac{2r}{1+r^2}$, non-convex."
},
{
"id": "R-L02-ba82da",
"lec": "L02",
"lecs": [
"L02"
],
"type": "recall",
"level": 0,
"q": "Bounded vs redescending $\\psi$",
"src": "exams/RECALL.md#l02--robust-statistics-embeddings",
"a": "bounded: one outlier pulls with limited force (robust); redescending ($\\psi\\to0$): far outliers ignored, but $\\rho$ non-convex, several local minima, initialise robustly."
},
{
"id": "R-L02-3329db",
"lec": "L02",
"lecs": [
"L02"
],
"type": "recall",
"level": 0,
"q": "Breakdown point of mean / median",
"src": "exams/RECALL.md#l02--robust-statistics-embeddings",
"a": "$1/n\\to0$ / 50 %. MAD $=\\operatorname{med}\\lvert x_i-\\operatorname{med}x\\rvert$; $1.4826\\,\\text{MAD}\\approx\\sigma$."
},
{
"id": "R-L02-358622",
"lec": "L02",
"lecs": [
"L02"
],
"type": "recall",
"level": 0,
"q": "UMAP as force-directed layout: variables and dimension",
"src": "exams/RECALL.md#l02--robust-statistics-embeddings",
"a": "positions $\\{z_i\\}\\subset\\mathbb R^2$, $2N$ variables, non-convex; attraction on $k$-NN edges, repulsion on all (sampled) pairs."
},
{
"id": "R-L02-de7233",
"lec": "L02",
"lecs": [
"L02"
],
"type": "recall",
"level": 0,
"q": "Invariances of the UMAP loss",
"src": "exams/RECALL.md#l02--robust-statistics-embeddings",
"a": "translation, rotation, reflection yes (depends only on distances); scaling **no**."
},
{
"id": "R-L02-32530a",
"lec": "L02",
"lecs": [
"L02"
],
"type": "recall",
"level": 0,
"q": "UMAP initialisation",
"src": "exams/RECALL.md#l02--robust-statistics-embeddings",
"a": "PCA or spectral (Laplacian eigenmap): better global structure than random."
},
{
"id": "R-L02-755653",
"lec": "L02",
"lecs": [
"L02"
],
"type": "recall",
"level": 0,
"q": "UMAP with $k=1$ / $k=N-1$ neighbours",
"src": "exams/RECALL.md#l02--robust-statistics-embeddings",
"a": "$k=1$: many small disconnected components, no global arrangement; $k=N-1$: complete graph, no locality left, everything attracts everything."
},
{
"id": "R-L02-c5a984",
"lec": "L02",
"lecs": [
"L02"
],
"type": "recall",
"level": 0,
"q": "Parametric UMAP: variables, neurons, activations",
"src": "exams/RECALL.md#l02--robust-statistics-embeddings",
"a": "variables = network weights $\\theta$ (independent of $N$); $f:\\mathbb R^p\\to\\mathbb R^2$, $p$ input and 2 output neurons; nonlinear hidden activations, **linear** last layer; converges to non-parametric UMAP in the limit of an infinitely expressive network."
},
{
"id": "R-L02-526cd6",
"lec": "L02",
"lecs": [
"L02"
],
"type": "recall",
"level": 0,
"q": "When is an MLP convex in its input? (ICNN)",
"src": "exams/RECALL.md#l02--robust-statistics-embeddings",
"a": "weights of layers $\\ge2$ nonnegative, activation convex **and** non-decreasing; bias sign irrelevant."
},
{
"id": "R-L02-a4b538",
"lec": "L02",
"lecs": [
"L02"
],
"type": "recall",
"level": 0,
"q": "What do t-SNE/UMAP plots preserve?",
"src": "exams/RECALL.md#l02--robust-statistics-embeddings",
"a": "only local neighbourhoods; cluster sizes and distances between clusters are not meaningful."
},
{
"id": "R-L03-33482c",
"lec": "L03",
"lecs": [
"L03"
],
"type": "recall",
"level": 0,
"q": "Density of a $p$-dim Gaussian",
"src": "exams/RECALL.md#l03--density-estimation",
"a": "$p(x)=(2\\pi)^{-p/2}\\lvert\\Sigma\\rvert^{-1/2}\\exp\\!\\big(-\\tfrac12(x-\\mu)^T\\Sigma^{-1}(x-\\mu)\\big)$."
},
{
"id": "R-L03-3f2b14",
"lec": "L03",
"lecs": [
"L03"
],
"type": "recall",
"level": 0,
"q": "Sketch $\\mathcal N(\\mu,\\Sigma)$, $\\Sigma=\\begin{pmatrix}3&-1\\\\-1&1\\end{pmatrix}$",
"src": "exams/RECALL.md#l03--density-estimation",
"a": "ellipses centred at $\\mu$, axes along the eigenvectors of $\\Sigma$ (eigenvalues $2\\pm\\sqrt2$), tilted **negative** (off-diagonal $-1$): major axis 22.5 degrees below the $x_1$ axis."
},
{
"id": "R-L03-ba5eee",
"lec": "L03",
"lecs": [
"L03"
],
"type": "recall",
"level": 0,
"q": "Histogram estimate",
"src": "exams/RECALL.md#l03--density-estimation",
"a": "$\\hat p(x)=\\frac{n_b}{n\\Delta}$; depends on bin width **and** bin origin; discontinuous."
},
{
"id": "R-L03-b4621d",
"lec": "L03",
"lecs": [
"L03"
],
"type": "recall",
"level": 0,
"q": "KDE",
"src": "exams/RECALL.md#l03--density-estimation",
"a": "$\\hat p_h(x)=\\frac1n\\sum_ik_h(x-x_i)$, $k_h(u)=\\frac1hk(u/h)$, $\\int k=1$, $k\\ge0$."
},
{
"id": "R-L03-60f138",
"lec": "L03",
"lecs": [
"L03"
],
"type": "recall",
"level": 0,
"q": "Bandwidth vs kernel",
"src": "exams/RECALL.md#l03--density-estimation",
"a": "the bandwidth $h$ matters far more; kernel shape sets smoothness (Gaussian $C^\\infty$, Epanechnikov kinks, box steps)."
},
{
"id": "R-L03-273ed0",
"lec": "L03",
"lecs": [
"L03"
],
"type": "recall",
"level": 0,
"q": "Bias and variance of KDE",
"src": "exams/RECALL.md#l03--density-estimation",
"a": "$\\mathbb E\\hat p_h=k_h*p$ (blurred), bias $\\approx\\frac{h^2}2\\sigma_k^2p''$; $\\operatorname{Var}\\approx\\frac{p}{nh}\\int k^2$; MSE minimised by $h\\propto n^{-1/5}$ in 1-D ($n^{-1/(d+4)}$ in $d$-D)."
},
{
"id": "R-L03-5174b9",
"lec": "L03",
"lecs": [
"L03"
],
"type": "recall",
"level": 0,
"q": "Curse of dimensionality",
"src": "exams/RECALL.md#l03--density-estimation",
"a": "$M^d$ bins; fraction of $[0,1]^d$ within $\\varepsilon$ of the surface $1-(1-2\\varepsilon)^d\\to1$; \"local\" neighbourhoods are not local."
},
{
"id": "R-L03-be58be",
"lec": "L03",
"lecs": [
"L03"
],
"type": "recall",
"level": 0,
"q": "Mean shift",
"src": "exams/RECALL.md#l03--density-estimation",
"a": "gradient ascent on the KDE (adaptive step) to the nearest mode; modes = clusters."
},
{
"id": "R-L03-1b4022",
"lec": "L03",
"lecs": [
"L03"
],
"type": "recall",
"level": 0,
"q": "Nadaraya-Watson",
"src": "exams/RECALL.md#l03--density-estimation",
"a": "$\\hat f(x)=\\frac{\\sum_ik_h(x-x_i)y_i}{\\sum_ik_h(x-x_i)}$, a kernel-weighted average of the $y_i$."
},
{
"id": "R-L03-3dcf63",
"lec": "L03",
"lecs": [
"L03"
],
"type": "recall",
"level": 0,
"q": "Heat-equation view of KDE",
"src": "exams/RECALL.md#l03--density-estimation",
"a": "Gaussian KDE = diffusion of the sample spikes, $h=\\sqrt{2t}$."
},
{
"id": "R-L04-c23839",
"lec": "L04",
"lecs": [
"L04"
],
"type": "recall",
"level": 0,
"q": "OLS objective, normal equations, estimator",
"src": "exams/RECALL.md#l04--linear-regression",
"a": "$\\mathrm{RSS}=\\lVert y-X^Tw\\rVert^2$; $\\nabla=-2X(y-X^Tw)=0\\Rightarrow XX^Tw=Xy$; $\\hat w=(XX^T)^{-1}Xy$ (needs $XX^T$ invertible); Hessian $2XX^T\\succeq0$ so convex."
},
{
"id": "R-L04-c9a9eb",
"lec": "L04",
"lecs": [
"L04"
],
"type": "recall",
"level": 0,
"q": "Residuals vs features",
"src": "exams/RECALL.md#l04--linear-regression",
"a": "$X\\hat\\varepsilon=0$: residuals are orthogonal to every feature."
},
{
"id": "R-L04-a5fff4",
"lec": "L04",
"lecs": [
"L04"
],
"type": "recall",
"level": 0,
"q": "Gaussian noise: $p(y)$ and the log-likelihood",
"src": "exams/RECALL.md#l04--linear-regression",
"a": "$y\\sim\\mathcal N(X^Tw,\\sigma^2I)$; $\\log p=-\\frac N2\\log(2\\pi\\sigma^2)-\\frac1{2\\sigma^2}\\mathrm{RSS}$; MLE = least squares, independent of $\\sigma^2$."
},
{
"id": "R-L04-2db8c4",
"lec": "L04",
"lecs": [
"L04"
],
"type": "recall",
"level": 0,
"q": "Correlated noise $\\Sigma$: estimator",
"src": "exams/RECALL.md#l04--linear-regression",
"a": "GLS: $\\hat\\beta=(X\\Sigma^{-1}X^T)^{-1}X\\Sigma^{-1}y$ (minimise the Mahalanobis RSS; $\\Sigma=\\sigma^2I$ gives OLS, diagonal $\\Sigma$ gives weights $1/\\sigma_n^2$)."
},
{
"id": "R-L04-3c8503",
"lec": "L04",
"lecs": [
"L04"
],
"type": "recall",
"level": 0,
"q": "Mean and covariance of $\\hat w$",
"src": "exams/RECALL.md#l04--linear-regression",
"a": "$\\mathbb E\\hat w=w$ (unbiased), $\\operatorname{Cov}\\hat w=\\sigma^2(XX^T)^{-1}$; $\\hat\\sigma^2=\\lVert\\hat\\varepsilon\\rVert^2/(n-p)$; Gauss-Markov: best linear unbiased."
},
{
"id": "R-L04-2c7c6f",
"lec": "L04",
"lecs": [
"L04"
],
"type": "recall",
"level": 0,
"q": "Two ways to get uncertainty of a regression prediction",
"src": "exams/RECALL.md#l04--linear-regression",
"a": "e.g. predictive variance from $\\operatorname{Cov}\\hat w$ (or a Bayesian/GP posterior); bootstrap or ensemble spread; quantile regression; conformal intervals."
},
{
"id": "R-L04-663332",
"lec": "L04",
"lecs": [
"L04"
],
"type": "recall",
"level": 0,
"q": "What fixes the shape of the SSQ contours?",
"src": "exams/RECALL.md#l04--linear-regression",
"a": "$XX^T$ only (design), not $y$."
},
{
"id": "R-L04-efe8e1",
"lec": "L04",
"lecs": [
"L04"
],
"type": "recall",
"level": 0,
"q": "Cauchy loss and its derivative",
"src": "exams/RECALL.md#l04--linear-regression",
"a": "$\\rho(\\delta)=\\ln(1+\\delta^2)$, $\\psi=\\frac{2\\delta}{1+\\delta^2}$: slope 2 at 0, extrema $\\pm1$ at $\\delta=\\pm1$, decays like $2/\\delta$."
},
{
"id": "R-L04-fa3e42",
"lec": "L04",
"lecs": [
"L04"
],
"type": "recall",
"level": 0,
"q": "Cauchy regression: convex? SGD?",
"src": "exams/RECALL.md#l04--linear-regression",
"a": "not convex ($\\rho''<0$ for $\\lvert\\delta\\rvert>1$); SGD works for both OLS and Cauchy (sum of per-sample terms); no closed form."
},
{
"id": "R-L04-a8b9e4",
"lec": "L04",
"lecs": [
"L04"
],
"type": "recall",
"level": 0,
"q": "$n=p+1$ points in general position, with bias",
"src": "exams/RECALL.md#l04--linear-regression",
"a": "$A$ square invertible, interpolating solution unique; OLS: unique global optimum, one local minimum; Cauchy: the same unique global optimum and still only one local minimum (bijection $\\theta\\mapsto A\\theta-y$ and $\\rho\\ge0$ with equality only at 0)."
},
{
"id": "R-L04-a5ade7",
"lec": "L04",
"lecs": [
"L04"
],
"type": "recall",
"level": 0,
"q": "Orthogonal vs ordinary regression for imputation",
"src": "exams/RECALL.md#l04--linear-regression",
"a": "ordinary: predicts one missing coordinate from the observed ones (minimises error along that axis); orthogonal = PCA line, symmetric in all coordinates."
},
{
"id": "R-L04-b06769",
"lec": "L04",
"lecs": [
"L04"
],
"type": "recall",
"level": 0,
"q": "Imputation by regression: when different from mean imputation?",
"src": "exams/RECALL.md#l04--linear-regression",
"a": "when the features are correlated (the regression uses the observed features, the mean ignores them)."
},
{
"id": "R-L04-178357",
"lec": "L04",
"lecs": [
"L04"
],
"type": "recall",
"level": 0,
"q": "Gaussian conditional (imputation of a missing feature)",
"src": "exams/RECALL.md#l04--linear-regression",
"a": "for jointly Gaussian $(x_1,x_2)$ with means $\\mu_1,\\mu_2$ and covariance blocks $\\Sigma_{11},\\Sigma_{12},\\Sigma_{21},\\Sigma_{22}$: $x_1\\mid x_2\\sim\\mathcal N\\big(\\mu_1+\\Sigma_{12}\\Sigma_{22}^{-1}(x_2-\\mu_2),\\ \\Sigma_{11}-\\Sigma_{12}\\Sigma_{22}^{-1}\\Sigma_{21}\\big)$; the mean is linear regression on the observed features."
},
{
"id": "R-L04-7e2b5b",
"lec": "L04",
"lecs": [
"L04"
],
"type": "recall",
"level": 0,
"q": "OLS vs orthogonal (total least squares) regression: which for imputation?",
"src": "exams/RECALL.md#l04--linear-regression",
"a": "OLS minimises the error in the target only (use it when the missing value is the target and the others are exact); orthogonal regression = first principal axis, minimises perpendicular distances (errors in all features). Slopes differ unless the data lie on the line."
},
{
"id": "R-L05-bea760",
"lec": "L05",
"lecs": [
"L05"
],
"type": "recall",
"level": 0,
"q": "Ridge: objective and solution",
"src": "exams/RECALL.md#l05--regularised-regression",
"a": "$\\min\\lVert y-X^Tw\\rVert^2+\\lambda\\lVert w\\rVert_2^2\\Rightarrow(XX^T+\\lambda I)\\hat w=Xy$."
},
{
"id": "R-L05-64b34f",
"lec": "L05",
"lecs": [
"L05"
],
"type": "recall",
"level": 0,
"q": "Ridge in SVD form",
"src": "exams/RECALL.md#l05--regularised-regression",
"a": "$\\hat w=\\sum_k\\frac{\\sigma_k^2}{\\sigma_k^2+\\lambda}\\frac{u_k^Ty}{\\sigma_k}v_k$; filter factor $\\frac12$ at $\\sigma_k^2=\\lambda$; soft damping of small-$\\sigma$ directions."
},
{
"id": "R-L05-5e6f5d",
"lec": "L05",
"lecs": [
"L05"
],
"type": "recall",
"level": 0,
"q": "Ridge limits",
"src": "exams/RECALL.md#l05--regularised-regression",
"a": "$\\lambda\\to0$: minimum-norm OLS (pseudo-inverse) for $p>n$; $\\lambda\\to\\infty$: $\\hat w\\to0$."
},
{
"id": "R-L05-6de184",
"lec": "L05",
"lecs": [
"L05"
],
"type": "recall",
"level": 0,
"q": "Lasso and why it is sparse",
"src": "exams/RECALL.md#l05--regularised-regression",
"a": "$\\min\\lVert y-X^Tw\\rVert^2+\\lambda\\lVert w\\rVert_1$; the $\\ell_1$ ball has corners on the axes, the ellipse touches there; convex but not differentiable at 0. Orthonormal design: soft threshold $\\operatorname{sgn}(\\hat w_j)\\max(\\lvert\\hat w_j\\rvert-\\lambda/2,0)$."
},
{
"id": "R-L05-f4bb0e",
"lec": "L05",
"lecs": [
"L05"
],
"type": "recall",
"level": 0,
"q": "Regularisation = prior",
"src": "exams/RECALL.md#l05--regularised-regression",
"a": "Gaussian prior $\\mathcal N(0,\\tau^2I)$ gives ridge with $\\lambda=\\sigma^2/\\tau^2$ (MAP); Laplace prior gives lasso."
},
{
"id": "R-L05-001ced",
"lec": "L05",
"lecs": [
"L05"
],
"type": "recall",
"level": 0,
"q": "PCR",
"src": "exams/RECALL.md#l05--regularised-regression",
"a": "regress on the top-$q$ principal scores; hard cut of the small-$\\sigma$ directions (ridge is the soft version)."
},
{
"id": "R-L05-1cac84",
"lec": "L05",
"lecs": [
"L05"
],
"type": "recall",
"level": 0,
"q": "How to choose $\\lambda$",
"src": "exams/RECALL.md#l05--regularised-regression",
"a": "cross-validation (or marginal likelihood); smaller training residual does **not** mean a better solution (CT example). Do not penalise the intercept; standardise first."
},
{
"id": "R-L05-26c76c",
"lec": "L05",
"lecs": [
"L05"
],
"type": "recall",
"level": 0,
"q": "Elastic net",
"src": "exams/RECALL.md#l05--regularised-regression",
"a": "$\\alpha\\lVert w\\rVert_1+(1-\\alpha)\\lVert w\\rVert_2^2$: sparse like lasso, keeps correlated features together like ridge."
},
{
"id": "R-L05-016272",
"lec": "L05",
"lecs": [
"L05"
],
"type": "recall",
"level": 0,
"q": "Ridge in dual form",
"src": "exams/RECALL.md#l05--regularised-regression",
"a": "$\\hat w=(XX^T+\\lambda I)^{-1}Xy=X(X^TX+\\lambda I)^{-1}y$ (push-through identity): invert a $p\\times p$ or an $n\\times n$ matrix, whichever is smaller; exists for every $\\lambda>0$ even when $XX^T$ is singular."
},
{
"id": "R-L06-835837",
"lec": "L06",
"lecs": [
"L06"
],
"type": "recall",
"level": 0,
"q": "Bayes' theorem for classes",
"src": "exams/RECALL.md#l06--decision-theory-qda",
"a": "$p(k\\mid x)=\\frac{p(x\\mid k)p(k)}{\\sum_{k'}p(x\\mid k')p(k')}$."
},
{
"id": "R-L06-9ca822",
"lec": "L06",
"lecs": [
"L06"
],
"type": "recall",
"level": 0,
"q": "Test with sensitivity 90 %, false-positive rate 5 %, prevalence 1 %",
"src": "exams/RECALL.md#l06--decision-theory-qda",
"a": "$P(D\\mid+)=\\frac{0.9\\cdot0.01}{0.9\\cdot0.01+0.05\\cdot0.99}=\\frac2{13}\\approx0.154$ (not 0.9: base rate)."
},
{
"id": "R-L06-c145b6",
"lec": "L06",
"lecs": [
"L06"
],
"type": "recall",
"level": 0,
"q": "Bayes rule under 0-1 loss",
"src": "exams/RECALL.md#l06--decision-theory-qda",
"a": "choose the class with the largest posterior."
},
{
"id": "R-L06-26f513",
"lec": "L06",
"lecs": [
"L06"
],
"type": "recall",
"level": 0,
"q": "QDA discriminant",
"src": "exams/RECALL.md#l06--decision-theory-qda",
"a": "$\\delta_k(x)=-\\frac12(x-\\mu_k)^T\\Sigma_k^{-1}(x-\\mu_k)-\\frac12\\log\\lvert\\Sigma_k\\rvert+\\log p(k)$; boundary is a quadric."
},
{
"id": "R-L06-ce38e8",
"lec": "L06",
"lecs": [
"L06"
],
"type": "recall",
"level": 0,
"q": "QDA fit (MLE)",
"src": "exams/RECALL.md#l06--decision-theory-qda",
"a": "class means, class covariances, $\\hat p(k)=n_k/n$."
},
{
"id": "R-L06-215c37",
"lec": "L06",
"lecs": [
"L06"
],
"type": "recall",
"level": 0,
"q": "Posterior of class 2 in 1-D",
"src": "exams/RECALL.md#l06--decision-theory-qda",
"a": "$p(2\\mid x)=\\frac1{1+e^{-g(x)}}$, $g=\\log\\frac{\\mathcal N(x\\mid\\mu_2,\\sigma_2^2)p(2)}{\\mathcal N(x\\mid\\mu_1,\\sigma_1^2)p(1)}$."
},
{
"id": "R-L06-7763a9",
"lec": "L06",
"lecs": [
"L06"
],
"type": "recall",
"level": 0,
"q": "Threshold for equal variances",
"src": "exams/RECALL.md#l06--decision-theory-qda",
"a": "$x^*=\\frac{\\mu_1+\\mu_2}2+\\frac{\\sigma^2}{\\mu_2-\\mu_1}\\log\\frac{p(1)}{p(2)}$ (the midpoint for equal priors)."
},
{
"id": "R-L06-4ea398",
"lec": "L06",
"lecs": [
"L06"
],
"type": "recall",
"level": 0,
"q": "Number of thresholds for $\\sigma_1\\ne\\sigma_2$",
"src": "exams/RECALL.md#l06--decision-theory-qda",
"a": "up to two ($g$ quadratic); exactly two for equal priors (wider class wins in both tails)."
},
{
"id": "R-L06-c47d2b",
"lec": "L06",
"lecs": [
"L06"
],
"type": "recall",
"level": 0,
"q": "Spherical equal covariances, equal priors: the rule",
"src": "exams/RECALL.md#l06--decision-theory-qda",
"a": "nearest-mean classifier: $(\\mu_1-\\mu_2)^T\\big(x-\\frac{\\mu_1+\\mu_2}2\\big)>0$ for class 1; linear boundary, the perpendicular bisector of the means, independent of $\\sigma^2$."
},
{
"id": "R-L06-d4e4d2",
"lec": "L06",
"lecs": [
"L06"
],
"type": "recall",
"level": 0,
"q": "LDA",
"src": "exams/RECALL.md#l06--decision-theory-qda",
"a": "shared $\\Sigma$: $\\delta_k=x^T\\Sigma^{-1}\\mu_k-\\frac12\\mu_k^T\\Sigma^{-1}\\mu_k+\\log p(k)$, linear; normal $\\Sigma^{-1}(\\mu_1-\\mu_2)$; fewer parameters, lower variance, more bias than QDA."
},
{
"id": "R-L06-67f3d5",
"lec": "L06",
"lecs": [
"L06"
],
"type": "recall",
"level": 0,
"q": "One class-2 outlier moved to $+\\infty$ (equal $n$)",
"src": "exams/RECALL.md#l06--decision-theory-qda",
"a": "$\\hat\\mu_2$ grows linearly, $\\hat\\sigma_2^2$ quadratically; class 2 becomes a flat wide Gaussian; thresholds sit near class 1; QDA is no longer appropriate (non-Gaussian class, not robust)."
},
{
"id": "R-L06-fb87dd",
"lec": "L06",
"lecs": [
"L06"
],
"type": "recall",
"level": 0,
"q": "Bias-variance across model complexity",
"src": "exams/RECALL.md#l06--decision-theory-qda",
"a": "simple model (LDA): high bias, low variance; flexible (QDA, 1-NN): low bias, high variance."
},
{
"id": "R-L06-4fb3f5",
"lec": "L06",
"lecs": [
"L06"
],
"type": "recall",
"level": 0,
"q": "Multivariate Gaussian density and its fit",
"src": "exams/RECALL.md#l06--decision-theory-qda",
"a": "$\\mathcal N(x\\mid\\mu,\\Sigma)=\\frac1{\\sqrt{(2\\pi)^p\\lvert\\Sigma\\rvert}}\\exp\\!\\big(-\\frac12(x-\\mu)^T\\Sigma^{-1}(x-\\mu)\\big)$; MLE $\\hat\\mu=\\frac1N\\sum x_i$, $\\hat\\Sigma=\\frac1N\\sum(x_i-\\hat\\mu)(x_i-\\hat\\mu)^T$ ($\\frac1{N-1}$ unbiased)."
},
{
"id": "R-L06-9657a5",
"lec": "L06",
"lecs": [
"L06"
],
"type": "recall",
"level": 0,
"q": "Generative classifier: posterior with an extra **uniform (outlier) class**",
"src": "exams/RECALL.md#l06--decision-theory-qda",
"a": "$P(k\\mid x)=\\frac{p(x\\mid k)P(k)}{\\sum_{k'}p(x\\mid k')P(k')}$; add an unnormalised constant $c$ as a third \"density\": far from both Gaussians the tails are tiny, so the constant dominates and the posterior goes to the outlier class (not to the nearer Gaussian); purpose: the model says \"I do not know\" instead of being over-confident far from the data. (The protocol's \"$p(x\\mid y)$\" means $P(y\\mid x)$.)"
},
{
"id": "R-L06-0819b5",
"lec": "L06",
"lecs": [
"L06"
],
"type": "recall",
"level": 0,
"q": "Derive the QDA boundary",
"src": "exams/RECALL.md#l06--decision-theory-qda",
"a": "set $\\delta_1(x)=\\delta_2(x)$: $\\frac12x^T(\\Sigma_2^{-1}-\\Sigma_1^{-1})x+(\\Sigma_1^{-1}\\mu_1-\\Sigma_2^{-1}\\mu_2)^Tx+c=0$, $c=-\\frac12\\mu_1^T\\Sigma_1^{-1}\\mu_1+\\frac12\\mu_2^T\\Sigma_2^{-1}\\mu_2-\\frac12\\ln\\frac{\\lvert\\Sigma_1\\rvert}{\\lvert\\Sigma_2\\rvert}+\\ln\\frac{P(1)}{P(2)}$: a quadric; $\\Sigma_1=\\Sigma_2$: the quadratic term cancels, hyperplane (LDA)."
},
{
"id": "R-L07-f4ab78",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "Impurity measures",
"src": "exams/RECALL.md#l07--trees-forests-cv",
"a": "misclassification $1-\\max_kp_k$; Gini $\\sum_kp_k(1-p_k)=1-\\sum p_k^2$; entropy $-\\sum_kp_k\\log p_k$; regression: variance of $y$ in the node."
},
{
"id": "R-L07-06e3f3",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "Design a perfect tree by hand",
"src": "exams/RECALL.md#l07--trees-forests-cv",
"a": "thresholds **in the gaps** between points, label each leaf, draw the tree diagram with the split at every node. A perfect fit is always possible (unless identical $x$, different labels) = overfitting."
},
{
"id": "R-L07-424c7e",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "Tree with $k$ internal nodes: regions? topology?",
"src": "exams/RECALL.md#l07--trees-forests-cv",
"a": "$k+1$ regions, independent of topology (topology changes depth and shape only)."
},
{
"id": "R-L07-2610e8",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "Decision DAG with 5 internal nodes (layers 1-2-2)",
"src": "exams/RECALL.md#l07--trees-forests-cv",
"a": "cells = root-to-leaf paths: $2^3=8$; extra complication: training is coupled (shared children, routing must be learned too)."
},
{
"id": "R-L07-c68d0b",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "Bias-variance decomposition",
"src": "exams/RECALL.md#l07--trees-forests-cv",
"a": "$\\mathbb E[(y-\\hat f(x_0))^2]=\\sigma^2+\\big(\\mathbb E_D\\hat f(x_0)-f(x_0)\\big)^2+\\operatorname{Var}_D\\hat f(x_0)$."
},
{
"id": "R-L07-8ea734",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "Variance of the average of $B$ correlated estimators",
"src": "exams/RECALL.md#l07--trees-forests-cv",
"a": "$\\rho\\sigma^2+\\frac{1-\\rho}B\\sigma^2$."
},
{
"id": "R-L07-3056ee",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "Pros / cons of trees",
"src": "exams/RECALL.md#l07--trees-forests-cv",
"a": "pros: invariant to monotone feature transformations, mixed types, interpretable, fast; cons: unstable (high variance), axis-parallel staircases."
},
{
"id": "R-L07-a4341c",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "$k$-NN: effect of $k$",
"src": "exams/RECALL.md#l07--trees-forests-cv",
"a": "$k=1$: zero training error, low bias, high variance; large $k$: smoother; $k$ acts like the KDE bandwidth; scale features first."
},
{
"id": "R-L07-3a3b19",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "Why not choose $k$ on the training error?",
"src": "exams/RECALL.md#l07--trees-forests-cv",
"a": "1-NN has training error 0 and would always win; use held-out folds."
},
{
"id": "R-L07-13c1fe",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "Leakage examples",
"src": "exams/RECALL.md#l07--trees-forests-cv",
"a": "scaling/feature selection on all data; correlated samples (same run/day) in train and validation; tuning on the test set. Random CV is then too optimistic."
},
{
"id": "R-L07-9e793b",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "Gini feature importance",
"src": "exams/RECALL.md#l07--trees-forests-cv",
"a": "summed impurity decrease of all splits on the feature, over all trees; permutation importance as alternative."
},
{
"id": "R-L07-eacb6e",
"lec": "L07",
"lecs": [
"L07"
],
"type": "recall",
"level": 0,
"q": "Cost of a CART split search",
"src": "exams/RECALL.md#l07--trees-forests-cv",
"a": "try the $n-1$ midpoints per feature, $O(pn\\log n)$ per node."
},
{
"id": "R-L08-bf1be2",
"lec": "L08",
"lecs": [
"L08"
],
"type": "recall",
"level": 0,
"q": "Definition",
"src": "exams/RECALL.md#l08--gaussian-processes",
"a": "GP: any finite set of function values is jointly Gaussian; specified by mean function and covariance function $k(x,x')$."
},
{
"id": "R-L08-eedbb7",
"lec": "L08",
"lecs": [
"L08"
],
"type": "recall",
"level": 0,
"q": "True or false: features Gaussian? each $y$ Gaussian? jointly Gaussian? covariance always Gaussian-shaped?",
"src": "exams/RECALL.md#l08--gaussian-processes",
"a": "false; true; true; false (a GP is a distribution over functions; the RBF is only one possible kernel)."
},
{
"id": "R-L08-ee2c46",
"lec": "L08",
"lecs": [
"L08"
],
"type": "recall",
"level": 0,
"q": "RBF kernel",
"src": "exams/RECALL.md#l08--gaussian-processes",
"a": "$k(x,x')=\\sigma_f^2\\exp\\!\\big(-\\frac{\\lVert x-x'\\rVert^2}{2\\ell^2}\\big)$; samples infinitely smooth; Matérn family controls smoothness."
},
{
"id": "R-L08-0819a2",
"lec": "L08",
"lecs": [
"L08"
],
"type": "recall",
"level": 0,
"q": "Posterior at $x_*$",
"src": "exams/RECALL.md#l08--gaussian-processes",
"a": "$\\mu_*=k_*^T(K+\\tau^2I)^{-1}y$, $\\sigma_*^2=k_{**}-k_*^T(K+\\tau^2I)^{-1}k_*$."
},
{
"id": "R-L08-aed6ac",
"lec": "L08",
"lecs": [
"L08"
],
"type": "recall",
"level": 0,
"q": "Sketch the posterior for 3 points, RBF, zero mean",
"src": "exams/RECALL.md#l08--gaussian-processes",
"a": "mean through the points (nugget: near them), returning to the prior mean 0 beyond $\\sim2\\ell$; band $\\pm2\\sigma_*$ zero at noise-free data, growing to the prior width; samples pass through the data with length scale $\\ell$; legend!"
},
{
"id": "R-L08-c56410",
"lec": "L08",
"lecs": [
"L08"
],
"type": "recall",
"level": 0,
"q": "Does $\\sigma_*^2$ depend on $y$?",
"src": "exams/RECALL.md#l08--gaussian-processes",
"a": "no, only on the locations and the kernel."
},
{
"id": "R-L08-612a0d",
"lec": "L08",
"lecs": [
"L08"
],
"type": "recall",
"level": 0,
"q": "GP vs ridge/kernels",
"src": "exams/RECALL.md#l08--gaussian-processes",
"a": "$\\mu_*=\\sum_i\\lambda_i(x_*)y_i$ (kriging weights); noise term $\\tau^2I$ regularises; $O(n^3)$ cost (Cholesky)."
},
{
"id": "R-L08-d4b65e",
"lec": "L08",
"lecs": [
"L08"
],
"type": "recall",
"level": 0,
"q": "Choosing the kernel parameters",
"src": "exams/RECALL.md#l08--gaussian-processes",
"a": "maximise the marginal likelihood; variograms."
},
{
"id": "R-L08-0ad32b",
"lec": "L08",
"lecs": [
"L08"
],
"type": "recall",
"level": 0,
"q": "Infinite-width 1-hidden-layer net",
"src": "exams/RECALL.md#l08--gaussian-processes",
"a": "tends to a GP (Neal)."
},
{
"id": "R-L09-14eb38",
"lec": "L09",
"lecs": [
"L09"
],
"type": "recall",
"level": 0,
"q": "Logistic model",
"src": "exams/RECALL.md#l09--logistic-regression-glm",
"a": "$\\mu=P(y=1\\mid x)=\\sigma(w^Tx)=\\frac1{1+e^{-w^Tx}}$; log-odds $\\ln\\frac\\mu{1-\\mu}=w^Tx$ are linear."
},
{
"id": "R-L09-3373ca",
"lec": "L09",
"lecs": [
"L09"
],
"type": "recall",
"level": 0,
"q": "Bernoulli distribution",
"src": "exams/RECALL.md#l09--logistic-regression-glm",
"a": "$p(y)=\\mu^y(1-\\mu)^{1-y}$, mean $\\mu$, variance $\\mu(1-\\mu)$."
},
{
"id": "R-L09-d7ce31",
"lec": "L09",
"lecs": [
"L09"
],
"type": "recall",
"level": 0,
"q": "Cross-entropy loss and its gradient",
"src": "exams/RECALL.md#l09--logistic-regression-glm",
"a": "$-\\sum_i[y_i\\ln\\mu_i+(1-y_i)\\ln(1-\\mu_i)]$; $\\nabla_w=X(\\mu-y)$ (the $\\sigma'$ factor cancels)."
},
{
"id": "R-L09-ad083f",
"lec": "L09",
"lecs": [
"L09"
],
"type": "recall",
"level": 0,
"q": "Hessian",
"src": "exams/RECALL.md#l09--logistic-regression-glm",
"a": "$XSX^T$, $S=\\operatorname{diag}(\\mu_i(1-\\mu_i))\\succeq0$: convex. Newton's method = IRLS."
},
{
"id": "R-L09-fa1468",
"lec": "L09",
"lecs": [
"L09"
],
"type": "recall",
"level": 0,
"q": "What do $\\lVert w\\rVert$ and $w/\\lVert w\\rVert$ control?",
"src": "exams/RECALL.md#l09--logistic-regression-glm",
"a": "steepness (confidence) and the direction of the decision boundary (normal)."
},
{
"id": "R-L09-559c47",
"lec": "L09",
"lecs": [
"L09"
],
"type": "recall",
"level": 0,
"q": "When is the posterior exactly a sigmoid of a linear function?",
"src": "exams/RECALL.md#l09--logistic-regression-glm",
"a": "Gaussian classes with a shared covariance (LDA)."
},
{
"id": "R-L09-4e2453",
"lec": "L09",
"lecs": [
"L09"
],
"type": "recall",
"level": 0,
"q": "Why not OLS on 0/1 labels?",
"src": "exams/RECALL.md#l09--logistic-regression-glm",
"a": "Gaussian noise puts mass outside $\\{0,1\\}$, the variance is really $\\mu(1-\\mu)$, and far, correctly classified points tilt the line."
},
{
"id": "R-L09-3a9a8e",
"lec": "L09",
"lecs": [
"L09"
],
"type": "recall",
"level": 0,
"q": "GD on separable data",
"src": "exams/RECALL.md#l09--logistic-regression-glm",
"a": "$\\lVert w\\rVert$ grows like $\\ln t$, direction converges to the max-margin direction; a ridge term gives a finite unique minimiser."
},
{
"id": "R-L09-06a2c3",
"lec": "L09",
"lecs": [
"L09"
],
"type": "recall",
"level": 0,
"q": "Softmax",
"src": "exams/RECALL.md#l09--logistic-regression-glm",
"a": "$\\mu_k=\\frac{e^{\\beta s_k}}{\\sum_je^{\\beta s_j}}$; $\\beta\\to\\infty$: one-hot argmax (ties share equally); $\\beta\\to0$: uniform; invariant to adding a constant to all scores."
},
{
"id": "R-L09-647900",
"lec": "L09",
"lecs": [
"L09"
],
"type": "recall",
"level": 0,
"q": "Softmax + cross-entropy gradient w.r.t. scores",
"src": "exams/RECALL.md#l09--logistic-regression-glm",
"a": "$\\mu-y$ (canonical link)."
},
{
"id": "R-L09-ab8e34",
"lec": "L09",
"lecs": [
"L09"
],
"type": "recall",
"level": 0,
"q": "Softmax as an optimisation problem",
"src": "exams/RECALL.md#l09--logistic-regression-glm",
"a": "$\\max_{z\\in\\text{simplex}}z^Ts+\\frac1\\beta H(z)$; value $\\frac1\\beta\\ln\\sum e^{\\beta s_k}$ = smooth maximum."
},
{
"id": "R-L09-19a22e",
"lec": "L09",
"lecs": [
"L09"
],
"type": "recall",
"level": 0,
"q": "Canonical GLM links",
"src": "exams/RECALL.md#l09--logistic-regression-glm",
"a": "Bernoulli: logit; Poisson: log ($\\mu=e^{x^Tw}$); Gaussian: identity."
},
{
"id": "R-L09-15ee0b",
"lec": "L09",
"lecs": [
"L09"
],
"type": "recall",
"level": 0,
"q": "The linear program whose solution is argmax; its entropy-regularised version",
"src": "exams/RECALL.md#l09--logistic-regression-glm",
"a": "$\\max_z s^Tz$ s.t. $z\\ge0$, $\\mathbf 1^Tz=1$ (solution: the vertex = one-hot argmax); $+\\frac1\\beta H(z)$ gives $\\operatorname{softmax}(\\beta s)$."
},
{
"id": "R-L10-ddbf37",
"lec": "L10",
"lecs": [
"L10"
],
"type": "recall",
"level": 0,
"q": "One unit, one layer, MLP",
"src": "exams/RECALL.md#l10--mlp",
"a": "$h=a(Wx+b)$; MLP = composition; one logistic unit = logistic regression."
},
{
"id": "R-L10-b2b32f",
"lec": "L10",
"lecs": [
"L10"
],
"type": "recall",
"level": 0,
"q": "Why is the nonlinearity essential?",
"src": "exams/RECALL.md#l10--mlp",
"a": "without it the composition is one linear map."
},
{
"id": "R-L10-a44ee0",
"lec": "L10",
"lecs": [
"L10"
],
"type": "recall",
"level": 0,
"q": "Design a step-activation MLP for \"exactly one of $x,y,z$ is 1\"",
"src": "exams/RECALL.md#l10--mlp",
"a": "$h_1=\\mathrm{step}(x+y+z-0.5)$, $h_2=\\mathrm{step}(x+y+z-1.5)$, $f=\\mathrm{step}(h_1-h_2-0.5)$ (one hidden layer needed: not linearly separable), with $\\mathrm{step}(0)=0$; check all 8 inputs."
},
{
"id": "R-L10-f16791",
"lec": "L10",
"lecs": [
"L10"
],
"type": "recall",
"level": 0,
"q": "Why do MLPs work badly on images? Which architecture is better?",
"src": "exams/RECALL.md#l10--mlp",
"a": "no weight sharing or locality (parameters grow with the image, not translation-equivariant); CNN."
},
{
"id": "R-L10-f73dea",
"lec": "L10",
"lecs": [
"L10"
],
"type": "recall",
"level": 0,
"q": "ReLU network is",
"src": "exams/RECALL.md#l10--mlp",
"a": "piecewise linear; 1 hidden layer, $n$ units in 2-D: at most $1+n+\\binom n2$ regions."
},
{
"id": "R-L10-f5d003",
"lec": "L10",
"lecs": [
"L10"
],
"type": "recall",
"level": 0,
"q": "Depth vs width",
"src": "exams/RECALL.md#l10--mlp",
"a": "three layers of one $\\lvert\\cdot\\rvert$ unit: 8 linear pieces ($2^L$), one layer of three units: at most 4 ($L+1$)."
},
{
"id": "R-L10-e8ce8b",
"lec": "L10",
"lecs": [
"L10"
],
"type": "recall",
"level": 0,
"q": "Universal approximation",
"src": "exams/RECALL.md#l10--mlp",
"a": "one wide hidden layer approximates any continuous function on a compact set; says nothing about learnability or size."
},
{
"id": "R-L10-b319c8",
"lec": "L10",
"lecs": [
"L10"
],
"type": "recall",
"level": 0,
"q": "Double descent",
"src": "exams/RECALL.md#l10--mlp",
"a": "test error peaks at the interpolation threshold $p=n$, falls again for $p>n$."
},
{
"id": "R-L11-fb009f",
"lec": "L11",
"lecs": [
"L11"
],
"type": "recall",
"level": 0,
"q": "Activations",
"src": "exams/RECALL.md#l11--training-nns-i",
"a": "sigmoid $\\frac1{1+e^{-s}}$ ($\\sigma'\\le\\frac14$), tanh, ReLU $\\max(0,s)$, softplus $\\ln(1+e^s)$ (derivative = sigmoid), SiLU $s\\,\\sigma(s)$, GELU $s\\,\\Phi(s)$."
},
{
"id": "R-L11-94f2c0",
"lec": "L11",
"lecs": [
"L11"
],
"type": "recall",
"level": 0,
"q": "Why does sigmoid hurt depth?",
"src": "exams/RECALL.md#l11--training-nns-i",
"a": "$\\sigma'\\le\\frac14$: backpropagated gradients shrink geometrically (vanishing gradients)."
},
{
"id": "R-L11-cae6bf",
"lec": "L11",
"lecs": [
"L11"
],
"type": "recall",
"level": 0,
"q": "Minimum-norm interpolant for $p>n$",
"src": "exams/RECALL.md#l11--training-nns-i",
"a": "$\\hat w=X(X^TX)^{-1}y$; GD from $w=0$ finds it (iterates stay in the column space of $X$)."
},
{
"id": "R-L11-b83f24",
"lec": "L11",
"lecs": [
"L11"
],
"type": "recall",
"level": 0,
"q": "Loss = negative log-likelihood: pairs",
"src": "exams/RECALL.md#l11--training-nns-i",
"a": "Gaussian fixed noise: MSE; Laplace: $\\lvert y-\\mu\\rvert$; Bernoulli + sigmoid: BCE; categorical + softmax: CE; Poisson + exp: $\\mu-y\\log\\mu$. Canonical output: $\\partial E/\\partial s=\\hat y-y$."
},
{
"id": "R-L11-fc2c08",
"lec": "L11",
"lecs": [
"L11"
],
"type": "recall",
"level": 0,
"q": "Mean-variance network loss",
"src": "exams/RECALL.md#l11--training-nns-i",
"a": "$\\frac12\\log\\sigma^2+\\frac{(y-\\mu)^2}{2\\sigma^2}$ with $\\sigma^2>0$ via softplus/exp."
},
{
"id": "R-L11-d02eb6",
"lec": "L11",
"lecs": [
"L11"
],
"type": "recall",
"level": 0,
"q": "He initialisation",
"src": "exams/RECALL.md#l11--training-nns-i",
"a": "weights with variance $v=2/d_\\text{in}$ for ReLU (Xavier: $2/(d_\\text{in}+d_\\text{out})$); equal weights never break symmetry."
},
{
"id": "R-L11-e0d684",
"lec": "L11",
"lecs": [
"L11"
],
"type": "recall",
"level": 0,
"q": "Remedies against overfitting (name 4 with one line each)",
"src": "exams/RECALL.md#l11--training-nns-i",
"a": "weight decay $E+\\frac\\lambda2\\lVert w\\rVert^2$ (= Gaussian prior, MAP); early stopping (stop when validation loss rises, $\\approx\\ell_2$); dropout (multiply unit by $m_j/(1-q)$, $m_j\\sim\\text{Bern}(1-q)$, off at test time); data augmentation / ensembles."
},
{
"id": "R-L11-5b7a66",
"lec": "L11",
"lecs": [
"L11"
],
"type": "recall",
"level": 0,
"q": "Large fluctuations of the training loss: which hyperparameter?",
"src": "exams/RECALL.md#l11--training-nns-i",
"a": "the learning rate $\\eta$ (and the minibatch size): reduce $\\eta$ or decay it, or use a larger batch."
},
{
"id": "R-L11-ca8960",
"lec": "L11",
"lecs": [
"L11"
],
"type": "recall",
"level": 0,
"q": "Preprocessing for NNs",
"src": "exams/RECALL.md#l11--training-nns-i",
"a": "standardise inputs with **training** statistics; $\\log$ of heavy-tailed quantities."
},
{
"id": "R-L11-0d4ea6",
"lec": "L11",
"lecs": [
"L11"
],
"type": "recall",
"level": 0,
"q": "Batch norm vs layer norm",
"src": "exams/RECALL.md#l11--training-nns-i",
"a": "batch norm normalises each feature over the minibatch, $\\tilde z=\\gamma\\frac{z-\\mu}{\\sqrt{\\sigma^2+\\epsilon}}+\\beta$; layer norm normalises each sample over its features (same in training and test; used in transformers)."
},
{
"id": "R-L11-72bb00",
"lec": "L11",
"lecs": [
"L11"
],
"type": "recall",
"level": 0,
"q": "GD vs SGD",
"src": "exams/RECALL.md#l11--training-nns-i",
"a": "SGD noise can cross barriers GD cannot; SGD is also what makes both OLS and Cauchy regression trainable."
},
{
"id": "R-L12-2ef2fe",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "Adjoint recursion and seed",
"src": "exams/RECALL.md#l12--training-nns-ii-optimisers-backprop",
"a": "$\\bar v_a=\\sum_{b\\in\\mathcal C(a)}\\bar v_b\\,\\frac{\\partial v_b}{\\partial v_a}$, $\\bar\\ell=1$ (children, not parents)."
},
{
"id": "R-L12-8d4631",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "Sum node $v_a=c+d$ sends",
"src": "exams/RECALL.md#l12--training-nns-ii-optimisers-backprop",
"a": "its own adjoint $\\bar v_a$, unchanged, to **both** parents."
},
{
"id": "R-L12-dcb3b7",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "Product node $v_a=c\\cdot d$ sends",
"src": "exams/RECALL.md#l12--training-nns-ii-optimisers-backprop",
"a": "$\\bar v_a\\,d$ to $c$ and $\\bar v_a\\,c$ to $d$ (adjoint times the *other* factor); a zero factor kills the gradient of the other parent."
},
{
"id": "R-L12-891426",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "Gradients of $f=\\mathrm{ReLU}(Wx+b)$",
"src": "exams/RECALL.md#l12--training-nns-ii-optimisers-backprop",
"a": "with $z=Wx+b$: $\\partial f/\\partial W=\\mathrm{ReLU}'(z)\\,x^T$, $\\partial f/\\partial b=\\mathrm{ReLU}'(z)$, $\\mathrm{ReLU}'=1$ for $z>0$ else 0. For $W=(-1,2)^T$, $b=-1$, $x=(2,3)$: $z=3$, gradients $(2,3)$ and $1$."
},
{
"id": "R-L12-e96736",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "Local derivatives of the layer nodes",
"src": "exams/RECALL.md#l12--training-nns-ii-optimisers-backprop",
"a": "matmul: $W^l$; activation: $\\operatorname{diag}(a'(s^l))$; squared loss $(y-s^L)^2$: $-2(y-s^L)$. Weight gradient $\\partial\\ell/\\partial W^l=(\\bar s^l)^T(z^{l-1})^T$, same shape as $W^l$."
},
{
"id": "R-L12-0d5185",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "Why reverse mode for training?",
"src": "exams/RECALL.md#l12--training-nns-ii-optimisers-backprop",
"a": "one scalar loss, many parameters: one backward sweep gives the whole gradient; forward mode needs one sweep per input."
},
{
"id": "R-L12-d67ef4",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "Expression swell",
"src": "exams/RECALL.md#l12--training-nns-ii-optimisers-backprop",
"a": "writing the derivative as one formula repeats shared sub-expressions; AD stores primals once."
},
{
"id": "R-L12-1900f6",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "VJP / JVP",
"src": "exams/RECALL.md#l12--training-nns-ii-optimisers-backprop",
"a": "VJP = row times Jacobian = reverse mode (`loss.backward()`); JVP = Jacobian times tangent = forward mode."
},
{
"id": "R-L12-63c11b",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "SGD update",
"src": "exams/RECALL.md#l12--training-nns-ii-optimisers-backprop",
"a": "$\\theta\\leftarrow\\theta-\\eta\\nabla_\\theta\\hat{\\mathcal L}_\\text{batch}$."
},
{
"id": "R-L12-33ff02",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "Adam, AdamW",
"src": "exams/RECALL.md#l12--training-nns-ii-optimisers-backprop",
"a": "$m_t=\\beta_1m_{t-1}+(1-\\beta_1)g_t$, $v_t=\\beta_2v_{t-1}+(1-\\beta_2)g_t^2$, bias-corrected by $1-\\beta_{1,2}^t$, step $\\eta\\hat m_t/(\\sqrt{\\hat v_t}+\\epsilon)$; AdamW applies weight decay outside the rescaling."
},
{
"id": "R-L12-d36474",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "Top-$k$ MoE: which experts get gradient?",
"src": "exams/RECALL.md#l12--training-nns-ii-optimisers-backprop",
"a": "shared experts: all (sum node copies the adjoint); routed: only the selected $k$ (gate $g=0$ for the rest, product node sends 0); fix: dense softmax gating."
},
{
"id": "R-L12-dc34ce",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "Load-balancing side losses (MoE)",
"src": "exams/RECALL.md#l12--training-nns-ii-optimisers-backprop",
"a": "balance average scores $\\bar s_i$: e.g. $\\alpha N\\sum_i\\bar s_i^2$; balance usage under Top-$k$: $\\alpha\\sum_if_i\\bar s_i$ with load fraction $f_i$ (treated as a constant)."
},
{
"id": "R-L12-d278c0",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "Two advantages of Adam over SGD",
"src": "exams/RECALL.md#l12--training-nns-ii-optimisers-backprop",
"a": "per-parameter step size (rescaling by $\\sqrt{\\hat v}$, so badly scaled coordinates train at comparable speed) and momentum (averaging $m$ smooths the noisy gradient); less sensitive to the learning rate."
},
{
"id": "R-L12-98998e",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "Adam symbols, one sentence each",
"src": "exams/RECALL.md#l12--training-nns-ii-optimisers-backprop",
"a": "$g_t$ minibatch gradient; $m_t$ EMA of $g$ (first moment, decay $\\beta_1\\approx0.9$); $v_t$ EMA of $g^2$ **elementwise** (second moment, $\\beta_2\\approx0.999$); hats = bias correction by $1-\\beta^t$ (EMAs start at 0); $\\epsilon$ avoids dividing by 0; $\\eta$ learning rate."
},
{
"id": "R-L12-3564cf",
"lec": "L12",
"lecs": [
"L12"
],
"type": "recall",
"level": 0,
"q": "Gradient of a rotation-invariant energy; is Adam equivariant?",
"src": "exams/RECALL.md#l12--training-nns-ii-optimisers-backprop",
"a": "$E(R\\bar r_1,\\dots,R\\bar r_N)=E(\\bar r_1,\\dots,\\bar r_N)\\Rightarrow\\nabla_{r_j'}E'=R\\,\\nabla_{r_j}E$ (differentiate with the chain rule, $R^TR=1$): the gradient transforms like a vector. Adam divides **componentwise** by $\\sqrt{v}$, which depends on the axes, so it is not rotation-equivariant; fix: one scalar $v$ per particle (norm of its gradient, $\\lVert g_j\\rVert^2$) or a global scalar."
},
{
"id": "R-L13-4db1c1",
"lec": "L13",
"lecs": [
"L13"
],
"type": "recall",
"level": 0,
"q": "Aleatoric vs epistemic",
"src": "exams/RECALL.md#l13--uncertainty-calibration",
"a": "aleatoric = noise in the data, irreducible; epistemic = lack of knowledge/data, shrinks with $n$."
},
{
"id": "R-L13-930df6",
"lec": "L13",
"lecs": [
"L13"
],
"type": "recall",
"level": 0,
"q": "Predictive variance decomposition",
"src": "exams/RECALL.md#l13--uncertainty-calibration",
"a": "$\\mathbb E_\\theta[\\operatorname{Var}(y\\mid x,\\theta)]$ (aleatoric) $+\\operatorname{Var}_\\theta[\\mathbb E(y\\mid x,\\theta)]$ (epistemic)."
},
{
"id": "R-L13-9b996a",
"lec": "L13",
"lecs": [
"L13"
],
"type": "recall",
"level": 0,
"q": "Taxonomy axes",
"src": "exams/RECALL.md#l13--uncertainty-calibration",
"a": "object (inference vs prediction), source (statistical vs systematic), nature (aleatoric vs epistemic)."
},
{
"id": "R-L13-158a0f",
"lec": "L13",
"lecs": [
"L13"
],
"type": "recall",
"level": 0,
"q": "Pinball loss and failure mode",
"src": "exams/RECALL.md#l13--uncertainty-calibration",
"a": "as in L02; quantiles can cross where data are scarce."
},
{
"id": "R-L13-5ff227",
"lec": "L13",
"lecs": [
"L13"
],
"type": "recall",
"level": 0,
"q": "Ensemble variance",
"src": "exams/RECALL.md#l13--uncertainty-calibration",
"a": "mean of the members' $\\sigma_m^2$ plus the spread of their means."
},
{
"id": "R-L13-abb77a",
"lec": "L13",
"lecs": [
"L13"
],
"type": "recall",
"level": 0,
"q": "Conformal prediction",
"src": "exams/RECALL.md#l13--uncertainty-calibration",
"a": "recipe in 2.2; guarantee is marginal and needs exchangeability; fails under distribution shift."
},
{
"id": "R-L13-600caa",
"lec": "L13",
"lecs": [
"L13"
],
"type": "recall",
"level": 0,
"q": "Temperature scaling",
"src": "exams/RECALL.md#l13--uncertainty-calibration",
"a": "one scalar $T$ fitted on held-out NLL; accuracy unchanged."
},
{
"id": "R-L13-61472e",
"lec": "L13",
"lecs": [
"L13"
],
"type": "recall",
"level": 0,
"q": "Does a mean-variance net or an ensemble guarantee coverage?",
"src": "exams/RECALL.md#l13--uncertainty-calibration",
"a": "no; conformal prediction wraps them and does."
},
{
"id": "R-L14-2b870c",
"lec": "L14",
"lecs": [
"L14"
],
"type": "recall",
"level": 0,
"q": "What turns a dense layer into a conv layer?",
"src": "exams/RECALL.md#l14--cnn",
"a": "locality (banded $W$) and weight sharing (Toeplitz, constant diagonals)."
},
{
"id": "R-L14-3b5fb3",
"lec": "L14",
"lecs": [
"L14"
],
"type": "recall",
"level": 0,
"q": "Equivariance vs invariance",
"src": "exams/RECALL.md#l14--cnn",
"a": "equivariant: $F(T_sx)=T_sF(x)$; invariant: $F(T_sx)=F(x)$; global pooling turns the first into the second."
},
{
"id": "R-L14-44812e",
"lec": "L14",
"lecs": [
"L14"
],
"type": "recall",
"level": 0,
"q": "Convolution by hand (stride 1, padding 0)",
"src": "exams/RECALL.md#l14--cnn",
"a": "slide the kernel, multiply elementwise, sum; output $(N-K+1)\\times(N-K+1)$."
},
{
"id": "R-L14-90f811",
"lec": "L14",
"lecs": [
"L14"
],
"type": "recall",
"level": 0,
"q": "Parameter count",
"src": "exams/RECALL.md#l14--cnn",
"a": "conv: $C_\\text{out}(K^2C_\\text{in}+1)$; dense: $(d_\\text{in}+1)d_\\text{out}$ (see 2.3)."
},
{
"id": "R-L14-76b788",
"lec": "L14",
"lecs": [
"L14"
],
"type": "recall",
"level": 0,
"q": "Receptive field",
"src": "exams/RECALL.md#l14--cnn",
"a": "recursion in 2.3."
},
{
"id": "R-L14-331fe8",
"lec": "L14",
"lecs": [
"L14"
],
"type": "recall",
"level": 0,
"q": "ResNet block",
"src": "exams/RECALL.md#l14--cnn",
"a": "output $x+F(x)$ (shortcut); bottleneck = $1\\times1$, $3\\times3$, $1\\times1$."
},
{
"id": "R-L14-47d606",
"lec": "L14",
"lecs": [
"L14"
],
"type": "recall",
"level": 0,
"q": "U-Net",
"src": "exams/RECALL.md#l14--cnn",
"a": "encoder-decoder with skips: fine-scale \"where\" from the skips, coarse \"what\" from the bottom."
},
{
"id": "R-L14-7dd841",
"lec": "L14",
"lecs": [
"L14"
],
"type": "recall",
"level": 0,
"q": "Transposed convolution",
"src": "exams/RECALL.md#l14--cnn",
"a": "$W^T$ of the strided conv matrix; overlapping contributions add."
},
{
"id": "R-L15-56c418",
"lec": "L15",
"lecs": [
"L15"
],
"type": "recall",
"level": 0,
"q": "Why does an autoencoder need a bottleneck, noise, or a mask?",
"src": "exams/RECALL.md#l15--representation-learning",
"a": "otherwise the identity map is optimal."
},
{
"id": "R-L15-8b57bf",
"lec": "L15",
"lecs": [
"L15"
],
"type": "recall",
"level": 0,
"q": "Optimal linear AE",
"src": "exams/RECALL.md#l15--representation-learning",
"a": "$DE=U_qU_q^T$, the projector on the top-$q$ principal subspace; loss $\\sum_{j>q}s_j^2$; latents ambiguous up to invertible $A$."
},
{
"id": "R-L15-904fd2",
"lec": "L15",
"lecs": [
"L15"
],
"type": "recall",
"level": 0,
"q": "Optimal decoder for a fixed encoder, squared loss",
"src": "exams/RECALL.md#l15--representation-learning",
"a": "the centroid $\\mathbb E[x\\mid\\text{enc}(x)=z]$."
},
{
"id": "R-L15-7081af",
"lec": "L15",
"lecs": [
"L15"
],
"type": "recall",
"level": 0,
"q": "Pretraining vs downstream",
"src": "exams/RECALL.md#l15--representation-learning",
"a": "pretext task on unlabelled $x$ trains the encoder; then frozen probe or fine-tuning with few labels."
},
{
"id": "R-L15-68daba",
"lec": "L15",
"lecs": [
"L15"
],
"type": "recall",
"level": 0,
"q": "InfoNCE in one sentence",
"src": "exams/RECALL.md#l15--representation-learning",
"a": "softmax cross-entropy that identifies the positive view among $N$ candidates by similarity$/\\tau$."
},
{
"id": "R-L15-fe8fab",
"lec": "L15",
"lecs": [
"L15"
],
"type": "recall",
"level": 0,
"q": "Trivial solutions and cures",
"src": "exams/RECALL.md#l15--representation-learning",
"a": "identity: bottleneck/noise/mask; collapse: negatives, teacher, decorrelation."
},
{
"id": "R-L15-11a226",
"lec": "L15",
"lecs": [
"L15"
],
"type": "recall",
"level": 0,
"q": "BERT vs GPT",
"src": "exams/RECALL.md#l15--representation-learning",
"a": "BERT: predict masked tokens from both sides; GPT: predict each token from the left."
},
{
"id": "R-L15-8cea1e",
"lec": "L15",
"lecs": [
"L15"
],
"type": "recall",
"level": 0,
"q": "JEPA",
"src": "exams/RECALL.md#l15--representation-learning",
"a": "predicts the latent of the hidden part, not its pixels."
},
{
"id": "R-L15-d5d7df",
"lec": "L15",
"lecs": [
"L15"
],
"type": "recall",
"level": 0,
"q": "MLA: why not $W^KDz_t$?",
"src": "exams/RECALL.md#l15--representation-learning",
"a": "$W^KD$ is a single $p\\times l$ matrix anyway: same function class, more parameters; $\\hat k_t=D^Kz_t$ has rank $\\le l$ and carries no more information than $z_t$. Objective for $C,D$: squared reconstruction (linear autoencoder = PCA)."
},
{
"id": "R-L16-eb0306",
"lec": "L16",
"lecs": [
"L16"
],
"type": "recall",
"level": 0,
"q": "$k$-means objective",
"src": "exams/RECALL.md#l16--clustering",
"a": "$\\ell=\\sum_i\\lVert x_i-\\mu_{c_i}\\rVert^2$."
},
{
"id": "R-L16-180d93",
"lec": "L16",
"lecs": [
"L16"
],
"type": "recall",
"level": 0,
"q": "Lloyd's two steps and the centre update",
"src": "exams/RECALL.md#l16--clustering",
"a": "assign to nearest centre; $\\mu_j\\leftarrow\\frac1{\\lvert I_j\\rvert}\\sum_{i\\in I_j}x_i$ (from $\\nabla_{\\mu_j}\\ell=2\\sum(\\mu_j-x_i)=0$)."
},
{
"id": "R-L16-84dc4c",
"lec": "L16",
"lecs": [
"L16"
],
"type": "recall",
"level": 0,
"q": "Why does $\\ell$ never increase / does Lloyd find the global minimum?",
"src": "exams/RECALL.md#l16--clustering",
"a": "each step minimises $\\ell$ exactly over one block; no, only a local fixed point (rectangle example) $\\Rightarrow$ restarts or $k$-means++."
},
{
"id": "R-L16-306b5f",
"lec": "L16",
"lecs": [
"L16"
],
"type": "recall",
"level": 0,
"q": "Can $\\ell$ choose $k$?",
"src": "exams/RECALL.md#l16--clustering",
"a": "no, it decreases monotonically with $k$."
},
{
"id": "R-L16-b9502c",
"lec": "L16",
"lecs": [
"L16"
],
"type": "recall",
"level": 0,
"q": "100 points at 0, 100 at 1, an outlier at $o$, $k=2$",
"src": "exams/RECALL.md#l16--clustering",
"a": "$o<\\frac12$: centres $(o/101,1)$; $\\frac12<o\\le o^*$: $(0,\\frac{100+o}{101})$; for $o>o^*=1+\\sqrt{50.5}\\approx8.11$ the outlier gets its own centre and the two stacks merge: $(\\frac12,o)$."
},
{
"id": "R-L16-6e0993",
"lec": "L16",
"lecs": [
"L16"
],
"type": "recall",
"level": 0,
"q": "$k$-means vs PCA as factorisations",
"src": "exams/RECALL.md#l16--clustering",
"a": "both $\\min\\lVert X-UC\\rVert_F^2$; PCA: orthonormal $U$, real $C$ (eigenproblem); $k$-means: centres $U$, one-hot $C$ (NP-hard)."
},
{
"id": "R-L16-ff34c7",
"lec": "L16",
"lecs": [
"L16"
],
"type": "recall",
"level": 0,
"q": "What does $k$-means assume?",
"src": "exams/RECALL.md#l16--clustering",
"a": "compact, similar-sized, similar-density clusters; fails on rings and elongated clusters."
},
{
"id": "R-L16-38e92e",
"lec": "L16",
"lecs": [
"L16"
],
"type": "recall",
"level": 0,
"q": "Multicut",
"src": "exams/RECALL.md#l16--clustering",
"a": "$\\min w^Tz$ over cut vectors $z\\in\\{0,1\\}^{\\lvert E\\rvert}$ that form a partition (cycle inequalities: a cycle cannot contain exactly one cut edge); number of clusters $K$ emerges."
},
{
"id": "R-L16-3441c7",
"lec": "L16",
"lecs": [
"L16"
],
"type": "recall",
"level": 0,
"q": "Gaussian mixture",
"src": "exams/RECALL.md#l16--clustering",
"a": "$p(x)=\\sum_j\\pi_j\\mathcal N(x\\mid\\mu_j,\\Sigma_j)$, EM alternates responsibilities (E) and parameter updates (M)."
},
{
"id": "R-L17-1cbbd9",
"lec": "L17",
"lecs": [
"L17"
],
"type": "recall",
"level": 0,
"q": "Message-passing layer in three steps",
"src": "exams/RECALL.md#l17--gnn",
"a": "messages $\\psi(h_i,h_j,e_{ij})$; permutation-invariant aggregation $\\bigoplus_j$ (sum/mean/max); update $h_i'=\\phi(h_i,m_i)$."
},
{
"id": "R-L17-b9ac3c",
"lec": "L17",
"lecs": [
"L17"
],
"type": "recall",
"level": 0,
"q": "Receptive field of an $L$-layer GNN",
"src": "exams/RECALL.md#l17--gnn",
"a": "the $L$-hop neighbourhood."
},
{
"id": "R-L17-904264",
"lec": "L17",
"lecs": [
"L17"
],
"type": "recall",
"level": 0,
"q": "Relabelling nodes acts as",
"src": "exams/RECALL.md#l17--gnn",
"a": "$A\\to PAP^T$, $H\\to HP^T$ (features $\\times$ nodes)."
},
{
"id": "R-L17-b5098a",
"lec": "L17",
"lecs": [
"L17"
],
"type": "recall",
"level": 0,
"q": "Linear layer equivariant to all permutations",
"src": "exams/RECALL.md#l17--gnn",
"a": "$W=\\lambda I+\\gamma(\\mathbf 1\\mathbf 1^T-I)$: 2 weights (Deep Sets)."
},
{
"id": "R-L17-243091",
"lec": "L17",
"lecs": [
"L17"
],
"type": "recall",
"level": 0,
"q": "Transformer in GNN language",
"src": "exams/RECALL.md#l17--gnn",
"a": "message passing on the complete graph with learned (attention) edge weights."
},
{
"id": "R-L17-856475",
"lec": "L17",
"lecs": [
"L17"
],
"type": "recall",
"level": 0,
"q": "Laplacian quadratic form",
"src": "exams/RECALL.md#l17--gnn",
"a": "$x^TLx=\\frac12\\sum_{ij}A_{ij}(x_i-x_j)^2$."
},
{
"id": "R-L17-8a7237",
"lec": "L17",
"lecs": [
"L17"
],
"type": "recall",
"level": 0,
"q": "Expressivity of message-passing GNNs",
"src": "exams/RECALL.md#l17--gnn",
"a": "bounded by the 1-Weisfeiler-Lehman test."
},
{
"id": "R-L17-8fbfc7",
"lec": "L17",
"lecs": [
"L17"
],
"type": "recall",
"level": 0,
"q": "$k$-NN graph with $k=1$",
"src": "exams/RECALL.md#l17--gnn",
"a": "many small disconnected components: no information flow between them."
},
{
"id": "R-L17-403425",
"lec": "L17",
"lecs": [
"L17"
],
"type": "recall",
"level": 0,
"q": "$n$-body (set-valued, varying $n$) prediction: task class, loss, architecture",
"src": "exams/RECALL.md#l17--gnn",
"a": "supervised **regression** on sets of varying size: inputs (masses, positions, velocities per particle), outputs per particle; permutation-equivariant, size-independent architecture (GNN / Deep Sets / transformer, not an MLP: fixed input size, no symmetry); loss $\\frac1{B}\\sum_b\\frac1{n_b}\\sum_i\\big(\\lVert\\hat x_i-x_i\\rVert^2+\\lVert\\hat v_i-v_i\\rVert^2\\big)$; intermediate times: add $t$ as an input or autoregress."
},
{
"id": "R-L18-21ba0a",
"lec": "L18",
"lecs": [
"L18"
],
"type": "recall",
"level": 0,
"q": "Attention formula (course layout, $X\\in\\mathbb R^{d\\times n}$)",
"src": "exams/RECALL.md#l18--attention-transformers",
"a": "$Q^h=W_Q^hX$, $K^h=W_K^hX$, $V^h=W_V^hX$ ($d_h\\times n$); $A^h=\\operatorname{softmax}\\!\\big(\\frac{(K^h)^TQ^h}{\\sqrt{d_h}}\\big)$ column-wise; $Z^h=V^hA^h$; $\\Delta X=W_O[Z^1;\\dots;Z^H]$."
},
{
"id": "R-L18-053299",
"lec": "L18",
"lecs": [
"L18"
],
"type": "recall",
"level": 0,
"q": "What do the columns of $A$ sum to?",
"src": "exams/RECALL.md#l18--attention-transformers",
"a": "1 (softmax over the keys for one query): $z_i$ is a convex combination of the values."
},
{
"id": "R-L18-85b385",
"lec": "L18",
"lecs": [
"L18"
],
"type": "recall",
"level": 0,
"q": "Causal mask",
"src": "exams/RECALL.md#l18--attention-transformers",
"a": "add $-\\infty$ to the scores with $j>i$ before the softmax; token $i$ sees only itself and earlier tokens; all positions are trained in one forward pass."
},
{
"id": "R-L18-12e24a",
"lec": "L18",
"lecs": [
"L18"
],
"type": "recall",
"level": 0,
"q": "Loss",
"src": "exams/RECALL.md#l18--attention-transformers",
"a": "next-token cross-entropy $-\\frac1n\\sum_i\\log p_i(t_{i+1})$; random baseline $\\ln\\lvert\\mathcal V\\rvert$."
},
{
"id": "R-L18-4130f8",
"lec": "L18",
"lecs": [
"L18"
],
"type": "recall",
"level": 0,
"q": "What does RoPE rotate?",
"src": "exams/RECALL.md#l18--attention-transformers",
"a": "$Q$ and $K$ (not $V$), by an angle growing with position: the score depends on $i-j$."
},
{
"id": "R-L18-a89fa8",
"lec": "L18",
"lecs": [
"L18"
],
"type": "recall",
"level": 0,
"q": "Role of the position-wise MLP",
"src": "exams/RECALL.md#l18--attention-transformers",
"a": "the same MLP on every token (column) separately; attention is the only place where tokens interact."
},
{
"id": "R-L18-ccc52c",
"lec": "L18",
"lecs": [
"L18"
],
"type": "recall",
"level": 0,
"q": "Permutation behaviour of self-attention",
"src": "exams/RECALL.md#l18--attention-transformers",
"a": "equivariant, $f(XP)=f(X)P$; mask and positional encodings break it; pooling makes it invariant."
},
{
"id": "R-L18-35ecb6",
"lec": "L18",
"lecs": [
"L18"
],
"type": "recall",
"level": 0,
"q": "Counts",
"src": "exams/RECALL.md#l18--attention-transformers",
"a": "see 2.3: $4d^2$ per attention layer, $\\approx12d^2$ per block; independent of $n$; scores cost $O(n^2d_h)$."
},
{
"id": "R-L18-431dcd",
"lec": "L18",
"lecs": [
"L18"
],
"type": "recall",
"level": 0,
"q": "Mixture of experts: sketch the routing",
"src": "exams/RECALL.md#l18--attention-transformers",
"a": "input $u_t$ goes to all shared FFNs and, via router scores $s_{i,t}=\\operatorname{softmax}_i(u_t^Te_i)$, to the Top-$k$ routed FFNs scaled by the gate; outputs are summed (plus residual)."
},
{
"id": "R-L18-f7b4c1",
"lec": "L18",
"lecs": [
"L18"
],
"type": "recall",
"level": 0,
"q": "Linear-memory attention (online softmax)",
"src": "exams/RECALL.md#l18--attention-transformers",
"a": "per query $i$ loop over keys keeping $m$ (running max), $\\ell$ (normaliser), $a$ (weighted sum of values): $m'=\\max(m,s)$, $\\ell\\leftarrow\\ell e^{m-m'}+e^{s-m'}$, $a\\leftarrow ae^{m-m'}+e^{s-m'}v_j$; output $a/\\ell$. Time $O(n^2p)$, memory $O(np)$ (never the $n\\times n$ matrix)."
},
{
"id": "O-T01-1a",
"lec": "L02",
"lecs": [
"L02"
],
"type": "outline",
"level": 0,
"q": "The median minimises the $\\ell_1$-loss $L(\\mu)=\\sum_i|x_i-\\mu|$. Plot $L$ for $\\mu\\in[-1,7]$ with the three observations $x=\\{2,1,6\\}$ and state the slope everywhere.",
"src": "exams/TUT_MLP_01.md#1-estimators-of-location-and-spread",
"task": "Describe the sketch: segments, slopes, kinks, where the minimum is.",
"key": [
{
"t": "Slope $L'(\\mu)=\\#\\{x_i<\\mu\\}-\\#\\{x_i>\\mu\\}$: $-3$ for $\\mu<1$, $-1$ on $(1,2)$, $+1$ on $(2,6)$, $+3$ for $\\mu>6$",
"p": 1
},
{
"t": "Piecewise linear, kinks exactly at the data $1,2,6$; minimum $L=5$ at $\\mu=2$ (the median, $0\\in[-1,1]$); $L(-1)=L(7)=12$",
"p": 1
}
],
"points": 2,
"pattern": "P1",
"trap": "Putting the minimum at the mean $\\mu=3$, or drawing one slope $\\pm1$ as for a single sample.",
"habit": "precise",
"zh": "斜率 = (左侧点数) − (右侧点数)，折点在数据处，最小值在中位数 2。"
},
{
"id": "O-T01-1b",
"lec": "L02",
"lecs": [
"L02"
],
"type": "outline",
"level": 0,
"q": "Is the $\\ell_1$-loss $L(\\mu)=\\sum_i|x_i-\\mu|$ convex in general? Why?",
"src": "exams/TUT_MLP_01.md#1-estimators-of-location-and-spread",
"task": "Say yes/no and give the one-line reason.",
"key": [
{
"t": "Convex: each $|x_i-\\mu|$ is convex (absolute value of an affine map) and a sum of convex functions is convex; slope never decreases",
"p": 1
}
],
"points": 1,
"pattern": "P2",
"trap": "Claiming strict convexity: for even $n$ the minimum is a whole interval between the two middle samples.",
"habit": "mechanism",
"zh": "凸：绝对值∘仿射是凸的，凸函数之和仍凸（非严格凸）。"
},
{
"id": "O-T01-1c",
"lec": "L02",
"lecs": [
"L02",
"L13"
],
"type": "outline",
"level": 0,
"q": "You want an estimator of the $p$-th percentile instead of the median. How do you modify the $\\ell_1$-loss?",
"src": "exams/TUT_MLP_01.md#1-estimators-of-location-and-spread",
"task": "Write the modified loss, say why its minimiser is the percentile.",
"key": [
{
"t": "Tilted absolute (pinball) loss, $\\tau=p/100$: $\\rho_\\tau(r)=\\tau r$ for $r\\ge0$, $(\\tau-1)r$ for $r<0$, $r=x_i-\\mu$",
"p": 1
},
{
"t": "Slope $(1-\\tau)\\#\\{x_i<\\mu\\}-\\tau\\#\\{x_i>\\mu\\}$ changes sign where fraction $\\tau$ lies below $\\mu$ ⇒ $\\tau$-quantile; $\\tau=\\frac12$ is the median",
"p": 1
}
],
"points": 2,
"pattern": "P11",
"trap": "Weights the wrong way round: samples above $\\mu$ must pull with weight $\\tau$, samples below with $1-\\tau$.",
"habit": "goal",
"zh": "分位数损失（pinball）：上侧权重 $\\tau$、下侧 $1-\\tau$，最小化得 $\\tau$-分位数。"
},
{
"id": "O-T01-2a",
"lec": "L02",
"lecs": [
"L02"
],
"type": "outline",
"level": 0,
"q": "Non-parametric UMAP as force-directed layout: $\\mathcal E=\\sum_{(i,j)\\in E}\\phi_\\text{attr}(\\|z_i-z_j\\|^2)+\\sum_{i<j}\\phi_\\text{rep}(\\|z_i-z_j\\|^2)$, $z_i\\in\\mathbb R^2$. Does $\\mathcal E$ change under translation $z_i+z^*$, rotation/reflection $Rz_i$, scaling $sz_i$?",
"src": "exams/TUT_MLP_01.md#2-nonlinear-dimension-reduction",
"task": "Answer for each of the three and give the reason.",
"key": [
{
"t": "$\\mathcal E$ depends on the $z$ only through pairwise distances $\\|z_i-z_j\\|^2$",
"p": 1
},
{
"t": "Translation and orthogonal $R$ keep all distances ⇒ invariant; scaling gives $s^2\\|z_i-z_j\\|^2$ ⇒ changes, attraction/repulsion balance fixes the size",
"p": 1
}
],
"points": 2,
"pattern": "P6",
"trap": "Saying scaling is also invariant: only scale-free potentials would allow that.",
"habit": "both-directions",
"zh": "只依赖两两距离 ⇒ 平移、旋转、反射不变，缩放会改变；图的坐标轴没有意义。"
},
{
"id": "O-T01-2b",
"lec": "L02",
"lecs": [
"L02",
"L01"
],
"type": "outline",
"level": 0,
"q": "For the UMAP embedding $\\{z_i\\}\\subset\\mathbb R^2$ of data $x_i\\in\\mathbb R^p$, suggest an initialisation scheme for the $z_i$ and justify it.",
"src": "exams/TUT_MLP_01.md#2-nonlinear-dimension-reduction",
"task": "Name the scheme and give the reason.",
"key": [
{
"t": "Initialise with the first two principal components (scaled small) or a spectral init (Laplacian eigenmaps of the kNN graph)",
"p": 1
},
{
"t": "Reason: deterministic and already roughly right globally; the local non-convex optimisation cannot repair global structure, random init scatters it",
"p": 1
}
],
"points": 2,
"pattern": "P11",
"trap": "Putting all points at one location: repulsion is singular and the configuration is a zero-gradient symmetric state.",
"habit": "goal",
"zh": "用 PCA 或谱（Laplacian eigenmaps）初始化：确定性，且保留全局结构。"
},
{
"id": "O-T01-2c",
"lec": "L02",
"lecs": [
"L02"
],
"type": "outline",
"level": 0,
"q": "Non-parametric UMAP optimises $\\mathcal E(\\{z_i\\})$ over embeddings $z_i\\in\\mathbb R^2$ of $N$ data points. Specify the optimisation variables and the dimensionality of the problem.",
"src": "exams/TUT_MLP_01.md#2-nonlinear-dimension-reduction",
"task": "Say what is optimised and give the number.",
"key": [
{
"t": "Variables: the $N$ vectors $z_i\\in\\mathbb R^2$ ($x_i$, graph, potentials fixed) ⇒ $2N$ unknowns ($2N-3$ modulo rigid motions); non-convex",
"p": 1
}
],
"points": 1,
"pattern": "P5",
"trap": "Counting the data dimension $p$: the $x_i$ are not variables here.",
"habit": "precise",
"zh": "变量是 $N$ 个二维点 $z_i$，共 $2N$ 维，非凸。"
},
{
"id": "O-T01-2de",
"lec": "L02",
"lecs": [
"L02"
],
"type": "outline",
"level": 0,
"q": "UMAP uses the symmetrised $k$-nearest-neighbour graph of the data as attraction edges. What problems do you expect for $k=1$, and what for $k=N-1$?",
"src": "exams/TUT_MLP_01.md#2-nonlinear-dimension-reduction",
"task": "Give the failure mode of each extreme, with its mechanism.",
"key": [
{
"t": "$k=1$: graph breaks into many tiny disconnected components (mutual-NN pairs, small trees)",
"p": 1
},
{
"t": "No attraction between components, only repulsion ⇒ scatter of islands, clusters and global structure lost, noise-sensitive",
"p": 1
},
{
"t": "$k=N-1$: complete graph, every pair attracts ⇒ neighbourhood information is gone, result is an uninformative blob",
"p": 1
},
{
"t": "Also $O(N^2)$ attractive terms: expensive",
"p": 1
}
],
"points": 4,
"pattern": "P7",
"trap": "Treating $k$ as a smoothing knob only: both extremes destroy the neighbourhood information.",
"habit": "both-directions",
"zh": "$k=1$ 图碎成孤岛；$k=N-1$ 全连接、邻域信息丢失成一团。"
},
{
"id": "O-T03-1a",
"lec": "L06",
"lecs": [
"L06"
],
"type": "outline",
"level": 0,
"q": "1-D, two classes with equal priors, QDA model $p(x|C=k)=\\mathcal N(x|\\mu_k,\\sigma_k^2)$, $\\mu_1<\\mu_2$. Give the posterior probability of class 2.",
"src": "exams/TUT_MLP_03.md#1-gaussian-discriminant-analysis",
"task": "Write the formula, including the exponent $g(x)$.",
"key": [
{
"t": "Priors cancel: $P(2|x)=\\frac1{1+e^{-g}}$, $g=\\frac{(x-\\mu_1)^2}{2\\sigma_1^2}-\\frac{(x-\\mu_2)^2}{2\\sigma_2^2}-\\log\\frac{\\sigma_2}{\\sigma_1}$",
"p": 1
}
],
"points": 1,
"pattern": "P4",
"trap": "Dropping the $\\log(\\sigma_2/\\sigma_1)$ term: it vanishes only for equal variances.",
"habit": "precise",
"zh": "后验 = sigmoid($g$)，$g$ 为两个高斯对数密度之差。"
},
{
"id": "O-T03-1b",
"lec": "L06",
"lecs": [
"L06"
],
"type": "outline",
"level": 0,
"q": "Same QDA model, equal priors, 0–1 loss, and now $\\sigma_1^2=\\sigma_2^2=\\sigma^2$. Derive the decision threshold.",
"src": "exams/TUT_MLP_03.md#1-gaussian-discriminant-analysis",
"task": "Derive it in two steps, say which side is which class.",
"key": [
{
"t": "Decide 2 iff $g>0$; equal $\\sigma$: log term and quadratic terms cancel, $g=\\frac{(\\mu_2-\\mu_1)(2x-\\mu_1-\\mu_2)}{2\\sigma^2}$ linear",
"p": 1
},
{
"t": "Single threshold $x^*=\\frac{\\mu_1+\\mu_2}2$: class 1 to the left, class 2 to the right",
"p": 1
}
],
"points": 2,
"pattern": "P3",
"trap": "Forgetting that unequal priors shift it by $\\frac{\\sigma^2}{\\mu_2-\\mu_1}\\log\\frac{P(1)}{P(2)}$.",
"habit": "mechanism",
"zh": "二次项相消 ⇒ 线性；阈值在两均值中点。"
},
{
"id": "O-T03-1c",
"lec": "L06",
"lecs": [
"L06"
],
"type": "outline",
"level": 0,
"q": "Same QDA model, equal priors, 0–1 loss, but $\\sigma_1^2\\neq\\sigma_2^2$. How many decision thresholds do you expect, and where does each class win?",
"src": "exams/TUT_MLP_03.md#1-gaussian-discriminant-analysis",
"task": "Give the number with the argument, then the picture.",
"key": [
{
"t": "$g$ is quadratic (coefficient of $x^2$: $\\frac1{2\\sigma_1^2}-\\frac1{2\\sigma_2^2}\\neq0$) ⇒ at most two roots",
"p": 1
},
{
"t": "Exactly two: narrow class wins in an interval around its mean (higher peak), wide class wins on both tails (slower decay)",
"p": 1
}
],
"points": 2,
"pattern": "P12",
"trap": "Answering \"one threshold\" by analogy with LDA; with unequal priors there can even be none.",
"habit": "both-directions",
"zh": "方差不同 ⇒ 二次 ⇒ 两个阈值；窄的类赢中间，宽的类赢两侧尾部。"
},
{
"id": "O-T03-1d",
"lec": "L06",
"lecs": [
"L06",
"L02"
],
"type": "outline",
"level": 0,
"q": "Equal numbers of samples per class, estimates $\\hat\\mu_1<\\hat\\mu_2$, $\\hat\\sigma_1^2=\\hat\\sigma_2^2$. One class-2 sample is moved to $+\\infty$ and $\\hat\\mu_2,\\hat\\sigma_2^2$ are re-estimated. Where do the boundaries lie relative to $\\hat\\mu_1$? Is QDA still appropriate?",
"src": "exams/TUT_MLP_03.md#1-gaussian-discriminant-analysis",
"task": "Describe what happens to the estimates and boundaries, then judge QDA.",
"key": [
{
"t": "Outlier at $a$: $\\hat\\mu_2\\sim a/n_2$ (linear), $\\hat\\sigma_2^2\\sim a^2/n_2$ (quadratic) ⇒ class-2 density flat and wide",
"p": 1
},
{
"t": "Two thresholds ≈ $\\hat\\mu_1\\pm\\hat\\sigma_1\\sqrt{2\\log(\\hat\\sigma_2/\\hat\\sigma_1)}$: class 1 only in that window, class 2 elsewhere (also left)",
"p": 1
},
{
"t": "QDA not appropriate: sample mean/variance have breakdown point 0, class 2 no longer Gaussian; use robust estimates (median, MAD) or a $t$ model",
"p": 1
}
],
"points": 3,
"pattern": "P8",
"trap": "Saying the boundary just follows $\\hat\\mu_2$ to the right: the left tail also becomes class 2.",
"habit": "mechanism",
"zh": "一个离群点让 $\\hat\\sigma_2$ 爆炸，边界在 $\\hat\\mu_1$ 两侧；MLE 无稳健性，应换稳健估计。"
},
{
"id": "O-T05-1ab",
"lec": "L10",
"lecs": [
"L10",
"L02"
],
"type": "outline",
"level": 0,
"q": "Parametric UMAP uses the same loss as UMAP but $z_i=f(x_i;\\theta)$ with an MLP $f$, data $x_i\\in\\mathbb R^p$, embedding in $\\mathbb R^2$. What are the optimisation variables and the dimensionality, and how many input and output neurons does $f$ have?",
"src": "exams/TUT_MLP_05.md#1-nonlinear-dimension-reduction",
"task": "Name the variables, the dimension count and the neuron counts.",
"key": [
{
"t": "Variables: the network parameters $\\theta$ (all weights and biases); $z_i$ is computed, the $x_i$, graph and potentials are fixed",
"p": 1
},
{
"t": "Dimension = number of weights + biases $\\sum_l(n_{l+1}n_l+n_{l+1})$, independent of $N$ (not $2N$)",
"p": 1
},
{
"t": "$p$ input neurons, $2$ output neurons",
"p": 1
}
],
"points": 3,
"pattern": "P5",
"trap": "Still counting $2N$ embedding coordinates: in the parametric version they are not free.",
"habit": "precise",
"zh": "变量是网络参数 $\\theta$，维数与 $N$ 无关；输入 $p$、输出 2。"
},
{
"id": "O-T05-1c",
"lec": "L10",
"lecs": [
"L10"
],
"type": "outline",
"level": 0,
"q": "For the MLP $f$ of parametric UMAP (output = 2-D embedding), argue which activation functions you use in the hidden layers and which in the last layer.",
"src": "exams/TUT_MLP_05.md#1-nonlinear-dimension-reduction",
"task": "Name both choices with one reason each.",
"key": [
{
"t": "Hidden: nonlinear (ReLU, tanh, GELU); without it $f$ is linear in $x$ and collapses to a linear projection like PCA",
"p": 1
},
{
"t": "Last layer: identity; coordinates are unbounded, repulsion must push clusters far apart; sigmoid/tanh box, ReLU clips, softmax is meaningless",
"p": 1
}
],
"points": 2,
"pattern": "P10",
"trap": "Putting a sigmoid or ReLU on the output: squeezes or clips the embedding.",
"habit": "mechanism",
"zh": "隐层用非线性（否则退化为线性投影），输出层用恒等（坐标无界）。"
},
{
"id": "O-T05-1d",
"lec": "L10",
"lecs": [
"L10",
"L02"
],
"type": "outline",
"level": 0,
"q": "Give two advantages of parametric UMAP ($z_i=f(x_i;\\theta)$, MLP $f$) over non-parametric UMAP (free $z_i$).",
"src": "exams/TUT_MLP_05.md#1-nonlinear-dimension-reduction",
"task": "Name two distinct advantages, each with its reason.",
"key": [
{
"t": "Out-of-sample extension: a new point is embedded by one forward pass $f(x_\\text{new};\\theta)$; non-parametric must re-optimise",
"p": 1
},
{
"t": "Another distinct one: $\\dim\\theta$ independent of $N$ (minibatch SGD, scalable), or smooth $f$ shares information and denoises",
"p": 1
}
],
"points": 2,
"pattern": "P10",
"trap": "Naming two versions of the same advantage, or \"it is more accurate\": it is more constrained, not more accurate.",
"habit": "example",
"zh": "优点：新点前向一次即可嵌入；参数量与 $N$ 无关、映射光滑。"
},
{
"id": "O-T05-1e",
"lec": "L10",
"lecs": [
"L10",
"L02"
],
"type": "outline",
"level": 0,
"q": "In what limit does parametric UMAP ($z_i=f(x_i;\\theta)$, MLP $f$) converge to non-parametric UMAP (free $z_i$)?",
"src": "exams/TUT_MLP_05.md#1-nonlinear-dimension-reduction",
"task": "State the limit and why the two problems coincide.",
"key": [
{
"t": "Unlimited capacity (very wide/deep net, universal approximation; $\\dim\\theta\\gtrsim2N$) and perfect optimisation",
"p": 1
},
{
"t": "Then $f$ can put each $x_i$ at any $z_i$: constraint $z_i=f(x_i;\\theta)$ is vacuous, min over $\\theta$ = min over free $z_i$",
"p": 1
}
],
"points": 2,
"pattern": "P7",
"trap": "Naming only \"large network\" and leaving out that the optimiser must also reach the optimum.",
"habit": "both-directions",
"zh": "容量无限且优化到位 ⇒ 约束 $z_i=f(x_i)$ 不再起作用，等价于自由嵌入。"
},
{
"id": "O-T06-1ab",
"lec": "L12",
"lecs": [
"L12"
],
"type": "outline",
"level": 0,
"q": "Graph with $x=1$, $c=2$: $a=x^2$, $b=1+\\ln x$, $u=a/b$, $v=u+c$, $w=u-c$, $y=vw$ (10 arrows). (a) Forward values of all nodes. (b) Numerical local derivative $\\partial q/\\partial p$ on every arrow $p\\to q$.",
"src": "exams/TUT_MLP_06.md#1-automatic-differentiation-by-hand",
"task": "Say the values and the ten local derivatives.",
"key": [
{
"t": "Forward pass in topological order: $a=1$, $b=1$, $u=1$, $v=3$, $w=-1$, $y=-3$",
"p": 1
},
{
"t": "Local: $x\\to a$ 2; $x\\to b$ 1; $a\\to u$ 1; $b\\to u$ $-1$; $u\\to v,w$ 1; $c\\to v$ 1; $c\\to w$ $-1$; $v\\to y$ $w=-1$; $w\\to y$ $v=3$",
"p": 1
}
],
"points": 2,
"pattern": "P1",
"trap": "At the product node writing $\\partial y/\\partial v=v$ instead of the other factor $w$; losing the minus signs.",
"habit": "precise",
"zh": "前向：1,1,1,3,−1,−3；乘法节点的局部导数是\"另一个因子\"。"
},
{
"id": "O-T06-1c",
"lec": "L12",
"lecs": [
"L12"
],
"type": "outline",
"level": 0,
"q": "Same graph ($a=x^2$, $b=1+\\ln x$, $u=a/b$, $v=u+c$, $w=u-c$, $y=vw$; $x=1$, $c=2$; $y=-3$, local derivatives known). Reverse mode: start with $\\bar y=1$, compute every adjoint, show contributions at fan-out nodes, give $\\partial y/\\partial x$, $\\partial y/\\partial c$.",
"src": "exams/TUT_MLP_06.md#1-automatic-differentiation-by-hand",
"task": "Walk through the backward sweep with numbers.",
"key": [
{
"t": "Seed $\\bar y=1$: $\\bar v=w=-1$, $\\bar w=v=3$",
"p": 1
},
{
"t": "Fan-out sums: $\\bar u=-1+3=2$; $\\bar c=(-1)\\cdot1+3\\cdot(-1)=-4$",
"p": 1
},
{
"t": "$\\bar a=2$, $\\bar b=-2$; $\\bar x=2\\cdot2+(-2)\\cdot1=2$ ⇒ $\\partial y/\\partial x=2$, $\\partial y/\\partial c=-4$",
"p": 1
}
],
"points": 3,
"pattern": "P3",
"trap": "Taking only one path at a fan-out node ($\\bar u=3$ or $-1$, $\\bar x=4$), or the wrong sign of $\\partial u/\\partial b$.",
"habit": "precise",
"zh": "反向模式沿出边求和：$\\partial y/\\partial x=2$，$\\partial y/\\partial c=-4$。"
},
{
"id": "O-T06-1d",
"lec": "L12",
"lecs": [
"L12"
],
"type": "outline",
"level": 0,
"q": "Same graph ($a=x^2$, $b=1+\\ln x$, $u=a/b$, $v=u+c$, $w=u-c$, $y=vw$; $x=1$, $c=2$). Forward mode with seeds $(\\dot x,\\dot c)=(1,0)$ and $(0,1)$: tangent at every node, contributions shown at fan-in nodes. Compare with reverse mode.",
"src": "exams/TUT_MLP_06.md#1-automatic-differentiation-by-hand",
"task": "State the rule, the two tangent sweeps and the comparison.",
"key": [
{
"t": "Rule $\\dot q=\\sum_{p\\in\\text{parents}}\\frac{\\partial q}{\\partial p}\\dot p$ in topological order, one sweep per seed",
"p": 1
},
{
"t": "Seed $(1,0)$: $\\dot a=2,\\dot b=1,\\dot u=2-1=1,\\dot v=\\dot w=1,\\dot y=-1+3=2$. Seed $(0,1)$: $\\dot u=0,\\dot v=1,\\dot w=-1,\\dot y=-1-3=-4$",
"p": 1
},
{
"t": "Same $2$ and $-4$ as reverse mode; forward needs one sweep per input, reverse one per output ⇒ backprop for a scalar loss",
"p": 1
}
],
"points": 3,
"pattern": "P3",
"trap": "Mixing the two seeds in one pass, or forgetting to carry $\\dot c=0$ along.",
"habit": "both-directions",
"zh": "前向模式沿入边求和，每个输入一次扫描；反向模式每个输出一次。"
},
{
"id": "O-T07-1a",
"lec": "L13",
"lecs": [
"L13",
"L04"
],
"type": "outline",
"level": 0,
"q": "Standard linear regression gives only a point estimate at test time. Describe two possibilities of obtaining an indication of the uncertainty of a prediction.",
"src": "exams/TUT_MLP_07.md#1-regression",
"task": "Name two genuinely different methods and say how each is computed.",
"key": [
{
"t": "Model-based: Gaussian noise, $\\hat\\sigma^2=\\|r\\|^2/(n-p)$, predictive variance $\\hat\\sigma^2(1+x_*^T(XX^T)^{-1}x_*)$ = noise + parameter uncertainty",
"p": 1
},
{
"t": "Data-based and different: bootstrap/ensemble spread of predictions, or quantile regression (pinball, $\\tau=0.05,0.95$), or conformal residual quantile",
"p": 1
}
],
"points": 2,
"pattern": "P11",
"trap": "Two variants of the same idea (bootstrap and bagging), or an interval for $w$ without saying how it becomes one for the prediction.",
"habit": "example",
"zh": "两种不同方法：高斯噪声的预测方差；bootstrap/集成/分位数/共形。"
},
{
"id": "O-T07-1b",
"lec": "L02",
"lecs": [
"L02"
],
"type": "outline",
"level": 0,
"q": "Cauchy regression minimises $\\sum_i\\mathcal L(\\delta_i)$ with $\\mathcal L(\\delta)=\\ln(1+\\delta^2)$. Compute and draw the derivative of $\\mathcal L$ (accurate near the origin and at the asymptotes).",
"src": "exams/TUT_MLP_07.md#1-regression",
"task": "Give the formula, then describe the sketch: symmetry, slope at 0, extrema, asymptote.",
"key": [
{
"t": "$\\psi(\\delta)=\\frac{2\\delta}{1+\\delta^2}$",
"p": 1
},
{
"t": "Odd; slope $2$ at 0 (like $L_2$); max $1$ at $\\delta=1$, min $-1$ at $-1$; decays like $2/\\delta$ to asymptote $0$, no crossing: redescending",
"p": 1
}
],
"points": 2,
"pattern": "P1",
"trap": "Drawing a bounded but not redescending curve (that is Huber), or forgetting the factor 2.",
"habit": "precise",
"zh": "$\\psi=2\\delta/(1+\\delta^2)$：原点斜率 2，$\\pm1$ 处峰值 $\\pm1$，远处趋于 0。"
},
{
"id": "O-T07-1c",
"lec": "L02",
"lecs": [
"L02",
"L04"
],
"type": "outline",
"level": 0,
"q": "Argue whether Cauchy regression, with $\\mathcal L(\\delta)=\\ln(1+\\delta^2)$, is a convex optimisation problem.",
"src": "exams/TUT_MLP_07.md#1-regression",
"task": "Say yes/no and give the decisive argument.",
"key": [
{
"t": "Not convex: $\\mathcal L''=\\frac{2(1-\\delta^2)}{(1+\\delta^2)^2}<0$ for $|\\delta|>1$ (derivative decreases); data $\\pm3$, one parameter: two local minima",
"p": 1
}
],
"points": 1,
"pattern": "P2",
"trap": "Blaming a nonlinear model: the loss itself is non-convex even for a linear model; or \"ln is concave\": it is convex for $|\\delta|<1$.",
"habit": "mechanism",
"zh": "二阶导在 $|\\delta|>1$ 为负 ⇒ 非凸；稳健性（redescending）必然伴随非凸。"
},
{
"id": "O-T07-1d",
"lec": "L11",
"lecs": [
"L11",
"L04"
],
"type": "outline",
"level": 0,
"q": "Can standard linear regression be implemented with stochastic gradient descent? Can Cauchy regression? Why?",
"src": "exams/TUT_MLP_07.md#1-regression",
"task": "Answer for both and name the common reason and the caveat.",
"key": [
{
"t": "Standard: yes, objective is a sum over samples, minibatch gradient ($2\\delta_i\\tilde x_i$) is unbiased; convex ⇒ global optimum",
"p": 1
},
{
"t": "Cauchy: yes too, per-sample gradient $\\frac{2\\delta_i}{1+\\delta_i^2}\\tilde x_i$ smooth, bounded; caveat: non-convex ⇒ local min, initialisation",
"p": 1
}
],
"points": 2,
"pattern": "P2",
"trap": "\"SGD needs convexity\" or \"Cauchy is not differentiable\": both false.",
"habit": "both-directions",
"zh": "SGD 只需\"逐样本求和的可微目标\"；Cauchy 可用，但非凸，依赖初始化。"
},
{
"id": "O-T07-1e",
"lec": "L04",
"lecs": [
"L04"
],
"type": "outline",
"level": 0,
"q": "Linear regression with bias, $n=p+1$ training points in general position. Is there a unique global optimum? What can you say about the number of local minima? Justify.",
"src": "exams/TUT_MLP_07.md#1-regression",
"task": "Answer both questions with the counting argument.",
"key": [
{
"t": "$p+1$ parameters $(w,b)$ = $n$; $\\tilde x_i$ independent, $A$ invertible, $\\theta^*=A^{-1}y$ interpolates, loss $0$ ⇒ unique global optimum",
"p": 1
},
{
"t": "Loss is a strictly convex quadratic (Hessian $2A^TA\\succ0$) ⇒ exactly one local minimum, the global one",
"p": 1
}
],
"points": 2,
"pattern": "P12",
"trap": "Forgetting the bias in the parameter count ($p$ instead of $p+1$): then solutions would not match.",
"habit": "both-directions",
"zh": "$n=p+1$ 时精确插值，唯一全局最优；严格凸 ⇒ 仅一个局部极小。"
},
{
"id": "O-T07-1f",
"lec": "L04",
"lecs": [
"L04",
"L02"
],
"type": "outline",
"level": 0,
"q": "Same setting ($n=p+1$ points in general position, linear model with bias), but with the Cauchy loss $\\ln(1+\\delta^2)$ instead of the squared loss. Unique global optimum? Number of local minima? Why?",
"src": "exams/TUT_MLP_07.md#1-regression",
"task": "Answer both questions and explain why non-convexity does not matter here.",
"key": [
{
"t": "Same $\\theta^*=A^{-1}y$ is the unique global minimum: loss $\\ge0$, equal $0$ only if all $\\delta_i=0$, and $A$ is invertible",
"p": 1
},
{
"t": "One local min despite non-convexity: $\\delta=A\\theta-y$ affine bijection, $J=\\sum\\ln(1+\\delta_i^2)$ separable, only stationary point $\\delta=0$",
"p": 1
}
],
"points": 2,
"pattern": "P12",
"trap": "\"Non-convex ⇒ several local minima\": wrong here, that happens only for $n>p+1$.",
"habit": "mechanism",
"zh": "换成残差坐标（仿射双射）后各项可分，唯一驻点在 $\\delta=0$。"
},
{
"id": "O-T09-2a",
"lec": "L19",
"lecs": [
"L19",
"L18"
],
"type": "outline",
"level": 0,
"q": "DeepSeekMoE: $h_t'=u_t+\\sum_{i=1}^{N_s}\\mathrm{FFN}^{(s)}_i(u_t)+\\sum_{i=1}^{N_r}g_{i,t}\\mathrm{FFN}^{(r)}_i(u_t)$, gates $g_{i,t}=s_{i,t}$ if in Top-$K_r$ else $0$, $s_{i,t}=\\mathrm{softmax}_i(u_t^Te_i)$. Sketch the MoE with boxes, following the paths of $u_t$.",
"src": "exams/TUT_MLP_09.md#2-mixture-of-experts-and-backprop · exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#2-mixture-of-experts-and-backpropagation",
"task": "Describe the diagram: boxes, arrows, gates, sum.",
"key": [
{
"t": "Residual path $u_t\\to+$ drawn",
"p": 1
},
{
"t": "Shared FFNs go into the sum ungated; routed FFNs are multiplied (× node) by their gates before the sum",
"p": 1
},
{
"t": "Router (softmax with centroids $e_i$, Top-$K_r$) fed by $u_t$ produces the gates; one sum node gives $h_t'$, boxes labelled",
"p": 1
}
],
"points": 3,
"pattern": "P1",
"trap": "Drawing the gate as an input to the FFN instead of a product at its output, or forgetting the residual.",
"habit": "precise",
"zh": "画：残差、共享专家直接相加、路由器给出门控，路由专家输出乘门控再求和。"
},
{
"id": "O-T09-2b",
"lec": "L19",
"lecs": [
"L19",
"L12"
],
"type": "outline",
"level": 0,
"q": "In the MoE of $h_t'=u_t+\\sum\\mathrm{FFN}^{(s)}_i(u_t)+\\sum g_{i,t}\\mathrm{FFN}^{(r)}_i(u_t)$ with Top-$K_r$ gates $g=\\mathrm{softmax}(u_t^Te_i)$: for one token, do all shared FFNs get gradient? All routed FFNs? Does the centroid $e_j$ of a non-selected routed expert get a gradient?",
"src": "exams/TUT_MLP_09.md#2-mixture-of-experts-and-backprop · exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#2-mixture-of-experts-and-backpropagation",
"task": "Answer the three questions using the sum and product node rules.",
"key": [
{
"t": "Shared: all, the sum node passes $\\bar h_t'$ unchanged to every summand",
"p": 1
},
{
"t": "Routed: only the Top-$K_r$; for the others $g=0$ at the product node, message $\\bar h_t'g=0$",
"p": 1
},
{
"t": "Non-selected $e_j$: yes, via softmax normaliser ($\\partial s_i/\\partial e_j=-s_is_ju_t$), not via the selection (Top-$k$ is piecewise constant)",
"p": 1
}
],
"points": 3,
"pattern": "P2",
"trap": "\"Non-selected centroids get no gradient\", or \"all experts get gradient because of the softmax\": the product with $g=0$ blocks it.",
"habit": "mechanism",
"zh": "共享专家全有梯度；未选路由专家无；未选专家的质心因 softmax 分母仍有梯度。"
},
{
"id": "O-T09-2c",
"lec": "L19",
"lecs": [
"L19",
"L12"
],
"type": "outline",
"level": 0,
"q": "In the Top-$K_r$ MoE gate $g_{i,t}=s_{i,t}$ if $s_{i,t}\\in\\mathrm{Top}K_r$ else $0$, suggest a drop-in replacement that gives gradient flow through all FFNs. What does it cost at inference?",
"src": "exams/TUT_MLP_09.md#2-mixture-of-experts-and-backprop · exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#2-mixture-of-experts-and-backpropagation",
"task": "Write the replacement and the cost.",
"key": [
{
"t": "Dense (soft) gating: $g_{i,t}=s_{i,t}$ for all $i=1,\\dots,N_r$, no Top-$k$; every product node passes $\\bar h_t'\\,s_{i,t}>0$",
"p": 1
},
{
"t": "Cost: all $N_r$ routed experts are evaluated per token, FLOPs and weight loads up by $N_r/K_r$; sparsity, the point of MoE, is lost",
"p": 1
}
],
"points": 2,
"pattern": "P11",
"trap": "Proposing sigmoid gates or noisy Top-$k$: still truncated, so unselected experts get no gradient.",
"habit": "goal",
"zh": "用稠密门控 $g_i=s_i$（去掉 Top-k）；代价是推理时所有专家都要算，慢 $N_r/K_r$ 倍。"
},
{
"id": "O-F23-1a",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "outline",
"level": 0,
"q": "Name techniques from the lecture for each task: classification (3), regression (3), density estimation (2), clustering (2), dimension reduction (3).",
"src": "exams/EXAM_22-23w_MLPh_Hamprecht.md#1-tools-of-the-trade-9-points · exams/EXAM_19-20w_ML_Hamprecht.md#1-examples-11-points",
"task": "Name the methods for each of the five tasks; no explanations needed.",
"key": [
{
"t": "classification, 3 of: QDA/LDA, trees/forests, logistic regression/softmax, k-NN, MLP/CNN",
"p": 1.5
},
{
"t": "regression, 3 of: OLS, ridge/lasso, GP regression, regression trees/forests, Nadaraya–Watson, NN",
"p": 1.5
},
{
"t": "density estimation, 2 of: histogram, KDE, Gaussian mixture (EM), flows, diffusion",
"p": 1
},
{
"t": "clustering, 2 of: k-means, mean shift, Gaussian mixture, multicut",
"p": 1
},
{
"t": "dimension reduction, 3 of: PCA, t-SNE, UMAP, autoencoder",
"p": 1.5
}
],
"points": 6.5,
"pattern": "P13",
"trap": "Giving a task (\"nonlinear regression\") or one method under two names; each correct method is worth only 0.5, so extras are wasted time.",
"habit": "precise",
"zh": "五类任务各举方法：分类、回归、密度估计、聚类、降维，每个方法 0.5 分"
},
{
"id": "O-F23-1b",
"lec": "SURVEY",
"lecs": [
"SURVEY"
],
"type": "outline",
"level": 0,
"q": "For classification, regression, density estimation, clustering and dimension reduction: is the task generally supervised or unsupervised?",
"src": "exams/EXAM_22-23w_MLPh_Hamprecht.md#1-tools-of-the-trade-9-points · exams/EXAM_19-20w_ML_Hamprecht.md#1-examples-11-points",
"task": "Give the label for each of the five tasks.",
"key": [
{
"t": "classification and regression: supervised (labels / targets given)",
"p": 1
},
{
"t": "density estimation, clustering, dimension reduction: unsupervised (only $x$)",
"p": 1.5
}
],
"points": 2.5,
"pattern": "P13",
"trap": "Calling clustering supervised because $k$ is chosen; LDA as projection is the one supervised exception to mention.",
"habit": "precise",
"zh": "分类回归有监督；密度估计、聚类、降维无监督"
},
{
"id": "O-F23-2a",
"lec": "L07",
"lecs": [
"L07"
],
"type": "outline",
"level": 0,
"q": "Ten points in the $X_1$–$X_2$ plane. Triangles: (1.2,3.5), (2.7,8.7), (4.9,3.5), (5.6,1.6), (8.7,7.7). Crosses: (1.2,1.4), (2.2,5.8), (2.4,6.9), (2.5,2.7), (7.3,3.5). Design an axis-aligned classification tree that fits all points perfectly; draw the splits and the tree.",
"src": "exams/EXAM_22-23w_MLPh_Hamprecht.md#2-decision-trees-8-points · exams/EXAM_19-20w_ML_Hamprecht.md#2-trees-10-points",
"task": "Describe the sketch: the splits in order with thresholds, and the label of each leaf.",
"key": [
{
"t": "every leaf is pure: e.g. $X_1<1.7$ then $X_2<2.5$; $X_1<2.6$; $X_1<6.5$; $X_1<8$",
"p": 1.5
},
{
"t": "thresholds in the middle of the gaps, never through a point, drawn in the figure",
"p": 1
},
{
"t": "tree diagram with the decision at each node and the class label at each leaf",
"p": 0.5
}
],
"points": 3,
"pattern": "P1",
"trap": "A threshold exactly through a data point, or a leaf that stays impure.",
"habit": "precise",
"zh": "按 X1 排序后在间隙里切，5 刀 6 叶，叶子全纯"
},
{
"id": "O-F23-2bc",
"lec": "L07",
"lecs": [
"L07"
],
"type": "outline",
"level": 0,
"q": "(b) At most how many regions can a decision tree with $k$ internal nodes induce? Does this change with the tree topology? (c) A decision DAG with one root has layers of 1, 2, 2 internal nodes (k=5), every node linked to both nodes of the next layer, then 4 leaves. At most how many regions? Many features available.",
"src": "exams/EXAM_22-23w_MLPh_Hamprecht.md#2-decision-trees-8-points",
"task": "Give both numbers and the one-line argument for each.",
"key": [
{
"t": "tree: each split adds exactly one region, so at most $k+1$ regions",
"p": 1
},
{
"t": "independent of topology: balanced or chain both have $k+1$ leaves",
"p": 1
},
{
"t": "DAG: a point follows one root-to-leaf path, so count paths: $2\\cdot2\\cdot2=8$ cells",
"p": 1
},
{
"t": "distinct features per node make all 8 non-empty: 8 > $k+1=6$",
"p": 1
}
],
"points": 4,
"pattern": "P12",
"trap": "Answering $2^k$ or $2k+1$ for the tree, or counting 4 leaves instead of 8 paths for the DAG.",
"habit": "mechanism",
"zh": "树 k+1 个区域与拓扑无关；DAG 按路径数 2·2·2=8"
},
{
"id": "O-F23-2d",
"lec": "L07",
"lecs": [
"L07"
],
"type": "outline",
"level": 0,
"q": "What added complication arises when training decision DAGs rather than decision trees?",
"src": "exams/EXAM_22-23w_MLPh_Hamprecht.md#2-decision-trees-8-points",
"task": "Say the complication in one or two sentences.",
"key": [
{
"t": "a DAG node receives data from several parents, so nodes are coupled; the routing of branches is itself a discrete choice, no greedy top-down CART",
"p": 1
}
],
"points": 1,
"pattern": "P10",
"trap": "Saying DAGs are harder just because they are deeper.",
"habit": "mechanism",
"zh": "DAG 节点共享多个父节点的数据，不能贪心逐层独立优化，还要学连接"
},
{
"id": "O-F23-3",
"lec": "L09",
"lecs": [
"L09"
],
"type": "outline",
"level": 0,
"q": "The softmax is the entropy-regularized solution of a particular linear program. Write down this linear program.",
"src": "exams/EXAM_22-23w_MLPh_Hamprecht.md#3-regularized-linear-programs-2-points",
"task": "Write the LP (objective and constraints), and say what the entropy term does.",
"key": [
{
"t": "objective: $\\max_z\\, s^Tz$ with scores $s\\in\\mathbb R^K$",
"p": 1
},
{
"t": "constraints: $z_k\\ge0$, $\\mathbf 1^Tz=1$ (simplex); the LP alone gives argmax, adding $\\frac1\\beta H(z)$ gives softmax",
"p": 1
}
],
"points": 2,
"pattern": "P4",
"trap": "Forgetting $\\mathbf 1^Tz=1$ or $z\\ge0$ (LP unbounded), or writing the entropy-regularized objective as the LP itself.",
"habit": "both-directions",
"zh": "max s^T z，约束 z≥0、Σz=1；加熵项得 softmax，不加得 argmax"
},
{
"id": "O-F23-4ab",
"lec": "L01",
"lecs": [
"L01"
],
"type": "outline",
"level": 0,
"q": "$X$ is $p\\times n$ (n samples), a few entries are NaN at random. (a) What does numpy.matmul(X, X.T) return? (b) Geometrically, what is the set of points compatible with a sample with one missing value, and with two? How is it oriented?",
"src": "exams/EXAM_22-23w_MLPh_Hamprecht.md#4-imputation-12-points",
"task": "Say the result of (a) and describe both sets in (b).",
"key": [
{
"t": "(a) feature $j$ with one NaN makes row $j$ and column $j$ of the $p\\times p$ result NaN; with many NaNs practically all NaN",
"p": 1
},
{
"t": "(b) one missing value: a line parallel to that coordinate axis",
"p": 1
},
{
"t": "two missing values: a plane parallel to the coordinate plane of the two features, i.e. axis-aligned",
"p": 1
}
],
"points": 3,
"pattern": "P5",
"trap": "Saying only the one entry is NaN; or describing the set as a point or a general hyperplane.",
"habit": "precise",
"zh": "NaN 传播到整行整列；缺 1 个值是平行坐标轴的直线，缺 2 个是平行坐标面的平面"
},
{
"id": "O-F23-4c",
"lec": "L04",
"lecs": [
"L04"
],
"type": "outline",
"level": 0,
"q": "Imputation by the mean of other observations: should the mean for a NaN be taken along the row or the column of $X$ ($p$ features $\\times$ $n$ samples)? Argue and give the equation.",
"src": "exams/EXAM_22-23w_MLPh_Hamprecht.md#4-imputation-12-points",
"task": "Say row or column, why, and write the formula.",
"key": [
{
"t": "along the row: the other samples of the same feature; the column mixes different units and quantities",
"p": 1
},
{
"t": "$\\hat X_{ji}=\\frac1{n_j}\\sum_{k\\in O_j}X_{jk}$, mean over the observed entries of feature $j$",
"p": 1
}
],
"points": 2,
"pattern": "P10",
"trap": "Taking the column mean (average over different features).",
"habit": "mechanism",
"zh": "沿行（同一特征）取均值；列里是不同物理量"
},
{
"id": "O-F23-4d",
"lec": "L01",
"lecs": [
"L01"
],
"type": "outline",
"level": 0,
"q": "How would you estimate the scatter (covariance) matrix despite missing values, without imputation? Give precise formulae.",
"src": "exams/EXAM_22-23w_MLPh_Hamprecht.md#4-imputation-12-points",
"task": "Write the estimators for the mean and for the entries of the matrix.",
"key": [
{
"t": "feature mean over its observed entries: $\\hat\\mu_j=\\frac1{n_j}\\sum_{i\\in O_j}X_{ji}$",
"p": 0.5
},
{
"t": "pairwise: sum only over samples where both $j,l$ are observed, $i\\in O_{jl}$",
"p": 1
},
{
"t": "$\\hat S_{jl}=\\frac1{n_{jl}}\\sum_{i\\in O_{jl}}(X_{ji}-\\hat\\mu_j)(X_{li}-\\hat\\mu_l)$, normalised by the terms actually used",
"p": 0.5
}
],
"points": 2,
"pattern": "P3",
"trap": "Dividing by $n$ although only $n_{jl}$ terms were summed; note the result need not be positive semi-definite.",
"habit": "precise",
"zh": "成对删除：每个元素只用两特征都观测到的样本，除以实际项数"
},
{
"id": "O-F23-4e",
"lec": "L06",
"lecs": [
"L06"
],
"type": "outline",
"level": 0,
"q": "Data are Gaussian with estimated $\\mu,\\Sigma$. How do you get the distribution of a missing value, (i) if it is the only missing value of its sample, (ii) if it is one of several missing values of that sample?",
"src": "exams/EXAM_22-23w_MLPh_Hamprecht.md#4-imputation-12-points",
"task": "Write the conditional Gaussian and say what to condition on in each case.",
"key": [
{
"t": "$x_m|x_o\\sim\\mathcal N(\\mu_m+\\Sigma_{mo}\\Sigma_{oo}^{-1}(x_o-\\mu_o),\\ \\Sigma_{mm}-\\Sigma_{mo}\\Sigma_{oo}^{-1}\\Sigma_{om})$",
"p": 0.5
},
{
"t": "(i) condition on all other features; (ii) condition only on the observed ones, take the marginal entry of the conditional",
"p": 0.5
}
],
"points": 1,
"pattern": "P4",
"trap": "Conditioning on features that are themselves missing.",
"habit": "both-directions",
"zh": "高斯条件分布公式；只对已观测的特征取条件"
},
{
"id": "O-F23-4f",
"lec": "L04",
"lecs": [
"L04"
],
"type": "outline",
"level": 0,
"q": "Under which circumstances does imputation by linear regression differ substantially from mean imputation?",
"src": "exams/EXAM_22-23w_MLPh_Hamprecht.md#4-imputation-12-points",
"task": "Give the condition and the reason in one or two sentences.",
"key": [
{
"t": "when features are correlated: observed ones move the prediction away from the mean; if uncorrelated it collapses to the feature mean",
"p": 1
}
],
"points": 1,
"pattern": "P10",
"trap": "Saying \"for large datasets\" or \"for noisy data\" without referring to correlation.",
"habit": "both-directions",
"zh": "特征相关时差别大；不相关时回归退化为均值"
},
{
"id": "O-F23-4g",
"lec": "L04",
"lecs": [
"L04",
"L07"
],
"type": "outline",
"level": 0,
"q": "Describe how you would implement imputation by linear regression (i) with few missing values (many complete columns), (ii) with many missing values. On what data do you train and evaluate the linear models?",
"src": "exams/EXAM_22-23w_MLPh_Hamprecht.md#4-imputation-12-points",
"task": "Describe the training data and the evaluation protocol for both regimes.",
"key": [
{
"t": "few missing: train on the complete columns, one regression per missingness pattern",
"p": 0.5
},
{
"t": "many missing: train on pairwise-available data per target feature, or iterate (start from mean imputation, re-regress)",
"p": 0.5
},
{
"t": "evaluate by hiding observed entries, imputing them, and comparing with the true values (cross-validation), mean imputation as baseline",
"p": 1
}
],
"points": 2,
"pattern": "P11",
"trap": "Evaluating on entries that were used for training (leakage).",
"habit": "mechanism",
"zh": "少缺失用完整样本训练；多缺失用成对可用数据或迭代；藏起已观测值来评估"
},
{
"id": "O-F23-4h",
"lec": "L01",
"lecs": [
"L01"
],
"type": "outline",
"level": 0,
"q": "For imputation, is standard or orthogonal linear regression (minimising squared shortest distances) more appropriate? Argue.",
"src": "exams/EXAM_22-23w_MLPh_Hamprecht.md#4-imputation-12-points",
"task": "Choose one and give the reason tied to the loss.",
"key": [
{
"t": "standard: we need $\\mathbb E[x_j|x_o]$, the best prediction of the missing coordinate, and OLS minimises squared error in exactly that coordinate",
"p": 1
}
],
"points": 1,
"pattern": "P10",
"trap": "Arguing that orthogonal is more symmetric or elegant; it has a steeper slope than the conditional mean and overshoots.",
"habit": "goal",
"zh": "选标准回归：目标是给定其余坐标预测缺失坐标，OLS 正好最小化这个误差"
},
{
"id": "O-F23-5ab",
"lec": "L18",
"lecs": [
"L18"
],
"type": "outline",
"level": 0,
"q": "Query, key, value matrices $Q,K,V$ are all $p\\times n$ (columns are tokens). (a) Give the vectorised formula for scaled dot-product self-attention. (b) Is the softmax normalised over rows or columns of its argument? Explain why.",
"src": "exams/EXAM_22-23w_MLPh_Hamprecht.md#5-self-attention-4-points",
"task": "Write the formula, name the normalised axis, and give the reason.",
"key": [
{
"t": "$\\mathrm{Attn}=V\\,\\mathrm{softmax}(K^TQ/\\sqrt p)$, with the $1/\\sqrt p$ scaling",
"p": 1
},
{
"t": "softmax over each column: weights of query $i$ over all keys sum to 1",
"p": 0.5
},
{
"t": "reason: output $o_i=\\sum_jA_{ji}v_j$ must be a convex combination of the values",
"p": 0.5
}
],
"points": 2,
"pattern": "P4",
"trap": "Softmax over the wrong axis for the chosen layout; $K^TQ$ and $QK^T$ mixed up.",
"habit": "mechanism",
"zh": "V·softmax(KᵀQ/√p)，按列归一化：每个 query 对所有 key 的权重和为 1"
},
{
"id": "O-F23-5c",
"lec": "L18",
"lecs": [
"L18"
],
"type": "outline",
"level": 0,
"q": "Self-attention needs quadratic time and quadratic memory in the length $n$. Show how to compute it with quadratic time but only linear space.",
"src": "exams/EXAM_22-23w_MLPh_Hamprecht.md#5-self-attention-4-points",
"task": "Describe the procedure: what is looped over, what is kept, and the final formula.",
"key": [
{
"t": "process one query at a time and never store the $n\\times n$ matrix",
"p": 1
},
{
"t": "stream over keys with a running max $m$, normaliser $\\ell$ and weighted sum $a$ (online softmax), then $o_i=a/\\ell$",
"p": 0.5
},
{
"t": "time $O(n^2p)$ as before, extra space $O(p)$ per query, so linear in $n$",
"p": 0.5
}
],
"points": 2,
"pattern": "P11",
"trap": "Storing the whole attention matrix in row chunks, or forgetting the running-max rescaling in the streaming version.",
"habit": "mechanism",
"zh": "逐个 query 在线 softmax，不存 n×n 矩阵；时间 n²，空间线性"
},
{
"id": "O-F23-6",
"lec": "L10",
"lecs": [
"L10"
],
"type": "outline",
"level": 0,
"q": "A network $z_{l+1}=a(W_lz_l+b_l)$ with twice-differentiable activation $a$ has scalar input and output. Conditions: (i) all $W_l\\ge0$; (ii) all $b_l\\ge0$; (iii) $a$ convex; (iv) $a$ non-decreasing. Which minimal subset guarantees an input-convex network? Justify, with counterexamples.",
"src": "exams/EXAM_22-23w_MLPh_Hamprecht.md#6-input-convex-neural-networks-8-points",
"task": "State the subset, the induction step with the chain rule, and one counterexample per needed condition.",
"key": [
{
"t": "minimal set is (i), (iii), (iv); the sign of the biases (ii) is irrelevant",
"p": 1
},
{
"t": "induction over layers with $(a\\circ u)''=a''(u')^2+a'u''\\ge0$",
"p": 3
},
{
"t": "counterexamples: tanh breaks (iii); $a=t^2$ with a bias breaks (iv); $W=-1$ with softplus breaks (i)",
"p": 3
},
{
"t": "bias only translates the argument of $a$, which preserves convexity, so (ii) is not needed",
"p": 1
}
],
"points": 8,
"pattern": "P2",
"trap": "Naming (ii) as necessary, or dropping (iv) because \"convex $a$ is enough\": the term $a'u''$ has no sign without it.",
"habit": "both-directions",
"zh": "需要 W≥0、a 凸、a 单调不减；归纳 + 链式法则 a''u'²+a'u''；偏置无关"
},
{
"id": "O-F25-1a",
"lec": "L06",
"lecs": [
"L06"
],
"type": "outline",
"level": 0,
"q": "Give the formula for the class posterior in generative classification, with features $x$ and class label $y$.",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#1-generative-classification-and-the-outlier-class-7-points",
"task": "Write Bayes' formula and name every factor.",
"key": [
{
"t": "$P(y=k|x)=\\frac{p(x|k)P(k)}{\\sum_jp(x|j)P(j)}$: likelihood times prior over the evidence",
"p": 1
}
],
"points": 1,
"pattern": "P4",
"trap": "Writing it without the denominator, or swapping $x$ and $y$.",
"habit": "definition",
"zh": "后验 = 类条件密度 × 先验 / 证据"
},
{
"id": "O-F25-1bc",
"lec": "L06",
"lecs": [
"L06"
],
"type": "outline",
"level": 0,
"q": "Two classes have bell-shaped class-conditional densities $p(x|1)$ and $p(x|2)$ with priors. (b) Sketch the posteriors of the two classes. (c) Add a third, unnormalised, uniform class and sketch the posteriors of all three.",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#1-generative-classification-and-the-outlier-class-7-points",
"task": "Describe both sketches: axes, shapes, crossing points and tail behaviour.",
"key": [
{
"t": "(b) joint curves $p(x|k)P(k)$; posteriors are complementary sigmoids crossing at 0.5 where the joint curves are equal",
"p": 1
},
{
"t": "(b) in the tails they saturate at 0/1 even where there is no data",
"p": 1
},
{
"t": "(c) horizontal line at small constant height for the uniform class",
"p": 1
},
{
"t": "(c) in the tails the uniform class wins and tends to 1; classes 1, 2 fall back to 0; boundary 1/2 unchanged",
"p": 1
}
],
"points": 4,
"pattern": "P1",
"trap": "Drawing the uniform class as a bump, or leaving the tails of classes 1 and 2 at 1.",
"habit": "mechanism",
"zh": "两类后验是互补 sigmoid；加均匀类后尾部被均匀类吃掉"
},
{
"id": "O-F25-1d",
"lec": "L06",
"lecs": [
"L06"
],
"type": "outline",
"level": 0,
"q": "What is the purpose of adding an unnormalised uniform distribution as an extra class in generative classification of two classes?",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#1-generative-classification-and-the-outlier-class-7-points",
"task": "Say what goes wrong without it and what the extra class gives you.",
"key": [
{
"t": "with two classes the posteriors sum to 1, so a point far from all data is still assigned with confidence near 1 (overconfident)",
"p": 1
},
{
"t": "the uniform class has constant density, wins far away: outlier / reject / none-of-the-above class",
"p": 1
}
],
"points": 2,
"pattern": "P8",
"trap": "Answering \"to balance the classes\" or \"for more training data\".",
"habit": "goal",
"zh": "防止远离数据的点被过度自信地分到某一类；提供离群/拒绝类"
},
{
"id": "O-F25-2a",
"lec": "L06",
"lecs": [
"L06"
],
"type": "outline",
"level": 0,
"q": "Give the multivariate Gaussian density with covariance $\\Sigma$ including its normalisation constant. How do you estimate mean and covariance from $N$ training samples?",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#2-quadratic-discriminant-analysis-8-points",
"task": "Write the density and the two estimators.",
"key": [
{
"t": "$\\mathcal N(x|\\mu,\\Sigma)=\\frac1{(2\\pi)^{p/2}|\\Sigma|^{1/2}}\\exp\\!\\big(-\\frac12(x-\\mu)^T\\Sigma^{-1}(x-\\mu)\\big)$",
"p": 1
},
{
"t": "$\\hat\\mu=\\frac1N\\sum_ix_i$, $\\hat\\Sigma=\\frac1N\\sum_i(x_i-\\hat\\mu)(x_i-\\hat\\mu)^T$ (or $N-1$)",
"p": 1
}
],
"points": 2,
"pattern": "P4",
"trap": "Forgetting the determinant in the normalisation, or using the true instead of the estimated mean.",
"habit": "precise",
"zh": "高斯密度含 (2π)^{-p/2}|Σ|^{-1/2}；样本均值与样本协方差"
},
{
"id": "O-F25-2b",
"lec": "L06",
"lecs": [
"L06"
],
"type": "outline",
"level": 0,
"q": "Derive the decision boundary of QDA for two classes with Gaussian class models $\\mathcal N(\\mu_k,\\Sigma_k)$ and priors $P(k)$.",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#2-quadratic-discriminant-analysis-8-points",
"task": "Say where you start, what you expand, and what the final boundary looks like.",
"key": [
{
"t": "start from $P(1|x)=P(2|x)$, i.e. equal discriminants $\\delta_k=\\log p(x|k)+\\log P(k)$; the evidence cancels",
"p": 1
},
{
"t": "expand $(x-\\mu_k)^T\\Sigma_k^{-1}(x-\\mu_k)$ into quadratic, linear and constant terms",
"p": 1
},
{
"t": "result: $-\\frac12x^T(\\Sigma_1^{-1}-\\Sigma_2^{-1})x+(\\Sigma_1^{-1}\\mu_1-\\Sigma_2^{-1}\\mu_2)^Tx+c=0$ with $\\log|\\Sigma_k|$ and priors in $c$",
"p": 1
}
],
"points": 3,
"pattern": "P3",
"trap": "Dropping $\\log|\\Sigma_k|$ or the priors, or calling the boundary linear in general (it is a quadric).",
"habit": "mechanism",
"zh": "令两类判别函数相等，展开二次型；一般是二次曲面"
},
{
"id": "O-F25-2cd",
"lec": "L06",
"lecs": [
"L06"
],
"type": "outline",
"level": 0,
"q": "(c) To which form does the QDA boundary specialise when both classes share the covariance $\\Sigma$? (d) Give the boundary for equal priors and $\\Sigma_1=\\Sigma_2=\\mathbb 1$, describe it geometrically and justify it.",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#2-quadratic-discriminant-analysis-8-points",
"task": "Name the form in (c); in (d) write the equation and describe the geometry with the reason.",
"key": [
{
"t": "(c) quadratic term and log-determinants cancel: a hyperplane (LDA), normal $\\Sigma^{-1}(\\mu_1-\\mu_2)$",
"p": 1
},
{
"t": "(d) $(\\mu_1-\\mu_2)^T\\big(x-\\frac{\\mu_1+\\mu_2}2\\big)=0$",
"p": 1
},
{
"t": "geometry: perpendicular bisector of $\\mu_1\\mu_2$, because $\\|x-\\mu_1\\|=\\|x-\\mu_2\\|$: nearest-mean classifier",
"p": 1
}
],
"points": 3,
"pattern": "P9",
"trap": "Saying \"a line\" in $p>2$, or a boundary through the origin or through $\\mu_1$.",
"habit": "mechanism",
"zh": "同协方差退化为超平面(LDA)；单位协方差等先验是两均值的垂直平分面"
},
{
"id": "O-F25-3ab",
"lec": "L15",
"lecs": [
"L15"
],
"type": "outline",
"level": 0,
"q": "Data have dimension $p>2$. A linear autoencoder has a linear encoder layer with 2 neurons and a linear decoder layer with $p$ neurons. (a) Sketch the network for $p=4$ and describe it by one linear-algebra formula. (b) Where can you read off the directions of the two axes spanning the projection plane?",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#3-autoencoder-and-pca-8-points--sheet-7-exercise-3 · exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet07.md#1-autoencoders-and-pca",
"task": "Describe the sketch and the formula, then say where the axes sit.",
"key": [
{
"t": "sketch: 4 input nodes, 2 latent nodes, 4 output nodes, fully connected, no nonlinearity",
"p": 1
},
{
"t": "formula $\\hat x=D(Ex+b_E)+b_D$, so $\\hat X=DEX$ with $DE$ of rank at most 2",
"p": 1
},
{
"t": "the axes are the columns of the decoder matrix $D$: $\\hat x=z_1d_1+z_2d_2+b_D$",
"p": 1
}
],
"points": 3,
"pattern": "P1",
"trap": "Reading the axes off the encoder rows only; only the decoder columns are guaranteed to lie in the plane.",
"habit": "precise",
"zh": "4-2-4 全连接线性网络，x̂=D(Ex+b)；坐标轴在解码器矩阵的列"
},
{
"id": "O-F25-3c",
"lec": "L15",
"lecs": [
"L15"
],
"type": "outline",
"level": 0,
"q": "Standard autoencoders use the squared reconstruction error. Give its formula.",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#3-autoencoder-and-pca-8-points--sheet-7-exercise-3 · exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet07.md#1-autoencoders-and-pca",
"task": "Write the loss for $n$ samples.",
"key": [
{
"t": "$\\mathcal L=\\sum_{i=1}^n\\|x_i-\\hat x_i\\|_2^2=\\sum_i\\|x_i-D(Ex_i+b_E)-b_D\\|^2$",
"p": 1
}
],
"points": 1,
"pattern": "P4",
"trap": "Forgetting the sum over samples or the squared norm.",
"habit": "precise",
"zh": "平方重构误差 Σ‖x−x̂‖²"
},
{
"id": "O-F25-3d",
"lec": "L15",
"lecs": [
"L15",
"L01"
],
"type": "outline",
"level": 0,
"q": "The linear 2-neuron autoencoder has been trained successfully with squared reconstruction loss. Are the axes spanning its projection plane necessarily identical to the PCA axes?",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#3-autoencoder-and-pca-8-points--sheet-7-exercise-3 · exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet07.md#1-autoencoders-and-pca",
"task": "Answer yes or no, and say what is the same and what is not.",
"key": [
{
"t": "no: the plane is the PCA plane (Eckart–Young), $DE=U_2U_2^T$",
"p": 1
},
{
"t": "but $(D,E)\\to(DA,A^{-1}E)$ for any invertible $A$ leaves the loss unchanged: the axes are any basis of that plane, not orthonormal or ordered by variance",
"p": 1
}
],
"points": 2,
"pattern": "P2",
"trap": "Answering \"yes, it learns PCA\" and forgetting the non-uniqueness of the basis.",
"habit": "both-directions",
"zh": "子空间与 PCA 相同，但基不唯一（可乘可逆矩阵 A）"
},
{
"id": "O-F25-3e",
"lec": "L02",
"lecs": [
"L02"
],
"type": "outline",
"level": 0,
"q": "The data contain outliers and you want to robustify the search for a good subspace with the autoencoder. Which loss would you use, and why?",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#3-autoencoder-and-pca-8-points--sheet-7-exercise-3 · exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet07.md#1-autoencoders-and-pca",
"task": "Name a loss and give the influence argument.",
"key": [
{
"t": "a loss that grows slower than quadratically: unsquared norm $\\sum\\|r_i\\|$, Huber, or a redescending (Cauchy/Tukey) potential",
"p": 1
},
{
"t": "reason: for the squared loss the influence of a sample is linear in its residual; here it is bounded or vanishing",
"p": 1
}
],
"points": 2,
"pattern": "P11",
"trap": "Only naming a loss with no argument about the influence of outliers.",
"habit": "mechanism",
"zh": "用增长慢于平方的损失（L1、Huber、Cauchy），因为影响函数有界或衰减"
},
{
"id": "O-F25-4",
"lec": "L15",
"lecs": [
"L15"
],
"type": "outline",
"level": 0,
"q": "A deep MLP autoencoder is trained with squared reconstruction error. The encoder is fixed; the decoder is trained from scratch. A set $S$ of training points all map to the same latent code $z$ and no other point does. Derive $D(E(x_i))$ for $i\\in S$ and interpret it geometrically.",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#4-optimal-decoder-for-a-shared-code-2-points--sheet-7-exercise-4 · exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet07.md#2-understanding-decoders",
"task": "Write the loss, the derivative step and the result with its meaning.",
"key": [
{
"t": "all $i\\in S$ share one output $c=D(z)$; the loss part is $\\sum_{i\\in S}\\|x_i-c\\|^2$, gradient zero gives $c=\\frac1{|S|}\\sum_{j\\in S}x_j$",
"p": 1
},
{
"t": "geometry: centroid (conditional mean $\\mathbb E[x|E(x)=z]$) of the points sharing the code; off the data manifold, so reconstructions blur",
"p": 1
}
],
"points": 2,
"pattern": "P3",
"trap": "Claiming the decoder returns one of the points of $S$ rather than their mean.",
"habit": "mechanism",
"zh": "解码输出 = 共享同一编码的那些点的质心（条件均值），所以会模糊"
},
{
"id": "O-F25-5a",
"lec": "L05",
"lecs": [
"L05"
],
"type": "outline",
"level": 0,
"q": "Inverse problem $y=Mx+n$ with $x\\in\\mathbb R^P$, $M\\in\\mathbb R^{Q\\times P}$, $y\\in\\mathbb R^Q$. Differentiate $\\|y-Mx\\|_2^2+\\lambda\\|x\\|_2^2$ with respect to $x$ and derive the regularised estimator. Check the dimension of every factor.",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#5-inverse-problems-and-regularized-estimators-6-points",
"task": "Give the gradient, the estimator, the dimension check, and why it is well defined for $Q<P$.",
"key": [
{
"t": "gradient $-2M^T(y-Mx)+2\\lambda x=0$",
"p": 1
},
{
"t": "$\\hat x=(M^TM+\\lambda\\mathbb 1_P)^{-1}M^Ty$",
"p": 1
},
{
"t": "dimensions: $M^TM$ is $P\\times P$, $M^Ty$ is $P\\times1$, so $\\hat x$ is $P\\times1$; unique even for $Q<P$ as $\\lambda>0$",
"p": 1
}
],
"points": 3,
"pattern": "P3",
"trap": "Writing $(MM^T+\\lambda)^{-1}M^T$ (wrong shape) or skipping the dimension check.",
"habit": "mechanism",
"zh": "令梯度为零得 (MᵀM+λI)⁻¹Mᵀy；λ>0 时 Q<P 也唯一"
},
{
"id": "O-F25-5b",
"lec": "L04",
"lecs": [
"L04"
],
"type": "outline",
"level": 0,
"q": "Given $Q$ equations and $P$ unknowns ($y=Mx$), how many equations $Q$ are needed for a unique solution?",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#5-inverse-problems-and-regularized-estimators-6-points",
"task": "Give the number and the rank argument.",
"key": [
{
"t": "$Q\\ge P$ with $\\mathrm{rank}\\,M=P$ (full column rank); for $Q<P$ the null space has dimension at least $P-Q$ and $x+v$ fits equally well",
"p": 1
}
],
"points": 1,
"pattern": "P5",
"trap": "Saying $Q=P$ always suffices; the equations must be linearly independent.",
"habit": "mechanism",
"zh": "需要 Q≥P 且列满秩；否则零空间里任意加"
},
{
"id": "O-F25-5c",
"lec": "L04",
"lecs": [
"L04"
],
"type": "outline",
"level": 0,
"q": "MRI subsampling by factor $R$ overlays $R$ shifted copies of the image: $[Az]_i=\\sum_{r=0}^{R-1}z_{i+rP/R}$, $1\\le i\\le P/R$, $z\\in\\mathbb R^P$. Give an explicit expression for $A$.",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#5-inverse-problems-and-regularized-estimators-6-points",
"task": "Describe the block structure and shape of $A$, and say what its rank means.",
"key": [
{
"t": "$A=[\\mathbb 1_{P/R}\\ \\cdots\\ \\mathbb 1_{P/R}]$: $R$ identity blocks side by side, shape $\\frac PR\\times P$",
"p": 1
},
{
"t": "entry $A_{ij}=1$ iff $j\\equiv i\\pmod{P/R}$; example $P=8,R=4$: $2\\times8$; rank $P/R<P$, so heavily under-determined",
"p": 1
}
],
"points": 2,
"pattern": "P4",
"trap": "Writing a diagonal or $P\\times P$ matrix.",
"habit": "example",
"zh": "A 是 R 个单位阵并排，形状 P/R×P；秩 P/R，欠定"
},
{
"id": "O-F25-6ab",
"lec": "L12",
"lecs": [
"L12"
],
"type": "outline",
"level": 0,
"q": "(a) Name two advantages of Adam over stochastic gradient descent. (b) Write the Adam equations and explain every symbol.",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#6-adam-and-rotation-equivariance-9-points",
"task": "Give two advantages with mechanism, then the update equations with the role of each symbol.",
"key": [
{
"t": "advantages: per-parameter adaptive step size from $\\sqrt{\\hat v}$; momentum averaging $m$ of noisy gradients",
"p": 1
},
{
"t": "$m_t=\\beta_1m_{t-1}+(1-\\beta_1)g_t$, $v_t=\\beta_2v_{t-1}+(1-\\beta_2)g_t\\odot g_t$",
"p": 1
},
{
"t": "bias correction $\\hat m=m/(1-\\beta_1^t)$, $\\hat v=v/(1-\\beta_2^t)$; $\\theta\\leftarrow\\theta-\\eta\\hat m/(\\sqrt{\\hat v}+\\epsilon)$, all elementwise",
"p": 1
}
],
"points": 3,
"pattern": "P13",
"trap": "Saying \"Adam converges faster\" without a mechanism, or \"no learning rate\".",
"habit": "definition",
"zh": "Adam：逐参数自适应步长+动量；m、v 滑动平均，偏差修正，逐元素更新"
},
{
"id": "O-F25-6c",
"lec": "L24",
"lecs": [
"L24"
],
"type": "outline",
"level": 0,
"q": "$E(\\bar r_1,\\dots,\\bar r_N)$ is the rotation-invariant potential energy of $N$ particles. Show how the gradient $\\nabla_{r_j}E$ transforms under $\\bar r_k'=R\\bar r_k$, $R^TR=\\mathbb 1$.",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#6-adam-and-rotation-equivariance-9-points",
"task": "Write the invariance statement, the chain-rule step and the result.",
"key": [
{
"t": "invariance $E(R\\bar r_1,\\dots,R\\bar r_N)=E(\\bar r_1,\\dots,\\bar r_N)$ for all rotations $R$",
"p": 1
},
{
"t": "chain rule gives $\\nabla_{r_j}E=R^T\\nabla_{r_j'}E'$, hence $\\nabla_{r_j'}E(\\bar r')=R\\,\\nabla_{r_j}E(\\bar r)$: the gradient rotates like a vector",
"p": 1
}
],
"points": 2,
"pattern": "P3",
"trap": "Using $R^T$ instead of $R$ in the result, or treating the energy as a vector (it is a scalar).",
"habit": "mechanism",
"zh": "E 旋转不变，链式法则得 ∇E(Rr)=R∇E(r)，梯度像向量一样转"
},
{
"id": "O-F25-6d",
"lec": "L12",
"lecs": [
"L12",
"L24"
],
"type": "outline",
"level": 0,
"q": "Which operations in Adam break rotation equivariance of the step, and why?",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#6-adam-and-rotation-equivariance-9-points",
"task": "Name the offending operations and the reason, with one example.",
"key": [
{
"t": "the elementwise operations $g\\odot g$, $\\sqrt{\\hat v}$ and the componentwise division break it; momentum and scalars are fine (linear in $g$)",
"p": 1
},
{
"t": "reason: a diagonal preconditioner in fixed axes does not commute with rotation (first step $-\\eta\\,\\mathrm{sign}(g)$: length $\\eta$ vs $\\sqrt2\\eta$ at 45°)",
"p": 1
}
],
"points": 2,
"pattern": "P6",
"trap": "Blaming momentum or the learning rate.",
"habit": "mechanism",
"zh": "逐元素平方、开方、除法破坏旋转等变（对角预条件依赖坐标轴）"
},
{
"id": "O-F25-6e",
"lec": "L12",
"lecs": [
"L12",
"L24"
],
"type": "outline",
"level": 0,
"q": "Suggest and explain a rotation-equivariant adaptation of Adam for particle positions $r_j\\in\\mathbb R^3$.",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#6-adam-and-rotation-equivariance-9-points",
"task": "Write the changed second-moment update and the argument for equivariance.",
"key": [
{
"t": "replace the elementwise second moment by a scalar per particle: $v_{t,j}=\\beta_2v_{t-1,j}+(1-\\beta_2)\\|g_{t,j}\\|_2^2$",
"p": 1
},
{
"t": "step $\\eta\\,\\hat m_j/(\\sqrt{\\hat v_j}+\\epsilon)$: $\\|g\\|$ is rotation invariant, $\\hat m_j$ rotates like a vector, so the step is equivariant",
"p": 1
}
],
"points": 2,
"pattern": "P11",
"trap": "Normalising each component separately (still elementwise) or making the gradient invariant instead of the scaling.",
"habit": "mechanism",
"zh": "第二矩用旋转不变的标量 ‖g‖²，动量照常旋转，故步长等变"
},
{
"id": "O-S09-1a",
"lec": "L18",
"lecs": [
"L18",
"L19"
],
"type": "outline",
"level": 0,
"q": "Multi-head latent attention compresses with $z_t=Cx_t$ ($l<p$) and decompresses with $\\hat k_t=D^Kz_t$, $\\hat v_t=D^Vz_t$. Why did DeepSeek not instead use $\\hat k_t=W^KDz_t$, $\\hat v_t=W^VDz_t$ with the usual projections $W^K,W^V$ and one decoder $D$?",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#1-multi-head-latent-attention",
"task": "Give two reasons.",
"key": [
{
"t": "$W^KD$ is just one $p\\times l$ matrix: renaming $D^K=W^KD$ gives MLA again, so no extra expressiveness but more parameters and compute",
"p": 1
},
{
"t": "going through $\\hat x=Dz$ reconstructs the input, but only keys and values are needed; separate $D^K,D^V$ spend the $l$ dimensions where attention uses them",
"p": 1
}
],
"points": 2,
"pattern": "P10",
"trap": "Arguing that $W^KD$ is \"not invertible\" or \"needs $x_t$\".",
"habit": "mechanism",
"zh": "两个线性映射乘积还是一个线性映射，没有表达力增益；且重构 x 不是目标"
},
{
"id": "O-S09-1b",
"lec": "L18",
"lecs": [
"L18",
"L15"
],
"type": "outline",
"level": 0,
"q": "What training-time objective would find $C,D$ in $z_t=Cx_t$, $\\hat x_t=Dz_t$ with minimal loss of information?",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#1-multi-head-latent-attention",
"task": "Write the objective and name the solution.",
"key": [
{
"t": "$\\min_{C,D}\\sum_t\\|x_t-DCx_t\\|_2^2=\\|X-DCX\\|_F^2$: linear autoencoder, optimum is the PCA subspace",
"p": 1
}
],
"points": 1,
"pattern": "P4",
"trap": "Proposing a loss on $C$ alone or a cross-entropy loss.",
"habit": "precise",
"zh": "线性自编码器的平方重构误差，最优解是 PCA 子空间"
},
{
"id": "O-S09-1c",
"lec": "L18",
"lecs": [
"L18",
"L15"
],
"type": "outline",
"level": 0,
"q": "Is there an advantage in linearly projecting the latent $z_t$ back to the original dimension $p$ (other than compatibility with Llama)? Does $\\hat k_t$ hold more information than $z_t$?",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#1-multi-head-latent-attention",
"task": "Answer yes or no, with the reason and the only real advantage.",
"key": [
{
"t": "no: $\\hat k_t=D^Kz_t$ is a linear function of $z_t$, rank at most $l$, so no more information",
"p": 1
},
{
"t": "only advantage is bookkeeping (dimension of $q$); the same scores follow from projecting the query down, $(D^{KT}q)^Tz_t$",
"p": 1
}
],
"points": 2,
"pattern": "P2",
"trap": "\"More dimensions means more information\"; a linear lift cannot create information.",
"habit": "both-directions",
"zh": "不会：k̂ 是 z 的线性函数，信息不增加；唯一好处是维度对齐"
},
{
"id": "O-S09-2bcd",
"lec": "L12",
"lecs": [
"L12"
],
"type": "outline",
"level": 0,
"q": "In reverse-mode backpropagation on a computational graph: (b) give the adjoint at node $v_a$ with children $\\mathcal C(a)$; what message does a node send to its parents if it is (c) a sum $c+d$, (d) a product $c\\cdot d$?",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#2-mixture-of-experts-and-backpropagation",
"task": "Write the adjoint formula and the message of each node type.",
"key": [
{
"t": "$\\bar v_a=\\sum_{b\\in\\mathcal C(a)}\\bar v_b\\,\\partial v_b/\\partial v_a$",
"p": 1
},
{
"t": "sum: sends $\\bar v_a$ unchanged to both parents",
"p": 1
},
{
"t": "product: sends $\\bar v_a\\cdot d$ to $c$ and $\\bar v_a\\cdot c$ to $d$ (the other factor)",
"p": 1
}
],
"points": 3,
"pattern": "P4",
"trap": "Summing over parents, splitting the adjoint in halves, or sending the node's own value in the product rule.",
"habit": "precise",
"zh": "伴随量=Σ子节点伴随×偏导；加法复制，乘法乘以另一个因子"
},
{
"id": "O-S09-2g",
"lec": "L19",
"lecs": [
"L19"
],
"type": "outline",
"level": 0,
"q": "Suggest a regularisation side loss favouring balanced average scores $\\bar s_i=\\frac1n\\sum_ts_{i,t}$ across a large corpus. Justify your choice.",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#2-mixture-of-experts-and-backpropagation",
"task": "Write the loss and say why it is minimal at balance.",
"key": [
{
"t": "loss minimal at $\\bar s_i=1/N_r$: e.g. $\\alpha N_r\\sum_i\\bar s_i^2$ or KL to uniform $\\alpha\\sum_i\\bar s_i\\log\\bar s_i$",
"p": 1
},
{
"t": "justification: convex, unique minimum under $\\sum_i\\bar s_i=1$, differentiable; penalise the average, not each token, so routing stays sharp",
"p": 1
}
],
"points": 2,
"pattern": "P11",
"trap": "A per-token entropy bonus; it destroys specialisation.",
"habit": "goal",
"zh": "惩罚平均分数 s̄ 偏离均匀（Σs̄² 或 KL），不是逐 token 的熵"
},
{
"id": "O-S09-2h",
"lec": "L19",
"lecs": [
"L19"
],
"type": "outline",
"level": 0,
"q": "Suggest a regularisation side loss that balances the actual usage of experts across a large corpus under Top-$k$ routing, not just the scores.",
"src": "exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#2-mixture-of-experts-and-backpropagation",
"task": "Write the loss and explain how a gradient reaches the scores.",
"key": [
{
"t": "$\\mathcal L=\\alpha\\sum_if_i\\bar s_i$ with load $f_i$ = fraction of tokens routed to expert $i$, normalised so that balance gives 1",
"p": 1
},
{
"t": "$f_i$ is a count of indicators, not differentiable: treat it as a weight; gradient flows through $\\bar s_i$ and pushes down scores of over-used experts",
"p": 1
}
],
"points": 2,
"pattern": "P11",
"trap": "Putting the non-differentiable count in the loss without saying how the gradient flows.",
"habit": "mechanism",
"zh": "损失 Σ f_i·s̄_i：f_i 是 Top-k 实际负载（不可导，当权重），梯度经 s̄_i 压低过载专家"
},
{
"id": "O-F20-2b",
"lec": "L07",
"lecs": [
"L07"
],
"type": "outline",
"level": 0,
"q": "Describe how a single tree is generalised to a random forest, and how the forest predicts the class of a test point in a two-class problem.",
"src": "exams/EXAM_19-20w_ML_Hamprecht.md#2-trees-10-points",
"task": "Describe the training recipe and the prediction rule.",
"key": [
{
"t": "bootstrap sample (with replacement) for each of the $B$ trees",
"p": 1
},
{
"t": "grow a deep tree, at every split only a random subset of features is considered; this decorrelates the trees",
"p": 1
},
{
"t": "predict: drop $x$ down all trees and take the majority vote (or averaged leaf frequencies)",
"p": 1
}
],
"points": 3,
"pattern": "P13",
"trap": "Describing plain bagging and forgetting the random feature subset per split.",
"habit": "mechanism",
"zh": "自助采样 + 每次分裂随机特征子集 + 多数投票"
},
{
"id": "O-F20-2c",
"lec": "L07",
"lecs": [
"L07"
],
"type": "outline",
"level": 0,
"q": "Name two hyperparameters of the random forest and explain how cross-validation is used to choose them, i.e. how cross-validation works.",
"src": "exams/EXAM_19-20w_ML_Hamprecht.md#2-trees-10-points",
"task": "Name two and describe the full cross-validation procedure.",
"key": [
{
"t": "two of: features per split $m$, max depth / min leaf size, number of trees $B$",
"p": 1
},
{
"t": "split training data into $K$ folds; for each setting train on $K-1$ folds, validate on the remaining one",
"p": 1.5
},
{
"t": "average the $K$ errors and choose the setting with the smallest",
"p": 1
},
{
"t": "retrain on all training data with it; keep a separate test set untouched",
"p": 0.5
}
],
"points": 4,
"pattern": "P11",
"trap": "Choosing hyperparameters on the test set, or not retraining after cross-validation.",
"habit": "mechanism",
"zh": "K 折：K−1 折训练、1 折验证，取平均误差最小的设置，再用全部训练数据重训"
},
{
"id": "O-F20-3a",
"lec": "L06",
"lecs": [
"L06"
],
"type": "outline",
"level": 0,
"q": "Sketch the density of the Gaussian $\\mathcal N(\\mu,\\Sigma)$ with $\\mu=(-2,1)^T$ and $\\Sigma=\\begin{pmatrix}3&-1\\\\-1&1\\end{pmatrix}$.",
"src": "exams/EXAM_19-20w_ML_Hamprecht.md#3-quadratic-discriminant-analysis-9-points",
"task": "Describe the contour sketch: centre, elongation, tilt.",
"key": [
{
"t": "nested elliptical contours centred at $(-2,1)$",
"p": 0.5
},
{
"t": "wider in $X_1$ than in $X_2$ (variances 3 and 1)",
"p": 0.5
},
{
"t": "negative off-diagonal gives a negative tilt of the major axis (about 22° below the $X_1$ axis)",
"p": 1
}
],
"points": 2,
"pattern": "P1",
"trap": "A positive tilt (sign of off-diagonal ignored), or axes along the coordinate axes.",
"habit": "precise",
"zh": "以 (−2,1) 为中心的椭圆，X1 方向更宽，主轴向右下倾斜"
},
{
"id": "O-F20-3bc",
"lec": "L06",
"lecs": [
"L06"
],
"type": "outline",
"level": 0,
"q": "(b) Write the density of a $p$-dimensional multivariate normal (normalisation constant may be ignored). (c) Give the precise number of parameters to fit a two-class QDA in $p$ dimensions.",
"src": "exams/EXAM_19-20w_ML_Hamprecht.md#3-quadratic-discriminant-analysis-9-points",
"task": "Write the exponent and count the parameters.",
"key": [
{
"t": "$p(x)\\propto\\exp\\!\\big(-\\frac12(x-\\mu)^T\\Sigma^{-1}(x-\\mu)\\big)$",
"p": 1
},
{
"t": "means $2p$, two symmetric covariance matrices $2\\cdot\\frac{p(p+1)}2$, one class prior",
"p": 1
},
{
"t": "total $p^2+3p+1$ (or $p^2+3p$ with known priors; state the convention)",
"p": 1
}
],
"points": 3,
"pattern": "P4",
"trap": "Counting $p^2$ per covariance matrix instead of $p(p+1)/2$, or forgetting the prior.",
"habit": "precise",
"zh": "QDA 参数数 2p + p(p+1) + 1 = p²+3p+1"
},
{
"id": "O-F20-3d",
"lec": "L06",
"lecs": [
"L06"
],
"type": "outline",
"level": 0,
"q": "Two-class QDA with identical isotropic covariance $\\sigma^2\\mathbb 1$ and equal priors. Derive the resulting classifier and describe its decision rule in words.",
"src": "exams/EXAM_19-20w_ML_Hamprecht.md#3-quadratic-discriminant-analysis-9-points",
"task": "Say what cancels, write the linear rule and describe it in words.",
"key": [
{
"t": "start from discriminants $\\delta_k=\\log p(x|k)+\\log\\pi_k$",
"p": 1
},
{
"t": "log-determinants and priors are equal and drop out: $\\delta_k=-\\|x-\\mu_k\\|^2/2\\sigma^2+$const",
"p": 1
},
{
"t": "decide class 1 iff $(\\mu_1-\\mu_2)^T\\big(x-\\frac{\\mu_1+\\mu_2}2\\big)>0$, as $\\|x\\|^2$ cancels",
"p": 1
},
{
"t": "in words: nearest-mean classifier, boundary is the perpendicular bisector hyperplane of the means",
"p": 1
}
],
"points": 4,
"pattern": "P3",
"trap": "Stopping at $\\delta_1=\\delta_2$ without simplifying, or calling the boundary quadratic.",
"habit": "mechanism",
"zh": "方差项与先验消掉，变成最近均值分类，边界是均值连线的垂直平分面"
},
{
"id": "O-F20-4a",
"lec": "L04",
"lecs": [
"L04"
],
"type": "outline",
"level": 0,
"q": "Model $y_n=\\beta^T\\mathbf x_n+\\varepsilon_n$ with i.i.d. errors of mean zero and variance $\\sigma^2$. State the objective and re-derive the estimator $\\hat\\beta$.",
"src": "exams/EXAM_19-20w_ML_Hamprecht.md#4-linear-regression-9-points",
"task": "Write the objective, the gradient step and the estimator.",
"key": [
{
"t": "objective: residual sum of squares $\\sum_n(y_n-\\beta^T\\mathbf x_n)^2=\\|\\mathbf y-X^T\\beta\\|^2$",
"p": 0.5
},
{
"t": "gradient $-2X(\\mathbf y-X^T\\beta)=0$ gives the normal equations $XX^T\\beta=X\\mathbf y$",
"p": 1
},
{
"t": "$\\hat\\beta=(XX^T)^{-1}X\\mathbf y$ (columns of $X$ are samples)",
"p": 0.5
}
],
"points": 2,
"pattern": "P3",
"trap": "Only quoting the formula; \"re-derive\" asks for the gradient step. State the layout of $X$.",
"habit": "mechanism",
"zh": "最小化 RSS，梯度为零得正规方程，β̂=(XXᵀ)⁻¹Xy"
},
{
"id": "O-F20-4b",
"lec": "L04",
"lecs": [
"L04"
],
"type": "outline",
"level": 0,
"q": "Now the errors are Gaussian, $\\varepsilon_n\\sim\\mathcal N(0,\\sigma^2)$. Give $p(y_n)$ and the joint $p(\\mathbf y)$ and show that maximising the log-likelihood is equivalent to the least-squares objective.",
"src": "exams/EXAM_19-20w_ML_Hamprecht.md#4-linear-regression-9-points",
"task": "Write the distributions, the log-likelihood, and the equivalence argument.",
"key": [
{
"t": "$p(y_n)=\\mathcal N(\\beta^T\\mathbf x_n,\\sigma^2)$",
"p": 1
},
{
"t": "independence: joint is the product, $\\mathbf y\\sim\\mathcal N(X^T\\beta,\\sigma^2I)$",
"p": 1
},
{
"t": "$\\log p=-\\frac N2\\log(2\\pi\\sigma^2)-\\frac1{2\\sigma^2}\\mathrm{RSS}$; the first term and $\\sigma^2>0$ do not depend on $\\beta$, so argmax = argmin RSS",
"p": 1
}
],
"points": 3,
"pattern": "P4",
"trap": "Forgetting to say why the constant and $\\sigma^2$ drop out of the argmax.",
"habit": "mechanism",
"zh": "高斯噪声下对数似然 = −RSS/2σ² + 常数，所以最大似然等价最小二乘"
},
{
"id": "O-F20-4c",
"lec": "L04",
"lecs": [
"L04"
],
"type": "outline",
"level": 0,
"q": "Errors are correlated: $\\boldsymbol\\varepsilon\\sim\\mathcal N(0,\\boldsymbol\\Sigma)$ with $N\\times N$ covariance $\\boldsymbol\\Sigma$. Derive the optimiser $\\hat\\beta$ by maximising the log of $p(\\mathbf y)$.",
"src": "exams/EXAM_19-20w_ML_Hamprecht.md#4-linear-regression-9-points",
"task": "Write $p(\\mathbf y)$, the objective to minimise, the gradient and the estimator.",
"key": [
{
"t": "$\\mathbf y\\sim\\mathcal N(X^T\\beta,\\boldsymbol\\Sigma)$ and its log-likelihood",
"p": 1.5
},
{
"t": "maximise = minimise $(\\mathbf y-X^T\\beta)^T\\boldsymbol\\Sigma^{-1}(\\mathbf y-X^T\\beta)$; $\\log|\\boldsymbol\\Sigma|$ does not depend on $\\beta$",
"p": 1
},
{
"t": "gradient $-2X\\boldsymbol\\Sigma^{-1}(\\mathbf y-X^T\\beta)=0$ gives $\\hat\\beta=(X\\boldsymbol\\Sigma^{-1}X^T)^{-1}X\\boldsymbol\\Sigma^{-1}\\mathbf y$",
"p": 1.5
}
],
"points": 4,
"pattern": "P3",
"trap": "Writing $\\boldsymbol\\Sigma$ instead of $\\boldsymbol\\Sigma^{-1}$ in the estimator. Checks: $\\boldsymbol\\Sigma=\\sigma^2I$ gives OLS, diagonal gives weighted least squares.",
"habit": "mechanism",
"zh": "广义最小二乘 β̂=(XΣ⁻¹Xᵀ)⁻¹XΣ⁻¹y；Σ=σ²I 退化为 OLS"
},
{
"id": "O-F20-5a",
"lec": "L08",
"lecs": [
"L08"
],
"type": "outline",
"level": 0,
"q": "True or false about Gaussian processes: (1) the features always follow a normal distribution; (2) each individual observation $y$ is normal; (3) the observations are jointly normal; (4) the covariance function is always Gaussian shaped.",
"src": "exams/EXAM_19-20w_ML_Hamprecht.md#5-gaussian-processes-6-points",
"task": "Say true or false for each of the four statements.",
"key": [
{
"t": "(1) false: a GP is a distribution over functions, nothing is assumed about the inputs",
"p": 0.5
},
{
"t": "(2) true: every finite set of function values, in particular one, is Gaussian",
"p": 0.5
},
{
"t": "(3) true: that is the definition of a GP",
"p": 0.5
},
{
"t": "(4) false: any positive-definite kernel works (Matérn, periodic, linear, ...)",
"p": 0.5
}
],
"points": 2,
"pattern": "P2",
"trap": "Confusing \"Gaussian process\" with \"Gaussian kernel\" (4) or with Gaussian inputs (1).",
"habit": "definition",
"zh": "1 假、2 真、3 真、4 假（核不必是高斯形）"
},
{
"id": "O-F20-5b",
"lec": "L08",
"lecs": [
"L08"
],
"type": "outline",
"level": 0,
"q": "Fit a zero-mean GP with an RBF covariance (length scale about 0.7, prior variance 1) to three noise-free observations: $(1,0.8)$, $(1.5,-0.3)$, $(7,0.53)$. Draw several realisations, the conditional mean and variance, with a legend.",
"src": "exams/EXAM_19-20w_ML_Hamprecht.md#5-gaussian-processes-6-points",
"task": "Describe the sketch: axes, the mean curve, the variance band, the sample paths.",
"key": [
{
"t": "conditional mean passes through the data and relaxes back to the prior mean 0 about two length scales away",
"p": 1
},
{
"t": "variance band is zero width at the observations and grows to the prior width in the gaps; it depends only on the $x$ locations",
"p": 1
},
{
"t": "realisations all pass through the data, smooth on length scale $\\ell$, look like prior draws far away",
"p": 1
},
{
"t": "legend: data, conditional mean, mean $\\pm2$ sd, samples",
"p": 1
}
],
"points": 4,
"pattern": "P1",
"trap": "A mean that stays at the data level far from the data, or a variance band of constant width.",
"habit": "precise",
"zh": "均值穿过数据并回到 0；方差在数据处为 0；样本平滑且穿过数据"
},
{
"id": "O-F20-6",
"lec": "L06",
"lecs": [
"L06"
],
"type": "outline",
"level": 0,
"q": "Prior prevalence of a disease is 1 %. A test has sensitivity 90 % ($P(+|D)=0.9$) and gives a positive result for 5 % of healthy people. Compute the posterior probability of disease given a positive test.",
"src": "exams/EXAM_19-20w_ML_Hamprecht.md#6-probabilities-and-bayes-theorem-3-points",
"task": "Write Bayes' formula with the evidence term and give the number.",
"key": [
{
"t": "Bayes: $P(D|+)=\\frac{P(+|D)P(D)}{P(+|D)P(D)+P(+|\\bar D)P(\\bar D)}$",
"p": 1
},
{
"t": "evidence by total probability: $0.9\\cdot0.01+0.05\\cdot0.99=0.0585$",
"p": 1
},
{
"t": "$P(D|+)=0.009/0.0585=2/13\\approx0.15$",
"p": 1
}
],
"points": 3,
"pattern": "P4",
"trap": "Answering 0.9, i.e. confusing $P(+|D)$ with $P(D|+)$; base rate matters.",
"habit": "precise",
"zh": "后验 = 0.009/0.0585 ≈ 0.15，别把似然当后验"
},
{
"id": "O-F20-7a",
"lec": "L14",
"lecs": [
"L14"
],
"type": "outline",
"level": 0,
"q": "VGG16 with $3\\times3$ filters, bias terms included. Parameters mapping (1) the RGB input to layer 1 (64 channels), (2) layer 1 to layer 2 (64 to 64 channels), (3) layer 9 to layer 10 (512 to 512 channels), (4) layer 14 to layer 15 (dense $4096\\to4096$).",
"src": "exams/EXAM_19-20w_ML_Hamprecht.md#7-neural-networks-8-points",
"task": "State the counting formulas and the four numbers.",
"key": [
{
"t": "conv $3\\times3$: $C_{out}(9C_{in}+1)$; dense: $m(n+1)$; independent of image size",
"p": 1
},
{
"t": "(1) $64(27+1)=1792$; (2) $64(576+1)=36\\,928$",
"p": 1.5
},
{
"t": "(3) $512(4608+1)=2\\,359\\,808$; (4) $4096\\cdot4096+4096=16\\,781\\,312$",
"p": 1.5
}
],
"points": 4,
"pattern": "P5",
"trap": "Forgetting biases or the input channels, or using the spatial size in a conv count.",
"habit": "precise",
"zh": "卷积参数 C_out(9C_in+1)，全连接 m(n+1)，与图像大小无关"
},
{
"id": "O-F20-7b",
"lec": "L10",
"lecs": [
"L10",
"L09"
],
"type": "outline",
"level": 0,
"q": "$f(x,y,z)\\in\\{0,1\\}$ for binary inputs equals 1 iff exactly one input is 1. Design a multilayer perceptron with step activation ($\\mathrm{step}(t)=1$ for $t>0$) representing $f$.",
"src": "exams/EXAM_19-20w_ML_Hamprecht.md#7-neural-networks-8-points",
"task": "Say why one unit is not enough, then give weights and biases of the hidden and output units.",
"key": [
{
"t": "one unit cannot do it: $f$ is not monotone in $s=x+y+z$ (not linearly separable), so a hidden layer is needed",
"p": 1
},
{
"t": "hidden units $h_1=\\mathrm{step}(s-0.5)$ (\"at least one\"), $h_2=\\mathrm{step}(s-1.5)$ (\"at least two\")",
"p": 2
},
{
"t": "output $\\mathrm{step}(h_1-h_2-0.5)$; verify with a table over $s=0,1,2,3$",
"p": 1
}
],
"points": 4,
"pattern": "P11",
"trap": "A single perceptron, or thresholds at integers with $\\mathrm{step}(0)=0$ (e.g. $\\mathrm{step}(s-1)$ misses $s=1$).",
"habit": "mechanism",
"zh": "隐层两个阶跃单元数\"至少1个/至少2个\"，输出 h1−h2−0.5"
},
{
"id": "O-F20-9",
"lec": "L16",
"lecs": [
"L16",
"L02"
],
"type": "outline",
"level": 0,
"q": "1-D data: 100 points at $x=0$, 100 points at $x=1$, plus one outlier $o\\ge0$. For $k$-means with $k=2$ give the optimal centres as a function of $o$.",
"src": "exams/EXAM_19-20w_ML_Hamprecht.md#9-k-means--6-points",
"task": "Say when the outlier joins which stack, when it gets its own centre, and the switch point.",
"key": [
{
"t": "qualitative: outlier joins the nearer stack; $o<\\frac12$: centres $(\\frac o{101},1)$; $\\frac12<o<o^*$: $(0,\\frac{100+o}{101})$",
"p": 2
},
{
"t": "large $o$: outlier joins stack at 1, cost $\\frac{100}{101}(o-1)^2$, versus own cluster with stacks merged, cost $200\\cdot\\frac14=50$",
"p": 1.5
},
{
"t": "switch at $o^*=1+\\sqrt{50.5}\\approx8.1$; beyond it centres $(\\frac12,o)$",
"p": 1.5
},
{
"t": "the jump at $o^*$: one outlier steals a centre and merges the stacks; squared loss is not robust, Lloyd can stay stuck",
"p": 1
}
],
"points": 6,
"pattern": "P8",
"trap": "Answering with the Lloyd fixed point $(0,\\frac{100+o}{101})$ for all $o$.",
"habit": "mechanism",
"zh": "离群点先并入近的堆；o>1+√50.5≈8.1 时独占一个中心，两堆合并"
}
];
window.LECTURES = [{"id": "SURVEY", "title": "Method survey 方法清单"}, {"id": "L01", "title": "PCA"}, {"id": "L02", "title": "Robust statistics, embeddings"}, {"id": "L03", "title": "Density estimation"}, {"id": "L04", "title": "Linear regression"}, {"id": "L05", "title": "Ridge, lasso, compressed sensing"}, {"id": "L06", "title": "Decision theory, QDA/LDA"}, {"id": "L07", "title": "Trees, forests, CV"}, {"id": "L08", "title": "Gaussian processes"}, {"id": "L09", "title": "Logistic regression, GLM"}, {"id": "L10", "title": "Multi-layer perceptrons"}, {"id": "L11", "title": "Training NNs I"}, {"id": "L12", "title": "SGD, Adam, backprop"}, {"id": "L13", "title": "Uncertainty, calibration"}, {"id": "L14", "title": "CNNs"}, {"id": "L15", "title": "Representation learning, autoencoders"}, {"id": "L16", "title": "Clustering"}, {"id": "L17", "title": "GNNs"}, {"id": "L18", "title": "Attention, transformers"}, {"id": "L19", "title": "LLMs"}, {"id": "L24", "title": "Equivariant networks"}];

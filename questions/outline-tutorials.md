### O-T01-1a | outline | L02 | 2P | P1
Q: The median minimises the $\ell_1$-loss $L(\mu)=\sum_i|x_i-\mu|$. Plot $L$ for $\mu\in[-1,7]$ with the three observations $x=\{2,1,6\}$ and state the slope everywhere.
TASK: Describe the sketch: segments, slopes, kinks, where the minimum is.
KEY:
- Slope $L'(\mu)=\#\{x_i<\mu\}-\#\{x_i>\mu\}$: $-3$ for $\mu<1$, $-1$ on $(1,2)$, $+1$ on $(2,6)$, $+3$ for $\mu>6$ [1]
- Piecewise linear, kinks exactly at the data $1,2,6$; minimum $L=5$ at $\mu=2$ (the median, $0\in[-1,1]$); $L(-1)=L(7)=12$ [1]
TRAP: Putting the minimum at the mean $\mu=3$, or drawing one slope $\pm1$ as for a single sample.
HABIT: precise
SRC: exams/TUT_MLP_01.md#1-estimators-of-location-and-spread
ZH: 斜率 = (左侧点数) − (右侧点数)，折点在数据处，最小值在中位数 2。

### O-T01-1b | outline | L02 | 1P | P2
Q: Is the $\ell_1$-loss $L(\mu)=\sum_i|x_i-\mu|$ convex in general? Why?
TASK: Say yes/no and give the one-line reason.
KEY:
- Convex: each $|x_i-\mu|$ is convex (absolute value of an affine map) and a sum of convex functions is convex; slope never decreases [1]
TRAP: Claiming strict convexity: for even $n$ the minimum is a whole interval between the two middle samples.
HABIT: mechanism
SRC: exams/TUT_MLP_01.md#1-estimators-of-location-and-spread
ZH: 凸：绝对值∘仿射是凸的，凸函数之和仍凸（非严格凸）。

### O-T01-1c | outline | L02,L13 | 2P | P11
Q: You want an estimator of the $p$-th percentile instead of the median. How do you modify the $\ell_1$-loss?
TASK: Write the modified loss, say why its minimiser is the percentile.
KEY:
- Tilted absolute (pinball) loss, $\tau=p/100$: $\rho_\tau(r)=\tau r$ for $r\ge0$, $(\tau-1)r$ for $r<0$, $r=x_i-\mu$ [1]
- Slope $(1-\tau)\#\{x_i<\mu\}-\tau\#\{x_i>\mu\}$ changes sign where fraction $\tau$ lies below $\mu$ ⇒ $\tau$-quantile; $\tau=\frac12$ is the median [1]
TRAP: Weights the wrong way round: samples above $\mu$ must pull with weight $\tau$, samples below with $1-\tau$.
HABIT: goal
SRC: exams/TUT_MLP_01.md#1-estimators-of-location-and-spread
ZH: 分位数损失（pinball）：上侧权重 $\tau$、下侧 $1-\tau$，最小化得 $\tau$-分位数。

### O-T01-2a | outline | L02 | 2P | P6
Q: Non-parametric UMAP as force-directed layout: $\mathcal E=\sum_{(i,j)\in E}\phi_\text{attr}(\|z_i-z_j\|^2)+\sum_{i<j}\phi_\text{rep}(\|z_i-z_j\|^2)$, $z_i\in\mathbb R^2$. Does $\mathcal E$ change under translation $z_i+z^*$, rotation/reflection $Rz_i$, scaling $sz_i$?
TASK: Answer for each of the three and give the reason.
KEY:
- $\mathcal E$ depends on the $z$ only through pairwise distances $\|z_i-z_j\|^2$ [1]
- Translation and orthogonal $R$ keep all distances ⇒ invariant; scaling gives $s^2\|z_i-z_j\|^2$ ⇒ changes, attraction/repulsion balance fixes the size [1]
TRAP: Saying scaling is also invariant: only scale-free potentials would allow that.
HABIT: both-directions
SRC: exams/TUT_MLP_01.md#2-nonlinear-dimension-reduction
ZH: 只依赖两两距离 ⇒ 平移、旋转、反射不变，缩放会改变；图的坐标轴没有意义。

### O-T01-2b | outline | L02,L01 | 2P | P11
Q: For the UMAP embedding $\{z_i\}\subset\mathbb R^2$ of data $x_i\in\mathbb R^p$, suggest an initialisation scheme for the $z_i$ and justify it.
TASK: Name the scheme and give the reason.
KEY:
- Initialise with the first two principal components (scaled small) or a spectral init (Laplacian eigenmaps of the kNN graph) [1]
- Reason: deterministic and already roughly right globally; the local non-convex optimisation cannot repair global structure, random init scatters it [1]
TRAP: Putting all points at one location: repulsion is singular and the configuration is a zero-gradient symmetric state.
HABIT: goal
SRC: exams/TUT_MLP_01.md#2-nonlinear-dimension-reduction
ZH: 用 PCA 或谱（Laplacian eigenmaps）初始化：确定性，且保留全局结构。

### O-T01-2c | outline | L02 | 1P | P5
Q: Non-parametric UMAP optimises $\mathcal E(\{z_i\})$ over embeddings $z_i\in\mathbb R^2$ of $N$ data points. Specify the optimisation variables and the dimensionality of the problem.
TASK: Say what is optimised and give the number.
KEY:
- Variables: the $N$ vectors $z_i\in\mathbb R^2$ ($x_i$, graph, potentials fixed) ⇒ $2N$ unknowns ($2N-3$ modulo rigid motions); non-convex [1]
TRAP: Counting the data dimension $p$: the $x_i$ are not variables here.
HABIT: precise
SRC: exams/TUT_MLP_01.md#2-nonlinear-dimension-reduction
ZH: 变量是 $N$ 个二维点 $z_i$，共 $2N$ 维，非凸。

### O-T01-2de | outline | L02 | 4P | P7
Q: UMAP uses the symmetrised $k$-nearest-neighbour graph of the data as attraction edges. What problems do you expect for $k=1$, and what for $k=N-1$?
TASK: Give the failure mode of each extreme, with its mechanism.
KEY:
- $k=1$: graph breaks into many tiny disconnected components (mutual-NN pairs, small trees) [1]
- No attraction between components, only repulsion ⇒ scatter of islands, clusters and global structure lost, noise-sensitive [1]
- $k=N-1$: complete graph, every pair attracts ⇒ neighbourhood information is gone, result is an uninformative blob [1]
- Also $O(N^2)$ attractive terms: expensive [1]
TRAP: Treating $k$ as a smoothing knob only: both extremes destroy the neighbourhood information.
HABIT: both-directions
SRC: exams/TUT_MLP_01.md#2-nonlinear-dimension-reduction
ZH: $k=1$ 图碎成孤岛；$k=N-1$ 全连接、邻域信息丢失成一团。

### O-T03-1a | outline | L06 | 1P | P4
Q: 1-D, two classes with equal priors, QDA model $p(x|C=k)=\mathcal N(x|\mu_k,\sigma_k^2)$, $\mu_1<\mu_2$. Give the posterior probability of class 2.
TASK: Write the formula, including the exponent $g(x)$.
KEY:
- Priors cancel: $P(2|x)=\frac1{1+e^{-g}}$, $g=\frac{(x-\mu_1)^2}{2\sigma_1^2}-\frac{(x-\mu_2)^2}{2\sigma_2^2}-\log\frac{\sigma_2}{\sigma_1}$ [1]
TRAP: Dropping the $\log(\sigma_2/\sigma_1)$ term: it vanishes only for equal variances.
HABIT: precise
SRC: exams/TUT_MLP_03.md#1-gaussian-discriminant-analysis
ZH: 后验 = sigmoid($g$)，$g$ 为两个高斯对数密度之差。

### O-T03-1b | outline | L06 | 2P | P3
Q: Same QDA model, equal priors, 0–1 loss, and now $\sigma_1^2=\sigma_2^2=\sigma^2$. Derive the decision threshold.
TASK: Derive it in two steps, say which side is which class.
KEY:
- Decide 2 iff $g>0$; equal $\sigma$: log term and quadratic terms cancel, $g=\frac{(\mu_2-\mu_1)(2x-\mu_1-\mu_2)}{2\sigma^2}$ linear [1]
- Single threshold $x^*=\frac{\mu_1+\mu_2}2$: class 1 to the left, class 2 to the right [1]
TRAP: Forgetting that unequal priors shift it by $\frac{\sigma^2}{\mu_2-\mu_1}\log\frac{P(1)}{P(2)}$.
HABIT: mechanism
SRC: exams/TUT_MLP_03.md#1-gaussian-discriminant-analysis
ZH: 二次项相消 ⇒ 线性；阈值在两均值中点。

### O-T03-1c | outline | L06 | 2P | P12
Q: Same QDA model, equal priors, 0–1 loss, but $\sigma_1^2\neq\sigma_2^2$. How many decision thresholds do you expect, and where does each class win?
TASK: Give the number with the argument, then the picture.
KEY:
- $g$ is quadratic (coefficient of $x^2$: $\frac1{2\sigma_1^2}-\frac1{2\sigma_2^2}\neq0$) ⇒ at most two roots [1]
- Exactly two: narrow class wins in an interval around its mean (higher peak), wide class wins on both tails (slower decay) [1]
TRAP: Answering "one threshold" by analogy with LDA; with unequal priors there can even be none.
HABIT: both-directions
SRC: exams/TUT_MLP_03.md#1-gaussian-discriminant-analysis
ZH: 方差不同 ⇒ 二次 ⇒ 两个阈值；窄的类赢中间，宽的类赢两侧尾部。

### O-T03-1d | outline | L06,L02 | 3P | P8
Q: Equal numbers of samples per class, estimates $\hat\mu_1<\hat\mu_2$, $\hat\sigma_1^2=\hat\sigma_2^2$. One class-2 sample is moved to $+\infty$ and $\hat\mu_2,\hat\sigma_2^2$ are re-estimated. Where do the boundaries lie relative to $\hat\mu_1$? Is QDA still appropriate?
TASK: Describe what happens to the estimates and boundaries, then judge QDA.
KEY:
- Outlier at $a$: $\hat\mu_2\sim a/n_2$ (linear), $\hat\sigma_2^2\sim a^2/n_2$ (quadratic) ⇒ class-2 density flat and wide [1]
- Two thresholds ≈ $\hat\mu_1\pm\hat\sigma_1\sqrt{2\log(\hat\sigma_2/\hat\sigma_1)}$: class 1 only in that window, class 2 elsewhere (also left) [1]
- QDA not appropriate: sample mean/variance have breakdown point 0, class 2 no longer Gaussian; use robust estimates (median, MAD) or a $t$ model [1]
TRAP: Saying the boundary just follows $\hat\mu_2$ to the right: the left tail also becomes class 2.
HABIT: mechanism
SRC: exams/TUT_MLP_03.md#1-gaussian-discriminant-analysis
ZH: 一个离群点让 $\hat\sigma_2$ 爆炸，边界在 $\hat\mu_1$ 两侧；MLE 无稳健性，应换稳健估计。

### O-T05-1ab | outline | L10,L02 | 3P | P5
Q: Parametric UMAP uses the same loss as UMAP but $z_i=f(x_i;\theta)$ with an MLP $f$, data $x_i\in\mathbb R^p$, embedding in $\mathbb R^2$. What are the optimisation variables and the dimensionality, and how many input and output neurons does $f$ have?
TASK: Name the variables, the dimension count and the neuron counts.
KEY:
- Variables: the network parameters $\theta$ (all weights and biases); $z_i$ is computed, the $x_i$, graph and potentials are fixed [1]
- Dimension = number of weights + biases $\sum_l(n_{l+1}n_l+n_{l+1})$, independent of $N$ (not $2N$) [1]
- $p$ input neurons, $2$ output neurons [1]
TRAP: Still counting $2N$ embedding coordinates: in the parametric version they are not free.
HABIT: precise
SRC: exams/TUT_MLP_05.md#1-nonlinear-dimension-reduction
ZH: 变量是网络参数 $\theta$，维数与 $N$ 无关；输入 $p$、输出 2。

### O-T05-1c | outline | L10 | 2P | P10
Q: For the MLP $f$ of parametric UMAP (output = 2-D embedding), argue which activation functions you use in the hidden layers and which in the last layer.
TASK: Name both choices with one reason each.
KEY:
- Hidden: nonlinear (ReLU, tanh, GELU); without it $f$ is linear in $x$ and collapses to a linear projection like PCA [1]
- Last layer: identity; coordinates are unbounded, repulsion must push clusters far apart; sigmoid/tanh box, ReLU clips, softmax is meaningless [1]
TRAP: Putting a sigmoid or ReLU on the output: squeezes or clips the embedding.
HABIT: mechanism
SRC: exams/TUT_MLP_05.md#1-nonlinear-dimension-reduction
ZH: 隐层用非线性（否则退化为线性投影），输出层用恒等（坐标无界）。

### O-T05-1d | outline | L10,L02 | 2P | P10
Q: Give two advantages of parametric UMAP ($z_i=f(x_i;\theta)$, MLP $f$) over non-parametric UMAP (free $z_i$).
TASK: Name two distinct advantages, each with its reason.
KEY:
- Out-of-sample extension: a new point is embedded by one forward pass $f(x_\text{new};\theta)$; non-parametric must re-optimise [1]
- Another distinct one: $\dim\theta$ independent of $N$ (minibatch SGD, scalable), or smooth $f$ shares information and denoises [1]
TRAP: Naming two versions of the same advantage, or "it is more accurate": it is more constrained, not more accurate.
HABIT: example
SRC: exams/TUT_MLP_05.md#1-nonlinear-dimension-reduction
ZH: 优点：新点前向一次即可嵌入；参数量与 $N$ 无关、映射光滑。

### O-T05-1e | outline | L10,L02 | 2P | P7
Q: In what limit does parametric UMAP ($z_i=f(x_i;\theta)$, MLP $f$) converge to non-parametric UMAP (free $z_i$)?
TASK: State the limit and why the two problems coincide.
KEY:
- Unlimited capacity (very wide/deep net, universal approximation; $\dim\theta\gtrsim2N$) and perfect optimisation [1]
- Then $f$ can put each $x_i$ at any $z_i$: constraint $z_i=f(x_i;\theta)$ is vacuous, min over $\theta$ = min over free $z_i$ [1]
TRAP: Naming only "large network" and leaving out that the optimiser must also reach the optimum.
HABIT: both-directions
SRC: exams/TUT_MLP_05.md#1-nonlinear-dimension-reduction
ZH: 容量无限且优化到位 ⇒ 约束 $z_i=f(x_i)$ 不再起作用，等价于自由嵌入。

### O-T06-1ab | outline | L12 | 2P | P1
Q: Graph with $x=1$, $c=2$: $a=x^2$, $b=1+\ln x$, $u=a/b$, $v=u+c$, $w=u-c$, $y=vw$ (10 arrows). (a) Forward values of all nodes. (b) Numerical local derivative $\partial q/\partial p$ on every arrow $p\to q$.
TASK: Say the values and the ten local derivatives.
KEY:
- Forward pass in topological order: $a=1$, $b=1$, $u=1$, $v=3$, $w=-1$, $y=-3$ [1]
- Local: $x\to a$ 2; $x\to b$ 1; $a\to u$ 1; $b\to u$ $-1$; $u\to v,w$ 1; $c\to v$ 1; $c\to w$ $-1$; $v\to y$ $w=-1$; $w\to y$ $v=3$ [1]
TRAP: At the product node writing $\partial y/\partial v=v$ instead of the other factor $w$; losing the minus signs.
HABIT: precise
SRC: exams/TUT_MLP_06.md#1-automatic-differentiation-by-hand
ZH: 前向：1,1,1,3,−1,−3；乘法节点的局部导数是"另一个因子"。

### O-T06-1c | outline | L12 | 3P | P3
Q: Same graph ($a=x^2$, $b=1+\ln x$, $u=a/b$, $v=u+c$, $w=u-c$, $y=vw$; $x=1$, $c=2$; $y=-3$, local derivatives known). Reverse mode: start with $\bar y=1$, compute every adjoint, show contributions at fan-out nodes, give $\partial y/\partial x$, $\partial y/\partial c$.
TASK: Walk through the backward sweep with numbers.
KEY:
- Seed $\bar y=1$: $\bar v=w=-1$, $\bar w=v=3$ [1]
- Fan-out sums: $\bar u=-1+3=2$; $\bar c=(-1)\cdot1+3\cdot(-1)=-4$ [1]
- $\bar a=2$, $\bar b=-2$; $\bar x=2\cdot2+(-2)\cdot1=2$ ⇒ $\partial y/\partial x=2$, $\partial y/\partial c=-4$ [1]
TRAP: Taking only one path at a fan-out node ($\bar u=3$ or $-1$, $\bar x=4$), or the wrong sign of $\partial u/\partial b$.
HABIT: precise
SRC: exams/TUT_MLP_06.md#1-automatic-differentiation-by-hand
ZH: 反向模式沿出边求和：$\partial y/\partial x=2$，$\partial y/\partial c=-4$。

### O-T06-1d | outline | L12 | 3P | P3
Q: Same graph ($a=x^2$, $b=1+\ln x$, $u=a/b$, $v=u+c$, $w=u-c$, $y=vw$; $x=1$, $c=2$). Forward mode with seeds $(\dot x,\dot c)=(1,0)$ and $(0,1)$: tangent at every node, contributions shown at fan-in nodes. Compare with reverse mode.
TASK: State the rule, the two tangent sweeps and the comparison.
KEY:
- Rule $\dot q=\sum_{p\in\text{parents}}\frac{\partial q}{\partial p}\dot p$ in topological order, one sweep per seed [1]
- Seed $(1,0)$: $\dot a=2,\dot b=1,\dot u=2-1=1,\dot v=\dot w=1,\dot y=-1+3=2$. Seed $(0,1)$: $\dot u=0,\dot v=1,\dot w=-1,\dot y=-1-3=-4$ [1]
- Same $2$ and $-4$ as reverse mode; forward needs one sweep per input, reverse one per output ⇒ backprop for a scalar loss [1]
TRAP: Mixing the two seeds in one pass, or forgetting to carry $\dot c=0$ along.
HABIT: both-directions
SRC: exams/TUT_MLP_06.md#1-automatic-differentiation-by-hand
ZH: 前向模式沿入边求和，每个输入一次扫描；反向模式每个输出一次。

### O-T07-1a | outline | L13,L04 | 2P | P11
Q: Standard linear regression gives only a point estimate at test time. Describe two possibilities of obtaining an indication of the uncertainty of a prediction.
TASK: Name two genuinely different methods and say how each is computed.
KEY:
- Model-based: Gaussian noise, $\hat\sigma^2=\|r\|^2/(n-p)$, predictive variance $\hat\sigma^2(1+x_*^T(XX^T)^{-1}x_*)$ = noise + parameter uncertainty [1]
- Data-based and different: bootstrap/ensemble spread of predictions, or quantile regression (pinball, $\tau=0.05,0.95$), or conformal residual quantile [1]
TRAP: Two variants of the same idea (bootstrap and bagging), or an interval for $w$ without saying how it becomes one for the prediction.
HABIT: example
SRC: exams/TUT_MLP_07.md#1-regression
ZH: 两种不同方法：高斯噪声的预测方差；bootstrap/集成/分位数/共形。

### O-T07-1b | outline | L02 | 2P | P1
Q: Cauchy regression minimises $\sum_i\mathcal L(\delta_i)$ with $\mathcal L(\delta)=\ln(1+\delta^2)$. Compute and draw the derivative of $\mathcal L$ (accurate near the origin and at the asymptotes).
TASK: Give the formula, then describe the sketch: symmetry, slope at 0, extrema, asymptote.
KEY:
- $\psi(\delta)=\frac{2\delta}{1+\delta^2}$ [1]
- Odd; slope $2$ at 0 (like $L_2$); max $1$ at $\delta=1$, min $-1$ at $-1$; decays like $2/\delta$ to asymptote $0$, no crossing: redescending [1]
TRAP: Drawing a bounded but not redescending curve (that is Huber), or forgetting the factor 2.
HABIT: precise
SRC: exams/TUT_MLP_07.md#1-regression
ZH: $\psi=2\delta/(1+\delta^2)$：原点斜率 2，$\pm1$ 处峰值 $\pm1$，远处趋于 0。

### O-T07-1c | outline | L02,L04 | 1P | P2
Q: Argue whether Cauchy regression, with $\mathcal L(\delta)=\ln(1+\delta^2)$, is a convex optimisation problem.
TASK: Say yes/no and give the decisive argument.
KEY:
- Not convex: $\mathcal L''=\frac{2(1-\delta^2)}{(1+\delta^2)^2}<0$ for $|\delta|>1$ (derivative decreases); data $\pm3$, one parameter: two local minima [1]
TRAP: Blaming a nonlinear model: the loss itself is non-convex even for a linear model; or "ln is concave": it is convex for $|\delta|<1$.
HABIT: mechanism
SRC: exams/TUT_MLP_07.md#1-regression
ZH: 二阶导在 $|\delta|>1$ 为负 ⇒ 非凸；稳健性（redescending）必然伴随非凸。

### O-T07-1d | outline | L11,L04 | 2P | P2
Q: Can standard linear regression be implemented with stochastic gradient descent? Can Cauchy regression? Why?
TASK: Answer for both and name the common reason and the caveat.
KEY:
- Standard: yes, objective is a sum over samples, minibatch gradient ($2\delta_i\tilde x_i$) is unbiased; convex ⇒ global optimum [1]
- Cauchy: yes too, per-sample gradient $\frac{2\delta_i}{1+\delta_i^2}\tilde x_i$ smooth, bounded; caveat: non-convex ⇒ local min, initialisation [1]
TRAP: "SGD needs convexity" or "Cauchy is not differentiable": both false.
HABIT: both-directions
SRC: exams/TUT_MLP_07.md#1-regression
ZH: SGD 只需"逐样本求和的可微目标"；Cauchy 可用，但非凸，依赖初始化。

### O-T07-1e | outline | L04 | 2P | P12
Q: Linear regression with bias, $n=p+1$ training points in general position. Is there a unique global optimum? What can you say about the number of local minima? Justify.
TASK: Answer both questions with the counting argument.
KEY:
- $p+1$ parameters $(w,b)$ = $n$; $\tilde x_i$ independent, $A$ invertible, $\theta^*=A^{-1}y$ interpolates, loss $0$ ⇒ unique global optimum [1]
- Loss is a strictly convex quadratic (Hessian $2A^TA\succ0$) ⇒ exactly one local minimum, the global one [1]
TRAP: Forgetting the bias in the parameter count ($p$ instead of $p+1$): then solutions would not match.
HABIT: both-directions
SRC: exams/TUT_MLP_07.md#1-regression
ZH: $n=p+1$ 时精确插值，唯一全局最优；严格凸 ⇒ 仅一个局部极小。

### O-T07-1f | outline | L04,L02 | 2P | P12
Q: Same setting ($n=p+1$ points in general position, linear model with bias), but with the Cauchy loss $\ln(1+\delta^2)$ instead of the squared loss. Unique global optimum? Number of local minima? Why?
TASK: Answer both questions and explain why non-convexity does not matter here.
KEY:
- Same $\theta^*=A^{-1}y$ is the unique global minimum: loss $\ge0$, equal $0$ only if all $\delta_i=0$, and $A$ is invertible [1]
- One local min despite non-convexity: $\delta=A\theta-y$ affine bijection, $J=\sum\ln(1+\delta_i^2)$ separable, only stationary point $\delta=0$ [1]
TRAP: "Non-convex ⇒ several local minima": wrong here, that happens only for $n>p+1$.
HABIT: mechanism
SRC: exams/TUT_MLP_07.md#1-regression
ZH: 换成残差坐标（仿射双射）后各项可分，唯一驻点在 $\delta=0$。

### O-T09-2a | outline | L19,L18 | 3P | P1
Q: DeepSeekMoE: $h_t'=u_t+\sum_{i=1}^{N_s}\mathrm{FFN}^{(s)}_i(u_t)+\sum_{i=1}^{N_r}g_{i,t}\mathrm{FFN}^{(r)}_i(u_t)$, gates $g_{i,t}=s_{i,t}$ if in Top-$K_r$ else $0$, $s_{i,t}=\mathrm{softmax}_i(u_t^Te_i)$. Sketch the MoE with boxes, following the paths of $u_t$.
TASK: Describe the diagram: boxes, arrows, gates, sum.
KEY:
- Residual path $u_t\to+$ drawn [1]
- Shared FFNs go into the sum ungated; routed FFNs are multiplied (× node) by their gates before the sum [1]
- Router (softmax with centroids $e_i$, Top-$K_r$) fed by $u_t$ produces the gates; one sum node gives $h_t'$, boxes labelled [1]
TRAP: Drawing the gate as an input to the FFN instead of a product at its output, or forgetting the residual.
HABIT: precise
SRC: exams/TUT_MLP_09.md#2-mixture-of-experts-and-backprop · exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#2-mixture-of-experts-and-backpropagation
ZH: 画：残差、共享专家直接相加、路由器给出门控，路由专家输出乘门控再求和。

### O-T09-2b | outline | L19,L12 | 3P | P2
Q: In the MoE of $h_t'=u_t+\sum\mathrm{FFN}^{(s)}_i(u_t)+\sum g_{i,t}\mathrm{FFN}^{(r)}_i(u_t)$ with Top-$K_r$ gates $g=\mathrm{softmax}(u_t^Te_i)$: for one token, do all shared FFNs get gradient? All routed FFNs? Does the centroid $e_j$ of a non-selected routed expert get a gradient?
TASK: Answer the three questions using the sum and product node rules.
KEY:
- Shared: all, the sum node passes $\bar h_t'$ unchanged to every summand [1]
- Routed: only the Top-$K_r$; for the others $g=0$ at the product node, message $\bar h_t'g=0$ [1]
- Non-selected $e_j$: yes, via softmax normaliser ($\partial s_i/\partial e_j=-s_is_ju_t$), not via the selection (Top-$k$ is piecewise constant) [1]
TRAP: "Non-selected centroids get no gradient", or "all experts get gradient because of the softmax": the product with $g=0$ blocks it.
HABIT: mechanism
SRC: exams/TUT_MLP_09.md#2-mixture-of-experts-and-backprop · exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#2-mixture-of-experts-and-backpropagation
ZH: 共享专家全有梯度；未选路由专家无；未选专家的质心因 softmax 分母仍有梯度。

### O-T09-2c | outline | L19,L12 | 2P | P11
Q: In the Top-$K_r$ MoE gate $g_{i,t}=s_{i,t}$ if $s_{i,t}\in\mathrm{Top}K_r$ else $0$, suggest a drop-in replacement that gives gradient flow through all FFNs. What does it cost at inference?
TASK: Write the replacement and the cost.
KEY:
- Dense (soft) gating: $g_{i,t}=s_{i,t}$ for all $i=1,\dots,N_r$, no Top-$k$; every product node passes $\bar h_t'\,s_{i,t}>0$ [1]
- Cost: all $N_r$ routed experts are evaluated per token, FLOPs and weight loads up by $N_r/K_r$; sparsity, the point of MoE, is lost [1]
TRAP: Proposing sigmoid gates or noisy Top-$k$: still truncated, so unselected experts get no gradient.
HABIT: goal
SRC: exams/TUT_MLP_09.md#2-mixture-of-experts-and-backprop · exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#2-mixture-of-experts-and-backpropagation
ZH: 用稠密门控 $g_i=s_i$（去掉 Top-k）；代价是推理时所有专家都要算，慢 $N_r/K_r$ 倍。

# Outline cards from real Hamprecht finals (F20, F23, F25, S09)

### O-F23-1a | outline | SURVEY | 6.5P | P13
Q: Name techniques from the lecture for each task: classification (3), regression (3), density estimation (2), clustering (2), dimension reduction (3).
TASK: Name the methods for each of the five tasks; no explanations needed.
KEY:
- classification, 3 of: QDA/LDA, trees/forests, logistic regression/softmax, k-NN, MLP/CNN [1.5]
- regression, 3 of: OLS, ridge/lasso, GP regression, regression trees/forests, Nadaraya–Watson, NN [1.5]
- density estimation, 2 of: histogram, KDE, Gaussian mixture (EM), flows, diffusion [1]
- clustering, 2 of: k-means, mean shift, Gaussian mixture, multicut [1]
- dimension reduction, 3 of: PCA, t-SNE, UMAP, autoencoder [1.5]
TRAP: Giving a task ("nonlinear regression") or one method under two names; each correct method is worth only 0.5, so extras are wasted time.
HABIT: precise
SRC: exams/EXAM_22-23w_MLPh_Hamprecht.md#1-tools-of-the-trade-9-points · exams/EXAM_19-20w_ML_Hamprecht.md#1-examples-11-points
ZH: 五类任务各举方法：分类、回归、密度估计、聚类、降维，每个方法 0.5 分

### O-F23-1b | outline | SURVEY | 2.5P | P13
Q: For classification, regression, density estimation, clustering and dimension reduction: is the task generally supervised or unsupervised?
TASK: Give the label for each of the five tasks.
KEY:
- classification and regression: supervised (labels / targets given) [1]
- density estimation, clustering, dimension reduction: unsupervised (only $x$) [1.5]
TRAP: Calling clustering supervised because $k$ is chosen; LDA as projection is the one supervised exception to mention.
HABIT: precise
SRC: exams/EXAM_22-23w_MLPh_Hamprecht.md#1-tools-of-the-trade-9-points · exams/EXAM_19-20w_ML_Hamprecht.md#1-examples-11-points
ZH: 分类回归有监督；密度估计、聚类、降维无监督

### O-F23-2a | outline | L07 | 3P | P1
Q: Ten points in the $X_1$–$X_2$ plane. Triangles: (1.2,3.5), (2.7,8.7), (4.9,3.5), (5.6,1.6), (8.7,7.7). Crosses: (1.2,1.4), (2.2,5.8), (2.4,6.9), (2.5,2.7), (7.3,3.5). Design an axis-aligned classification tree that fits all points perfectly; draw the splits and the tree.
TASK: Describe the sketch: the splits in order with thresholds, and the label of each leaf.
KEY:
- every leaf is pure: e.g. $X_1<1.7$ then $X_2<2.5$; $X_1<2.6$; $X_1<6.5$; $X_1<8$ [1.5]
- thresholds in the middle of the gaps, never through a point, drawn in the figure [1]
- tree diagram with the decision at each node and the class label at each leaf [0.5]
TRAP: A threshold exactly through a data point, or a leaf that stays impure.
HABIT: precise
SRC: exams/EXAM_22-23w_MLPh_Hamprecht.md#2-decision-trees-8-points · exams/EXAM_19-20w_ML_Hamprecht.md#2-trees-10-points
ZH: 按 X1 排序后在间隙里切，5 刀 6 叶，叶子全纯

### O-F23-2bc | outline | L07 | 4P | P12
Q: (b) At most how many regions can a decision tree with $k$ internal nodes induce? Does this change with the tree topology? (c) A decision DAG with one root has layers of 1, 2, 2 internal nodes (k=5), every node linked to both nodes of the next layer, then 4 leaves. At most how many regions? Many features available.
TASK: Give both numbers and the one-line argument for each.
KEY:
- tree: each split adds exactly one region, so at most $k+1$ regions [1]
- independent of topology: balanced or chain both have $k+1$ leaves [1]
- DAG: a point follows one root-to-leaf path, so count paths: $2\cdot2\cdot2=8$ cells [1]
- distinct features per node make all 8 non-empty: 8 > $k+1=6$ [1]
TRAP: Answering $2^k$ or $2k+1$ for the tree, or counting 4 leaves instead of 8 paths for the DAG.
HABIT: mechanism
SRC: exams/EXAM_22-23w_MLPh_Hamprecht.md#2-decision-trees-8-points
ZH: 树 k+1 个区域与拓扑无关；DAG 按路径数 2·2·2=8

### O-F23-2d | outline | L07 | 1P | P10
Q: What added complication arises when training decision DAGs rather than decision trees?
TASK: Say the complication in one or two sentences.
KEY:
- a DAG node receives data from several parents, so nodes are coupled; the routing of branches is itself a discrete choice, no greedy top-down CART [1]
TRAP: Saying DAGs are harder just because they are deeper.
HABIT: mechanism
SRC: exams/EXAM_22-23w_MLPh_Hamprecht.md#2-decision-trees-8-points
ZH: DAG 节点共享多个父节点的数据，不能贪心逐层独立优化，还要学连接

### O-F23-3 | outline | L09 | 2P | P4
Q: The softmax is the entropy-regularized solution of a particular linear program. Write down this linear program.
TASK: Write the LP (objective and constraints), and say what the entropy term does.
KEY:
- objective: $\max_z\, s^Tz$ with scores $s\in\mathbb R^K$ [1]
- constraints: $z_k\ge0$, $\mathbf 1^Tz=1$ (simplex); the LP alone gives argmax, adding $\frac1\beta H(z)$ gives softmax [1]
TRAP: Forgetting $\mathbf 1^Tz=1$ or $z\ge0$ (LP unbounded), or writing the entropy-regularized objective as the LP itself.
HABIT: both-directions
SRC: exams/EXAM_22-23w_MLPh_Hamprecht.md#3-regularized-linear-programs-2-points
ZH: max s^T z，约束 z≥0、Σz=1；加熵项得 softmax，不加得 argmax

### O-F23-4ab | outline | L01 | 3P | P5
Q: $X$ is $p\times n$ (n samples), a few entries are NaN at random. (a) What does numpy.matmul(X, X.T) return? (b) Geometrically, what is the set of points compatible with a sample with one missing value, and with two? How is it oriented?
TASK: Say the result of (a) and describe both sets in (b).
KEY:
- (a) feature $j$ with one NaN makes row $j$ and column $j$ of the $p\times p$ result NaN; with many NaNs practically all NaN [1]
- (b) one missing value: a line parallel to that coordinate axis [1]
- two missing values: a plane parallel to the coordinate plane of the two features, i.e. axis-aligned [1]
TRAP: Saying only the one entry is NaN; or describing the set as a point or a general hyperplane.
HABIT: precise
SRC: exams/EXAM_22-23w_MLPh_Hamprecht.md#4-imputation-12-points
ZH: NaN 传播到整行整列；缺 1 个值是平行坐标轴的直线，缺 2 个是平行坐标面的平面

### O-F23-4c | outline | L04 | 2P | P10
Q: Imputation by the mean of other observations: should the mean for a NaN be taken along the row or the column of $X$ ($p$ features $\times$ $n$ samples)? Argue and give the equation.
TASK: Say row or column, why, and write the formula.
KEY:
- along the row: the other samples of the same feature; the column mixes different units and quantities [1]
- $\hat X_{ji}=\frac1{n_j}\sum_{k\in O_j}X_{jk}$, mean over the observed entries of feature $j$ [1]
TRAP: Taking the column mean (average over different features).
HABIT: mechanism
SRC: exams/EXAM_22-23w_MLPh_Hamprecht.md#4-imputation-12-points
ZH: 沿行（同一特征）取均值；列里是不同物理量

### O-F23-4d | outline | L01 | 2P | P3
Q: How would you estimate the scatter (covariance) matrix despite missing values, without imputation? Give precise formulae.
TASK: Write the estimators for the mean and for the entries of the matrix.
KEY:
- feature mean over its observed entries: $\hat\mu_j=\frac1{n_j}\sum_{i\in O_j}X_{ji}$ [0.5]
- pairwise: sum only over samples where both $j,l$ are observed, $i\in O_{jl}$ [1]
- $\hat S_{jl}=\frac1{n_{jl}}\sum_{i\in O_{jl}}(X_{ji}-\hat\mu_j)(X_{li}-\hat\mu_l)$, normalised by the terms actually used [0.5]
TRAP: Dividing by $n$ although only $n_{jl}$ terms were summed; note the result need not be positive semi-definite.
HABIT: precise
SRC: exams/EXAM_22-23w_MLPh_Hamprecht.md#4-imputation-12-points
ZH: 成对删除：每个元素只用两特征都观测到的样本，除以实际项数

### O-F23-4e | outline | L06 | 1P | P4
Q: Data are Gaussian with estimated $\mu,\Sigma$. How do you get the distribution of a missing value, (i) if it is the only missing value of its sample, (ii) if it is one of several missing values of that sample?
TASK: Write the conditional Gaussian and say what to condition on in each case.
KEY:
- $x_m|x_o\sim\mathcal N(\mu_m+\Sigma_{mo}\Sigma_{oo}^{-1}(x_o-\mu_o),\ \Sigma_{mm}-\Sigma_{mo}\Sigma_{oo}^{-1}\Sigma_{om})$ [0.5]
- (i) condition on all other features; (ii) condition only on the observed ones, take the marginal entry of the conditional [0.5]
TRAP: Conditioning on features that are themselves missing.
HABIT: both-directions
SRC: exams/EXAM_22-23w_MLPh_Hamprecht.md#4-imputation-12-points
ZH: 高斯条件分布公式；只对已观测的特征取条件

### O-F23-4f | outline | L04 | 1P | P10
Q: Under which circumstances does imputation by linear regression differ substantially from mean imputation?
TASK: Give the condition and the reason in one or two sentences.
KEY:
- when features are correlated: observed ones move the prediction away from the mean; if uncorrelated it collapses to the feature mean [1]
TRAP: Saying "for large datasets" or "for noisy data" without referring to correlation.
HABIT: both-directions
SRC: exams/EXAM_22-23w_MLPh_Hamprecht.md#4-imputation-12-points
ZH: 特征相关时差别大；不相关时回归退化为均值

### O-F23-4g | outline | L04, L07 | 2P | P11
Q: Describe how you would implement imputation by linear regression (i) with few missing values (many complete columns), (ii) with many missing values. On what data do you train and evaluate the linear models?
TASK: Describe the training data and the evaluation protocol for both regimes.
KEY:
- few missing: train on the complete columns, one regression per missingness pattern [0.5]
- many missing: train on pairwise-available data per target feature, or iterate (start from mean imputation, re-regress) [0.5]
- evaluate by hiding observed entries, imputing them, and comparing with the true values (cross-validation), mean imputation as baseline [1]
TRAP: Evaluating on entries that were used for training (leakage).
HABIT: mechanism
SRC: exams/EXAM_22-23w_MLPh_Hamprecht.md#4-imputation-12-points
ZH: 少缺失用完整样本训练；多缺失用成对可用数据或迭代；藏起已观测值来评估

### O-F23-4h | outline | L01 | 1P | P10
Q: For imputation, is standard or orthogonal linear regression (minimising squared shortest distances) more appropriate? Argue.
TASK: Choose one and give the reason tied to the loss.
KEY:
- standard: we need $\mathbb E[x_j|x_o]$, the best prediction of the missing coordinate, and OLS minimises squared error in exactly that coordinate [1]
TRAP: Arguing that orthogonal is more symmetric or elegant; it has a steeper slope than the conditional mean and overshoots.
HABIT: goal
SRC: exams/EXAM_22-23w_MLPh_Hamprecht.md#4-imputation-12-points
ZH: 选标准回归：目标是给定其余坐标预测缺失坐标，OLS 正好最小化这个误差

### O-F23-5ab | outline | L18 | 2P | P4
Q: Query, key, value matrices $Q,K,V$ are all $p\times n$ (columns are tokens). (a) Give the vectorised formula for scaled dot-product self-attention. (b) Is the softmax normalised over rows or columns of its argument? Explain why.
TASK: Write the formula, name the normalised axis, and give the reason.
KEY:
- $\mathrm{Attn}=V\,\mathrm{softmax}(K^TQ/\sqrt p)$, with the $1/\sqrt p$ scaling [1]
- softmax over each column: weights of query $i$ over all keys sum to 1 [0.5]
- reason: output $o_i=\sum_jA_{ji}v_j$ must be a convex combination of the values [0.5]
TRAP: Softmax over the wrong axis for the chosen layout; $K^TQ$ and $QK^T$ mixed up.
HABIT: mechanism
SRC: exams/EXAM_22-23w_MLPh_Hamprecht.md#5-self-attention-4-points
ZH: V·softmax(KᵀQ/√p)，按列归一化：每个 query 对所有 key 的权重和为 1

### O-F23-5c | outline | L18 | 2P | P11
Q: Self-attention needs quadratic time and quadratic memory in the length $n$. Show how to compute it with quadratic time but only linear space.
TASK: Describe the procedure: what is looped over, what is kept, and the final formula.
KEY:
- process one query at a time and never store the $n\times n$ matrix [1]
- stream over keys with a running max $m$, normaliser $\ell$ and weighted sum $a$ (online softmax), then $o_i=a/\ell$ [0.5]
- time $O(n^2p)$ as before, extra space $O(p)$ per query, so linear in $n$ [0.5]
TRAP: Storing the whole attention matrix in row chunks, or forgetting the running-max rescaling in the streaming version.
HABIT: mechanism
SRC: exams/EXAM_22-23w_MLPh_Hamprecht.md#5-self-attention-4-points
ZH: 逐个 query 在线 softmax，不存 n×n 矩阵；时间 n²，空间线性

### O-F23-6 | outline | L10 | 8P | P2
Q: A network $z_{l+1}=a(W_lz_l+b_l)$ with twice-differentiable activation $a$ has scalar input and output. Conditions: (i) all $W_l\ge0$; (ii) all $b_l\ge0$; (iii) $a$ convex; (iv) $a$ non-decreasing. Which minimal subset guarantees an input-convex network? Justify, with counterexamples.
TASK: State the subset, the induction step with the chain rule, and one counterexample per needed condition.
KEY:
- minimal set is (i), (iii), (iv); the sign of the biases (ii) is irrelevant [1]
- induction over layers with $(a\circ u)''=a''(u')^2+a'u''\ge0$ [3]
- counterexamples: tanh breaks (iii); $a=t^2$ with a bias breaks (iv); $W=-1$ with softplus breaks (i) [3]
- bias only translates the argument of $a$, which preserves convexity, so (ii) is not needed [1]
TRAP: Naming (ii) as necessary, or dropping (iv) because "convex $a$ is enough": the term $a'u''$ has no sign without it.
HABIT: both-directions
SRC: exams/EXAM_22-23w_MLPh_Hamprecht.md#6-input-convex-neural-networks-8-points
ZH: 需要 W≥0、a 凸、a 单调不减；归纳 + 链式法则 a''u'²+a'u''；偏置无关

### O-F25-1a | outline | L06 | 1P | P4
Q: Give the formula for the class posterior in generative classification, with features $x$ and class label $y$.
TASK: Write Bayes' formula and name every factor.
KEY:
- $P(y=k|x)=\frac{p(x|k)P(k)}{\sum_jp(x|j)P(j)}$: likelihood times prior over the evidence [1]
TRAP: Writing it without the denominator, or swapping $x$ and $y$.
HABIT: definition
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#1-generative-classification-and-the-outlier-class-7-points
ZH: 后验 = 类条件密度 × 先验 / 证据

### O-F25-1bc | outline | L06 | 4P | P1
Q: Two classes have bell-shaped class-conditional densities $p(x|1)$ and $p(x|2)$ with priors. (b) Sketch the posteriors of the two classes. (c) Add a third, unnormalised, uniform class and sketch the posteriors of all three.
TASK: Describe both sketches: axes, shapes, crossing points and tail behaviour.
KEY:
- (b) joint curves $p(x|k)P(k)$; posteriors are complementary sigmoids crossing at 0.5 where the joint curves are equal [1]
- (b) in the tails they saturate at 0/1 even where there is no data [1]
- (c) horizontal line at small constant height for the uniform class [1]
- (c) in the tails the uniform class wins and tends to 1; classes 1, 2 fall back to 0; boundary 1/2 unchanged [1]
TRAP: Drawing the uniform class as a bump, or leaving the tails of classes 1 and 2 at 1.
HABIT: mechanism
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#1-generative-classification-and-the-outlier-class-7-points
ZH: 两类后验是互补 sigmoid；加均匀类后尾部被均匀类吃掉

### O-F25-1d | outline | L06 | 2P | P8
Q: What is the purpose of adding an unnormalised uniform distribution as an extra class in generative classification of two classes?
TASK: Say what goes wrong without it and what the extra class gives you.
KEY:
- with two classes the posteriors sum to 1, so a point far from all data is still assigned with confidence near 1 (overconfident) [1]
- the uniform class has constant density, wins far away: outlier / reject / none-of-the-above class [1]
TRAP: Answering "to balance the classes" or "for more training data".
HABIT: goal
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#1-generative-classification-and-the-outlier-class-7-points
ZH: 防止远离数据的点被过度自信地分到某一类；提供离群/拒绝类

### O-F25-2a | outline | L06 | 2P | P4
Q: Give the multivariate Gaussian density with covariance $\Sigma$ including its normalisation constant. How do you estimate mean and covariance from $N$ training samples?
TASK: Write the density and the two estimators.
KEY:
- $\mathcal N(x|\mu,\Sigma)=\frac1{(2\pi)^{p/2}|\Sigma|^{1/2}}\exp\!\big(-\frac12(x-\mu)^T\Sigma^{-1}(x-\mu)\big)$ [1]
- $\hat\mu=\frac1N\sum_ix_i$, $\hat\Sigma=\frac1N\sum_i(x_i-\hat\mu)(x_i-\hat\mu)^T$ (or $N-1$) [1]
TRAP: Forgetting the determinant in the normalisation, or using the true instead of the estimated mean.
HABIT: precise
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#2-quadratic-discriminant-analysis-8-points
ZH: 高斯密度含 (2π)^{-p/2}|Σ|^{-1/2}；样本均值与样本协方差

### O-F25-2b | outline | L06 | 3P | P3
Q: Derive the decision boundary of QDA for two classes with Gaussian class models $\mathcal N(\mu_k,\Sigma_k)$ and priors $P(k)$.
TASK: Say where you start, what you expand, and what the final boundary looks like.
KEY:
- start from $P(1|x)=P(2|x)$, i.e. equal discriminants $\delta_k=\log p(x|k)+\log P(k)$; the evidence cancels [1]
- expand $(x-\mu_k)^T\Sigma_k^{-1}(x-\mu_k)$ into quadratic, linear and constant terms [1]
- result: $-\frac12x^T(\Sigma_1^{-1}-\Sigma_2^{-1})x+(\Sigma_1^{-1}\mu_1-\Sigma_2^{-1}\mu_2)^Tx+c=0$ with $\log|\Sigma_k|$ and priors in $c$ [1]
TRAP: Dropping $\log|\Sigma_k|$ or the priors, or calling the boundary linear in general (it is a quadric).
HABIT: mechanism
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#2-quadratic-discriminant-analysis-8-points
ZH: 令两类判别函数相等，展开二次型；一般是二次曲面

### O-F25-2cd | outline | L06 | 3P | P9
Q: (c) To which form does the QDA boundary specialise when both classes share the covariance $\Sigma$? (d) Give the boundary for equal priors and $\Sigma_1=\Sigma_2=\mathbb 1$, describe it geometrically and justify it.
TASK: Name the form in (c); in (d) write the equation and describe the geometry with the reason.
KEY:
- (c) quadratic term and log-determinants cancel: a hyperplane (LDA), normal $\Sigma^{-1}(\mu_1-\mu_2)$ [1]
- (d) $(\mu_1-\mu_2)^T\big(x-\frac{\mu_1+\mu_2}2\big)=0$ [1]
- geometry: perpendicular bisector of $\mu_1\mu_2$, because $\|x-\mu_1\|=\|x-\mu_2\|$: nearest-mean classifier [1]
TRAP: Saying "a line" in $p>2$, or a boundary through the origin or through $\mu_1$.
HABIT: mechanism
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#2-quadratic-discriminant-analysis-8-points
ZH: 同协方差退化为超平面(LDA)；单位协方差等先验是两均值的垂直平分面

### O-F25-3ab | outline | L15 | 3P | P1
Q: Data have dimension $p>2$. A linear autoencoder has a linear encoder layer with 2 neurons and a linear decoder layer with $p$ neurons. (a) Sketch the network for $p=4$ and describe it by one linear-algebra formula. (b) Where can you read off the directions of the two axes spanning the projection plane?
TASK: Describe the sketch and the formula, then say where the axes sit.
KEY:
- sketch: 4 input nodes, 2 latent nodes, 4 output nodes, fully connected, no nonlinearity [1]
- formula $\hat x=D(Ex+b_E)+b_D$, so $\hat X=DEX$ with $DE$ of rank at most 2 [1]
- the axes are the columns of the decoder matrix $D$: $\hat x=z_1d_1+z_2d_2+b_D$ [1]
TRAP: Reading the axes off the encoder rows only; only the decoder columns are guaranteed to lie in the plane.
HABIT: precise
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#3-autoencoder-and-pca-8-points--sheet-7-exercise-3 · exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet07.md#1-autoencoders-and-pca
ZH: 4-2-4 全连接线性网络，x̂=D(Ex+b)；坐标轴在解码器矩阵的列

### O-F25-3c | outline | L15 | 1P | P4
Q: Standard autoencoders use the squared reconstruction error. Give its formula.
TASK: Write the loss for $n$ samples.
KEY:
- $\mathcal L=\sum_{i=1}^n\|x_i-\hat x_i\|_2^2=\sum_i\|x_i-D(Ex_i+b_E)-b_D\|^2$ [1]
TRAP: Forgetting the sum over samples or the squared norm.
HABIT: precise
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#3-autoencoder-and-pca-8-points--sheet-7-exercise-3 · exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet07.md#1-autoencoders-and-pca
ZH: 平方重构误差 Σ‖x−x̂‖²

### O-F25-3d | outline | L15, L01 | 2P | P2
Q: The linear 2-neuron autoencoder has been trained successfully with squared reconstruction loss. Are the axes spanning its projection plane necessarily identical to the PCA axes?
TASK: Answer yes or no, and say what is the same and what is not.
KEY:
- no: the plane is the PCA plane (Eckart–Young), $DE=U_2U_2^T$ [1]
- but $(D,E)\to(DA,A^{-1}E)$ for any invertible $A$ leaves the loss unchanged: the axes are any basis of that plane, not orthonormal or ordered by variance [1]
TRAP: Answering "yes, it learns PCA" and forgetting the non-uniqueness of the basis.
HABIT: both-directions
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#3-autoencoder-and-pca-8-points--sheet-7-exercise-3 · exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet07.md#1-autoencoders-and-pca
ZH: 子空间与 PCA 相同，但基不唯一（可乘可逆矩阵 A）

### O-F25-3e | outline | L02 | 2P | P11
Q: The data contain outliers and you want to robustify the search for a good subspace with the autoencoder. Which loss would you use, and why?
TASK: Name a loss and give the influence argument.
KEY:
- a loss that grows slower than quadratically: unsquared norm $\sum\|r_i\|$, Huber, or a redescending (Cauchy/Tukey) potential [1]
- reason: for the squared loss the influence of a sample is linear in its residual; here it is bounded or vanishing [1]
TRAP: Only naming a loss with no argument about the influence of outliers.
HABIT: mechanism
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#3-autoencoder-and-pca-8-points--sheet-7-exercise-3 · exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet07.md#1-autoencoders-and-pca
ZH: 用增长慢于平方的损失（L1、Huber、Cauchy），因为影响函数有界或衰减

### O-F25-4 | outline | L15 | 2P | P3
Q: A deep MLP autoencoder is trained with squared reconstruction error. The encoder is fixed; the decoder is trained from scratch. A set $S$ of training points all map to the same latent code $z$ and no other point does. Derive $D(E(x_i))$ for $i\in S$ and interpret it geometrically.
TASK: Write the loss, the derivative step and the result with its meaning.
KEY:
- all $i\in S$ share one output $c=D(z)$; the loss part is $\sum_{i\in S}\|x_i-c\|^2$, gradient zero gives $c=\frac1{|S|}\sum_{j\in S}x_j$ [1]
- geometry: centroid (conditional mean $\mathbb E[x|E(x)=z]$) of the points sharing the code; off the data manifold, so reconstructions blur [1]
TRAP: Claiming the decoder returns one of the points of $S$ rather than their mean.
HABIT: mechanism
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#4-optimal-decoder-for-a-shared-code-2-points--sheet-7-exercise-4 · exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet07.md#2-understanding-decoders
ZH: 解码输出 = 共享同一编码的那些点的质心（条件均值），所以会模糊

### O-F25-5a | outline | L05 | 3P | P3
Q: Inverse problem $y=Mx+n$ with $x\in\mathbb R^P$, $M\in\mathbb R^{Q\times P}$, $y\in\mathbb R^Q$. Differentiate $\|y-Mx\|_2^2+\lambda\|x\|_2^2$ with respect to $x$ and derive the regularised estimator. Check the dimension of every factor.
TASK: Give the gradient, the estimator, the dimension check, and why it is well defined for $Q<P$.
KEY:
- gradient $-2M^T(y-Mx)+2\lambda x=0$ [1]
- $\hat x=(M^TM+\lambda\mathbb 1_P)^{-1}M^Ty$ [1]
- dimensions: $M^TM$ is $P\times P$, $M^Ty$ is $P\times1$, so $\hat x$ is $P\times1$; unique even for $Q<P$ as $\lambda>0$ [1]
TRAP: Writing $(MM^T+\lambda)^{-1}M^T$ (wrong shape) or skipping the dimension check.
HABIT: mechanism
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#5-inverse-problems-and-regularized-estimators-6-points
ZH: 令梯度为零得 (MᵀM+λI)⁻¹Mᵀy；λ>0 时 Q<P 也唯一

### O-F25-5b | outline | L04 | 1P | P5
Q: Given $Q$ equations and $P$ unknowns ($y=Mx$), how many equations $Q$ are needed for a unique solution?
TASK: Give the number and the rank argument.
KEY:
- $Q\ge P$ with $\mathrm{rank}\,M=P$ (full column rank); for $Q<P$ the null space has dimension at least $P-Q$ and $x+v$ fits equally well [1]
TRAP: Saying $Q=P$ always suffices; the equations must be linearly independent.
HABIT: mechanism
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#5-inverse-problems-and-regularized-estimators-6-points
ZH: 需要 Q≥P 且列满秩；否则零空间里任意加

### O-F25-5c | outline | L04 | 2P | P4
Q: MRI subsampling by factor $R$ overlays $R$ shifted copies of the image: $[Az]_i=\sum_{r=0}^{R-1}z_{i+rP/R}$, $1\le i\le P/R$, $z\in\mathbb R^P$. Give an explicit expression for $A$.
TASK: Describe the block structure and shape of $A$, and say what its rank means.
KEY:
- $A=[\mathbb 1_{P/R}\ \cdots\ \mathbb 1_{P/R}]$: $R$ identity blocks side by side, shape $\frac PR\times P$ [1]
- entry $A_{ij}=1$ iff $j\equiv i\pmod{P/R}$; example $P=8,R=4$: $2\times8$; rank $P/R<P$, so heavily under-determined [1]
TRAP: Writing a diagonal or $P\times P$ matrix.
HABIT: example
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#5-inverse-problems-and-regularized-estimators-6-points
ZH: A 是 R 个单位阵并排，形状 P/R×P；秩 P/R，欠定

### O-F25-6ab | outline | L12 | 3P | P13
Q: (a) Name two advantages of Adam over stochastic gradient descent. (b) Write the Adam equations and explain every symbol.
TASK: Give two advantages with mechanism, then the update equations with the role of each symbol.
KEY:
- advantages: per-parameter adaptive step size from $\sqrt{\hat v}$; momentum averaging $m$ of noisy gradients [1]
- $m_t=\beta_1m_{t-1}+(1-\beta_1)g_t$, $v_t=\beta_2v_{t-1}+(1-\beta_2)g_t\odot g_t$ [1]
- bias correction $\hat m=m/(1-\beta_1^t)$, $\hat v=v/(1-\beta_2^t)$; $\theta\leftarrow\theta-\eta\hat m/(\sqrt{\hat v}+\epsilon)$, all elementwise [1]
TRAP: Saying "Adam converges faster" without a mechanism, or "no learning rate".
HABIT: definition
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#6-adam-and-rotation-equivariance-9-points
ZH: Adam：逐参数自适应步长+动量；m、v 滑动平均，偏差修正，逐元素更新

### O-F25-6c | outline | L24 | 2P | P3
Q: $E(\bar r_1,\dots,\bar r_N)$ is the rotation-invariant potential energy of $N$ particles. Show how the gradient $\nabla_{r_j}E$ transforms under $\bar r_k'=R\bar r_k$, $R^TR=\mathbb 1$.
TASK: Write the invariance statement, the chain-rule step and the result.
KEY:
- invariance $E(R\bar r_1,\dots,R\bar r_N)=E(\bar r_1,\dots,\bar r_N)$ for all rotations $R$ [1]
- chain rule gives $\nabla_{r_j}E=R^T\nabla_{r_j'}E'$, hence $\nabla_{r_j'}E(\bar r')=R\,\nabla_{r_j}E(\bar r)$: the gradient rotates like a vector [1]
TRAP: Using $R^T$ instead of $R$ in the result, or treating the energy as a vector (it is a scalar).
HABIT: mechanism
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#6-adam-and-rotation-equivariance-9-points
ZH: E 旋转不变，链式法则得 ∇E(Rr)=R∇E(r)，梯度像向量一样转

### O-F25-6d | outline | L12,L24 | 2P | P6
Q: Which operations in Adam break rotation equivariance of the step, and why?
TASK: Name the offending operations and the reason, with one example.
KEY:
- the elementwise operations $g\odot g$, $\sqrt{\hat v}$ and the componentwise division break it; momentum and scalars are fine (linear in $g$) [1]
- reason: a diagonal preconditioner in fixed axes does not commute with rotation (first step $-\eta\,\mathrm{sign}(g)$: length $\eta$ vs $\sqrt2\eta$ at 45°) [1]
TRAP: Blaming momentum or the learning rate.
HABIT: mechanism
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#6-adam-and-rotation-equivariance-9-points
ZH: 逐元素平方、开方、除法破坏旋转等变（对角预条件依赖坐标轴）

### O-F25-6e | outline | L12, L24 | 2P | P11
Q: Suggest and explain a rotation-equivariant adaptation of Adam for particle positions $r_j\in\mathbb R^3$.
TASK: Write the changed second-moment update and the argument for equivariance.
KEY:
- replace the elementwise second moment by a scalar per particle: $v_{t,j}=\beta_2v_{t-1,j}+(1-\beta_2)\|g_{t,j}\|_2^2$ [1]
- step $\eta\,\hat m_j/(\sqrt{\hat v_j}+\epsilon)$: $\|g\|$ is rotation invariant, $\hat m_j$ rotates like a vector, so the step is equivariant [1]
TRAP: Normalising each component separately (still elementwise) or making the gradient invariant instead of the scaling.
HABIT: mechanism
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_2nd-sitting.md#6-adam-and-rotation-equivariance-9-points
ZH: 第二矩用旋转不变的标量 ‖g‖²，动量照常旋转，故步长等变

### O-S09-1a | outline | L18, L19 | 2P | P10
Q: Multi-head latent attention compresses with $z_t=Cx_t$ ($l<p$) and decompresses with $\hat k_t=D^Kz_t$, $\hat v_t=D^Vz_t$. Why did DeepSeek not instead use $\hat k_t=W^KDz_t$, $\hat v_t=W^VDz_t$ with the usual projections $W^K,W^V$ and one decoder $D$?
TASK: Give two reasons.
KEY:
- $W^KD$ is just one $p\times l$ matrix: renaming $D^K=W^KD$ gives MLA again, so no extra expressiveness but more parameters and compute [1]
- going through $\hat x=Dz$ reconstructs the input, but only keys and values are needed; separate $D^K,D^V$ spend the $l$ dimensions where attention uses them [1]
TRAP: Arguing that $W^KD$ is "not invertible" or "needs $x_t$".
HABIT: mechanism
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#1-multi-head-latent-attention
ZH: 两个线性映射乘积还是一个线性映射，没有表达力增益；且重构 x 不是目标

### O-S09-1b | outline | L18, L15 | 1P | P4
Q: What training-time objective would find $C,D$ in $z_t=Cx_t$, $\hat x_t=Dz_t$ with minimal loss of information?
TASK: Write the objective and name the solution.
KEY:
- $\min_{C,D}\sum_t\|x_t-DCx_t\|_2^2=\|X-DCX\|_F^2$: linear autoencoder, optimum is the PCA subspace [1]
TRAP: Proposing a loss on $C$ alone or a cross-entropy loss.
HABIT: precise
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#1-multi-head-latent-attention
ZH: 线性自编码器的平方重构误差，最优解是 PCA 子空间

### O-S09-1c | outline | L18, L15 | 2P | P2
Q: Is there an advantage in linearly projecting the latent $z_t$ back to the original dimension $p$ (other than compatibility with Llama)? Does $\hat k_t$ hold more information than $z_t$?
TASK: Answer yes or no, with the reason and the only real advantage.
KEY:
- no: $\hat k_t=D^Kz_t$ is a linear function of $z_t$, rank at most $l$, so no more information [1]
- only advantage is bookkeeping (dimension of $q$); the same scores follow from projecting the query down, $(D^{KT}q)^Tz_t$ [1]
TRAP: "More dimensions means more information"; a linear lift cannot create information.
HABIT: both-directions
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#1-multi-head-latent-attention
ZH: 不会：k̂ 是 z 的线性函数，信息不增加；唯一好处是维度对齐

### O-S09-2bcd | outline | L12 | 3P | P4
Q: In reverse-mode backpropagation on a computational graph: (b) give the adjoint at node $v_a$ with children $\mathcal C(a)$; what message does a node send to its parents if it is (c) a sum $c+d$, (d) a product $c\cdot d$?
TASK: Write the adjoint formula and the message of each node type.
KEY:
- $\bar v_a=\sum_{b\in\mathcal C(a)}\bar v_b\,\partial v_b/\partial v_a$ [1]
- sum: sends $\bar v_a$ unchanged to both parents [1]
- product: sends $\bar v_a\cdot d$ to $c$ and $\bar v_a\cdot c$ to $d$ (the other factor) [1]
TRAP: Summing over parents, splitting the adjoint in halves, or sending the node's own value in the product rule.
HABIT: precise
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#2-mixture-of-experts-and-backpropagation
ZH: 伴随量=Σ子节点伴随×偏导；加法复制，乘法乘以另一个因子

### O-S09-2g | outline | L19 | 2P | P11
Q: Suggest a regularisation side loss favouring balanced average scores $\bar s_i=\frac1n\sum_ts_{i,t}$ across a large corpus. Justify your choice.
TASK: Write the loss and say why it is minimal at balance.
KEY:
- loss minimal at $\bar s_i=1/N_r$: e.g. $\alpha N_r\sum_i\bar s_i^2$ or KL to uniform $\alpha\sum_i\bar s_i\log\bar s_i$ [1]
- justification: convex, unique minimum under $\sum_i\bar s_i=1$, differentiable; penalise the average, not each token, so routing stays sharp [1]
TRAP: A per-token entropy bonus; it destroys specialisation.
HABIT: goal
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#2-mixture-of-experts-and-backpropagation
ZH: 惩罚平均分数 s̄ 偏离均匀（Σs̄² 或 KL），不是逐 token 的熵

### O-S09-2h | outline | L19 | 2P | P11
Q: Suggest a regularisation side loss that balances the actual usage of experts across a large corpus under Top-$k$ routing, not just the scores.
TASK: Write the loss and explain how a gradient reaches the scores.
KEY:
- $\mathcal L=\alpha\sum_if_i\bar s_i$ with load $f_i$ = fraction of tokens routed to expert $i$, normalised so that balance gives 1 [1]
- $f_i$ is a count of indicators, not differentiable: treat it as a weight; gradient flows through $\bar s_i$ and pushes down scores of over-used experts [1]
TRAP: Putting the non-differentiable count in the loss without saying how the gradient flows.
HABIT: mechanism
SRC: exams/EXAM_24-25w_MLPh_Hamprecht_25-26w-sheet09.md#2-mixture-of-experts-and-backpropagation
ZH: 损失 Σ f_i·s̄_i：f_i 是 Top-k 实际负载（不可导，当权重），梯度经 s̄_i 压低过载专家

### O-F20-2b | outline | L07 | 3P | P13
Q: Describe how a single tree is generalised to a random forest, and how the forest predicts the class of a test point in a two-class problem.
TASK: Describe the training recipe and the prediction rule.
KEY:
- bootstrap sample (with replacement) for each of the $B$ trees [1]
- grow a deep tree, at every split only a random subset of features is considered; this decorrelates the trees [1]
- predict: drop $x$ down all trees and take the majority vote (or averaged leaf frequencies) [1]
TRAP: Describing plain bagging and forgetting the random feature subset per split.
HABIT: mechanism
SRC: exams/EXAM_19-20w_ML_Hamprecht.md#2-trees-10-points
ZH: 自助采样 + 每次分裂随机特征子集 + 多数投票

### O-F20-2c | outline | L07 | 4P | P11
Q: Name two hyperparameters of the random forest and explain how cross-validation is used to choose them, i.e. how cross-validation works.
TASK: Name two and describe the full cross-validation procedure.
KEY:
- two of: features per split $m$, max depth / min leaf size, number of trees $B$ [1]
- split training data into $K$ folds; for each setting train on $K-1$ folds, validate on the remaining one [1.5]
- average the $K$ errors and choose the setting with the smallest [1]
- retrain on all training data with it; keep a separate test set untouched [0.5]
TRAP: Choosing hyperparameters on the test set, or not retraining after cross-validation.
HABIT: mechanism
SRC: exams/EXAM_19-20w_ML_Hamprecht.md#2-trees-10-points
ZH: K 折：K−1 折训练、1 折验证，取平均误差最小的设置，再用全部训练数据重训

### O-F20-3a | outline | L06 | 2P | P1
Q: Sketch the density of the Gaussian $\mathcal N(\mu,\Sigma)$ with $\mu=(-2,1)^T$ and $\Sigma=\begin{pmatrix}3&-1\\-1&1\end{pmatrix}$.
TASK: Describe the contour sketch: centre, elongation, tilt.
KEY:
- nested elliptical contours centred at $(-2,1)$ [0.5]
- wider in $X_1$ than in $X_2$ (variances 3 and 1) [0.5]
- negative off-diagonal gives a negative tilt of the major axis (about 22° below the $X_1$ axis) [1]
TRAP: A positive tilt (sign of off-diagonal ignored), or axes along the coordinate axes.
HABIT: precise
SRC: exams/EXAM_19-20w_ML_Hamprecht.md#3-quadratic-discriminant-analysis-9-points
ZH: 以 (−2,1) 为中心的椭圆，X1 方向更宽，主轴向右下倾斜

### O-F20-3bc | outline | L06 | 3P | P4
Q: (b) Write the density of a $p$-dimensional multivariate normal (normalisation constant may be ignored). (c) Give the precise number of parameters to fit a two-class QDA in $p$ dimensions.
TASK: Write the exponent and count the parameters.
KEY:
- $p(x)\propto\exp\!\big(-\frac12(x-\mu)^T\Sigma^{-1}(x-\mu)\big)$ [1]
- means $2p$, two symmetric covariance matrices $2\cdot\frac{p(p+1)}2$, one class prior [1]
- total $p^2+3p+1$ (or $p^2+3p$ with known priors; state the convention) [1]
TRAP: Counting $p^2$ per covariance matrix instead of $p(p+1)/2$, or forgetting the prior.
HABIT: precise
SRC: exams/EXAM_19-20w_ML_Hamprecht.md#3-quadratic-discriminant-analysis-9-points
ZH: QDA 参数数 2p + p(p+1) + 1 = p²+3p+1

### O-F20-3d | outline | L06 | 4P | P3
Q: Two-class QDA with identical isotropic covariance $\sigma^2\mathbb 1$ and equal priors. Derive the resulting classifier and describe its decision rule in words.
TASK: Say what cancels, write the linear rule and describe it in words.
KEY:
- start from discriminants $\delta_k=\log p(x|k)+\log\pi_k$ [1]
- log-determinants and priors are equal and drop out: $\delta_k=-\|x-\mu_k\|^2/2\sigma^2+$const [1]
- decide class 1 iff $(\mu_1-\mu_2)^T\big(x-\frac{\mu_1+\mu_2}2\big)>0$, as $\|x\|^2$ cancels [1]
- in words: nearest-mean classifier, boundary is the perpendicular bisector hyperplane of the means [1]
TRAP: Stopping at $\delta_1=\delta_2$ without simplifying, or calling the boundary quadratic.
HABIT: mechanism
SRC: exams/EXAM_19-20w_ML_Hamprecht.md#3-quadratic-discriminant-analysis-9-points
ZH: 方差项与先验消掉，变成最近均值分类，边界是均值连线的垂直平分面

### O-F20-4a | outline | L04 | 2P | P3
Q: Model $y_n=\beta^T\mathbf x_n+\varepsilon_n$ with i.i.d. errors of mean zero and variance $\sigma^2$. State the objective and re-derive the estimator $\hat\beta$.
TASK: Write the objective, the gradient step and the estimator.
KEY:
- objective: residual sum of squares $\sum_n(y_n-\beta^T\mathbf x_n)^2=\|\mathbf y-X^T\beta\|^2$ [0.5]
- gradient $-2X(\mathbf y-X^T\beta)=0$ gives the normal equations $XX^T\beta=X\mathbf y$ [1]
- $\hat\beta=(XX^T)^{-1}X\mathbf y$ (columns of $X$ are samples) [0.5]
TRAP: Only quoting the formula; "re-derive" asks for the gradient step. State the layout of $X$.
HABIT: mechanism
SRC: exams/EXAM_19-20w_ML_Hamprecht.md#4-linear-regression-9-points
ZH: 最小化 RSS，梯度为零得正规方程，β̂=(XXᵀ)⁻¹Xy

### O-F20-4b | outline | L04 | 3P | P4
Q: Now the errors are Gaussian, $\varepsilon_n\sim\mathcal N(0,\sigma^2)$. Give $p(y_n)$ and the joint $p(\mathbf y)$ and show that maximising the log-likelihood is equivalent to the least-squares objective.
TASK: Write the distributions, the log-likelihood, and the equivalence argument.
KEY:
- $p(y_n)=\mathcal N(\beta^T\mathbf x_n,\sigma^2)$ [1]
- independence: joint is the product, $\mathbf y\sim\mathcal N(X^T\beta,\sigma^2I)$ [1]
- $\log p=-\frac N2\log(2\pi\sigma^2)-\frac1{2\sigma^2}\mathrm{RSS}$; the first term and $\sigma^2>0$ do not depend on $\beta$, so argmax = argmin RSS [1]
TRAP: Forgetting to say why the constant and $\sigma^2$ drop out of the argmax.
HABIT: mechanism
SRC: exams/EXAM_19-20w_ML_Hamprecht.md#4-linear-regression-9-points
ZH: 高斯噪声下对数似然 = −RSS/2σ² + 常数，所以最大似然等价最小二乘

### O-F20-4c | outline | L04 | 4P | P3
Q: Errors are correlated: $\boldsymbol\varepsilon\sim\mathcal N(0,\boldsymbol\Sigma)$ with $N\times N$ covariance $\boldsymbol\Sigma$. Derive the optimiser $\hat\beta$ by maximising the log of $p(\mathbf y)$.
TASK: Write $p(\mathbf y)$, the objective to minimise, the gradient and the estimator.
KEY:
- $\mathbf y\sim\mathcal N(X^T\beta,\boldsymbol\Sigma)$ and its log-likelihood [1.5]
- maximise = minimise $(\mathbf y-X^T\beta)^T\boldsymbol\Sigma^{-1}(\mathbf y-X^T\beta)$; $\log|\boldsymbol\Sigma|$ does not depend on $\beta$ [1]
- gradient $-2X\boldsymbol\Sigma^{-1}(\mathbf y-X^T\beta)=0$ gives $\hat\beta=(X\boldsymbol\Sigma^{-1}X^T)^{-1}X\boldsymbol\Sigma^{-1}\mathbf y$ [1.5]
TRAP: Writing $\boldsymbol\Sigma$ instead of $\boldsymbol\Sigma^{-1}$ in the estimator. Checks: $\boldsymbol\Sigma=\sigma^2I$ gives OLS, diagonal gives weighted least squares.
HABIT: mechanism
SRC: exams/EXAM_19-20w_ML_Hamprecht.md#4-linear-regression-9-points
ZH: 广义最小二乘 β̂=(XΣ⁻¹Xᵀ)⁻¹XΣ⁻¹y；Σ=σ²I 退化为 OLS

### O-F20-5a | outline | L08 | 2P | P2
Q: True or false about Gaussian processes: (1) the features always follow a normal distribution; (2) each individual observation $y$ is normal; (3) the observations are jointly normal; (4) the covariance function is always Gaussian shaped.
TASK: Say true or false for each of the four statements.
KEY:
- (1) false: a GP is a distribution over functions, nothing is assumed about the inputs [0.5]
- (2) true: every finite set of function values, in particular one, is Gaussian [0.5]
- (3) true: that is the definition of a GP [0.5]
- (4) false: any positive-definite kernel works (Matérn, periodic, linear, ...) [0.5]
TRAP: Confusing "Gaussian process" with "Gaussian kernel" (4) or with Gaussian inputs (1).
HABIT: definition
SRC: exams/EXAM_19-20w_ML_Hamprecht.md#5-gaussian-processes-6-points
ZH: 1 假、2 真、3 真、4 假（核不必是高斯形）

### O-F20-5b | outline | L08 | 4P | P1
Q: Fit a zero-mean GP with an RBF covariance (length scale about 0.7, prior variance 1) to three noise-free observations: $(1,0.8)$, $(1.5,-0.3)$, $(7,0.53)$. Draw several realisations, the conditional mean and variance, with a legend.
TASK: Describe the sketch: axes, the mean curve, the variance band, the sample paths.
KEY:
- conditional mean passes through the data and relaxes back to the prior mean 0 about two length scales away [1]
- variance band is zero width at the observations and grows to the prior width in the gaps; it depends only on the $x$ locations [1]
- realisations all pass through the data, smooth on length scale $\ell$, look like prior draws far away [1]
- legend: data, conditional mean, mean $\pm2$ sd, samples [1]
TRAP: A mean that stays at the data level far from the data, or a variance band of constant width.
HABIT: precise
SRC: exams/EXAM_19-20w_ML_Hamprecht.md#5-gaussian-processes-6-points
ZH: 均值穿过数据并回到 0；方差在数据处为 0；样本平滑且穿过数据

### O-F20-6 | outline | L06 | 3P | P4
Q: Prior prevalence of a disease is 1 %. A test has sensitivity 90 % ($P(+|D)=0.9$) and gives a positive result for 5 % of healthy people. Compute the posterior probability of disease given a positive test.
TASK: Write Bayes' formula with the evidence term and give the number.
KEY:
- Bayes: $P(D|+)=\frac{P(+|D)P(D)}{P(+|D)P(D)+P(+|\bar D)P(\bar D)}$ [1]
- evidence by total probability: $0.9\cdot0.01+0.05\cdot0.99=0.0585$ [1]
- $P(D|+)=0.009/0.0585=2/13\approx0.15$ [1]
TRAP: Answering 0.9, i.e. confusing $P(+|D)$ with $P(D|+)$; base rate matters.
HABIT: precise
SRC: exams/EXAM_19-20w_ML_Hamprecht.md#6-probabilities-and-bayes-theorem-3-points
ZH: 后验 = 0.009/0.0585 ≈ 0.15，别把似然当后验

### O-F20-7a | outline | L14 | 4P | P5
Q: VGG16 with $3\times3$ filters, bias terms included. Parameters mapping (1) the RGB input to layer 1 (64 channels), (2) layer 1 to layer 2 (64 to 64 channels), (3) layer 9 to layer 10 (512 to 512 channels), (4) layer 14 to layer 15 (dense $4096\to4096$).
TASK: State the counting formulas and the four numbers.
KEY:
- conv $3\times3$: $C_{out}(9C_{in}+1)$; dense: $m(n+1)$; independent of image size [1]
- (1) $64(27+1)=1792$; (2) $64(576+1)=36\,928$ [1.5]
- (3) $512(4608+1)=2\,359\,808$; (4) $4096\cdot4096+4096=16\,781\,312$ [1.5]
TRAP: Forgetting biases or the input channels, or using the spatial size in a conv count.
HABIT: precise
SRC: exams/EXAM_19-20w_ML_Hamprecht.md#7-neural-networks-8-points
ZH: 卷积参数 C_out(9C_in+1)，全连接 m(n+1)，与图像大小无关

### O-F20-7b | outline | L10, L09 | 4P | P11
Q: $f(x,y,z)\in\{0,1\}$ for binary inputs equals 1 iff exactly one input is 1. Design a multilayer perceptron with step activation ($\mathrm{step}(t)=1$ for $t>0$) representing $f$.
TASK: Say why one unit is not enough, then give weights and biases of the hidden and output units.
KEY:
- one unit cannot do it: $f$ is not monotone in $s=x+y+z$ (not linearly separable), so a hidden layer is needed [1]
- hidden units $h_1=\mathrm{step}(s-0.5)$ ("at least one"), $h_2=\mathrm{step}(s-1.5)$ ("at least two") [2]
- output $\mathrm{step}(h_1-h_2-0.5)$; verify with a table over $s=0,1,2,3$ [1]
TRAP: A single perceptron, or thresholds at integers with $\mathrm{step}(0)=0$ (e.g. $\mathrm{step}(s-1)$ misses $s=1$).
HABIT: mechanism
SRC: exams/EXAM_19-20w_ML_Hamprecht.md#7-neural-networks-8-points
ZH: 隐层两个阶跃单元数"至少1个/至少2个"，输出 h1−h2−0.5

### O-F20-9 | outline | L16, L02 | 6P | P8
Q: 1-D data: 100 points at $x=0$, 100 points at $x=1$, plus one outlier $o\ge0$. For $k$-means with $k=2$ give the optimal centres as a function of $o$.
TASK: Say when the outlier joins which stack, when it gets its own centre, and the switch point.
KEY:
- qualitative: outlier joins the nearer stack; $o<\frac12$: centres $(\frac o{101},1)$; $\frac12<o<o^*$: $(0,\frac{100+o}{101})$ [2]
- large $o$: outlier joins stack at 1, cost $\frac{100}{101}(o-1)^2$, versus own cluster with stacks merged, cost $200\cdot\frac14=50$ [1.5]
- switch at $o^*=1+\sqrt{50.5}\approx8.1$; beyond it centres $(\frac12,o)$ [1.5]
- the jump at $o^*$: one outlier steals a centre and merges the stacks; squared loss is not robust, Lloyd can stay stuck [1]
TRAP: Answering with the Lloyd fixed point $(0,\frac{100+o}{101})$ for all $o$.
HABIT: mechanism
SRC: exams/EXAM_19-20w_ML_Hamprecht.md#9-k-means--6-points
ZH: 离群点先并入近的堆；o>1+√50.5≈8.1 时独占一个中心，两堆合并

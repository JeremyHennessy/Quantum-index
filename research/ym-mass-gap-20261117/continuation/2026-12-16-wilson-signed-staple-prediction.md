# Actual Wilson exterior prediction: the signed staple contrast survives radial matching

December 16 UTC. Track A C/D1. Finite periodic SU(2), nondegenerate cubic cells (each link occurs at most once in each incident face), arbitrary positive couplings. Follows [actual staple alignment](2026-12-16-wilson-adaptive-staple-alignment.md); uses the original source and original Wilson law rather than an angularly transplanted observable.

## 1. Exact reduction for any signed incident plaquette source

Fix a free link \(e\). Conditional on the actual complement \(Y\), its incident plaquette traces are \(s_i(Y)\cdot x\) for unit quaternions \(s_i\), in a common orientation. Let \(w_i>0\) be the original couplings, \(W=\sum_iw_i\), \(c=\sum_iw_i s_i\), \(\kappa=|c|\), \(\Delta=W-\kappa\), and \(m(\kappa)=(\log Z)'(\kappa)\) in the actual Haar heatbath. The scalar deficit is an exterior, gauge-invariant weighted curvature difference:
\[
 \Delta=\frac{\sum_{i<j}w_iw_j|s_i-s_j|^2}{W+\kappa}
       =\min_{x\in S^3}\sum_i w_i(1-s_i\cdot x).
\]
The first identity follows by expanding \(W^2-|c|^2\). The minimum gives the useful pointwise comparison with the actual incident action. Relative staples differ by exterior closed loops; neither expression subtracts an exterior mean.

For arbitrary real \(b_i\) (including mesh-dependent scaling), set \(B=\sum_i b_i,\ v=\sum_i b_i s_i,\ \lambda=\max_i |b_i|/w_i\). For \(\kappa>0\) define \(\delta_b=B-v\cdot\hat c\); at \(\kappa=0\) choose any measurable unit direction (the exact predictor below is then independent of it). On the good set it is gauge-invariant, or at zero one may set \(\delta_b=B\) by convention. Pointwise \(|\delta_b|\le\lambda\Delta\). This is also precisely the directional derivative of the deficit under \(w_i\mapsto w_i+t b_i\) where \(\kappa>0\), with no change of law needed to compute it. The original signed plaquette mark is \(M_b=\sum_i b_i(1-s_i\cdot x)\). Its true exterior predictor and its exact flat reference obey
\[
 \mathbb E[M_b\mid Y]-B(1-m(W))
 =m(\kappa)\delta_b + B[m(W)-m(\kappa)].
\]
In particular when \(B=0\) the predictor is *exactly* the signed directional deficit times \(m(\kappa)\). All original sign and normalization coefficients are kept. This covers signed plaquette terms that cross the selected free links, not an unproved identification of the whole kinetic-corrected physical trace with this stencil.

## 2. Actual marked and exceptional-field debit, no angular transport

With \(m'(\kappa)=\operatorname{Var}_\kappa(u)\le C/(1+\kappa)^2\) and \(1-m(\kappa)\le C/(1+\kappa)\) from the same one-link density, the replacement error \(\mathcal E_b=\mathbb E[M_b|Y]-B(1-m(W))-\delta_b\) obeys
\[
 |\mathcal E_b| \le C\lambda \Delta\{(1+W)^{-1}+\mathbf 1_{\kappa<W/2}\}.
\]
Indeed when \(\kappa\ge W/2\), integrate \(m'\) from \(\kappa\) to \(W\), use \(|B|\le\lambda W\), and bound the direct \((1-m)|\delta_b|\) term. Otherwise \(\Delta>W/2\) and all three bounded quantities cost \(C\lambda\Delta\). Multiplication by an arbitrary exterior weight, followed by the expectation in the **original law**, therefore pays its actual exceptional \(\mathbb E[|A|\Delta\mathbf 1_{\kappa<W/2}]\), not only the probability of a rare set. Exact same algebra applies to conditional replicas whose joint law is specified; there is no comparison of independently sampled exteriors as a substitute for the actual exterior covariance.

For the actual total incident energy \(b=w\) a cancellation sharpens this. The exact predictor is \(\Delta+L(\kappa)\), \(L(t)=t(1-m(t))\). Its difference from \(\Delta+L(W)\) is at most \(C\Delta/(1+W)^2\) on the good set and \(C\Delta/(1+W)\) globally, including \(\kappa=0\). Here is a proof of the extra power. For \(t\ge1\), rescale \(y=t(1-u)\); its normalized density is proportional to \(e^{-y}y^{1/2}(1-y/(2t))^{1/2}\) on \([0,2t]\). Differentiating the integral introduces no moving-endpoint term because the original weight vanishes there; the differentiated inverse square root is integrable (alternatively differentiate the convolution kernel \((2t-y)_+^{1/2}\) in its locally integrable derivative). Consequently \(L'(t)=\operatorname{Cov}(y,r_t(y))\), \(r_t=y/[2t(2t-y)]\), nonnegative by ordered pairs. Below \(t\), \(r_t\le y/(2t^2)\); on the remaining interval the integral of \(y^j r_t\) against the unnormalized weight is exponentially small times a polynomial in \(t\) by the integrable endpoint after \(y=2tz\). The normalizer is bounded below by its integral on \([0,1]\). Both \(\mathbb E r_t,\mathbb E[y r_t]\) are \(O(t^{-2})\); all fixed \(y\) moments are bounded. Compactness covers \(t<1\). Integrating this derivative on the good set, and using bounded \(L\) and \(\Delta>W/2\) on the bad set, gives the claims. No claim that this additional cancellation applies to arbitrary signed coefficients.

For disjoint local plaquette marks connected to separate links of a face-separated free block, no retained mark term contains both free links. Writing each as its own incident mark plus unchanged exterior-only plaquettes, conditional covariance vanishes exactly. Therefore the covariance of the **original** marks equals that of the two true predictors. If \(D_i\) denotes the exterior-only terms plus \(\delta_{b_i}\) and \(E_i=\mathcal E_{b_i}\), the covariance expansion leaves \(\operatorname{Cov}(D_1,D_2)\); the absolute change is at most \(\|\widetilde E_1\|_2\|\widetilde D_2\|_2+\|\widetilde D_1\|_2\|\widetilde E_2\|_2+\|\widetilde E_1\|_2\|\widetilde E_2\|_2\) (tildes center under the original exterior marginal). This also works for signed linear combinations of selected plaquette terms supported on disjoint subsets of the free links, after summing their actual errors. No favorable long-distance estimate for the remaining covariance has been assumed. An absolute error upper bound on the right does not bound relative precision for a vanishing physical signal.

## 3. Exact obstruction to using radial comparison for the complete signed mark

Use six equal-coupling staples around an ordinary 4D link with neighbors chosen so each three-link exterior path has its own links. Set the first two exterior staples to \((\cos t,\pm\sin t,0,0)\) and the other four to \((1,0,0,0)\); all prescribed unit quaternions can be realized by selecting one link on each path and setting the others to identity. In a second exterior swap the first and third staples only. These are legitimate exterior configurations; continuous small neighborhoods have positive Wilson marginal density on each finite lattice. They have identical \(c,\kappa,\Delta\) and exactly identical original link law even without alignment. For \(b_1=+\beta,\ b_3=-\beta\) and all other \(b_i=0\),
\[
 \mathbb E[M_b\mid Y_\pm]=\pm\beta(1-\cos t)\,m(\beta(4+2\cos t)).
\]
Here \(W=6\beta\) and \(\Delta=2\beta(1-\cos t)\). Choosing \(t=\beta^{-1/2}\) gives a surviving predictor difference tending to 1 in lattice action units while radial Hellinger cost is **exactly zero**. Thus no bound on differences of these native signed predictors by the radial law mismatch alone, even for typical-size curvature amplitudes as a deterministic statement. This is not a Wilson lower bound on the probability of widely separated coherent neighborhoods, nor a claim that this exact contrast survives all tensor identities of the continuum stress. It identifies the extra signed exterior component to pay instead of inferring ambient decay from radial alignment.

Small local defects or matching noise also allow shared collective exterior fields (including massless shared transverse modes); no local bound here distinguishes them from a massive model. The logarithmically improved gapless, coherent-color, hidden-state and perimeter-relative controls are not bypassed. For context, [Chatterjee, Theorem 8.1](https://arxiv.org/pdf/1602.01222#page=19) bounds total Wilson action in his finite \(U(N)\) boxes; it is not invoked as a source-weighted or separation-uniform covariance bound here. The remaining target is the actual signed neutral exterior covariance in the full mark, or a genuine original-period spectral upper bound with unchanged normalization. No inverse-\(5/2\) stress moment or mass gap follows.

[Reproducible check](verify-wilson-signed-staple-prediction-2026-12-16.mjs): 2,659 quaternion, conditional-mean, exact sign-switch and one-link quadrature checks. Analytic bounds above do not rely on fitted quadrature or assumed thermal concentration.

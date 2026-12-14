# Gauge-aligned magnetic bridge on growing periodic Wilson tori

December 14, 2026 UTC · Track A C/D1 · exact base c700e59f7f82eacbfab30650a1d40f159bc922ac. Ordered compact SU(2) Wilson Hamiltonian only, fully filled cubic spatial tori L divisible by four and L≥8, N=L³, original B period, \(\beta=B\Delta\) small and \(0\le z=Bg\le z_*\). No simultaneous physical continuum, calibrated stress, or mass-gap claim.

**Results.** The fixed-torus interacting center/radial limit now compares to the full original-period measure jointly over **all** near-center Lie-algebra coordinates and **all** spatial links on growing tori:
\[
 \|\mu_{\beta,z}^{\,\mathrm{chart}}-\widehat{\mathcal P}_{L,z}\|_{\rm TV}
 \le \min\{1,C_{z_*}\beta L^3\}.
                                                                    \tag{1}
\]
The reference is the same-size interacting joint law with native magnetic weight \(e^{-zW(U)}\) and a fair common center sign, not an electric approximation or a product radial law. The key step is that the linear path displacement is a gauge rotation, and its actual magnetic cost vanishes. A separate uniform O(β) estimate compares any fixed finite number of bounded smooth magnetic marks on the original circle to the same marks at the initial spatial slice, at fixed support size and arbitrary time placement and spatial separation. The static replacement still has to transmit the moderate radial fluctuations, so this does not give a decay rate.

## 1. Uniform near-endpoint SU(2) bridge mean, including the ends of the period

Let \(x,y\in S^3\) be a fixed small distance apart, at most \(2\delta\) for a sufficiently small fixed δ. Let \(X_s\), \(0\le s\le1\), be the round-SU(2) heat bridge of duration β for generator \(\Delta_{S^3}\) in physical heat time, and \(\gamma_s\) the constant-speed shortest geodesic from x to y in unit time. In ambient \(\mathbb R^4\),
\[
 \sup_{s\in[0,1]}
 \big\|E X_s-\gamma_s\big\|\le C\beta,\qquad
 \sup_s E\|X_s-\gamma_s\|^2\le C\beta.                               \tag{2}
\]
These are uniform in x,y even if their separation is independent of β, as allowed within the fixed small ball. The mean in (2), rather than only the mean displacement magnitude, is essential.

For a proof, start with the [Doob heat-bridge equation of Hsu, §2](https://sites.math.northwestern.edu/~ehsu/Brownian%20Bridges%20on%20Riemannian%20Manifolds.pdf#page=3) and use our Laplacian rather than half-Laplacian convention. In s time the diffusion coefficient is \(\sqrt{2\beta}(I-X_sX_s^{\mathsf T})\), the sphere drift \(-3\beta X_s\), and the bridge correction \(2\beta\nabla\log p_{\beta(1-s)}(X_s,y)\). On a fixed ball around y away from the cut locus, the exact Poisson heat formula of the [periodic-center derivation](2026-12-14-wilson-periodic-center-neutral.md) gives the smooth drift
\[
 b_s(X_s)+O(\beta),\qquad b_s(u)=\log_u(y)/(1-s),\quad 0\le s\le1/2 .
\]
Indeed the logarithmic derivative of the Gaussian part is \(\log_u(y)/(2\beta(1-s))\) and the remaining derivative of \(\log(d/\sin d)\) is bounded, including \(d=0\). The remaining Poisson images and their derivatives are exponentially small on the ball, using their vanishing numerator at d=0 before division. The geodesic satisfies \(\gamma_s'=b_s(\gamma_s)\).

Choose a smooth bounded ambient extension of these drift and diffusion coefficients agreeing on a smaller fixed spherical neighborhood containing the entire geodesic with fixed margin, and stop identifying the extended process with the true one on first exit from that neighborhood. Standard martingale maximal inequality and Gronwall for the extended SDE give \(E\sup_{s\le1/2}|\widetilde X_s-\gamma_s|^2\le C\beta\); the possible exit has probability O(β). Taylor-expand the smooth leading drift in the equation for the mean of \(\widetilde X_s-\gamma_s\). Its linear part is \(Db_s(\gamma_s)E(\widetilde X_s-\gamma_s)\); the quadratic remainder has expectation O(β); and all remaining drift terms are O(β). Gronwall yields the O(β) ambient mean bound. Reinstating the true path after an exit changes the mean by O(β): true paths are bounded and the extended error on the exit event costs at most \(C\sqrt{\beta}\sqrt{\mathbb P(\mathrm{exit})}\). The second-moment bound also persists by boundedness of the true path. Reverse the symmetric original heat bridge for \(s\ge1/2\), giving (2) without an end-time singularity. No independence of \(X_s\) at different times is invoked.

## 2. Exact magnetic cancellation and bounded-color pressure

On the event G that all conjugacy angles are δ-close to one common center, write \(a_x=\epsilon\exp A_x\), \(A_x=\sqrt\beta v_x\), \(r_x=|v_x|\). For any oriented edge e from x to y, the exact bridge connects \(U_e\) to \(e^{A_x}U_e e^{-A_y}\) (the common sign drops out). A deterministic gauge path on all links is
\[
 U_e^{\rm g}(s)=e^{sA_x}U_e e^{-sA_y}.
\]
Every Wilson plaquette term and every gauge-invariant magnetic mark evaluated on this path is **identical** to its value at U. Contrast the geometric shortest link path
\[
 \gamma_e(s)=\exp\!\left(s\log(e^{A_x}e^{-\operatorname{Ad}_{U_e}A_y})\right)U_e .
\]
On the small fixed ball, their difference has norm at most \(C|A_x||A_y|=C\beta r_xr_y\); the difference is an analytic function of the two small Lie variables, vanishes identically when either vanishes, and its mixed second derivative is uniformly bounded over U and s. Thus the first-order error \(\sqrt\beta\,r_x\) of separately moving links cannot be summed as a magnetic cost. Omitting one vertex rotation would not have this cancellation.

Condition on all a,U; the free bridges on the links are independent. Let \(W_p=1-\chi_1(U_p)/2\). For the path score \(Y_p=\int_0^1 W_p(X_s)\,ds-W_p(U)\), use Taylor expansion of the smooth bounded plaquette polynomial about the four link geodesics, then apply the two estimates (2). The gauge-vs-geodesic discrepancy is deterministic. Uniformly on G,
\[
 |E Y_p|\le C\beta(1+\sum_{e=xy\in p}r_xr_y),
 \qquad {\rm Var}(Y_p)\le C\beta.                                  \tag{3}
\]
For the variance use the fixed geodesic plaque path as the deterministic comparison; Jensen in time bounds the squared error by the integrated variances about that path. No large endpoint moment is needed for the centered variance. These estimates hold for fixed noncommuting endpoints, not merely the flat chart.

The plaquette graph in which adjacency means sharing a link has bounded degree. Color it with q colors independent of L. In each color the scores use disjoint independent bridges. If \(Y\) is one bounded score, \(\log E e^{\lambda(Y-EY)}\le C_{\lambda_*}{\rm Var}(Y)\) for \(|\lambda|\le\lambda_*\), by the elementary second-order exponential remainder and \(\log(1+x)\le x\). Hölder across the q colors (with exponents q), then the within-color product, bounds the centered total log by \(C_{z_*}\beta N\); Jensen gives a zero lower for the centered term. The original Feynman–Kac multiplier is therefore \(e^{-zW(U)+h_{\rm mag}}\) with
\[
 |h_{\rm mag}|\le C_{z_*}\beta \big(N+\sum_x r_x^2\big),             \tag{4}
\]
using \(2r_xr_y\le r_x^2+r_y^2\) and bounded local incidence. This is a relative, two-sided bridge pressure estimate on G with the true magnetic interaction, not an entrywise positivity claim about signed magnetic insertions and not an observably small volume-average clipping error.

## 3. Two-sided log normalization and joint convergence

Let \(Q=\widehat{\mathcal P}_{L,z}\) be the common fair sign and joint law (4) of the earlier [exact fixed-size limit](2026-12-14-wilson-periodic-center-neutral.md). The true probability P is written in the same chart with arbitrary sign bits. On G, the relative log of their **unnormalized** densities, after a scalar independent of v,U, has bound
\[
 |h(v,U)|\le C_{z_*}\beta\big(N+\sum_x r_x^2+\sum_{e=xy}r_x^2r_y^2\big).
                                                                    \tag{5}
\]
Besides (4), the Haar Jacobian and heat prefactors produce \(O(\beta\sum_xr_x^2+\beta N)\). For the Gaussian exponents use
\[
 |d(e^A,e^D)^2-|A-D|^2|\le C|A|^2|D|^2
\]
for small Lie variables. The smooth squared-distance difference and its first derivative in either variable at zero vanish identically in the other variable: the derivative is \(-2\log_e(e^D)=-2D\), the same as the Euclidean derivative. Two Taylor integrations in **each** variable bound the difference by the displayed product using the uniform fourth derivatives away from the cut locus. Put \(A=A_x,D=\operatorname{Ad}_{U_e}A_y\) and divide by β in the heat exponent. The image remainders are uniformly exponentially small per link on G and absorbed in (5). This mixed-product bound is important: the radial tail theorem pays \(p=2\) at two distinct sites, not a putative uniform fourth moment at one.

The [original interacting chessboard estimate](2026-12-14-wilson-radial-chessboard.md) gives uniformly bounded \(E r_x^2\) and \(E r_x^2 r_y^2\) for distinct neighboring sites, for both P and Q (take their fixed-size limit for Q). For P the bad G event implies an intermediate site or a hard bond: union over sites and blocks, yielding \(CN(\beta^{3/2}+e^{-c/\beta})\). For Q it is just a radial exceedance, with the same power bound. Thus at small \(\beta N\), each conditioning on G costs at most \(C\beta N\), and (5) has expectation \(O(\beta N)\) under **both** conditioned laws.

Here is the normalization argument, avoiding an exponential bound in the total H or dropping exceptional fields whose influence is needed. If \(p,q\) are the conditional densities on G, \(\log(p/q)=h-c_0\). Jensen for the density ratios in both directions gives \(E_qh\le c_0\le E_ph\). Then
\[
 \frac{|p-q|}{p+q}=\left|\tanh\!\left(\tfrac12\log(p/q)\right)\right|
              \le \tfrac12|h-c_0|
\]
bounds the conditional total variation by a constant times \(E_p|h|+E_q|h|\). Add the two complement probabilities to prove (1). For parameters where \(\beta N\) is not sufficiently small, enlarge C and use the trivial TV bound of one. The estimate holds for the entire all-link coordinate law on the original period, with no radial or angular truncation of the target. In particular all bounded equal-time sources can use the same-size limit in the \(\beta N\to0\) regime at bounded nonzero z as well as at z=0.

## 4. Local multitime magnetic readout at uniform O(β)

Fix a finite number of smooth bounded gauge-invariant magnetic multiplication marks, each on a fixed-width finite set of links, with bounded first and second derivatives and arbitrary original-circle placements. Take their product \(F_{\rm path}\) and let \(F_0\) be the same product measured at U. C may depend on the total number of support links and derivative bounds but not on their mutual distance or L. This section assumes no electric or physical stress insertions. The good *local* endpoint event requires that only links in the marks' support have small adjacent twists with matching signs. Its complement has probability \(O(\beta^{3/2}+e^{-c/\beta})\) by the original radial site and hard-block bounds with the finite support union. One does not require the entire torus to choose the same sign here.

On that event compare the mark paths to their geodesics. At fixed a,U and conditioned on the exterior **bridge paths**, varying the finitely many support link bridges affects only a bounded number of nearby magnetic faces in the tilted path weight. Call that local multiplier \(L\), and \(L_0\) its value with the support paths replaced by geodesics but unchanged exterior. Positivity and boundedness give \(E L\ge c_{z_*}>0\) and \(E|L-L_0|^2\le C_{z_*}\beta\) by the Lipschitz face bound and (2). For the marked difference \(D=F_{\rm path}-F_{\rm geo}\), Taylor in the finitely many quaternion values at their specified times and (2) give \(E D=O(\beta)\) and \(E|D|^2=O(\beta)\). This also allows several marks on the same link at different times: the quadratic term is bounded by the sum of their individual squared deviations. Then
\[
 \big|E(LD)/E L\big|
 \le \frac{|L_0 E D|+\|L-L_0\|_2\|D\|_2}{E L}\le C\beta .
\]
The geodesic mark product is within \(C\beta\sum_{e=xy\in{\rm supp}}r_xr_y\) of \(F_0\) by the exact timewise gauge orbit. Average over a,U using the radial moment bounds and charge the bounded marks on the local bad event. This proves
\[
 \big| E_{\rm actual}(F_{\rm path})-E_{\rm actual}(F_0)\big|
 \le C_{F,z_*}\beta.                                               \tag{6}
\]
By applying (6) also to individual marks, connected bounded magnetic readouts pay this same additive cost relative to the true equal-time connected covariance. Combining (6) with (1) pays an \(O(\beta N)\) comparison to the same-size joint limit. The leading radial conditional mean in that limit is still the actual \(R_p\) response, not assumed decorrelated.

## 5. Controls and decisive next step

- A broken gauge path, missing one adjacent vertex rotation, can produce a linear plaquette error, so the cancellation does not license arbitrary coupled coefficient errors. The analytic mixed distance bound, not a fourth moment estimated by a cutoff, pays the uncut normalized joint comparison.
- For z=0, (1) recovers and strengthens the prior growing folded-radius approximation rate and includes all presented link variables. At bounded nonzero z it keeps the original magnetic factor rather than using an electric proxy. Inequality (6) changes the observation slot only within the stated bounded magnetic class; in particular it is not a contour deformation for real-time or an equality of endpoint/kinetic insertions.
- This proves neither uniform radial decay nor normalized-source stability for an unbounded or mesh-amplified stress. A small absolute \(O(\beta N)\) error cannot price a vanishing relative response or spend the inverse-5/2 moment. The limit \(\beta L^3\to0\) at the ordered regulator is not the prescribed physical spatial/volume continuum limit. The center sign, Maxwell/log-soft and hidden-state controls still preclude a gap inference from this comparison.
- [Fixture](verify-wilson-gauge-aligned-bridge-2026-12-14.mjs) independently checks 60 mixed distance and link errors, 15 exact gauge-loop cancellations and 15 corresponding adverse missing-rotation controls; 60 SU(2) Poisson-kernel radial quadratures covering near-end readouts; and 32 logarithmic normalization comparisons. These are finite cross-checks; (2) is the analytic bridge proof, not an inference from the quadrature.

**Next decisive test:** rather than further optimizing this volume comparison, find a source-relevant upper on the ordinary radial magnetic covariance of the same-size model, or a proved calibrated scalar cancellation. Neither high-radius suppression nor an O(βN) reduction controls the moderate radial sector.

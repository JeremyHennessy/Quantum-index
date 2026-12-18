# Joint ordinary Wilson force control with the moving exterior retained

December 18, 2026 UTC · Track A/A3–D1. Finite periodic spatial cubic lattice with side lengths at least 16; ordered Hamiltonian-time compact SU(2) regulator, \(H=-a\sum_e\Delta_e+\kappa W\), \(a=(2\kappa)^{-1}\), physical Gauss projection, original period \(B\ge B_0>0\). Let \(S_e\) be the four-staple vector, \(r_e=|S_e|\), \(D_e=r_e-u_e\cdot S_e\), and \(\rho\) the original normalized physical Gibbs law. There are \(c,C>0\) independent of spatial volume, period, the prescribed set \(A\) and sufficiently large \(\kappa\), such that
\[
 \rho\!\left[e^{c\kappa\sum_{e\in A}D_e}\right]\le C^{|A|}.
\]
This includes dense sets (with fixed smaller \(c\)) and arbitrary late cooling. It is an upper-tail estimate, not an ordinary covariance bound. In particular for \(M=\sum_{e\in A}\kappa|\nabla_e W|^2\),
\[
 \rho\{M\ge t|A|\}\le \exp[-(ct/8-\log C)|A|].
\]
Here the complete moving exterior is integrated under the true law; no spatial or time independence is assumed.

## 1. Spatial compatibility and the two bad-staple laws

First require the link starting vertices of \(A\) to have pairwise periodic \(\ell^1\) distance at least nine. For \(e=(x,i)\) choose its witness \(f_e=(x,i+1\bmod3)\). Every link start in a plaquette incident to \(e\) or \(f_e\) lies within distance two of \(x\): for a direction \(k\ne i\), the plaquette starts at \(u=x\) or \(u=x-\hat k\) and its link starts are \(u,u+\hat i,u+\hat k\); the same reasoning applies to \(f_e\). This proves that the witness patches are disjoint and no original potential term simultaneously touches two patches. Minimizing over \(A\) removes the incident plate terms and replaces their blocks by \(4-|S_e|\). A new block touches no witness from a different patch, so the local Lipschitz support and simultaneous patch compatibility persist. In the original law and the law \(H_o\) minimizing out all of \(A\), respectively, for any subset \(J\subset A\)
\[
 \rho\!\left[\prod_{e\in J}Q_e\right],\
 \rho_o\!\left[\prod_{e\in J}Q_e\right]\le e^{-c_0\kappa |J|},\qquad Q_e=1_{\{r_e\le1/8\}}.
\]
For the original law use the actual \(\{e,f_e\}\) two-link excess on each marked patch and the [compatible short-slab excess estimate](2026-12-18-wilson-short-slab-thermal-excess.md). In the minimized law use only \(f_e\): its excess there equals the \(\{e,f_e\}\) original excess when the \(e\)-coordinate is minimized at the current \(f_e\), exactly as in the [one-link proof](2026-12-18-wilson-ordinary-link-angular-scale.md). All other minimized terms are independent of \(f_e\), by the just-proved support assertion. The [instability lower bound](2026-12-18-wilson-two-link-staple-instability.md) is then at least \(3/4096\) on \(Q_e\), uniformly. Neither inequality conditions on realized exterior values. Both are original-period trace statements, with possibly different constants absorbed into \(c_0\).

## 2. Keep the product of half wells, not a product of Gibbs laws

Compact fibres separate in the potential at these active links:
\[
 H=H_o+K_A+\kappa\sum_e D_e,\qquad H_*=H_o+K_A+(\kappa/2)\sum_eD_e.
\]
Take the product of the one-link positive normalized smooth tilts from the prior proof. For an exterior derivative, the log derivative of the product is the sum of conditionally centered single-fibre log derivatives; mixed fibre integrals vanish. Active derivatives also give exactly the sum of local costs. Gauge equivariance of the product preserves the physical sector. Therefore \(I^*HI\le H_o+C m+C\kappa\sum_eQ_e\) where \(m=|A|\). The same two spectral Jensen steps and the singleton case of the joint rarity bound give \(Z_H(B)\ge e^{-C B m}Z_o(B)\).

For the upper bound on \(Z_*\), use a single shared Haar twist and the [one-cut heat Jensen](2026-12-18-wilson-ordinary-link-angular-scale.md) on the **sum** of half wells. It places all insertions at one common time; conditional on the twist and the exterior path, the free rotor paths then integrate separately, and each twisted active diagonal is bounded by its own untwisted constant. The exterior trace with the resulting product is kept intact. Bound each good rotor integral times its free diagonal by a uniform constant, and each bad one by that constant times \(1+\kappa^{3/2}\). The exterior factor is at most
\[
 C_{B_0}^m\,\rho_o\!\left[\prod_{e\in A}(1+\kappa^{3/2} Q_e)\right]
 \le C_{B_0}^m(1+\kappa^{3/2} e^{-c_0\kappa})^m .
\]
The last step is positive subset expansion and the joint rarity bound, **not** an independence assumption. Thus \(\log(Z_*/Z_H)\le C m(1+B)\). Standard transfer positivity has a wider context in [Osterwalder–Seiler](https://www.sciencedirect.com/science/article/pii/0003491678900398); here all bounds use the stated ordered Hamiltonian regulator and do not identify its stability with native isotropic finite-step stability.

Choose \(J_e=\chi(r_e)D_e\) as in the single-link proof. Their derivative supports are disjoint, so \(|\nabla\sum_eJ_e|^2=\sum_e|\nabla J_e|^2\le C\sum_eD_e\). The same weighted form estimate with the half wells, followed by short-slab Schatten Hölder with the original unweighted complementary heat, bounds \(\rho[\exp(2\epsilon\kappa b\sum_e J_e)]\le C_{B_0}^m\), \(b=\min(1,B/2)\). Pointwise \(D_e\le J_e+8Q_e\). Cauchy–Schwarz in the original equal-time law and the joint rarity bound yield
\[
 \rho[e^{c\kappa\sum_eD_e}]
 \le (\rho[e^{2c\kappa\sum_eJ_e}])^{1/2}
 \left(1+(e^{16c\kappa}-1)e^{-c_0\kappa}\right)^{m/2} .
\]
Take \(2c\le2\epsilon\min(1,B_0/2)\) and \(16c<c_0\). This establishes the dispersed result. The constants remain bounded in the cold limit at every fixed finite spatial regulator, whose positive compact heat kernel gives the unique gauge-invariant ground state.

## 3. Extend to dense force sums; do not infer connected concentration

Color the conflict graph on oriented links, with adjacency when starting vertices are at distance at most eight. Its maximum degree plus one is at most \(K=3\cdot17^3\), uniformly on the torus, including multiple orientations at the same site. Hölder on the \(K\) separated colors gives
\[
 \rho[e^{(c/K)\kappa\sum_{e\in A}D_e}]
 \le\prod_{j=1}^K \rho[e^{c\kappa\sum_{e\in A_j}D_e}]^{1/K}
 \le C^{|A|/K}.
\]
Rename constants if desired. Combining \(|\nabla_eW|^2\le8D_e\) with Chernoff gives the stated force bound. Also, any prescribed \(A\) has a color class of size at least \(|A|/K\), so the all-bad event in the **original** law is at most \(\exp(-c_0\kappa |A|/K)\). This includes connected geometric sets; the proof does not use independence of nearby stencils. It is finite-volume and uniform in the size of the prescribed set, not uniform over a union of all shapes without paying their entropy.

## 4. Refutation controls and proof boundary

A bound of the displayed exponential-moment type alone has no spatial decay: take every \(\kappa D_e\) equal to the same Bernoulli \(Y\), with values 0 and 1. It obeys the joint bound with \(C=e^c\), all cancellation indicators can vanish, and different \(\kappa D_e\) have covariance \(1/4\) at all separations. More physically, the [Maxwell comparison](2026-12-18-wilson-staple-exterior-stress-split.md) suppresses force contributions by extra frequency powers while leaving leading stress weight in the exterior term. The example is a logical countermodel, not a law for Wilson; the Maxwell analogue keeps actual gapless propagation. Coherent near-minimizers and hidden neutral weight are not ruled out. No gain in the original signed physical stress moment is proved, nor may this bound justify replacing the source by a cutoff without a relative estimate. It pays upper tails of ordinary force sums, including dense sets, and specifies why further one-time absolute tail improvements cannot settle the remaining connected estimate. The next decisive investigation should target a two-time signed exterior contribution or a source-relative comparison, rather than another one-time concentration certificate.

[Reproducible internal fixture](verify-wilson-joint-ordinary-link-scale-2026-12-18.mjs) checks 214,335 periodic support relations, exact subset algebra and nonproduct finite-law identities. Finite tests do not replace the analytical trace proof or constitute external peer review.

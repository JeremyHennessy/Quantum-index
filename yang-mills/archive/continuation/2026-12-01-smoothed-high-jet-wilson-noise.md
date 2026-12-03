# Arbitrarily high zero-jet order does not control the coincident norm of a smeared Wilson source

**2026-12-01. Actual periodic Wilson law on the dyadic weak-coupling family. A norm obstruction, not a separated-correlation obstruction.**

[Smearing suppresses high translation differences](2026-12-01-fixed-smearing-zero-jet-removal.md) by exact summation by parts. General higher-weight radial matching does not imply that translation structure. A family of real gauge-invariant cylinders gives a lower bound on its remaining coincident microscopic noise even after fixed physical averaging.

Fix an integer \(q\ge2\) and let \(Q_x^{(q)}\) sum \((1-h_p)^q\) over the same signed clover faces used in the [zero-jet example](2026-12-01-jet-null-source-size-obstruction.md). This is a signed-axis scalar and its smooth radial jet first can occur at order \(4q\). By taking \(q\) large it matches the zero polynomial through any prescribed finite engineering grade. Let \(f\) be nonnegative smooth compactly supported in a fixed physical cube, bounded below on a smaller cube. Use a fixed spatial displacement with the translated and original test supports disjoint with a positive separation on the torus (use a mesh-aligned approximate displacement at each cutoff). Set
\[
 Z_{a,q}=a^4\sum_x f(ax)\,[Q_x^{(q)}-Q_{x+B_a}^{(q)}].
\]
Its finite mean vanishes exactly by translation invariance. On the original smaller cube, rewriting as a plaquette sum gives the coefficients of all plaquettes near an interior link between \(c_f a^4\) and \(C_f a^4\), with the same positive sign.

## A true-law norm lower bound

Select parallel links in the smaller cube on a separated three-grid, leaving a fixed microscopic margin. There are at least \(c a^{-4}\) such links and no plaquette contains two. Given all other links, the selected links are independent under the actual Wilson law. In \(Z_{a,q}\) they occur in disjoint plaquette terms, so the conditional variance adds their individual conditional variances.

Around a selected link combine the six incident oriented staples into unit vectors \(n_p\) so \(h_p=U\cdot n_p\) for the link quaternion \(U\in S^3\). Conditional on the exterior its density is proportional to \(e^{\lambda n\cdot U}\), where \(\lambda=\beta|\sum_p n_p|\le6\beta\). A fixed large \(K\) makes the event \(\|U-n_p\|\le K/\sqrt{\beta}\) for all six plaquettes have probability at least \(1/2\), uniformly in the small mesh, by the [actual one-plaquette chessboard bound](2026-11-30-partition-ratio-and-mask-saturation.md) and a union bound. On that event the exterior staple set necessarily obeys \(\lambda\ge3\beta\) and \(\|n_p-n\|\le C K/\sqrt\beta\) for each \(p\). These latter properties depend only on the exterior, so at least half the exterior marginal has them. This is not a uniform assertion about arbitrary staples.

For any such exterior compare two regions for the conditional \(U\): one within \(1/\sqrt\beta\) of \(n\), the other in a shell \([J/\sqrt\beta,(J+1)/\sqrt\beta]\) in group angle about \(n\), with fixed \(J\gg K\). Both have conditional probability at least a strictly positive constant independent of \(\beta,\lambda\in[3\beta,6\beta]\), by the rescaled \(S^3\) radial tilt. On the first region all \(1-U\cdot n_p=\|U-n_p\|^2/2\) are at most \(C_K/\beta\). On the second every one is at least \(c J^2/\beta\), using that angle and chord distances are uniformly equivalent at those small angles. Choose \(J\) large enough that the corresponding values of the positive weighted sum of the six \(q\)-powers differ by at least \(c_{f,q}a^4\beta^{-q}\). The independent-two-samples expression for conditional variance gives a lower bound \(c a^8\beta^{-2q}\) there. Taking the exterior expectation and summing selected links gives
\[
 \operatorname{Var}_{\rm Wilson}(Z_{a,q})\ge c_{f,q} a^4\beta^{-2q},\qquad
 \|Z_{a,q}\|_2\ge c'_{f,q}a^2\beta^{-q}.
\]

For \(\beta\) only logarithmic in \(1/a\), the engineering normalization \(a^{-4}\) alone does not make this error small in coincident \(L^2\), no matter how large the fixed smooth jet order. This does not give a lower bound after an arbitrary unknown running normalization, nor on the cross-covariance of two separated packets. In fact the proof isolates independent conditional link noise, which is precisely the kind that can have no direct separated covariance after conditioning. An argument using ordinary norm closeness of matched sources is too strong unless it uses additional input; the physically relevant target is separated, calibrated response.

Geometry fixture: three nonwrapping parallel-link packings on periodic sides 12, 18 and 24 checked 124416, 629856 and 1990656 plaquettes respectively, with at most one selected link on every face. The analytic variance bound concerns true Wilson expectations and does not rely on numerical sampling. No continuum gap or conclusion about the full pinned cost contract.

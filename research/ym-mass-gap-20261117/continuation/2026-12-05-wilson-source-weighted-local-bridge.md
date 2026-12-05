# Local bridge tails under the separated, physically normalized Wilson source weight

December 5, 2026 UTC · Track A C/D1 · base 80962f8439f52d011eda9c15209ea993a8ceccdd.

The [rectangular bridge bound](2026-12-05-wilson-planar-strip-bridge-weight.md) paid an exponential prefactor in the whole slice size. Here a local overlapping budget eliminates that prefactor on actual four-dimensional periodic Wilson pages. On a qualifying retained cut it transfers to the positive square of the conditional **physically normalized** trace source, using two perpendicular cuts and only fixed separated source norms. It pays a specified class of exceptional bridge events, not the complete stress-trace covariance.

## Local action charge and mixed-axis kinetic budget

Take the same marked one-step spatial plaquette prism anywhere on a nonaliasing actual Wilson page with periodic t and one of the plaquette directions x periodic. Write \(h=1-\operatorname{Re}U\). At the two endpoints let \(B=\{\theta(U_p)+\theta(-V_p)\le\delta\}\) for fixed small \(\delta>0\); at one chosen prism side mark \(e^{(1-r)\beta h_*}\), \(0<r<1\). The other three time-like faces have prices \(h_1,h_2,h_3\), and \(h_V=h_p(V)\). The [transported increment calculation](2026-12-05-wilson-planar-strip-bridge-weight.md) applies to the four face products without integrating away other links. It gives \(r h_*+\sum_i h_i\ge E_r-\delta\) and \(h_V\ge1+\cos\delta\) on B, with the exact compact rate \(E_r\) from the [antipodal bridge](2026-12-05-wilson-single-square-bridge-price.md). For \(0<\tau<1,\ 0<\sigma<r(1-\tau)\) this implies the pointwise inequality
\[
 W:=1_B e^{(1-r)\beta h_*}
 \le e^{-\beta J}\exp[\beta((1-r+\tau r)h_*+\tau\sum_i h_i+\sigma h_V)],
 \quad
 J=\tau(E_r-\delta)+\sigma(1+\cos\delta).
\]
This holds off B because the left side vanishes there. It is not a pointwise transfer-kernel quotient bound.

Pick \(a\) with \(1-r+\tau r<a<1-\sigma\). Ordinary Hölder with weights \(a,1-a\) lets one use the [original-period joint kinetic energy comparison](2026-12-05-wilson-open-side-joint-energy-moment.md) in two different transfer directions on the **same** full Wilson law. The four time-like marks use t, with boosted coefficients \((1-r+\tau r)/a,\tau/a<1\); the spatial endpoint mark uses x, with coefficient \(\sigma/(1-a)<1\). The estimate is
\[
 \mathbb E_\mu W\le C e^{-\beta J},\quad
 C=\left(1-\frac{1-r+\tau r}{a}\right)^{-3a/2}
   \left(1-\frac{\tau}{a}\right)^{-9a/2}
   \left(1-\frac{\sigma}{1-a}\right)^{-3(1-a)/2}.
\]
This uses the positive original transfer in the separate directions (standard [Lüscher transfer](https://bib-pubdb1.desy.de/record/396349)); no probabilistic independence between the time-like and spatial actions. Both C and J are independent of the total spatial size and the original periods. With fixed \(r\), taking \(\delta,\tau\) small and \(\sigma\) close to \(r(1-\tau)\) proves any fixed rate below \(2r\) for sufficiently small neighborhoods, not uniform constants as the budget approaches saturation. For a set of k prisms with no repeated marked faces, the same proof gives \(C^k e^{-k\beta J}\), including neighboring prisms if their charged faces are distinct. It is a joint bound in the full Wilson law, not a power of a claimed independent probability.

## Transfer to a genuine qualified source tilt

Use the [two-cut source comparison](2026-12-02-orthogonal-reflection-source-weighted-cut-tails.md). In four dimensions place the prism entirely within the retained three-dimensional site cut normal to the direction omitted by its three axes. Thus both endpoint loops and all their time-like side faces are cut-measurable. Place all prisms strictly in the positive half for a second orthogonal reflection \(\pi\), separated from a real, signed, physically normalized trace packet F in the specified opposite half and away from antipodal seams as in that result. Let \(f(C)=\mathbb E_\mu[F\mid C]\), \(M_2=\mathbb E_\mu f^2>0\), and \(\nu_F=f(C)^2\mu/M_2\). The previous comparison gives
\[
 \mathbb E_{\nu_F} W\le K_F\sqrt{\mathbb E_\mu[W\pi W]},
 \qquad K_F=\sqrt{M_4}/M_2
\]
with the four distinct separated reflected sources defining \(M_4\), not a coincident global fourth moment. Use the actual qualifying \(M_2,M_4\), with their prescribed order of limits (see the [native separated-test interface](https://alexisdpc.github.io/yang-mills/references/assessment-1-2026-11-10.pdf#page=6)). Where \(K_F\) is uniform, its factor does not consume the exponential estimate. For arbitrary cutoff-dependent F retain \(K_F\) explicitly.

Since W and its reflection have disjoint charged faces, the joint estimate applies to their product with two action charges: \(\mathbb E_{\nu_F}W\le K_F C e^{-\beta J}\), including a factor \(C^k e^{-k\beta J}\) for k prisms if all \(2k\) charged sets are disjoint. This keeps the positive source normalization and full Wilson return paths without using a source supremum or a small-strip prefactor. It requires that the prisms genuinely lie on the retained cut; moving them off-cut and inserting an unverified conditional probability into the reflection bound is not legitimate.

Separate internal review verified the cut and reflection geometry, coefficient budgeting, and full-period normalization. [Checks](verify-wilson-source-weighted-local-bridge.mjs): 5,083 exact rational budgets, 576 prism placements, and 2,880 reflection identities. This result excludes these large-angle marked exceptions from a qualifying one-source cut budget. It does not bound ordinary coherent small fluctuations, off-cut exceptions, both interacting source copies, or the complete signed connected covariance at fixed physical separation. The inverse spectral moment and mass gap remain open. The next useful problem is the typical coherent part or a justified two-marker extension, not finer optimization of this rare angle.

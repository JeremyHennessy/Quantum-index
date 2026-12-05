# The closed Wilson seam comparison survives its actual side-profile law

December 5, 2026 UTC · Track A C/D1 · base 687f63c9e65572055d1090ca15a10a28feb66c5b.

The [closed two-pulse kernel](2026-12-05-wilson-closed-seam-two-pulse.md) was relative only for prescribed capped profiles. Here the capped comparison is lifted to the actual joint side histories, including unbounded signed probes with finite base second moment. The proof retains the loop holonomy, controls its tails without splitting correlated plaquettes into independent ones, and pays the normalization before comparing the signed responses. It is a restricted scale comparison, not decay.

## Geometry and actual one-face ceiling

Take the same isotropic compact SU(2) two-pulse geometry, with the standalone sides open in the common interface normal and periodic in both tangential spatial directions and in time. The consistently oriented m-edge simple crossing cycle has, on each side, a nonaliasing plaquette disk in the tangential plane with \(A\le C_0m^2\) plaquettes; assume it can be assembled by single-face gluing along connected boundary arcs with no self-identification (a rectangle suffices). Use the larger area A if the two sizes differ. Every actual temporal side increment has the [one-face exponential ceiling](2026-12-05-wilson-two-time-electric-adjoint-insertion.md#uniform-ceiling-and-what-it-does-not-buy), \(\mathbb E e^{c_0\beta\theta_p^2}\le C\), where \(\theta_p\) is the bi-invariant SU(2) angle. For disk faces the same inequality follows by using a tangential periodic axis as the transfer direction **on the standalone side only**, since the plaquette then crosses a kinetic step and the remaining open direction is internal to the slice. This does not rotate the coupled seam or assert an analogous bound with arbitrary exterior conditions. The proof relies on the same unnormalized kinetic character multiplier comparison; background Wilson representation identities are as in [Oeckl and Pfeiffer](https://arxiv.org/abs/hep-th/0008095).

When gluing a face along an arc, conjugate its based word by the prefix to the arc and multiply so the arc cancels. Iteration expresses the boundary as an ordered product of one transported face per disk square (with orientations); concatenated transporters need not be independent. Hence bi-invariance gives
\[
 |a|=\sqrt\beta\,\theta(W_L)\le\sum_{p\in D_L}\sqrt\beta\,\theta_p .
\]
The same holds for b. Convexity of \(u\mapsto e^{c_0u^2}\) now bounds \(\mathbb E e^{c_0|a|^2/A^2}\le C\) and \(\mathbb E|a|^2\le C A^2\), and identically for b. No product measure on the disk and no cancellation in its total curvature is assumed. Outside the identity chart one may choose a bounded measurable principal log with the correct angle; branch choices at the antipode do not enter the good event.

## Actual signed comparison after normalizing

Let \(\mu\) be the product of the two actual standalone side laws (not a plaquette product). Define \(K_G\) by the prior cycle formula on all profiles and use \(\nu_G=K_G\mu/Z_G\). In the exponent \(\|c\|^2=|a-\mathrm{Ad}_H b|^2/m\) and \(\|d\|^2\le 2\sum_e(|\ell_e|^2+|\rho_e|^2)\). By the preceding one-face ceiling, Jensen on \(\mu(dL,dR)\,dH\) gives
\[
 Z_G\ge\exp[-C(m+A^2/m)]\ge e^{-C'm^3}.
\]
In particular, using only marginal boundedness without paying the true tilted normalizer would not suffice. The normalized-at-zero compact opened kernel \(K_\beta\) is globally bounded above by \(1/B_\beta(0)\le e^{Cm}m^{3/2}\). This uses the previous cycle's zero-profile relative estimate and the raw compact kernel bounded by 1. Let \(G\) be the common prescribed profile cap \(S=\beta^{1/96}\). Uniformly in the remaining side volumes and every qualifying m with \(m\le\beta^{1/400}\), the union bound gives
\[
 \mu(G^c)\le Cm e^{-c S^2/A^2}
 \le Cm e^{-c\beta^{13/1200}}.
\]
In particular, \(13/1200>3/400=9/1200\), the latter exponent controlling the possible normalizer cost. By Cauchy–Schwarz both outside-cap numerators for any signed \(F\in L^2(\mu)\), divided by \(Z_G\), are at most \(e^{-c'\beta^{13/1200}}\|F\|_{2,\mu}\) at large β. On G the error is relative \(O(\beta^{-1/4})\) times the Gaussian weighted integral of \(|F|\). Apply this also to 1 to compare normalizers, then pass from the opened compact law to the true original period using the normalized global \(1+O(\eta)\) density ratio of the positive complementary-arc comparison. The result is
\[
 |\nu_{\rm true}(F)-\nu_G(F)|
 \le C(\beta^{-1/4}+\eta)\nu_G(|F|)
       +C e^{-c'\beta^{13/1200}}\|F\|_{2,\mu}.
\]
This is a comparison for signed functions of the complete pair of side histories, without conditioning away their collective circulations. It applies to products of two square-integrable side probes by the base-product \(L^2\) identity. It does not independently bound their Gaussian-tilted expectations or prove that the underlying side law loses memory.

## Verification and limits

A separate internal referee checked the disk-angle bound, relative-mass payment, and tail exponents. [Fixture](verify-wilson-closed-seam-actual-side-law.mjs): 10,000 exact quaternion checks of two oriented faces under noncommuting gluing and the strict rational exponent margin. The face-gluing proof and signed comparison are analytic; fixtures are not substitutes or external review.

At logarithmic mesh coupling this remains a physically shrinking seam. There is no area-cancellation gain for typical holonomies in this bound, and an Abelian Gaussian cycle also retains a collective mode. For the complete physical stress trace neither the seam error after its physical amplification nor long-distance connected decay has been established. The remaining task is an interacting typical-profile or source-weighted estimate at fixed physical scale; do not optimize this microscopic exponent as a substitute.

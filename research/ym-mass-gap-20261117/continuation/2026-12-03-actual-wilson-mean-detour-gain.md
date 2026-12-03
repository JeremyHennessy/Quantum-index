# The actual mean SU(2) detour gain exceeds one

December 3, 2026 UTC. Track A / C. This sharpens the [unconditional-probability and private-hinge tests](2026-12-03-wilson-interior-detour-attenuation-obstruction.md) on the untouched homogeneous SU(2) Wilson law. We use [the established periodic equipartition](2026-12-02-actual-wilson-equipartition-and-harmonic-mean.md) on **equal-sided isotropic four-dimensional** compatible pages, including its growing-side and log-period requirements, and the marked-action moment as in both linked reports. No use of hypothetical independent plaquettes or uniform source sup norms. [Chatterjee's weak-coupling free-energy work](https://arxiv.org/abs/1602.01222) is prior art for the bracketing method; the exact SU(2) equipartition normalization used here is that of the linked in-project proof.

## 1. Distributional expansion in the original law

Use the six oriented staple targets z_l, s=|Σ_l z_l|, R=6−s, A=beta Σ_l(1−U·z_l) and X=beta R. Write r(b)=I_2(b)/I_1(b), b=beta s, and G=6r(b)/s (continuous at zero). The exact conditional mean of A given the exterior of the integrated link is
```
E[A | exterior] = X + b(1−r(b)).
```
For the axial variable y=1−x of the positive conditional quaternion law at strength b, the [radial integration by parts](2026-12-03-wilson-interior-detour-attenuation-obstruction.md) gives
```
b(1−r(b)) = 3/2 − (1/2)E_b[y/(2−y)] .
```
The error is O(1/b) for b≥1: on y≤1 the ratio is at most y, whose mean is at most 3/(2b); on y≥1 integrate exp(−b y)y^(3/2)(2−y)^(-1/2) and divide by the axial normalizer bounded below by c b^(-3/2). The singular endpoint is integrable. At b=0 the conditional energy correction is zero by continuity.

On s≥5 use the exact identity
```
beta(G−1) = X/s − 6 b(1−r(b))/s² .
```
Replacing s by 6 and the radial correction by 3/2 costs at most C(1+X²)/beta, since |1/s−1/6|=R/(6s). The good event complement is contained in {A>beta}, because R≤A/beta deterministically; the actual marked-action moment pays its exponentially small probability. There use G≤2 beta and X≤6 beta. In particular for any fixed 1≤p<∞ the actual law has
```
|| beta(G−1) − (X−3/2)/6 ||_p ≤ C_p/beta.
```
This is a uniform fixed-order statement, not uniform at p growing with refinement.

The conditional energy identity and the same tail estimate give E X = 6 beta E h_p −3/2 + O(1/beta); all face expectations are equal on the stated torus. Equipartition gives beta E h_p→3/4. Consequently
```
beta(E G−1) = beta E h_p −1/2 + O(1/beta) → 1/4.
```
Thus the mean gain itself exceeds one at sufficiently large coupling. This excludes treating an **unweighted averaged** detour gain as a damping factor, even though aligned staples alone have gain below one.

## 2. A gain–roughness correlation survives the full ambient average

On the actual original law the private-hinge argument also applies at a larger fixed threshold. Conditional on its complement, the rare-outside-cap event beta|z_1−z_2|²≥24 has probability bounded below by a fixed c>0. For beta≥13 the worst concentration is 6 beta with the cap about its own axis, and the interval y∈[12/beta,13/beta] in that density gives a numerator ≥sqrt(12) exp(−78) beta^(-3/2), divided by a normalizer ≤C beta^(-3/2). Pair geometry gives X≥beta |z_1−z_2|²/4≥6 on that event. Since E X→3, for sufficiently large beta the variance obeys Var X≥4c. The L² expansion above, with bounded L² norm of X from the original marked-action budget, gives
```
beta Cov(G,X) = Var(X)/6 + O(1/beta),     liminf beta Cov(G,X) ≥ 2c/3 >0.
```
This is a local covariance in the genuine ambient law, not just a calculation at a prescribed exterior. It does not assert that the correlated gain and a specified *remote stress source* have nonzero covariance.

## 3. The exact next unpaid separated term

For the two-staple contrast D and its mean detour J in the prior report, E[D|exterior]=GJ and |J|≤2A. Let F be centered in the original law with all dependencies in an open half opposite the full pivot star and with actual reflected budget C_F=E[F θF]. Multiplying the L⁴ expansion by J and using the uniform L⁴ moment of A gives the L² pairing remainder O(1/beta) after rescaling. Reflection Cauchy–Schwarz therefore gives
```
beta(Cov(F,D)−Cov(F,J))
  = (beta E h_p−1/2) Cov(F,J)
    + E[F (X−E X) J]/6
    + O(beta^(-1) sqrt(C_F)).
```
This uses actual reflected normalization, not a coincident norm of F. The second term can have either sign and is unpaid at physical separation. The positive mean correction and the surviving local gain variation do not decide it. Iterating the leading unweighted replacement, or assuming the gains decorrelate, is not justified. The result is not physical infrared decay or a mass gap; a gapless comparator is not excluded by local thermal statistics. After the pointwise and averaged variants fail, prioritize a different source-weighted mechanism, e.g. a **signed block contraction** with its retained direction kept explicitly, not further coefficients of this detour gain.

The radial rate, uniform L^p expansion, mean constant, cap argument and reflected pairing were checked by a separate internal referee. [Numerical radial fixture](verify-wilson-mean-detour-gain.mjs) checks 185 radial quadrature comparisons, 185 gain remainders and nine centered-clock checks. This is neither a full-lattice numerical measurement nor interval certification. No originality claim.

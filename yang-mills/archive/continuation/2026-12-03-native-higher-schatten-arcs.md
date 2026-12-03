# Higher reflected budgets for the complete signed Wilson source

December 3, 2026. Unlike the seam controls, this uses the **original uninterrupted isotropic Wilson transfer** and the complete signed native packet. It strengthens the earlier square-root high-common-energy bound and gives separate controlled contributions when only one endpoint is high. It is still conditional on genuine Gibbs spectral information; no smallness of the original isotropic Gibbs tail is assumed.

## A fixed higher-order signed budget in the unmodified period

Let A be the actual vacuum-normalized transfer, Z=Tr A^N, and B a real signed complete native source block of d full steps, with its original physical normalization and positive clearances. The reflected source is B*. Work on compatible pages so that the block and its reflections have the true qualified source placement. Fix an integer p≥2 and assume N≥2pd. Set L=N/(2p)−d. Fractional powers below split genuine blank factors algebraically; no noninteger Wilson-slice law or source truncation is used.

[Araki's trace inequality](https://doi.org/10.1007/BF01045887) gives
```
||B A^L||_(2p)^(2p) ≤ Tr[(B*B)^p A^(2pL)],
||A^L B||_(2p)^(2p) ≤ Tr[(BB*)^p A^(2pL)].
```
For example use the positive operands B*B and A^(2L). The right sides are actual normalized signed-source tests when divided by Z: 2p reflected or original packets on disjoint supports, followed by N−2pd unmarked steps. Their total physical footprint is fixed for each fixed p. Thus their boundedness on the qualifying ordered pages follows from the pinned separated-test convergence with fixed support and arity, in the same sense as the [verified four-copy case](2026-12-03-actual-complete-cut-source-weighted-rare-midpoint.md). No coincident-source moment, arbitrary moving packet geometry or uniformity in p is required.

To use either arc, set W_x=A^x B A^(L−x), 0≤x≤L. Three-lines in Schatten 2p bounds its norm by the geometric interpolation of the two one-sided norms: use the analytic function A^(Lz) B A^(L(1−z)); imaginary powers on the two boundary lines act by unitaries on the positive spectral support. Prove first on finite spectral cutoffs; compactness and convergence in S_(2p) justify the limit. If there is a zero spectral subspace, all positive-blank spectral weights vanish there and compression to the support causes no loss. The zero-padding case is read directly. Let
```
q_(p,x)=||W_x||_(2p)/Z^(1/(2p)).
```
Both endpoint bounds and their interpolant are therefore bounded on the declared pages.

## Two-sided absolute-energy filters with optimal allocation of the original blanks

Let g,h be the two positive unmarked gaps, g+h+2d=N, and let P,Q be spectral projections for physical absolute energies in those two arcs. They only restrict the positive reflected spectral sum; no change to the measure or signed packet is made. Choose x∈[0,L] with u=g−2x≥0 and v=h−2(L−x)≥0. The reflected filtered weight is exactly
```
C(P,Q) = Tr(P A^g B Q A^h B*)/Z
       = Tr(P A^u W_x Q A^v W_x*)/Z .
```
Indeed the two factors W_x and W_x* together consume 2x and 2(L−x) steps from the respective arcs. Define π(P)=Tr(P A^N)/Z. Exact same-period Schatten Hölder, with (1/(2p)+1/(2p)+u/N+v/N=1), yields
```
0 ≤ C(P,Q) ≤ q_(p,x)² π(P)^(u/N) π(Q)^(v/N).
```
A zero residual length uses the projector operator norm and does not take a limit at π=0. A zero projection gives zero pair weight. Nonnegative pair multipliers bounded by one obey the same upper because the pair expansion has positive squared matrix-element weights.

For both endpoints above a common threshold M this pays the stronger exponent (1-1/p) on the original Gibbs tail π_N(M). Given only this Schatten budget the exponent is sharp in a positive commuting fixture: set B=b₀P A^d on the tested spectral subspace. Then q_(p,x)=|b₀|π(P)^(1/(2p)) and the filtered weight is |b₀|²π(P), giving exact equality. This does not assert sharpness in Wilson theory.

For only one high endpoint on the g arc, spend as much padding as possible from its opposite gap h, i.e. x=max(0,L−h/2). Its retained Gibbs power becomes min(g/N,1−1/p), the largest possible with this allocation. The analogous h-arc bound uses x=min(L,g/2). Take the minimum over available qualified budgets if the q values are known separately. This controls one-high contributions without pretending both endpoint energies are high, and explicitly exposes the weakness of a very short protected gap.

## Frequency-sensitive matched bins, if a genuine screen is available

For disjoint spectral bin projections P_i, Q_i along any one-to-one matching, insert W_i=P_i W_x Q_i in the corresponding trace. The match can be selected by averaging matching scalar phases separately on rows and columns, which is contractive in S_(2p). The matched blocks occupy mutually orthogonal rows and columns, hence Σ_i ||W_i||_(2p)^(2p)≤||W_x||_(2p)^(2p). If c_p=1−1/p and α=u/(N c_p), ordinary sequence Hölder gives
```
Σ_i C(P_i,Q_i)
 ≤ q_(p,x)² [ Σ_i π(P_i)^α π(Q_i)^(1−α) ]^c_p .
```
Use finite matchings and limits of the nonnegative partial sums. As before an absent projection contributes nothing at a zero exponent. This strengthens the [actual half-translation-odd Gibbs-bin test](2026-12-03-actual-half-translation-odd-gibbs-frequency-overlap.md) on its prescribed symmetry pages: the odd packet's padded norm is bounded by the full packet's via the commuting symmetry and triangle inequality; sum the three possible offsets for a width-Δ Bohr test. It also applies without that projection to any independently justified one-to-one bin restriction. The full even packet need not have small overlap near the same bin.

## What advances and what does not

The original signed native source admits all these fixed-order stronger **upper bounds**, with neither a product replacement of the transfer nor an assumed source sup norm. In particular one-high thermal terms now have an explicit, optimized bound, and for both-high terms the previously paid one-half loss is not intrinsic when more genuine separated moments are usable. This still does **not** bound the actual homogeneous Gibbs spectral tail, the low-absolute-energy native source weight or an unbounded inverse-frequency multiplier. Taking p arbitrarily large in a single physical limit is not justified. The missing inverse moment and dense-family threshold remain open. Independent internal review checked the trace powers, two-sided interpolation, orientation of allocations and matching; [3,180 finite matrix checks](verify-native-higher-schatten-arcs.mjs) exercise the inequalities. These checks are not a lattice-spacing extrapolation.

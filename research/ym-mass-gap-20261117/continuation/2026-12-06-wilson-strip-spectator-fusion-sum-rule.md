# A distant thermal spectator does not erase the compact Wilson fusion sum rule

December 6, 2026 UTC · Track A C/D1 · Base `96b5f77ba17e1f6cd6254ba3de6b397866d1e725`. On the same compact open SU(2) Wilson ladder as the [two-loop result](2026-12-06-wilson-strip-resonant-two-loop-bohr-band.md), the **complete** next kinetic Casimir cluster has a nonzero uniformly marked second Bohr moment at the original thermal period. The proof does not discard other states at the same leading kinetic energy or resolve each exact kinetic eigenvalue. This is a dilute three-loop-scale estimate, not nonzero-density or four-dimensional stress control.

## Complete cluster and transport

Use the previous geometry and notation: m→∞, m=o(β^(1/3)), ε=cβ⁻² with c>0, T=BKB and B=exp(εV/4), V=ΣX_i. Write c_n=n(n+2). The [fixed-index Bessel expansion](https://dlmf.nist.gov/10.40) through inverse-beta squared gives log κ_n=−c_n/(2β)−c_n/(4β²)+O(β⁻³). The kinetic spectral projection P is the full invariant span of spin networks with Σ_e c_(n_e)=36. It contains various possible labels, not merely twelve ones. Total label sums ≥13 are uniformly separated below κ₁¹² by the link bound κ_n≤(1+3/(2β))^-n. For total ≤12 there are finitely many label multisets, and all different Casimir sums give a gap ≥c'/β for β sufficiently large, regardless of m. Thus the cluster width around l₃=κ₁¹² is O(β⁻³), with an exterior gap of order β⁻¹. Splittings *inside* P are smaller than the magnetic scale and are not used as gaps.

The earlier contour transport identifies P with the actual T cluster, with deviation O(εβm). On the transported cluster put L=(log T−log l₃)/ε, and put F_ε for the transported compression of F=Σ(X_i²−1). The estimates are
```
||L−PVP/2||=O(β^-1+εβm²),      ||F_ε−PFP||=O(εβm²).
```
Indeed the difference between PKP and l₃I costs O(β^-3) before scaling; on the first derivative (VK+KV)/4 it costs O(β^-3 ||V||). The second-order transfer and proximity-to-identity transport errors are controlled on this isolated cluster with its exterior gap. Expanding log about l₃ costs O((β^-3+εm)^2/ε), absorbed by the displayed errors. Subtracting the actual log vacuum value shifts L by a scalar only.

Both leading compressed operators are uniformly bounded. For a fixed spin-network column there are at most twelve occupied edges. A face disjoint in edges from this support under multiplication by χ_j, j=1 or 2, changes all four zero labels to j, so contributes no matrix element within P. Each of the O(1) remaining faces can produce only O(1) possible edge labels (outside the face labels are unchanged, inside use the fixed-j Clebsch–Gordan rule). On the ladder the intertwiner multiplicity is at most one per label set. The entries of each multiplication operator are bounded by j+1; self-adjointness gives the same column and row bounds. For this reasoning F is exactly Σχ₂(face), not a sum of separately bounded identity terms. It follows that ||[L,F_ε]−[PVP/2,PFP]||=o(1) and the actual rescaled Bohr spectrum is uniformly bounded.

## A positive part of the complete sum rule

For 0/1 edge label states, χ₂(face) cannot decrease any label (0⊗2 has label 2; 1⊗2 gives 1 or 3). Thus PFP acts diagonally on each such basis vector: any change of labels raises the Casimir, and there is no residual intertwiner multiplicity. In an independent-Haar face chart, one elementary component contributes one to the diagonal, while a rectangle of length at least two contributes zero since each single face is independent of its rectangle product. Disjoint component intervals factor.

For every i and j with j≤i−2 or j≥i+4, select the three isolated faces i,i+2,j and their partner consisting of the length-three rectangle at i,i+1,i+2 plus the isolated spectator j. The first state has twelve fundamental edges (three four-cycles), the second also twelve (eight plus four); both are in P. Independent Haar integration on the spectator pays its squared norm one. A parity flip forces the only relevant V mark to be the middle face, and its entry is 1/4 as in the exact two-loop case. PFP has respective eigenvalues 3 and 1. Hence the commutator of PVP/2 with PFP has matrix element of magnitude 1/4 on each such pair. These are (m−3)(m−4) distinct pairs for m≥3; accounting for both matrix orientations gives
```
liminf m^-2 ||[L,F_ε]||_HS² ≥ 1/8.
```
The operator-norm error controls each selected entry uniformly; there is no small global Hilbert–Schmidt perturbation assumption and no restriction to a spectator subspace invariant under T. Squared entries in a single common orthonormal basis give a lower bound on the full sum even in the presence of other magnetic channels.

Keep the full original even period N from the [Poisson thermal calculation](2026-12-06-wilson-strip-poisson-thermal-bohr-band.md), mκ₁^(4N)→λ>0. Its full vacuum-normalized partition is asymptotic to exp(λ). Uniformly across the cluster, the half-period pair factors multiplied by m³ tend to λ³ exp(−λ), from Nβ⁻³→0 and Nεm→0. Take a smooth bounded nonnegative φ equal to x² throughout the uniformly bounded Bohr window (outside it the choice is immaterial). In the actual cluster eigenbasis its unweighted sum is precisely the Hilbert–Schmidt commutator norm squared. Consequently the actual thermally weighted within-cluster sum satisfies
```
liminf m S_F(φ) ≥ λ³ exp(−λ)/8.
```

The moment suppresses the exact plateau, but this estimate **does not** lower-bound a packet separated uniformly from zero on the ε-rescaled axis. It is a selected positive lower bound at weak anisotropy with one distant spectator, not an upper bound on complete source weight, a new stress inverse moment, or an extrapolation to finite density. The interacting fusion survives inclusion of the rest of the same-energy cluster in this sum rule; source choice, normalization, other common energies and the fixed physical limit remain decisive. A commuting noninteracting occupation probe has zero such commutator; the result does not exclude gapless comparators or hidden states and claims no gap or originality.

[Exact arithmetic fixture](verify-wilson-strip-spectator-fusion-sum-rule.mjs): 49,515 checks of the Bessel coefficient arithmetic, χ₂ selection and spectator pair counts. Separate internal referee checked the uniform spectral gap and operator bounds, transport and genuine thermal weighting. Not external peer review.

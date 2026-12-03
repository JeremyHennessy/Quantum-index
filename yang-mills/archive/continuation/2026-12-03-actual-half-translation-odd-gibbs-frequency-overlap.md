# Same-period Gibbs overlap for the actual half-translation-odd source

December 3, 2026. A genuine transverse symmetry of the periodic isotropic Wilson transfer removes a class of exact zero-frequency transitions and gives a quantitative **same-period low-frequency bound** for one component of the complete signed native source. The remaining spectral input is an overlap of two source-free Gibbs distributions, not their individual high-energy masses alone. The overlap is not currently known to be small. The unprojected native trace has an additional even component.

## Actual symmetry and preservation of source budgets

Use an even cubic transverse lattice of side L, the original vacuum-normalized Wilson transfer A=T/Λ, and Z_N=Tr A^N. Let U be spatial translation by (L/2,L/2,L/2) in lattice units. U²=1 and U commutes with Wilson transfer, Gauss invariance and the cubic signed-permutation rotations. It is scalar on each irreducible representation of the spatial translation/rotation group because this half translation is central. On transverse momentum k in integer lattice labels its sign is (−1)^(k₁+k₂+k₃), independent of representatives mod even L and invariant under signed permutations and momentum reversal.

For the genuine complete signed source window B define
```
B_odd=(B−UBU*)/2,   B_even=(B+UBU*)/2 .
```
The odd part connects only opposite U signs. In particular within-momentum-orbit degeneracies forced by the cube or momentum reversal make no contribution, and the vacuum diagonal vanishes even without subtracting an ensemble mean. Accidental or other cross-parity degeneracies can remain. Applying this to the reflected pair B,B* yields positive weights |B_ij|², and the two parity components contribute disjointly to that spectral sum. If the original complete B has a [qualified four-source budget](2026-12-03-actual-complete-cut-source-weighted-rare-midpoint.md) after allocation of its pad, the odd component has budget no larger. Indeed A commutes with U, so each padded translated term has the exact same S₄ norm; the triangle inequality proves the claim. This does not require a uniform source budget for a new compact four-point geometry involving two support positions moving apart with L.

## Frequency overlap with arbitrary common thermal energy bin

Use the [original larger-gap padding](2026-12-03-actual-native-common-energy-gibbs-tail.md): with source length d take W=B_odd A^(N/4−d) on the permitted side (or take the adjoint and reverse roles), q=||W||₄/Z_N^(1/4), and genuine remaining positive blank allocations ℓ₁,ℓ₂ with ℓ₁+ℓ₂=N/2. Fractional allocations only split powers of unedited blank factors. Fix Δ>0, M≥0. Partition the physical energies in [M,∞) into half-open bins I_k=[M+kΔ,M+(k+1)Δ), k≥0. Write
```
π_(σ,k) = Tr(P_(σ,I_k) A^N)/Z_N ,     σ∈{+,-},
α=2ℓ₁/N,       1−α=2ℓ₂/N.
```
These are subprobabilities in the **original** Gibbs law of the true parity/energy projections. Neither a virtual vacuum nor a source-dependent ensemble defines these weights.

The positive reflected weight with both absolute energies ≥M and difference ≤Δ has row and column bin labels at most one apart. For each fixed offset d₀∈{−1,0,1}, pair the column label (σ,k) with the row label (−σ,k+d₀), omitting indices below zero. Denote the source block for that pair by W_i. By Hölder each whole bin-pair contribution (larger than its allowed subset of transitions) is at most
```
(||W_i||₄² / Z_N^(1/2)) · π_(σ,k)^(ℓ₁/N) π_(-σ,k+d₀)^(ℓ₂/N).
```
The exact original blank norms are (π Z_N)^(ℓ/N). Independent matched phase averaging on row and column projections picks only that partial one-to-one block matching, so it is contractive in S₄. To see the infinite-bin case use finite matchings, compress row/column complements, and take monotone sums of the disjoint block fourth powers. Because their rows and columns are mutually orthogonal, the sum of ||W_i||₄⁴ is at most ||W||₄⁴. Cauchy–Schwarz on a fixed offset and summation give the actual inequality
```
0 ≤ odd weight(E_left,E_right≥M, |E_left−E_right|≤Δ)
 ≤ q² Σ_(d₀=-1,0,1) [
       Σ_(σ,k) π_(σ,k)^α π_(-σ,k+d₀)^(1−α)
     ]^(1/2).
```
All projections experience the original period and no complete source stencil has been shortened. Take the minimum with the older upper q² sqrt(π_N(M)). The overlap bound can be much smaller if the two parity distributions carry substantial high mass in separated bins. For example, abstract distributions on distinct nonadjacent bins have exactly zero overlap while the total high mass stays fixed. In any one matching the Cauchy–Schwarz scale is sharp given only a block S₄ budget and the bin weights (choose one scalar entry per block with its squared amplitude proportional to that block's Gibbs factor, adjusting the common budget). These examples concern the inequality, not the Wilson Gibbs spectrum.

## Scope and obstacle

The new bound handles an actual symmetry-filtered component through arbitrarily high common absolute energies and uses its low **transition** frequency. It does not bound the unfiltered even component, both parity distributions may overlap at arbitrarily small bin width, and exact degeneracies between the two parity sectors are not ruled out. This specific projection requires the declared even cubic geometry; it is not identification of a continuum infinite-volume stress trace with the odd component. Smallness of the actual Gibbs overlap in the physical limit, or a separate trace-specific cancellation in the even and overlapping channels, remains to be established. No positive mass threshold or inverse moment follows. Internal independent review checked the actual symmetry, measurable bin edges, orthogonal matching, and original-period norm allocations. [Finite check](verify-odd-source-gibbs-frequency-overlap.mjs) checks 864 block inequalities and 1,728 parity cases; it does not sample a Wilson ensemble.

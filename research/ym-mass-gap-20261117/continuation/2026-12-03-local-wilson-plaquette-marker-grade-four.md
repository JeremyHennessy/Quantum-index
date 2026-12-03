# Exact leading local Wilson plaquette marker on the first band

Track A, actual compact transfer at fixed strong-coupling regulator. A spatially summed scalar can be exactly diagonal at high symmetry [as shown here](2026-12-03-cubic-little-group-source-classification.md), but a single local directional plaquette mark has a nonzero inter-irrep amplitude even in the zero-momentum fiber. This is a genuine local operator, not the complete physically normalized stress scalar.

Take cubic spatial periods at least five, exact isotropic Wilson b, F=Σ_j F_j with F_j=(1/2)ReTr U_j=v_j/2, and unit bare fundamental plaquette v_j. Let U_b be the horizontal Kato transport of the analytic grade-four projection from b=0 into the actual physical band. Denote its higher even grading complement by H and the vacuum grade by 0. From the [exact low/high grade eigen-equation](2026-12-03-isotropic-grade-four-connected-magnetic-cancellation.md), for φ=M_b ψ the lower component is O(b⁴), the upper component is b E_H F u+O(b²), and the grade component is u=E₄φ. As E₄FE₄=0, applying M_b^−1 and using horizontal transport gives
```
U_b v = v+(b/2)(E_H−E₀)Fv+O(b²)   on the bare band.
```
Thus the first coefficient of the exact compression U_b* F_j U_b is
```
E₄ F F_j E₄ − E₄ F E₀ F_j E₄ − E₄ F_j E₀ F E₄,
```
using commutativity of the two real multiplication functions and vanishing grade-four linear terms. The Haar four-face argument says only even multiplicities survive; the distinct-face square moments are 1, and the single-face fourth moment is 2. The first term has diagonal 1/4 except at j where it is 1/2, and offdiagonal 1/4 only when one index is j. The two vacuum terms cancel exactly those offdiagonals and the j diagonal. The true vacuum derivative contributes b/4 to ⟨F_j⟩_vac at this order (the vacuum vector has derivative F1/2). Hence
```
U_b* (F_j−⟨F_j⟩_vac) U_b = −(b/4)|v_j⟩⟨v_j| + O(b²).
```
On all-even spatial periods the checkerboard center map makes this operator odd in b in the bare frame, so the remainder is O(b³). Centering by some other scalar changes only diagonal energies, not transitions. The leading rank-one localization differs from the spatial sum, whose leading centered compression is −bI/4.

At zero momentum on a cubic spatial torus with V sites, the projection of v_j to its momentum fiber is the corresponding orientation unit vector divided by √V. Its projections on A₁ and E in that fiber have norms 1/√(3V) and √(2/(3V)). Thus the exact squared HS amplitude from A₁ to E of this directional marker is
```
b²/(72V²)+O(b³)
```
at fixed V (O(b⁴) remainder on all-even periods), not including the reverse orientation. Momentum projection on both sides of a local insertion is different from spatial averaging over directions. The leading coefficient is nonzero; whether it lands in a positive difference window is governed by the actual splitting of the two physical eigenvalues, not solely this matrix-element result. The [classical strong-coupling dispersion](2026-12-03-munster-prior-grade-four-and-cubic-source-null.md) supplies the splitting benchmark in its stated regime.

For comparison the actual normalized kinetic derivative at one temporal plaquette above spatial link e has grade-four compression (b³/4⁴)D_e+O(b⁴), with D_e the diagonal indicator of elementary faces containing e. Indeed the one-link derivative has multiplier n_e/b+O(b) relative to K_b on the fixed grade, with zero for n_e=0 when the trivial coefficient is divided out. The other grades are higher by parity and the cluster's low and high leakage estimates remain valid. Any derivative of the common single-link scalar adds a multiple of the blank transfer and does not matter for offdiagonal energy matrix elements. Summing all e gives Σ_e D_e=4I; a single e need not share that cancellation.

Independent internal review checked exact normalization, Haar factors and both local insertions. This addresses neither uniform growth in volume nor generic physical weak coupling. No absence or existence of the continuum stress inverse moment follows.

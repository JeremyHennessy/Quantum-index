# A higher-color Wilson transition defeats the affine score cancellation

2026-12-06 UTC · Track A C/D1 · base `ca79f568862b8e510defb348daecfa96279ca36f`. The [exact two-loop packet](2026-12-06-wilson-strip-profiled-temporal-score-fusion-curvature.md) has zero leading signal for an orientation-matched affine temporal score. That second-difference mechanism is not a source identity for all neutral sectors. On the same genuine compact SU(2) Wilson ladder, the complete Casimir-60 band contains a first-order magnetic channel with **nonzero weighted Casimir first moment**, hence an affine-score second Bohr moment at the original thermal period. The example uses higher representations, not an extra untracked energy assignment.

## A local equal-energy magnetic channel

A five-face strip segment has upper and lower five-edge sequences and a six-rung sequence, with all labels outside the segment zero. In highest-weight notation choose the two invariant spin-network states
```
A: upper (1,1,1,1,1), lower (1,1,1,1,1), rungs (1,0,2,2,2,1).
B: upper (1,2,1,1,1), lower (1,0,1,1,1), rungs (1,1,1,2,2,1).
```
Trivalent triangles and parity, including the endpoints with a zero exterior edge, permit both with multiplicity one. Their total c_n=n(n+2) is 60. The four changed edges are exactly the boundary of face i=1 (zero-based). Multiplying by the fundamental Wilson character X₁ can only change its four labels by ±1; no different face can join these precise two states.

Nonzero local intertwiners can be checked without a numerical recoupling convention. In the symmetric-spinor model use x,y,z for the horizontal, rung, and untouched third leg. The standard unique invariant for labels a,b,c is the product of [xy], [yz], [zx] with exponents (a+b−c)/2, (b+c−a)/2, (c+a−b)/2. Attach the fundamental cup [uv] on the two touched legs. To fuse up, set u=x or v=y; to fuse down take the determinant contraction, e.g. ∂_(x0)∂_(u1)−∂_(x1)∂_(u0). At the four corners the untouched label is always 1. The following nonzero polynomials result, up to the harmless choices of edge orientations:
```
(1,0)→(2,1): [zx][xy]
(1,0)→(0,1): [yz]
(1,2)→(2,1): [xy][xz]
(1,2)→(0,1): 3[yz].
```
Each leg has a multiplicity-free SU(2) product with the fundamental. The edge Haar contraction fixes that local fusion choice at both endpoints. Once the outgoing labels are fixed the magnetic matrix element factors into these scalar intertwiner coefficients and nonzero edge normalization factors; there is no sum over competing vertex multiplicities. Thus v*=|〈B,X₁ A〉|>0, independent of ladder length or translation. No numerical value is needed.

For w_e=x_midpoint(e)/m on both orientations, the four Casimir changes are +5,−3,+3,−5 at unscaled x=1.5,1.5,1,2 respectively. Their sum is zero, but their first moment is −4. The β-normalized temporal derivative's leading matrix H₀ is diagonal with entries half the link-weighted Casimir sum, so its contrast B−A is exactly −2/m. Translation adds a constant times the unchanged total Casimir and leaves that contrast intact. This explains why the two-loop fundamental geometry's special cancellation need not survive higher labels.

## Complete interacting cluster and thermal weight

Use ε=cβ⁻², m=o(β^(1/3)), and the previously specified same even N with mκ₁^(4N)→λ. The complete kinetic projection P at Casimir 60 has width O(β⁻³) around l=κ₁²⁰ by the fixed-order Bessel expansion, and an exterior gap of order β⁻¹. Total highest-weight sum ≥21 is excluded by the earlier link bound, and for total ≤20 only finitely many label multisets occur, with distinct Casimirs separated on that scale. On the actual transported cluster put L=(log T_c−log l)/ε and H the β-normalized temporal score at this affine profile, as in the prior profiled calculation. For fixed Casimir, bounded support and trivalent multiplicity one give bounded compressed V=P(ΣX_i)P and bounded H₀ uniformly. The [complete-cluster transport](2026-12-06-wilson-strip-spectator-fusion-sum-rule.md) gives L−PVP/2=O(β⁻¹+εβm²) in operator norm. For H, the [global temporal derivative bound](2026-12-06-wilson-strip-actual-coupling-score-fusion-cancellation.md) with bounded link rates gives weighted Q-leakage O(ε²β²m²) after multiplying by β. The on-cluster differentiated Bessel expansion, normalization and direct rotation then give H−H₀=O(β⁻¹+ε+ε²β²m²); this uses the finite list of labels but does not replace Casimir 60 by a single equal-eigenvalue space. Hence the operator-norm error of [L,H] compared with [PVP/2,H₀] is O(β⁻¹+εβm²)=o(1/m). Other edges of the magnetic graph do not affect the selected *entry* of a commutator with the diagonal H₀.

There are m−4 translated pairs of orthonormal spin-network states with distinct matrix entries. Their commutator elements have magnitude v*/m+o(1/m), with both orientations contributing, so liminf m||[L,H]||²_HS≥2v*². The true original full-period partition is asymptotic to exp(λ) by the earlier Poisson result; m⁵ times each half-period pair factor tends uniformly to λ⁵exp(−λ) in this cluster. Choose bounded smooth nonnegative φ equal to x² throughout the bounded log-Bohr window divided by ε; the pair sum without thermal factors equals the squared Hilbert–Schmidt commutator. For the actual restricted same-period sum,
```
liminf m⁶ S_H(φ) ≥ 2 λ⁵ exp(−λ) v*² > 0.
```

This is a genuine failure of extending the leading **affine** cancellation to all neutral common energies, not a lower bound on a packet uniformly separated from zero and not a failure of the exact uniform-score estimate in its stated bands. Different Casimir bands carry different thermal dilution; the scaling is not compared by suppressing the true partition, or presented as a macroscopic tail. The native physically normalized signed stress trace and mass gap remain open. Suitable gapless comparators and hidden-state controls remain relevant.

[Exact arithmetic fixture](verify-wilson-strip-affine-score-higher-color-obstruction.mjs): 414 checks, including the four polynomial fusions, translated label feasibility and first moments. Its finite ladder comparison with lower Casimirs is a diagnostic, not a theorem about every geometry or size. Separate internal referee verified the nonzero fusions and weighted spectral sum. Not external peer review.

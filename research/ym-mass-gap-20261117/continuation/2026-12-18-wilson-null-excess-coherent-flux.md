# Exact zero local excess can conceal nonzero physical Wilson curvature

December 18 UTC · Track A/A3 · actual compact SU(2) Wilson **magnetic action**, periodic three-dimensional spatial lattice. This is a falsification of using [conditional magnetic excess](2026-12-18-wilson-collective-excess-low-band.md) to deterministically control the surviving curvature. It permits arbitrary nonabelian replacements inside the patch; no expansion of the action over the varied links is made.

## 1. Genuine periodic flux with no boundary force or changed action

For p a plaquette let w_p=1−Re tr(U_p)/2. For an active link set S, the recent low-band estimate uses D_S=W−min_(U_S)W with W=Σ_p w_p and every exterior link left unchanged. Choose a quantized Cartan flux φ=2π n/(L_1 L_2), |φ|≤1/4. Write U(θ)=diag(exp(iθ),exp(−iθ)). On the periodic lattice take the direction-2 links U(φ x_1), the direction-1 links identity except the wrap links at x_1=L_1−1 where they are U(−φ L_1 x_2), and all direction-3 links identity. Fields are independent of x_3. Direct oriented multiplication gives U_p=U(φ) on **every** positive (1,2) plaquette (including both periodic seams), and U_p=1 on the other planes. Across the direction-2 wrap the only apparent mismatch is the integer full turn φ L_1 L_2. The configuration is entirely in the supported compact link space and adds no source term to the action. If n is nonzero and |φ|≤1/4 the field is not flat.

## 2. Every competent rectangular patch is already a global conditional minimizer

For each relevant (1,2) layer, require a nonwinding plaquette rectangle enclosing every potentially changed (1,2) plaquette in that layer, with no selected link on its perimeter. The construction also allows a set of disjoint-interior rectangles with such perimeters. Require N|φ|≤π on each rectangle with N faces. Every support inside a fixed-size rectangular box qualifies when the volume grows and φ is small enough, including sparse subsets of its links. Importantly, the replacements on selected links are **arbitrary** SU(2), not Cartan.

The angle θ(g)=arccos(Re tr g/2) in [0,π] is the bi-invariant geodesic distance from identity on the unit three-sphere. For any replacement, the unchanged perimeter angle is N|φ|, and
```
N|φ| = θ(U_boundary) ≤ Σ_{p in rectangle} θ(U'_p).
```
For a direct nonabelian proof, take the two monotone corner-to-corner paths along the rectangle boundary. Convert one into the other by exchanging one consecutive horizontal/vertical pair at a time. The product of the ratios of consecutive path holonomies telescopes to the boundary holonomy. Each ratio is a single plaquette conjugated by a common prefix, and every face is used once. Triangle inequality and conjugation invariance give the displayed bound. This argument is about group elements, not the product of their traces.

Put u=|φ|. For every θ∈[0,π],
```
1−cos θ ≥ 1−cos u + sin(u)(θ−u).
```
This is the convex supporting line on [0,π/2]; on [π/2,π] the left side is at least 1 and the line is at most u²/2+πu<1 for u≤1/4. Summing therefore gives Σw'_p≥N(1−cosφ) on each changed layer rectangle **without requiring any small angle on the modified links**. The other plaquette orientations begin at their individual absolute minimum zero and cannot lower the action. All remaining (1,2) plaquettes are unchanged. Hence D_S=0 identically on the exhibited background, for each qualifying patch. Simultaneously zero excesses do not bound the total W, which here equals V(1−cosφ).

The proof respects a genuine physical scale. At fixed physical torus sides L_j ℓ and fixed nonzero integer n choose φ=Bℓ² with B=2π n/[(L_1ℓ)(L_2ℓ)]. For every fixed physical rectangle of area ≤π/|B| with the stated perimeter separation, its entire support may be varied without any energy decrease. Yet ℓ⁻⁴ W/V→B²/2. On a larger support the argument makes no minimization claim (in particular setting **all** links to identity lowers W). The finite physical area restriction is a genuine limitation of this exact geometric mechanism, not an assumed local Taylor estimate.

## 3. What the active bound leaves unpaid

The estimate suppressing high D_S on the complete original low band is valid; these examples belong to its **zero** class. In particular there is no deterministic inequality converting any family of such local excess bounds or conditional-minimum tests into an ℓ⁴-level bound with vanishing normalized curvature. Combining more small patches does not fix this error: every individually qualifying patch already has D_S=0. The result does not show these coherent fields are typical in the Wilson ground law, that a coherent packet has low Hamiltonian energy, or that a normalized stress has low spectral weight. In fact the [microscopically smooth tube control](2026-12-17-wilson-smooth-vacuum-small-ball.md) already quantifies absolute vacuum rarity for extremely smooth tubes around such fields. This geometric check exposes what would still have to be controlled after allowing rough microscopic fields: coarse flux dynamically transmitted through the retained sector. Maxwell shares this geometrical obstruction, so the next attempt must use an interacting **source-weighted** inequality on typical rough fields, not more conditional-minimum geometry. No inference about the continuum gap, the missing inverse fifth, or ultraviolet uniqueness.

[Verification script](verify-wilson-null-excess-coherent-flux-2026-12-18.mjs) checks periodic seam quantization and the noncommutative boundary factorization in a free-group model before taking any SU(2) representation. [Primary literature comparison](manuscript-partial-color/PAPER-I-RECTANGULAR-FLUX-PRIORITY-2026-12-18.md).

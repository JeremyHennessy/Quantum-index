# Three exact evaluator rays suffice for the native neutral-star test

December 8 UTC · C/D1. The [coherent-symbol falsifier](2026-12-08-native-star-overlap-not-fixed-by-coherent-symbol.md) prevents using a plaquette proxy for the fixed source. The [recovery provenance audit](2026-12-04-native-recovery-witness-quadratic-provenance.md) showed why the published selected section is not the displayed concrete recovery witness. The literal local test now needs only three definite second coefficients, not the whole stencil polynomial.

## Define the requested evaluator data

Fix the original three-link cell and its quaternion orientations. Put all its other links and the rest of the stencil at identity; vary the three free links in one common fixed unit Cartan color, expressing directions in the oriented cell chart. Let A be the real symmetric 3×3 coefficient matrix of the quadratic form of the actual Ψ_x on these unscaled link log directions: for one-color vector w, Ψ_x(exp(tw))−Ψ_x(1)=t² wᵀAw+O(t³). A first differential is zero by constant color conjugation; for a multicolor link-log variation the quadratic part is the same A per color by adjoint invariance. Use the set of exact rays
```
u=(6,35,1),  v=(6,1,35),  u+v=(12,36,36).
```
The relevant extraction is (Ψ_x(exp(tw))+Ψ_x(exp(−tw))−2Ψ_x(1))/(2t²) as t→0, or the symbolic coefficient, not a noisy finite mesh substitution. The flat value and terminal constant cancel.

## Consequence for conditional one-marker and two-marker responses

In the actual compact thermal star Gaussian comparison, the cross columns of the covariance from the three links to y,z are u/204 and v/204. The y,z cross covariance is 1/204 in each color. On a fixed retained near-flat stencil chart, the leading thermally scaled Ψ_x has quadratic part A in the free variables, arbitrary exterior-dependent linear part, and a constant. Center the Gaussian free variables at the actual reference means and use the adaptive Q_i of the earlier note. The linear part has zero contribution to the following two centered-moment formulas by oddness, for arbitrary retained means. Contracting centered Gaussian moments gives
```
Cov(βΨ_x,Q₁ | E) → 6 uᵀAu / 204²,
Cov(βΨ_x,Q₂ | E) → 6 vᵀAv / 204²,
cum(βΨ_x,Q₁,Q₂ | E) → 24 uᵀAv / 204³.
```
The third cumulant is the expectation of the product of the three conditionally centered marks. To check the coefficients, for one color covariance contributes two Wick pairings. After subtracting all disconnected pieces, the third cumulant has eight pairings forming a triangle between the three quadratic marks. Taking three independent colors multiplies both expressions by three. The cross value follows by polarization from the third ray. These are thermal conditional limits in fixed L^p under the original exterior assumptions, not physical spectral cumulants. The already-used fixed-size exterior tree/thermal Gaussian bound applies to the literal fixed finite stencil after reaching all its vertices; Taylor remainder for βΨ_x and comparison of fixed moments are o(1) in those norms under the marked tails. Its actual terminal multiplication still needs the given a^(-4)b and removal of the thermal factor β. The three coefficients alone do not pay that multiplication in a separated estimate.

## Pinned provenance and exact blocker

At upstream pin 3456e5e75cf8d4cd558955a5c7638fba2d68f464 I retrieved the actual files. [SectionData and evaluate](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Local.lean#L91-L112) require a finite stencil and concrete linear polynomial map. [The selected localSection](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Next/FOUNDATIONS/Primary.lean#L96-L107) is the witness of builds.choose rather than a disclosed coefficient map. [Learns](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Bid/Source.lean#L72-L86) guarantees realization, soundness, the slot valuation and existential cost bounds; [the integrated entry](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Integrated.lean#L214-L219) transports that proposition, not an evaluator identity. These exact entry points yielded none of the three ray coefficients and no proof equating them to the G05 recovery implementation. This does not prove no separate characterization is possible. It identifies the smallest concrete missing evaluator evidence for this specific local test. Do not relabel a chosen proxy as the native evaluator or change the pinned section.

Checked 1,331 exact symmetric-matrix cases with independent Wick enumeration and polarization. The calculation also applies in correlated Gaussian controls; even a nonzero result would not prove ambient covariance decay or a mass gap. Until a native ray identity is established, pivot to a section-independent argument that controls the high-pass defect in the full separated pairing, not more coherent-only benchmarks.

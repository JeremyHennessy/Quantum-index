# Paper II B.2: exchange-parity filtration on the first literal torsion sector

December 17, 2026 UTC · Track B, additive exact invariant certificate, not a dynamics or publicity claim. Resolve the previously known 90-dimensional off-chart torsion at balanced n=8 and m=7 under b↔c, an involution preserving D=[XY], the ten generators, the box projection in the D-inverted computation, and the added D⁷. Neither parity may be discarded in a global resolution.

Use the existing [two independent degree-graded basis constructions](PAPER-II-B2-EXACT-LITERAL-TORSION-ONSET-2026-12-17.md), which use bracket polynomials and primitive integer elimination, not an assumed resolution. On the exact invariant ambient polynomial basis, substitute X=e₀,Y=e₁ and leaves (1,z_i) injectively before quotienting in each fixed grade. Swapping b,c simply swaps their packed exponent slots. Form projected columns v±Sv, without dividing by two; in characteristic zero these span the image of (1±S)/2. Apply this separately to the ambient, first-ten ideal, central generator, D^j map and D-visible projected ring. D is fixed by S. The lift and the finite-box projection are equivariant, so the rank of additions minus the prior rank gives the associated quotient-map rank in each parity, even when the span is not diagonal in the chosen bracket basis.

| Exact quantity | Swap-even | Swap-odd |
|---|---:|---:|
| Ambient dimension | 195 | 174 |
| Ten-cut ideal rank | 117 | 113 |
| Ten-cut quotient | 78 | 61 |
| Eleven-cut quotient | 67 | 51 |
| D-visible ten-cut image | 31 | 18 |
| Central-generator quotient image, all D-visible | 11 | 10 |
| Hidden torsion | 47 | 43 |
| Kernels of D^j, j=1 through 5 | 17,31,40,45,47 | 17,30,38,42,43 |

The strict final increase is 2 even plus 1 odd, so the bound D⁵ is sharp **in each parity independently**. The central-generator image has no hidden component in either parity, so 47 even and 43 odd classes survive the eleventh cut. In particular the odd sector is not a small correction that can be dropped to simplify the manuscript: it comprises 43 of the 90 hidden classes. As an independent ambient trace check, swapping equal factors V_8⊗V_8 gives character trace χ_8(z²); Weyl constant-term extraction with the unchanged four χ_8(z) factors yields trace 21, matching 195−174. This is an exact first-onset isotype refinement for one specific involution, not a moving-degree formula, an asymptotic claim, or evidence of original scientific priority. Frozen manuscript unchanged, readiness B. The next meaningful calculation is a robust symbolic moving-degree result preserving off-chart torsion, not additional copies of the same numerical rank.

[Exact verifier](verify-paper-ii-swap-torsion-2026-12-17.mjs) uses the pinned original arithmetic kernel and checks both basis orders independently.

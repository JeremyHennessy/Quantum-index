# Both integral order-49 classes survive the full fifteen-pair image

December 19 UTC · Track B, Paper II B.2 · six labels, diagonal degree \(n=8\), pair power \(m=7\), residual endpoint degree \(q=1\), coefficients \(A=\mathbb Z_{(7)}\). This is an additive manuscript certificate. It does not address mixed triple cuts, growing degree, the full Smith classification, or physical energies.

## Exact statement

Let \(V\) be the literal bracket invariant module in multidegree \((8,8,8,8,8,8)\). Let \(I_{15}\subset V\) be the sum of the fifteen multiplication images by \([uv]^7\), with source degrees 1 on its two endpoints and 8 on the other four. Their sum is invariant under permutation of the six labels. In the \((0\,1)\)-odd, \((3\,4)\)-character \(y=\pm1\) space use the idempotent \(P_y/4\), where \(P_y=(1-(0\,1))(1+y(3\,4))\). Four is a unit over \(A\).

The [previous eleven-slot certificate](PAPER-II-B2-LITERAL-CENTRAL-RELATIONS-2026-12-19.md) defines literal \(R_y=49W_y\) with \(R_y\) in the corresponding projected eleven-image module. The [subsequent full-pair control](PAPER-II-B2-SEGRE-PRIORITY-AND-FULL-PAIR-CONTROL-2026-12-19.md) found that both earlier duals fail on newly added generators. That invalidated those witnesses, not the classes. **New:** both \(W_y\) still have exact order 49 in \(V/I_{15}\); together they generate a split \((A/(49))^2\) in the two indicated characters.

## Direct literal witnesses

The new [coefficient certificate](../paper-ii-b2-full-pair-order49-2026-12-19.json) specifies linear functionals on the exact monomial expansion, with row labels and coefficients as before. A row label records the six exponents of the X coordinates; each exponent of Y is eight minus the corresponding exponent of X. These are not approximate evaluations or pivots in a Smith routine. For each sign, there are 33 source tableaux per pair, hence 495 projected columns in the full image. Projection preserves integrality and acts on the actual bracket polynomial. The [checker](../verify-paper-ii-b2-full-pair-order49-2026-12-19.mjs) multiplies elementary brackets over the integers and literally permutes variables, using the original \(R_y\) polynomial coefficients. It verifies each new functional annihilates all 495 projected columns in the corresponding coefficient ring. It also checks every coefficient of \(R_y\) is divisible by 49, and the designated \(W_y\) and \(7W_y\) evaluations are:

| Character | mod 7 detector support | Value on \(W_y\) mod 7 | mod 49 detector support | Value on \(7W_y\) mod 49 |
|---|---:|---:|---:|---:|
| \(+1\) | 10 | 2 | 47 | 35 |
| \(-1\) | 11 | 2 | 44 | 35 |

The old \(R_y\) expansion remains on the original eleven slots (57/60 nonzero terms) with 29,012/26,360 nonzero ordinary monomials. The source tableaus span the appropriate literal source modules by integral straightening; this is the classical basis input, not a new theorem. The proof does not need the row-reduction procedure that found the new detector or the ambient Smith invariants.

Since \(49W_y=R_y\in I_{15}\) but the mod-49 functional does not annihilate \(7W_y\), the order is exactly 49 in each isotype. Moreover that functional takes a *unit* value on \(W_y\): seven times its value is 35 mod 49, hence its reduction mod seven is five. Rescale the functional by this unit's inverse, and compose with the compatible character projector \(P_y/4\). It then sends \(W_y\) to one and the other class to zero. The two rescaled maps together retract onto \((A/(49))^2\). No free-part rank or claim of exhaustiveness is required. The earlier order-seven bottoms survive too, as seven times the same two lifts.

## Attribution and scientific limit

The cited Segre presentation determines the ambient diagonal invariant algebra and its Hilbert series, but not the integrality of the named sum of seventh-power cut images. General field-valued Lefschetz rank results such as [Migliore–Nagel](https://arxiv.org/abs/1703.07456) do not compute these literal localized cokernel extensions; no paper priority is inferred from that difference. This finite calculation is stronger than selected-eleven-cut evidence because it survives all pair cuts, not all proper-subset constraints. Manuscript readiness stays B; no external review, publication or mass-gap inference.

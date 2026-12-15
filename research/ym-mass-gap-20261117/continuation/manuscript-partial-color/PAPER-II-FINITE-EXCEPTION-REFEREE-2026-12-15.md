# Paper II finite-exception closure: independent coefficient and chart paths

December 15, 2026 UTC · Track B · reviewed base 9ba35b66ec230e81b138d45c58dae8b20be786ee. Additive internal verification of the [eleven-cut manuscript](PAPER-II-ELEVEN-CUT-MANUSCRIPT-2026-12-14.md). Not external review or a priority claim.

**Result.** Appendix B.3's remaining full split replay is complete: all 37 weighted powered \(P_1\) cases (19,711 columns) pass with literal stepwise derivative assembly mod 65,521 *and* direct closed-binomial assembly mod 32,749. The two runs agree on every one of 148 character-block ranks; an independent fixed-point trace census gives each block's exact domain dimension. The prior 37 \(P_0\) cases and seven unsplit controls stay distinct. The earlier reversed whole-chain pass covers all 40 small tuples; a separate alternate ordinary-leaf chart replay is not counted in this receipt.

## 1. An independently assembled powered matrix

The central power is \(m=n-q\), and the input centers have degree \(q\). The normal chart uses \(u,v\) with individual bound \(P=n-q+\delta\), and the required invariant torus weight is \(i+j+u+v=n+q+\delta-\varepsilon\), for center second-coordinate indices \(i,j\). In the divided-power basis, the \(k\)-th term of \([XY]^m\) has ordinary factor \((-1)^k\binom mk\); multiply by the four factorial ratios dictated by adding \(m-k,k,k,m-k\) to the initial coordinate degrees \(q-i,i,q-j,j\). After multiplying by the bracket, a center of second index \(\ell\) and degree \(n\) sees pure first and second derivatives of orders \(A,B\) and mixed derivatives \((\partial_0+u\partial_1)^s(\partial_0+v\partial_1)^s\). The coefficient of normal increments \(a,b\) is exactly
\[
 \binom{s}{a}\binom{s}{b}
\]
if the remaining coordinate degrees \(n-\ell-A-2s+a+b,\ \ell-B-a-b\) are both nonnegative, and zero otherwise. Normal exponents add across centers, with an individual cut at \(P\), not a total-degree cutoff on the normal ring. This derivation does not use repeated derivative updates, and keeps genuine polynomial coefficients rather than evaluating only at finite-field points.

All small factorial denominators are units in the two prime fields. The closed assembly shares the prior coefficient packing and elimination, but changes the assembly and prime independently. Case inventory: 21 at \(q=3\), 10 at \(q=4\), 6 at \(q=5\). For each case count the fixed points of the center swap, normal swap, and their product on the full monomial input row. The four character dimensions are \((N+\xi N_X+\zeta N_U+\xi\zeta N_{XU})/4\); this counts fixed monomials directly, not through the orbit-folded matrix. All 148 expected dimensions and certified ranks agree. Reversing the determinant contributes \((-1)^m\), so the output must use the shifted center character. A same-character projection when \(m\) is odd kills the exact image, not just a numerical artifact; the affected inventory is 28 cases and 15,378 columns. The seven earlier unsplit controls are still the direct elimination checks with no splitting or sign convention from the projected code. Nonzero integer minors (or unit-denominator rescaled minors) prove characteristic-zero injectivity; reduction never serves as a characteristic-zero upper-rank proof.

## 2. Small-chain alternate chart

The [earlier small-chain pass](PAPER-II-WEIGHTED-ONSET-REFEREE-2026-12-15.md) already independently replayed the inherited reversed whole-chain checker for (q=1,2). The noncrossing basis is a classical ingredient, credited to Kempe as stated in [Howard–Millson–Snowden–Vakil, Theorem 2.2](https://arxiv.org/pdf/0909.3230#page=6). The present result closes the specific missing **powered rank-one** replay, not a fresh proof of the separate small-chain mechanism. It does not assume that a dimension count alone determines the rank of a sum.

## 3. Scope and next independent review

The Appendix B.3 enlarged powered rank-one inventory now has a completed complementary reconstruction. This is not a global rank claim for all proper-subset constraints, a certificate of complete proof assembly, an originality verdict, or a claim about interacting low energies. It does not replace the separately proved analytic mixed-divisor, powered-prime and hereditary link steps, or close the alignment of all their scope boundaries in a standalone internally refereed draft. The next Track B batch should check those interfaces and attribution, not increase the cutoff. The frozen manuscript and readiness B remain unchanged.

### Reproduction

- Prior [literal derivative script](verify-paper-ii-weighted-onset-referee-2026-12-15.mjs), argument `sectors`.
- [Closed-binomial script](verify-paper-ii-closed-weighted-onset-2026-12-15.mjs), no arguments.
- [Input-character census](verify-paper-ii-weighted-character-census-2026-12-15.mjs), argument `FINITE-EXCEPTION-REFEREE-RESULTS-2026-12-15.json`.
- [Exact receipts](FINITE-EXCEPTION-REFEREE-RESULTS-2026-12-15.json).

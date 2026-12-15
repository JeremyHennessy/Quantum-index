# Paper II: weighted onset referee — chart transport and unsplit checks

Research only. This reviews Appendix B.3 of the [eleven-cut manuscript](PAPER-II-ELEVEN-CUT-MANUSCRIPT-2026-12-14.md) without changing the manuscript, frozen paper, or physical interpretation.

## 1. The origin-chart specializations have only two possible rank classes

Fix \(b=e_0,c=e_1\). For \(d=(1,t)\) in the \(P_0\) chart, write \(M_t\) for multiplication by \([XY]^m\), followed by the two-center product of
\[
\partial_{Z_0}^s\partial_{Z_1}^s(\partial_{Z_0}+t\partial_{Z_1})^B
(a_0\partial_{Z_0}+a_1\partial_{Z_1})^A,
\]
and reduction modulo \((a_0^P,a_1^P)\). Let \(S_t\) replace each of \(X_1,Y_1,a_1\) by \(t\) times itself. For every unit \(t\),
\[
S_t^{out}M_t=t^{m-2s}M_1S_t^{in}.
\]
Indeed the determinant scales by \(t\). On each center \(S_t\partial_{Z_1}=t^{-1}\partial_{Z_1}S_t\), \(S_t(\partial_{Z_0}+t\partial_{Z_1})=(\partial_{Z_0}+\partial_{Z_1})S_t\), and the coefficient \(a_1\) supplies the inverse Jacobian that makes the \(a\)-direction derivative commute with this pullback. The powered ideal is preserved. A direction \(d=(c,ct)\) with \(c\ne0\) adds the scalar \(c^{2B}\). The other axis \(d=e_1\) is conjugate to \(d=e_0\) by simultaneous coordinate reversal on \(X,Y,a\), up to the determinant sign. The axial derivative orders are both \(s\) and the ideal is symmetric. Thus all nonzero axes have the same rank, and all nonaxial directions have the same rank, over any field. A passing nonaxial specialization is not an accident of one point; two nonaxial specializations at the same prime are not two independent rank mechanisms.

For input \(X_1^iY_1^j a_1^h\) and output \(X_1^{i'}Y_1^{j'}a_1^{h'}\), the multiplier relative to \(t=1\) is \(t^{m-2s+i+j+h-i'-j'-h'}\). For a single-center derivative on a monomial with second index \(k\), output index \(x\), and \(a_1\)-increment \(v\), the exponent is \(k-x-s-v\), in \([0,B]\) on nonzero entries. The literal recurrence checks 10,579 entries and support at \(t=17\) across the 37-case census, and checks 22,735 determinant recurrence coefficients for the center-reflection sign.

## 2. Powered rank-one quotient and the character audit

Work at the genuine local quotient \(k[u,v]/(u^P,v^P)\). The input normal total \(r=n+q+\delta-\varepsilon-i-j\) is compulsory by diagonal weight. The output satisfies \(i'+j'+u'+v'=2n+\delta-\varepsilon-2B\): the determinant adds \(m\) to the two-center second sum, the \(d\) steps remove \(B\) per center, and the second-coordinate derivatives associated to \(b,c\) transfer one unit from the center to the matching normal exponent. Dropping the second normal exponent from a row key therefore does not identify unlike monomials. The computation extracts coefficients, not evaluations at finite field points.

Let the two symmetries exchange centers and interchange \(u,v\), respectively. The derivative part is equivariant for both. Multiplication by the determinant intertwines the center exchange with the factor \((-1)^m\), so input character \((\xi,\zeta)\) maps to \(((-1)^m\xi,\zeta)\). Omit orbits with an incompatible stabilizer. Folding output into orbit representatives with the corresponding character is injective on that isotype: a compatible orbit contributes its size times a representative coefficient, with size 1, 2 or 4. All are units in odd characteristic. The summed ranks must exhaust the unsplit domain rather than just the count of orbit representatives. Divided-power factorial denominators are units in the primes used (center degree at most 47); modular full column rank therefore gives characteristic-zero full column rank.

## 3. Reproducibility and scope

Run the [literal derivative verifier](verify-paper-ii-weighted-onset-referee-2026-12-15.mjs) with `origin`, `unsplit`, or `transport`; see the [per-case receipts](WEIGHTED-ONSET-REFEREE-RESULTS-2026-12-15.json). In the origin mode (prime 65,521), 29 axial tests are full and eight axial tests have modular deficiencies 52, 20, 20, 32, 20, 50, 30, 42 in census order. Every one of those eight saturates at (d=(1,-1)); the accepted minors total 18,043 columns over all 37 cases. The deficiencies reported here are modular, not characteristic-zero upper bounds. In unsplit mode (prime 10,007), the seven named lossy-residue controls all pass on the *weighted* space, without relying on character signs or orbit folding: 272, 288, 304, 288, 575, 600 and 1,044 columns, total 3,371. A fresh complete 37-case split replay did not finish in this batch, and its coverage is not claimed here. The existing literal small-chain verifier also passes all 40 omitted small cases under reversed nesting at 65,521; it is a fresh execution of the inherited complementary path, not a new chain implementation.

This addresses literal algebra in the prescribed eleven-cut complex. It does not certify all proper-subset cuts, low interacting energies, a mass gap, external originality or external peer review. Readiness B is unchanged.

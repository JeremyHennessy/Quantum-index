# Paper II: exact collision torsion and the integral distributivity comparison

Track B internal verification at `63bebeaab1fb891a5ecfab8a210dd668fc20e11c`. This audit addresses Appendix A.1/A.2 of [Paper II](PAPER-II-ELEVEN-CUT-ASSEMBLED-B2-2026-12-16.md) and a possible literature shortcut. It does not certify priority for the assembled theorem or say anything about the mass gap.

## The two actual jets before saturation

At a generic leaf collision let the coefficient DVR be R, with residue characteristic zero and uniformizer t=[uv] up to a unit. Choose the same regular frame u=(1,0), v=(1,t) and center basis e_j=Z_0^j Z_1^(n-j) as in Appendix A.1. Let the fixed jet have length r and the moving jet length s, with r+s<=n+1, r and s positive. Interchange the two leaves by an integral invertible frame change if necessary, to assume r>=s. Consider the literal submodules J_u,J_v, not their generic spans or the saturation of their sum.

The quotient by the fixed jet is free on e_r,...,e_n. In it the natural **unscaled** moving column k, 0<=k<s, is Z_0^k(Z_1-t Z_0)^(n-k). Its row j is (-1)^(j-k) binom(n-k,j-k)t^(j-k). Thus an arbitrary u-by-u minor is either zero or has valuation sum(rows)-sum(columns). The minimum possible is u(r-s+u): choose rows r,...,r+u-1 and columns s-u,...,s-1. That extremal minor is nonzero. After removing row and column units, its constant entries are (j)_falling(k); remove the nonvanishing common row factor (j)_falling(s-u), and the remaining entries are evaluations of monic successive-degree falling polynomials in j-(s-u). Their Vandermonde determinant is nonzero. This works at the boundary r+s=n+1 as well.

The determinantal divisors therefore have valuations u(r-s+u). Taking successive differences gives the exact isomorphism
```
R^(n+1)/(J_u+J_v) ≅ R^(n+1-r-s) ⊕ ⊕_{i=1}^s R/(t^(r-s+2i-1)).
```
The torsion has length rs, contains s cyclic factors and is killed by precisely t^(r+s-1), not t^(r+s-2). The one-first-row check for r=s=1 gives R/(t); for r=s=2 the two factors are R/(t) and R/(t^3). At any noncollision the two jets give a direct saturated span; residue collision drops precisely s ranks. These statements refer to one center over the collision DVR, not the completed four-leaf invariant complex.

The Appendix's saturated merged lattice has free quotient because it deliberately kills this torsion. That is appropriate **for projecting onto an unaffected jet**, not for replacing the literal sum in an intersection or cancelling a divisor in the final quotient. Exact torsion is also an adversarial test against any proposed free pair-sum argument. It does not invalidate the manuscript's separate descent, which never claims that the literal colliding pair is saturated.

## Prior theorem and exact point of failure

Polishchuk–Positselski, *Quadratic Algebras* (2005), Chapter 6 §7, [Propositions 7.1–7.2, pp. 128–129](https://djvu.online/file/T1DOlccPNeqX0) (search “Families of quadratic algebras over schemes”), is a stronger candidate shortcut than the field-only abstract criterion. Proposition 7.1 assumes distributivity and projectivity of quotients by every subcollection sum, then gives a common compatible decomposition. Proposition 7.2 instead assumes free ambient, single and **pair-sum** quotients and distributivity after reduction, then lifts distributivity and freeness. The one-center literal pair above violates the mandatory pair-sum condition at every collision of two nonempty jets, independently of the other leaves or of the residue-lattice criterion. Applying the proposition to the saturated replacement proves nothing about membership in the original sum absent an additional descent. This rules out that direct integral shortcut; it does not exclude all alternative uses of the book. Credit ordinary determinantal divisors/Vandermonde separately. The Smith calculation is a direct local consequence of the explicit jets, not itself a novelty claim. The exact graph/degree-sensitive four-leaf theorem remains a nontrivial extension with priority unresolved.

## Reproduction and scope

[Fixture](verify-paper-ii-collision-torsion-2026-12-16.mjs) checked 161 jet pairs, 9,062 exact integer minors (no assumed positivity), and 1,153 independent modular ranks of multiplication by the unscaled matrix on truncated t-rings via a separate elimination. The proof is all-degree; the checks are not extrapolation. No new lower/upper bound for physical energies, no priority declaration or external review. Original and assembled manuscript bytes remain unchanged.

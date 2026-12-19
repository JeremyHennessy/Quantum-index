# A full-size Frobenius product subspace lifts through the invariant summation map
December 19 UTC · Track B · exact constructive lift; additive only

In the [literal eleven-cut Frobenius complex](PAPER-II-B2-FROBENIUS-AMBIENT-SUMMATION-2026-12-19.md) in characteristic \(\ell\), keep \(m=\ell^k,\ q=\lfloor m/7\rfloor,\ n=m+q\). Let \(L\) be the invariant multilinear six-carrier space in the coordinate-power variables, and \(R_q^G\) the actual degree-\((q,\ldots,q)\) invariant space in the original variables (invariants under the algebraic group \(G=SL_2\), not just its rational points). Each \(F\in L\) is a combination of perfect matching products by the classical characteristic-free bracket spanning theorem (credit [De Concini–Procesi](https://doi.org/10.1016/0001-8708(76)80003-5)); the straightened basis gives dimension five. Substitution of \(m\)-th powers of the coordinates, leaving the field coefficients fixed, gives the Frobenius-twisted space inside the ambient polynomial ring.

Every perfect matching contains an edge incident to \(X\). **Every** edge incident to \(X\) is in the literal eleven-cut family. Given a perfect matching \(M\), its \(X\)-edge \(e\), and \(R\in R_q^G\), put
\[
 \left(\prod_{f\in M\setminus\{e\}}[f]^m\right)R
\]
in the \(e\)-coefficient slot of \(d_1\), zero elsewhere. This is algebraic-group invariant, lives in the exact cut-reduced multidegree, and has image \(\prod_{f\in M}[f]^m R\). Linearity lifts the entire product subspace. On this tensor product multiplication is injective: at each vertex both low-coordinate exponents are at most \(q<m\), hence all low monomials are uniquely determined by residue vectors, and the remaining exponents uniquely determine the high monomials. So the image of the invariant \(d_1\) contains a \(5D_q\)-dimensional subspace. This is an explicit **invariant-input** lift, not inference from ambient image followed by invariants.

The result covers the pure high-singlet times low-singlet subspace only. It does not show that all invariant vectors in the ambient image split this way; mixed high and residual weights and residue-degree mixing under the algebraic group remain unresolved. It does not decide the invariant summation rank difference, change the previous pair-rank loss, or imply scientific originality. The exact fixture enumerates all 15 perfect matchings, confirms the actual chosen \(X\)-cut and the characteristic-free five leading word directions by ranks over tested prime fields. Readiness B.

[Exact fixture](../verify-wilson-rotated-vacuum-adjoint-and-frobenius-lift-2026-12-19.mjs): 21 matching and finite-field checks.

# Two literal polynomial certificates for the central-cut 49 extensions

December 19 UTC · Track B, Paper II B.2 additive companion only · \(m=7,q=1,n=8\), coefficients local at 7. The [ambient extension calculation](PAPER-II-B2-CENTRAL-CUT-EXTENSION-2026-12-19.md) identified two nonsplit orders without writing actual relations in the originating bracket polynomials. We now give two such relations, each with a seven-term central component after dividing by seven, and an independently checkable linear functional detecting the two classes. These are explicit finite certificates, not a theorem for growing grade or a claim of minimal support.

## 1. Exact recipe for reading the two polynomials

Use the ordered six labels numbered 0 through 5 from the earlier verifier. In these labels \(XY=(0,1)\), the two sign tests are \((0\,1)\) and \((3\,4)\), and the ordered slot list is
\[
 ((0,1),(2,3),(2,4),(0,2),(1,2),(0,3),(1,3),(0,4),(1,4),(0,5),(1,5)).
\]
For slot \(e=(u,v)\), let \(d_i=1\) if \(i\in e\) and \(d_i=8\) otherwise. A six-digit source label \(t\) means the tableau with the sorted top row containing \(t_i\) copies of \(i\), and the sorted bottom row containing \(d_i-t_i\) copies. The two rows are aligned in their natural increasing order; strict vertical increase is exactly the checked ballot condition. Write \(B_{e,t}\) for the product of these 17 increasing brackets times \([uv]^7\). In spinor variables \([uv]=X_uY_v-X_vY_u\); \(X_u,Y_u\) here are spinor coordinates, not the slot names \(X,Y\).

Let \(P_y=(1-(0\,1))(1+y(3\,4))\), \(y\in\{+1,-1\}\). The actual image of \(P_y\) equals the corresponding projected image over \(A=\mathbb Z_{(7)}\) since four is a unit. The [literal coefficient certificate](../paper-ii-b2-literal-central-relations-2026-12-19.json) encodes
\[
 R_y=\sum_{[e,t,c]\in\texttt{terms}(y)} c\,P_y B_{e,t}
     = J_y+7G_y,\qquad W_y=R_y/49 .
\]
\(J_y\) is the sum over the ten other slots and \(G_y\) is the central-slot sum after dividing its coefficients by seven. All coefficients displayed in the file are ordinary signed integers (not modular substitutes for brackets in the polynomial). To give the compact central component directly, the seven pairs \((t,c/7)\) are:

| \(y\) | Central component \(G_y=\sum(c/7)P_y B_{0,t}\) |
|---|---|
| \(+1\) | \(117530:3,\ 117620:-3,\ 118070:3,\ 118160:3,\ 118250:-3,\ 118340:2,\ 118520:3\) |
| \(-1\) | \(117440:-1,\ 117530:2,\ 117620:-3,\ 118250:2,\ 118340:3,\ 118430:-2,\ 118520:1\) |

There are 57 and 60 respective terms altogether. A reverse-pivot transport identified these concrete coefficients; reducing each coefficient modulo 49 to \([-24,24]\) changes \(W_y\) only by an element of \(I\). The proof below does not require reproducing the search or accepting a pivot index.

## 2. Direct certificate of integrality and exact order

The dual sparse list in the same file means the expression \(\ell_y(F)\) modulo 49 obtained by using the designated coefficients of monomials \(\prod_i X_i^{t_i}Y_i^{8-t_i}\). It is evaluated on the projected isotype; it need not annihilate unrelated isotypes. The [literal checker](../verify-paper-ii-b2-literal-central-relations-2026-12-19.mjs) reconstructs each of the eleven slot bases by ballot enumeration, multiplies the finite polynomials one factor at a time in integer coefficients, applies the literal coordinate permutations, and verifies all the following:

| Check | \(y=+1\) | \(y=-1\) |
|---|---:|---:|
| Independently expanded projected generator polynomials | 363 | 363 |
| Nonzero monomials in the exact full \(R_y\) | 29,012 | 26,360 |
| Dual monomial coefficients | 39 | 34 |
| \(\ell_y(P_y B_{e,t})\) for every generator | 0 mod 49 | 0 mod 49 |
| \(\ell_y(R_y/7)=\ell_y(J_y/7)\) | 7 mod 49 | 28 mod 49 |

The verifier tests actual divisibility by 49 of **every** coefficient of \(R_y\), and divisibility by seven of every coefficient of \(J_y\). These divisions produce integral invariants: invariance is a polynomial identity in the determinant-one coordinate action; division by nonzero integers preserves it in the torsion-free integral coefficient ring. Equivalently the unimodular triangular invariant basis identifies the same integral module. The arithmetic uses checked safe integers, no finite-field selection of convenient target rows and no elimination in the verification path. It additionally checks the two symmetry signs in the full expanded polynomial.

Since \(49W_y=R_y\in I\), and \(\ell_y(7W_y)\ne0\) while the dual annihilates the entire image in that isotype, \([W_y]\) has exact order 49 over \(A\). This uses the actual integral target, not a comparison of abstract Smith tables. Also \(J_y/7\) defines a nonzero order-seven class modulo \(J\), as its image in \(V/I\) equals \([7W_y]\):
\[
   J_y/7=7W_y-G_y,\qquad G_y\in I .
\]
This explicitly identifies an older order-seven class and the central correction making its lift possible in each of the two odd sectors. The plus/minus \((3\,4)\) characters are orthogonal over \(A\), so the two exhibited order-49 classes span independent cyclic subgroups. No claim is made that every possible certificate has a seven-term central component, or that the representative polynomials themselves are canonical.

## 3. Scientific scope and next test

This makes the two finite-grade extension classes reproducible without trusting modular pivot bookkeeping or repeating the full Smith classification. It does not establish the same orders for higher grades or prove that the explicit relations are original relative to all known bracket-power syzygies. The nearest comparison still needs to distinguish ordinary projection or powers known in invariant theory from these literal integral eleven-cut relations. The frozen manuscript and readiness B are unchanged; no outside referee or publication. There is no Track A physical mass-gap consequence.

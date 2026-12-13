# Paper II: full support and a quantitative bound for genuine double-star overlap defects

December 13, 2026 UTC · Track B B2 · exact base e801c7898543347465d1f637d03d56f482986c15 · additive internal theorem only.

**Result.** For the eight original pair cuts joining two equal spinor centers to the same four leaves, with carrier degree \(n\ge4q+3\) and \(q=\lfloor K/2\rfloor\), the intersection of the two actual star spans is the twelve expected disjoint-pair overlaps plus a space of dimension
\[
 0\le h\le(q+1)^2\max(0,5q+4-n).
 \tag{1}
\]
Every nonzero class in this excess intersection requires **all eight spokes** in its actual decompositions. In fact any one leaf's divided-column diagnostic is injective on the excess. This controls the unknown intersection on the lower side of the known \(n\ge5q+4\) stable threshold. At \(n=5q+O(1)\) the excess is at most quadratic, so the cubic leading rank is exact. We do not assert that the excess actually vanishes throughout the newly bounded range.

## 1. Actual two-star model and the pole support

Use six original degree-\(n\) slots \(X,Y,u_1,\ldots,u_4\), \(m=n-q\), \(s=q+1\), bracket \([Xu_i]\). Multiplicity-free two-carrier fusion makes the cut's invariant range its actual \([Xu_i]^m\)-divisible subspace. The star spans \(S_X,S_Y\) are each direct, since \(4s\le n+1\): over the fraction field of the four leaf spinors, the \(B_i^X=[Xu_i]^m\operatorname{Sym}^q(X)\) are independent by the binary apolar test, and the same holds for \(Y\). Hence each actual star decomposition is unique. As in the [nine-pair descent](TWO-CENTER-CUT-COLLISION-DESCENT-2026-12-11.md), a vector in the intersection has unique rational cells \(F_{ij}\in B_i^X\otimes B_j^Y\). Its actual polynomial X rows and Y columns are the row and column sums of these cells. Keep both decompositions; mere saturation after adjoining the leaf field does not prove original invariant rank.

At a height-one prime away from leaf brackets all cell projections are integral (a characteristic-zero binary apolar unit minor). At the irreducible divisor \([u_i u_j]=0\), only cells in rows and columns \(i,j\) both can be polar: use the projection onto an unaffected singleton from the actual polynomial row or column. The fixed-plus-moving confluent-binomial minor makes the projection onto each unaffected singleton and the merged cluster integral, as checked in [the original collision lemma, §2](TWO-CENTER-CUT-COLLISION-DESCENT-2026-12-11.md#2-all-possible-poles-and-their-exact-top-jets). Thus the polar parts of a \(2\times2\) block have zero row and column sums over the local fraction field modulo its local ring. They are of the form
\[
        \begin{pmatrix}P&-P\\-P&P\end{pmatrix}.
 \tag{2}
\]
This every-pole-order statement follows just by taking the classes of the row and column sums; it does not assume that leading orders are one or that the entries of the two spins factor. In particular if either diagonal cell vanishes identically, the two off-diagonal cells of this block are regular at that divisor. Such an off-diagonal cell has **no other** possible pole, by using an unaffected index at every different collision. The polynomial ring in the leaf spinors is factorial, so the cell is polynomial on the original slots. Primitivity of each original bracket in its center variables shows both actual bracket factors still divide it. Uniqueness of projections over the generic leaf field gives equivariance and the declared slot degrees, so it is a true invariant in the corresponding disjoint pair overlap.

Let \(M\) be the sum of the twelve disjoint intersections \(U_{Xi}\cap U_{Yj}\), \(i\ne j\). It is direct because those cells are distinct over the leaf field. Its dimension is \(12J_2\), where \(J_2=(q+1)^2+q(q+1)(2q+1)/3\), by disjoint Clebsch–Gordan counting. Formula (2) proves that if all diagonal cells vanish then the entire original vector is in \(M\). Conversely \(M\) has identically zero diagonals. We are bounding \( (S_X\cap S_Y)/M \), not any individual pairwise intersection or an assumed distributive sum.

## 2. Proper diagonal support is impossible

Let \(I=\{i:F_{ii}\ne0\}\). By (2), every off-diagonal cell with at least one index outside \(I\) is a genuine overlap element. Subtract those actual cells from \(F\); this changes neither its class nor its diagonal data. The remaining vector lies in both original stars restricted to \(I\), with actual polynomial row and column sums: subtracting the corresponding polynomial cells from each original row or column leaves exactly the restricted decomposition. This is the step that permits fewer derivative factors without discarding any retained global relation.

Fix \(i\in I\), move \(t=u_i\), and divide its true Y-column \(C_i\) by \([Yt]^m\) **in the original polynomial ring**. The quotient \(P_i\) has \(t\)-degree \(q\), X-degree \(n\), Y-degree \(q\). Apply
\[
 D_{I,i}^X=\prod_{j\in I\setminus\{i\}}
   (u_{j,0}\partial_{X_0}+u_{j,1}\partial_{X_1})^{s}.
\]
These operators are independent of \(t\), equivariant and commute with the \(t\) directional derivative in \(X\). The product kills the \(|I|-1\) other active families. Its kernel, in degree \(n\) over the leaf field, is exactly their direct sum: surjectivity follows by dual multiplication of the corresponding linear forms, so the kernel has the sum of their dimensions. Therefore \(D_{I,i}^X P_i\ne0\) if the \(i\)-cell is nonzero. The output has \(t\)-degree \(q\), X-degree \(N=n-(|I|-1)s\), and still lies in the kernel of the \(s\)-fold \(t\)-directional derivative. It must contain \([Xt]^{N-q}\) as an actual polynomial divisor, using primitivity to descend from the leaf field. For \(|I|\le3\), \(N-q\ge n-2s-q\ge q+1\), a contradiction to its entire \(t\)-degree. Thus either \(I=\varnothing\) or \(I\) is all four leaves. In particular, if a representative of a nonzero class omitted any spoke, its corresponding row or column, hence its diagonal, would be zero. This proves the support claim for every grade covered, not only a finite sign-character witness.

## 3. One original leaf provides the global bound

For **one fixed** \(i\), take \(D_{I,i}^X\) with all four leaves and put
\[
 p=n-4q-3\ge0,\qquad \delta=q-p,\qquad L=n+s .
\]
Define \(\Psi_i(F)=D_{I,i}^X P_i/[Xt]^p\). The same derivative argument supplies the polynomial divisor. The map is well defined on the quotient by \(M\), whose columns are killed, and its kernel there is zero: \(\Psi_i(F)=0\) means the \(i\)-diagonal is zero, after which the proper-support theorem kills all diagonals. Four separate target dimensions must **not** be added. The derivative raises the degree of each nonmoving leaf by \(s\), because each directional factor is linear in that leaf. Its exact target is a subspace of
\[
  \operatorname{Inv}\!\left(V_q^X\otimes V_q^Y\otimes V_{\delta}^{t}
                 \otimes V_L^{\otimes3}\right).
\]
A negative \(\delta\) makes the target zero. Otherwise \(L\ge 2q+\delta\) and \(\delta\equiv L\pmod 2\). For a highest weight \(\ell\le L\) of parity \(L\), the multiplicity of \(V_\ell\) in \(V_L^{\otimes3}\) is \(\ell+1\): first couple two \(V_L\)'s to \(V_{2a}\), then exactly \((L-\ell)/2\le a\le (L+\ell)/2\) can couple to \(V_\ell\). All weights of \(V_q^{\otimes2}\otimes V_\delta\) are within that range and parity, so the invariant dimension is its *entire dimension* \((q+1)^2(\delta+1)\). This proves (1) and not surjectivity of \(\Psi_i\).

In particular, with \(R_2=(n+1)(q+1)^2-q(q+1)(q+2)/2\), the eight-cut rank is exactly \(8R_2-12J_2-h\), with the new bounds on \(h\). For \(n=5q+c\) at a fixed integer \(c\), the rank lies within \((q+1)^2\max(0,4-c)\) of the matching number for all sufficiently large \(q\); the cubic coefficient is \(28 q^3\) in the sense \(r/q^3\to 28\). Indeed \(R_2/q^3\to 9/2\) and \(J_2/q^3\to2/3\). At \(n\ge5q+4\) this reduces to the already known exact result, not a new grade there. At \(n=4q+2\) the essential generic independence condition is false: \(4s=n+2\), and the known exact \((n,q)=(10,2)\) surplus cannot be treated by pretending the binary decompositions are unique. The old one-star original directness beyond that threshold is not a substitute for fraction-field uniqueness.

## 4. Comparison and remaining work

[The divided-column theorem](TWO-CENTER-DIVIDED-COLUMN-DESCENT-2026-12-12.md) proves zero above its threshold using all three outgoing differential factors. This result first removes whole inactive rows/columns by the **balanced polar classes**, proves all-four support, and then injects the entire excess using just a single designated lower-grade column. Generic interpolation/apolarity and [Migliore–Miró-Roig–Nagel, Theorem 3.3](https://msp.org/ant/2012/6-3/ant-v6-n3-p04-s.pdf#page=10) explain the kernel count but do not bound this physical excess. The [small exact eight-spoke study](PAPER-II-EXACT-SMALL-CUTOFFS-EIGHT-SPOKE-RELATION-2026-12-12.md#4-exact-symmetry-and-minimal-support-of-the-missing-class) proves unavoidable finite support at \((10,2)\) by a different method, outside the present scope. This is a nontrivial original-slot bound with scientific priority and separate referee unconfirmed. The frozen manuscript and readiness B stay unchanged.

The argument does not extend to the central edge or leaf chord, does not settle the exact image of \(\Psi_i\), does not reach the localized overload interval of the [multiple-residue one-star theorem](PAPER-II-MULTIPLE-RESIDUE-STAR-DIRECTNESS-2026-12-13.md), and gives no frame or energy bound. The next useful algebraic test is to compare the four injective images with their joint collision and \(X/Y\)-swap conditions at \(n=5q+3\), rather than importing a larger single-star rank. Track A mass-gap status is unchanged.

[Executable checks](verify-paper-ii-double-star-defect-envelope.mjs) independently count 4,186 exact six-slot multiplicities by inclusion–exclusion, check 12,831 exact support margins and run 7,280 finite modular derivative cases. These check distinct hypotheses and factors, not a separate referee or a replacement for the characteristic-zero proof.

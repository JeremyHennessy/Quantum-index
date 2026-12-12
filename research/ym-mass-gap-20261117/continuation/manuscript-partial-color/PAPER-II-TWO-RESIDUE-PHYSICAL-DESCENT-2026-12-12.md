# Paper II: physical descent through a two-dimensional residue kernel

December 12, 2026 UTC · Track B B2 · exact base fd6f5dfb0f81c4a056636514a0d7f621a369822c · additive manuscript candidate only.

**Result.** The original pair-overlap differential for the eight spokes, central pair and leaf chord is exact for **every subfamily at \(n=3q\), every \(q\ge2\)**: its only kernel is the two matching-triangle families, as applicable. This is two degrees below binary directness. For \(q\ge3\) the proof is analytical: the generic two-dimensional residue kernel descends to a bounded-character polynomial module, and one extra bracket power on a partner forces a single trivial direction. Opposite physical rows cannot coexist with that direction. At \(q=2\) a reproducible original-bracket modular minor matches the analytically proved upper. At \((n,q)=(3,1)\) the full graph instead has four extra pair-overlap relations, verified over exact integers. The result shows that local residue multiplicity alone does not govern physical overlap ranks, and does not imply full cut-sum exactness.

## 1. The two-residue local kernel

Use the [already fixed ten-cut graph and alternating differential](PAPER-II-ANALYTIC-OVERLAP-PRUNING-2026-12-12.md), with six original slots \(X,Y,a,b,c,d\), \(K\in\{2q,2q+1\}\), \(K<n\), \(n=3q\), \(q\ge1\), \(s=q+1\), \(m=n-q=2q\). Cut ranges are exactly bracket divisibility \(U_{ij}=[ij]^m\cdot \operatorname{Inv}(\text{residual carriers})\), with no commuting-projector assumption. Since \(2m>n\), sharing a slot makes a pair intersection zero and triple intersections are matching triangles.

Over the fraction field of the three partner leaves, take affine leaves \(u_j=(1,t_j)\), \(L_t(Z)=Z_1-tZ_0\), and \(\Delta=\prod_{i<j}(t_i-t_j)\). The three partner spaces \(L_{t_j}^m\operatorname{Sym}^qZ\) span \(\operatorname{Sym}^nZ\) by the binary apolar divisibility test: the opposite annihilator would require three distinct factors each of degree \(s\), greater than \(n\). Two families are direct because \(2s\le n+1\). The kernel of their sum thus has dimension \(3s-(n+1)=2\). For a polynomial numerator \(A+Bt\) of degree at most one, define
\[
 R_j(A,B)=\operatorname{Res}_{t=t_j}
 \frac{(A+Bt)L_t(Z)^n\,dt}{\prod_{i=1}^3(t-t_i)^s}.
\]
These are valid partner components. The rational numerator has degree at most \(n+1=3s-2\); there is no residue at infinity. The lowest \(L_{t_j}^m Z_0^q\) coefficient is a nonzero rational factor times \(A+B t_j\), which proves that the two numerator directions inject over the field. Dimension proves exhaustiveness.

The claimed exact affine polynomial descent is as follows. Write all possible tuples uniquely as \(\Delta^{m-1} R_j(A,B)\) with \(A,B\) initially rational in the leaves. The tuple homogenizes to degree \(n\) in every leaf exactly when:
- \(A,B\) are polynomials, each separately of degree at most 3 in every \(t_i\);
- for all three unordered pairs,
\[
      (t_i-t_j)^2\ \mid\ A+\frac{t_i+t_j}{2} B .
      \tag{1}
\]
Additional independent variables may be adjoined to the coefficient ring; the same polynomial result and degree tests apply. The conditions are on the coefficients of a vector-valued residue, not merely its determinant or a rational-field relation. There is no artifact from affine chart inversion: a polynomial of separate degree at most \(n\) homogenizes uniquely to the declared degrees and the vanishing residue sum remains an identity on the dense chart.

## 2. Proof of the descent: local double-collision test and infinity

Away from any collision divisor, two of the lowest bracket coefficients give an invertible local linear system in \(A,B\). At an irreducible collision \(h=t_i-t_j\), put \(z=t_i-t_k\), a unit, \(A_i=A+Bt_i\), and
\[
 C_e=[w^e](h+w)^{-s}(z+w)^{-s},\qquad C_{-1}=0.
\]
Write \(c_e=h^{s+e}C_e\), reducing at \(h=0\) to \((-1)^e\binom{s+e-1}{e}z^{-s}\). Near this divisor, the common factor \(\Delta^{m-1}\) equals a unit times \(h^{m-1}\). The \(L_{t_i}^{n}\) and \(L_{t_i}^{n-1}Z_0\) coefficients, up to invertible constants and the common unit, are
\[
   h^{-1}(c_q A_i/h+c_{q-1}B),\qquad
   c_{q-1} A_i/h+c_{q-2}B .
\]
Both expressions make sense for \(q=1\) with \(c_{-1}=0\). The determinant \(c_qc_{q-2}-c_{q-1}^2\) is a unit: for \(q\ge2\) the successive ratios of the rising binomial sequence strictly decrease, and for \(q=1\) the conclusion is immediate. If the two coefficients are integral, multiply the first by \(h\) and invert the unit matrix. This proves that \(A_i/h,B\) are integral. In particular \(A_i\) is divisible by \(h\), so \(A,B\) have no poles, including in any adjoined original variables.

The first coefficient now requires \(c_q(A_i/h)+c_{q-1}B\equiv0\bmod h\). Since \(c_{q-1}/c_q\equiv-1/2\bmod h\) when \(s=q+1\), this is exactly \(A_i-hB/2\equiv0\bmod h^2\), or (1). The symmetric condition at \(j\) is the same. At the third pole the collision introduces no denominator. All higher bracket coefficients are integral after \(A_i/h,B\) are; their extra powers of \(h\) follow directly by replacing \(q\) with \(q-k\) in the residue expansion. This proves both directions of the affine UFD test.

For the degree in \(t_j\) use either component \(i\ne j\). The coefficient of \(L_{t_i}^m Z_0^q\), in a \(Z\) basis independent of \(t_j\), grows as a nonzero constant times \(t_j^{2(m-1)-s}(A+B t_i)=t_j^{n-3}(A+B t_i)\) to leading order at infinity. Thus both \(i\ne j\) force \(\deg_{t_j}(A+B t_i)\le3\). Subtraction and the fact \(t_i-t_k\) is independent of \(t_j\) give the separate bound for \(A,B\). Conversely, this bound gives \(O(t_j^n)\) for every coefficient of either nonmoving component, because numerator derivatives introduce no more powers of \(t_j\), and the local expansion of \((t_i-t_j+w)^{-s}\) can only lower its leading degree. The moving component is minus their sum. This proves the degree assertion. The fundamental equations use only the codimension-one collisions; no extra triplet diagonal assumption or polynomial factor at infinity was inserted.

## 3. The two representation bounds that convert local to physical

Let \(\mathcal K_q\) be this genuine polynomial tuple module with each of its four spinors of degree \(n\). The determinant-one action on these spinors preserves each component's bracket divisibility, and hence the whole module. On the diagonal torus \(\operatorname{diag}(\lambda,\lambda^{-1})\), the affine \(t_i\) scale by \(\lambda^{-2}\), \(L_t(Z)\) scales by \(\lambda^{-1}\) together with its parameter, and each original leaf contributes \(\lambda^n\) from homogenization. The original residue factor including \(\Delta^{m-1}\) then has weight
\[
 3n-n-2+6s-6(m-1)=10.
\]
Consequently a weight-\(w\) pair has \(A\) total degree \((10-w)/2\) and \(B\) total degree \((8-w)/2\), with a negative degree interpreted as zero.

**The highest occurring weight is at most 4.** For \(w\ge6\) write \(d=(10-w)/2\le2\). If \(d<2\), divisibility in (1) makes all three left sides zero, forcing both \(A,B\) to vanish. At \(d=2\) write the right hand multiples as constants \(b_{ij}(t_i-t_j)^2\). Subtract the equations for pairs \(ij\) and \(ik\), then set \(t_j=t_k\); all \(b_{ij}\) must be equal. Dividing the difference by \(t_j-t_k\) gives \(B/2=b_{ij}(-2t_i+t_j+t_k)\), for each choice of common index \(i\). The three expressions cannot agree unless the constant is zero. Again \(A,B\) vanish. Higher weight is thus absent without computing a large-cutoff matrix. An exact tiny integer weight matrix independently gives character \(V_4\oplus3V_2\oplus2V_0\), which is not needed for the next argument.

**One specified higher bracket leaves precisely a trivial line.** Requiring partner \(j\)'s bracket order at least \(m+1\) is equivalent to \(A+B t_j=0\). Conditions (1) for the two pairs touching \(j\) imply \(t_i-t_j\) and \(t_k-t_j\) divide \(B\). For the other pair, \((t_i+t_k)/2-t_j\) is coprime to \(t_i-t_k\), so \((t_i-t_k)^2\) divides \(B\). The product is degree four. Hence \(B\) has no nonzero weight-\(w\) coefficient for \(w\ge2\). This is an invariant submodule since the added bracket divisor is invariant. Complete reducibility and symmetry of the finite-dimensional \(SL_2\) weights imply only the trivial type. It has dimension one: at weight zero the allowed \(B\) is a scalar times the displayed degree-four product, and \(A=-t_jB\) respects the separate degree cap in every leaf. The product is admitted by (1). At any nonzero tuple each partner exponent is at most \(m+1\): when \(A+Bt_j=0\), the coefficient of \(L_{t_j}^{m+1}Z_0^{q-1}\) is a nonzero factor times \(B\), coming from the linear numerator derivative. Two specified higher partners would imply distinct roots of a degree-one polynomial and give the zero tuple.

## 4. Physical exterior rows, the sharp exceptional grade, and scope

A nonzero exterior row at \(Xi\) with \(i=a\) or \(b\) has all three possible opposite partners, by two-family directness. Divide by its own \([Xi]^m\). The residual original invariant lies in
\[
 \operatorname{Inv}\big(V_q(X)\otimes V_q(i)\otimes \mathcal K_q\big).
\]
Because the highest type of \(\mathcal K_q\) is at most 4, multiplicity-free two-carrier fusion forces another factor \([Xi]^{q-2}\) when \(q\ge2\). Thus every original exterior-row component is divisible by \([Xi]^{n-2}\). Let \(Yj\) be the partner at the **other** exterior leaf. Its row is nonzero and has the same property. For \(q\ge3\), \(n-2\ge m+1\), so the component at \(Yj\) demands that \(Xi\)'s divided tuple belongs to the single trivial line. The outside \(X,i\) pair must now couple to \(V_0\), giving bracket factor \([Xi]^n\) before division. But the component at \(Yj\) was known to have no more than \(m+1\) powers of that partner bracket, and \(n>m+1\). This contradiction kills all four exterior rows, for any subfamily. The central \(XY\) row kills its sole possible overlap with \(ab\). The remaining pair cells are the two triangles with no common pair cell; row equations force exactly a contained triangle boundary by equality of its three component polynomials. In particular \(d_2\) is injective and \(\ker d_1=\operatorname{im}d_2\).

At \(q=2,n=6\), the explicit chart fixture expands all 323 original overlap columns and gives rank at least 293 modulo prime 65521. The two triangle families have total dimension 30 with independent supports in pair cells, giving the exact opposite bound over characteristic zero. A characteristic-zero subfamily flow extends by zero to the full graph. Each triangle has a unique pair cell at any omitted vertex, so a full triangle contribution can occur in a subfamily only if every triangle vertex is present. This proves all-subfamily exactness here too.

At \(q=1,n=3\), there are 102 pair columns and an exact characteristic-zero rank of 88 by exhaustive fraction-free integer elimination, versus 92 if there were only triangle relations. The chart keeps three fixed distinct projective slot representatives and arbitrary other leaves; \(SL_2\) and multihomogeneity make it injective on invariant sections by the dense distinct-triple locus. Residual noncrossing bracket coordinates span the physical intersections, so this is a true upper as well as lower, not a modular upper. The full pair-overlap kernel modulo the triangles has dimension 4 at this exception. Combining separately verified physical cut-sum ranks \(34\) and \(175\) from the [small-cutoff ledger](PAPER-II-EXACT-SMALL-CUTOFFS-EIGHT-SPOKE-RELATION-2026-12-12.md), we find *different* augmented quotient dimensions \(130-34-88=8\) at \((3,1)\) and \(510-175-293=42\) at \((6,2)\). The former pair exception and the latter substantial cut-sum defect must not be conflated. For all \(q\ge2,n=3q\) and every subfamily with \(m_2\) disjoint pairs and \(m_3\) triangles we obtain \(\operatorname{rank}d_1=m_2J-m_3D_q\) in the [previous fusion notation](PAPER-II-ANALYTIC-OVERLAP-PRUNING-2026-12-12.md). No new general rank of \(d_0\), no 25-cut or subspace-energy assertion follows.

**Originality and limitations.** The bracket/planar representation and fusion are classical, cf. [Kuperberg, §2 on the \(A_1\) spider](https://arxiv.org/abs/q-alg/9712003). Standard residue and apolar arguments account for generic binary dimension, not the original slot descent. The double-collision equations invite comparison with [Feigin–Veselov's scalar Coxeter quasi-invariants](https://arxiv.org/abs/math-ph/0105014), where a reflected-minus-original scalar vanishes to odd order along each mirror. Formula (1) instead constrains two components by a pair-specific mean and even order, at a simultaneous degree cap; no transfer of Coxeter module freeness or novelty assertion is made. The concrete candidate extension is the polynomial original-space order test and the opposite-row proof at this grade, not a claim to have invented these classical tools. Full priority, consolidated manuscript referee and readiness remain unresolved.

[Exact and independent finite checks](verify-paper-ii-two-residue-physical-descent.mjs) cover the full torus character system, 6,426 sampled rational-function residue coefficients, 21 collision determinants, 567 raised-exponent checks, exact full integer rank at \((3,1)\), and two further original-chart rank lower bounds. They support the proof, not a physical experiment or external referee.

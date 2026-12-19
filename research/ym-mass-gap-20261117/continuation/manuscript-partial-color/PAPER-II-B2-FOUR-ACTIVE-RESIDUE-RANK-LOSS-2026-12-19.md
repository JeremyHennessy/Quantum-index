# Four-active residue classes force a drop of the literal invariant summation rank at early modular grades

December 19 UTC · Track B · exact modular companion; not a change to characteristic-zero B.2.

**Result.** For the literal eleven-cut equal-label family with \(m=\ell^k\ge7\), \(q=\lfloor m/7\rfloor\), \(n=m+q\), the degree-one modular homology has at least \(14q\) independent invariant classes. In particular the invariant **summation differential itself** loses rank by at least 9, 13, or 8 relative to characteristic zero when \(q=1,2,3\), respectively. This is a rank attribution, not simply a homology obstruction. It does not prove asymptotic summation-rank loss at all prime powers.

## 1. A residue-local witness in each eligible quartet

Use the literal graph on \(X,Y,a,b,c,d\) with edges \(XY,Xi,Yi\) for all four leaves \(i\), and \(ab,ac\). At the powered degree use the [direct residue decomposition](PAPER-II-B2-FROBENIUS-AMBIENT-SUMMATION-2026-12-19.md) of the **ambient** complex before taking invariants. At a residue monomial its active set \(S\) has ordinary multilinear degree one in the coordinate powers at vertices in \(S\) and zero otherwise. A degree-two boundary remains in that residue monomial, so an ambient coefficient functional on this block can detect an invariant cycle without assuming invariants are exact.

A quartet \(S\) is eligible when each of its three perfect matchings contains a literal edge of the induced graph. Fourteen of the fifteen quartets qualify: every quartet containing \(X\) or \(Y\) qualifies since that vertex is universal on its quartet. Only the quartet of all four leaves fails, because the matching \(\{ad,bc\}\) has no literal edge. For each eligible \(S\), choose one literal pivot from each of the three matchings and place the partner bracket in that cut's coefficient slot with the alternating Plücker signs. The corresponding sum is zero in every characteristic. To see that the resulting invariant high cycle \(z_S\) is **not an ambient boundary**, fix one of the three matchings. Within the slot(s) corresponding to its edge(s), apply the sum of the two ordinary bracket multiplication maps, or the single map if only one edge is literal. The only degree-two column that can reach these slots has the two edges of this matching and contributes opposite copies of the same product. Thus the functional annihilates every boundary, whereas it returns a nonzero signed matching product on \(z_S\). This uses the degree-two boundary itself, not an invariance assumption. The [classical graph and Plücker framework](https://arxiv.org/abs/0909.3230) is prior work; its application to these particular residue witnesses is the point of this calculation.

Raise every bracket of \(z_S\) to the power \(m\). This produces a genuine invariant cycle with degree \(m\) on \(S\) and zero at the other two vertices, because Frobenius preserves the signed relation. We now supply missing degrees without losing the quartet detector.

## 2. Complete the degrees without losing the quartet class

Order the four active vertices as \(A,B,C,D\) and the two inactive as \(y,z\). For \(0\le l<q\) multiply the powered cycle by the invariant polynomial
\[
 R_l=[yz]^{m-q+l}[Ay]^q[By]^{q-l}[Cz]^q[Dz]^{q-l}[BD]^l .
\]
Its degrees at the four active vertices are \(q\); at each inactive vertex the degree is \(m+q\). All the resulting cycles are therefore in the actual common degree \(n\) complex. Any residue block that sees their terms contains \(S\), since one coordinate \(m\)-power already appears at each active vertex and each exponent of the residual active polynomial is \(<m\). So only the cycles built on \(S\) can be visible to detectors at its own four-active blocks, among all fourteen quartet families.

At the four active vertices use the exact residue monomial \(A_0^q B_0^q C_1^q D_1^q\). In \(R_l\) its coefficient is
\[
 \pm [yz]^{m-q+l}y_1^{2q-l}z_0^{2q-l}.
\]
There is no other way to obtain these exact active exponents, including in the \([BD]^l\) factor. To stay in the block with exactly \(S\) active, discard terms having any inactive coordinate exponent \(\ge m\). The leading surviving monomial in descending \(y_0\) degree is
\[
 y_0^{m-q+l}z_1^{m-q+l}y_1^{2q-l}z_0^{2q-l}
\]
with unit coefficient, since \(l<q\) and \(2q<m\). The other terms have smaller \(y_0\) degrees; even in small characteristic some may vanish but the top coefficient cannot. This proves independence of the \(q\) projected residual coefficients by taking the largest \(l\) in a nonzero linear combination. At every surviving monomial the high cycle is the same \(z_S\), with the nonzero detector of Section 1. Across different quartets the residues with exactly four active vertices separate the families. Thus no nonzero linear combination of these \(14q\) genuine invariant cycles is even an ambient boundary, let alone an invariant boundary.

## 3. Attribute the rank change and limit the claim

The [previous exact pair calculation](PAPER-II-B2-FROBENIUS-PAIR-RANK-2026-12-19.md) gives \(\operatorname{rank}d_{2,0}-\operatorname{rank}d_{2,\ell}=D_q=((q+1)^3+(q+1))/2\). The characteristic-zero assembled theorem gives degree-one exactness in the same grades, and the invariant degree-one domain dimensions agree by characteristic-free bracket straightening. Therefore
\[
 \operatorname{rank}d_{1,0}-\operatorname{rank}d_{1,\ell}
    =\dim H_{1,\ell}-D_q\ \ge\ 14q-D_q.
\]
For \(q=1,2,3\) the right side is respectively \(9,13,8\). The independent [previous cubic detector](PAPER-II-B2-FULL-ELEVEN-CUT-FROBENIUS-HOMOLOGY-2026-12-19.md) remains valid; the two lower bounds can be maximized but **must not be added** without a disjointness proof. No claim is made at larger \(q\) from this lower bound, about the precise rank loss even in this range, or about the physical Yang–Mills problem. It gives a concrete target for enlarging the residual coefficient space or proving an upper rank bound. Scientific priority remains unconfirmed; manuscript readiness B.

[Exact verifier](../verify-paper-ii-b2-four-active-residue-rank-loss-2026-12-19.mjs) enumerates the graph, checks the quartet Plücker identity independently over \(\mathbb Z\), identifies each matcher's literal pivot, and replays the truncated leading coefficient and rank arithmetic across representative prime powers.

# The actual ten triple-cut ranges remain independent at the entire closed 9/29 cutoff

December 9 UTC · Track B additive. The [ambient 3-by-3 grid result](AMBIENT-GRID-JETS-TRIPLE-LIMIT-2026-12-09.md) left a possible line from each node at the arithmetic equality, and did not cover four negative rounding residues at the closed fractional cutoff. Leading terms at actual matching planes eliminate all ten equality directions. Classifying the first four ambient coefficient spaces and adding one more normal jet in the last case pays **all four residues**. For every integer \(n\ge29\) and \(K=\lfloor9n/29\rfloor\), the actual ten complementary triple ranges alone form a direct sum of dimension \(10\binom{k+3}{3}\), where \(k\le K\) is the largest highest weight of parity \(n\). This proves neither a disjoint increment against crossed pair ranges nor a physical spectral statement.

## 1. The equality and near-equality coefficients on the actual quotient

As in the [node-jet argument](ALL-TEN-TRIPLE-NODE-JET-DIRECTNESS-2026-12-06.md), use \(H=\{\sum_i x_i=0\}\), Segre cubic \(F=\sum_i x_i^3=0\) in \(\mathbb P(H)\), a node \(q\) of three positive and three negative signs, and \(Q_q=\sum_i q_i x_i^2\). The genuine \(q\)-triple range consists of \(Q_q^b g_q\) modulo \(F\), \(g_q\) homogeneous of degree \(k\) on \(H/\langle q\rangle\), \(b=(n-k)/2\). In any relation, every \(g_q\) has ordinary ambient order at least \(m=\lfloor b/2\rfloor=\lfloor(n-k)/4\rfloor\) at the grid of nine projected other nodes. This is the previously proved Hermite and nondegenerate-cone argument, not a sheafified replacement of the fixed grade. If \(9m>5k\), the [strict ambient result](AMBIENT-GRID-JETS-TRIPLE-LIMIT-2026-12-09.md) already forces \(g_q=0\).

For equality and its first four offsets write \(m=5r+s,\ k=9r+2s,\ 0\le s\le4\), \(r\ge1\). Define
\[
 P_q=\prod_{i:q_i=+1,\ j:q_j=-1}(x_i+x_j),\qquad
 T_i=\prod_{j:q_j\ne q_i}(x_i+x_j),\qquad
 U_i=(x_j-x_k)T_i,
\]
where \(j,k\) in \(U_i\)'s last definition are the two **same-sign** indices other than \(i\), in increasing order. Put \(C_i=P_q/T_i\), a polynomial. All these forms are invariant under \(x\mapsto x+u q\) in \(H\). The nine factors of \(P_q\) are the tangent planes of the projected grid; at each grid point the product has ordinary order five. On the tangent quadric \(Q_q=0\), let \(\mathcal R\) be the product of the six ruling factors, a section of bidegree \((3,3)\). Thus \(P_q|_{Q_q}\) is a nonzero multiple of \(\mathcal R^3\).

We first identify the *entire* space of admissible \(g_q\), not only one convenient witness:
\[
                g_q=P_q^r h_q,\qquad h_q\in W_{q,s}.
\]
For a generic \(q\) label its two triples in increasing order. Use \(U_1,\ldots,U_4\) below to mean \(U_i\) for the first two indices in each of the two triples, in that order. In \(C_*\) choose the first positive index. The following are bases of the spaces \(W_{q,s}\):
\[
\begin{array}{c|c|l}
s&\dim W_{q,s}&\text{basis}\\
0&1&1\\
1&1&Q_q\\
2&5&Q_q^2,\ U_1,U_2,U_3,U_4\\
3&6&Q_q W_{q,2}\text{ basis},\ C_*\\
4&15&Q_q W_{q,3}\text{ basis},\
        U_i U_j\ (1\le i\le j\le4),\text{ omitting }U_1^2.
\end{array}
\]

**Why these are bases.** The previous line-order argument forces ambient order \(3r+\lceil s/2\rceil\) along each grid ruling. A nonzero restriction to \(Q_q\) therefore divides by \(\mathcal R^{3r+\lceil s/2\rceil}\), leaving bidegree \((d_s,d_s)\) with \(d_s=2s-3\lceil s/2\rceil=0,-1,1,0,2\), respectively. The restriction kernel, division by \(Q_q\), exactly lowers the required ordinary grid order by one and the degree by two, so for \(s\ge1\) is the preceding listed case multiplied by \(Q_q\); at \(s=0\) the [sharp equality argument](AMBIENT-GRID-JETS-TRIPLE-LIMIT-2026-12-09.md#2-sharp-ambient-witnesses-and-rigidity-at-exact-equality) gives the single \(P_q^r\) line.

The three tangents in \(T_i\) select one point on each row and column of the ruling grid: in the [explicit Fourier coordinate grid](ALL-TEN-TRIPLE-NODE-JET-DIRECTNESS-2026-12-06.md#1-the-nine-other-nodes-are-a-ruling-grid-on-each-tangent-quadric), fixing one exchanged label runs bijectively through both ruling positions. Their product vanishes at the selected three points once and at the other six twice. The same-sign difference in \(U_i\) vanishes on the selected three because the two unexchanged entries on that side of the projected node are equal. Thus \(U_i\) has ordinary order at least two everywhere, and its restriction is \(\mathcal R\) times that linear difference times a nonzero scalar. The four chosen differences span the quotient linear forms. Similarly the complementary six tangents in \(C_i\) give ordinary order at least three at every grid point (four at a removed tangent point), with restriction proportional to \(\mathcal R^2\). For \(s=4\) the products of the four linear forms span all bidegree \((2,2)\) after restriction: the only relation in degree two on the quotient is \(Q_q\), whose coefficient of the first chosen linear form squared is nonzero. To see that coefficient, use differences \(l_1=x_2-x_3,l_2=x_1-x_3\) in one zero-sum block, where its sum of squares equals \(2(l_1^2+l_2^2-l_1l_2)/3\). Rescaling the four restricted \(U\)'s cannot turn this coefficient into zero. The nine products after omitting \(U_1^2\) therefore span independently. This supplies every permitted restriction and every kernel, with an actual \(P_q^r\) factor in each lift. The induction proves the displayed bases over characteristic zero.

## 2. Leading normal terms at a genuine matching plane

The actual matching planes of the cubic are indexed by the fifteen perfect matchings of the six coordinates (classical; see [Dolgachev §2](https://arxiv.org/pdf/1501.06432#page=3) and [Edge, paragraph 50](https://webhomes.maths.ed.ac.uk/cheltsov/edge2015/pdf/1936a.pdf#page=63)). For a matching, use coordinates \(x_{i,+}=a_i,\ x_{i,-}=-a_i\) on its three pairs, \(i=1,2,3\), with cyclic indices, \(A_i=a_i^2,\ l_i=A_{i+1}-A_{i+2}\), and \(D_0=l_1l_2l_3\). Off the exceptional planes \(a_i=0\) or \(A_i=A_j\) we can take a formal arc in the cubic with
\[
                  x_{i,\pm}(t)=\pm a_i+l_i t+O(t^2).
\]
For example write the pair sum as \(w_i=2l_i t\). With opposite entries \(\pm a_i(t)\) around the pair mean \(w_i/2\), the cubic is \(3\sum_i a_i(t)^2 w_i+\frac14\sum_i w_i^3\). Take \(a_2(t)=a_2,a_3(t)=a_3\) and the formal root \(a_1(t)^2=A_1-w_2w_3/4\) with constant \(a_1\). The first-order sum vanishes, and \(\sum_i w_i^3=3w_1w_2w_3\), so this arc lies on the genuine cubic to all orders.

A complementary triple partition either splits all three matched pairs, or splits only one (and places each other pair on its own side). All-three terms vanish to order at least \(3r\) from \(P_q^r\). For a specified split \(i\) there are two cuts. Orient each so its positive block contains the **entire** pair \(i+1\), and let \(q,q'\) correspond to putting, respectively, the \(+\) or the \(-\) endpoint of pair \(i\) in that block. Both have
\[
     Q_q(0)=Q_{q'}(0)=2l_i,\qquad
     \lim_{t\to0}P_q(t)/t=\lim_{t\to0}P_{q'}(t)/t=-2D_0l_i^2.
\]
Indeed the four factors between full pairs give \(l_i^2\); the two pairs of factors with the split ends give \((A_i-A_{i+1})(A_i-A_{i+2})\); the remaining factor is \(w_i\). Orienting a previously fixed representative oppositely changes \(h_q\) to \((-1)^b h_q\) because \(P_{-q}=P_q\), \(Q_{-q}=-Q_q\). This sign is essential.

Divide a putative relation at order \(t^r\) by its generic common factor \(2^b(-2D_0)^r\). With \(d=b+2r\) the result is
\[
        \sum_{i=1}^3 l_i^{d}\,(h_q+h_{q'})(a_1,a_2,a_3)=0 .
\]
The polynomial coefficient of each power has degree \(2s\). Split it into the eight coordinate parity classes in \(a_i\); after extracting the corresponding squarefree monomial, the coefficients are polynomials of degree at most \(s\) in \(A_1,A_2,A_3\). Expand in the common center \(A_1+A_2+A_3\) and two independent differences. For each center coefficient the three binary subspaces \(l_i^{d}\operatorname{Sym}^{u}(\mathbb C^2)\), \(u\le s\), are independent when \(d\ge2s+2\): binary apolarity reduces this to three independent Hermite jet restrictions of order through \(u\), as in the original node proof. Here \(d=12r+2s\) or \(12r+2s+1\), so this holds. Consequently, separately for each of the three splits in each matching plane,
\[
                              (h_q+h_{q'})|_{\Pi}=0.                 \tag{N0}
\]
For \(s=0\) a one-exchange edge in the graph of the twenty oriented triples appears this way: match the exchanged two, and match the two unchanged positive and the two unchanged negative indices. The two constants thus change sign across every such edge. Each oriented node belongs to a triangle obtained by fixing two positive indices and exchanging the third among three remaining positions; the sign change around a triangle forces its constant to be zero. This is a direct characteristic-zero proof of the formerly open boundary. For \(s=1\), absorb the extra \(Q_q\) into the exponent and use the same constant argument.

## 3. The second normal condition for the last offset

At order \(t^{r+1}\), the \(3r\) terms are still absent, including \(r=1\). In one split both factors have the same leading derivative factors before multiplication by \(h\); using (N0) cancels their common derivative. The difference of the relative derivatives of \(Q_q,Q_{q'}\) is \(4a_i\): the split changes the sign of \(x_{i,+}^2-x_{i,-}^2\), so the difference of derivatives is \(8a_i l_i\), and the common nonzero constant is \(2l_i\). The difference of the logarithmic derivatives of the nonzero parts \(P_q/t,P_{q'}/t\) is \(8a_i\). In detail, the two groups of split-to-full factors contribute the difference
\[
 4a_i\left[\frac{l_i+l_{i+2}}{A_i-A_{i+2}}-
             \frac{l_i+l_{i+1}}{A_i-A_{i+1}}\right]=8a_i .
\]
The remaining factors have identical logarithmic derivatives. The normal derivative of \(h\) uses the displacement vector \(\dot x_{i,+}=\dot x_{i,-}=l_i\), not translations in energy or an auxiliary graded quotient. The resulting coefficients after extracting \(l_i^d\) are homogeneous of degree \(2s+1\). Their parity decomposition still has degree at most \(s\) in the squares after extracting the squarefree monomial. The same binary independence therefore gives a second necessary polynomial identity for each split:
\[
                   \dot h_q+\dot h_{q'}+4d a_i h_q=0.               \tag{N1}
\]
Both (N0) and (N1) extend from the generic set of the matching plane by polynomial identity; samples where some squares agree are permitted **after** this extension. The proof does not divide by \(l_i\) on those sample points.

## 4. Finite exact rank certificate, uniform in every exponent

Use ordered representatives containing label 0, the explicit integer coefficient bases above and the fifteen deterministic matchings of \(\{0,\ldots,5\}\). For (N0) take each split and the integer samples \(a=(1,x+2,y+3)\), \(x,y\ge0,\ x+y\le2s\). Write the resulting integer matrix as \(A_s\), with column blocks by the ten representatives. In an oriented constraint whose triple excludes 0, evaluate the complementary stored basis with multiplier \((-1)^b\). Row/column construction is fully specified in the [certificate](verify-closed-triple-cut-threshold.mjs). Over prime 1,000,003 the (N0) ranks for the two parities agree: \(10,10,50,60,105\) at \(s=0,1,2,3,4\), in ambient coefficient dimensions \(10,10,50,60,150\). Hence (N0) alone suffices at \(s=2,3\).

For \(s=4\) take (N1) at \(x+y\le9\) on all 45 splits, giving 2,475 rows of the integer pencil \(B+d C\), with \(B\) the derivative row and \(C\) the coefficient \(4a_i h_q\). The modular ranks of \(C|_{\ker A_4}\) and the horizontal concatenation \([C|_{\ker A_4}\;\;B|_{\ker A_4}]\) are respectively 45 and 90 for both parities. Thus the **integer block** with rows \((A_4,0),(0,A_4),(C,B)\) has 300 independent columns modulo the prime, and therefore over characteristic zero. If a complex coefficient vector \(h\) satisfied both jet identities, the vector \((d h,h)\) would lie in the kernel of this full-column-rank block. It must be zero. This proves all exponents without treating a handful of sampled values of \(d\) as a uniform result.

A separate check evaluates the ten families directly at 210 exact modular points on the cubic. For chosen node signs \(q_0\), a raw zero-sum vector \(y\) gives the point \(3Q_{q_0}(y)y-F(y)q_0\), by the exact cubic identity along \(q_0\). Direct ranks independently reproduce all listed boundary dimensions, including \(150\) in \(s=4\) at \(b=18,19\). These finite checks do not replace the uniform pencil certificate. The first diagnostic chose successive coordinates from a linear recurrence in the same prime field, restricting them to a curve and undercounting the two largest ranks. The independent check now uses mixed independent-coordinate values before the polar map, without relaxing any exact cubic equation.

## 5. The exact closed cutoff, priority and remaining problem

For \(K=\lfloor9n/29\rfloor\), advancing \(n\mapsto n+29\) shifts \(k\mapsto k+9\) and \(m\mapsto m+5\), leaving \(5k-9m\) fixed. A check of \(29\le n\le57\) shows the only positive values are \(1,2,3,4\) in residues \(8,14,20,26\) modulo 29 respectively. In each such case \(m=5r+s,\ k=9r+2s\) with \(r\ge1\) for \(n\ge29\), now all covered. The zero cases use the direct boundary proof; the negative cases use strict ambient exclusion. This proves the exact asserted rank including both infinite arithmetic equality families and every rounding offset of the closed interval. The proof does not assert the finitely many conditions below \(n=29\).

The Segre embedding, planes and binary Hermite independence are prior mathematics, as in [Howard–Millson–Snowden–Vakil, Theorem 1.2](https://arxiv.org/pdf/0909.3230#page=3) and the geometric sources above. The applied integer jet block and the resulting growing-degree cutoff on these specific ten range generators are a nontrivial extension; the present source check is not a completed scientific priority audit. The result is additive evidence only: frozen manuscript and readiness B unchanged. The fifteen pairs still require their **actual joint quotient**. In particular a count of all ten triple ranges does not say that they all add their full rank to any crossing pair family or that their surviving vectors have low physical energy.

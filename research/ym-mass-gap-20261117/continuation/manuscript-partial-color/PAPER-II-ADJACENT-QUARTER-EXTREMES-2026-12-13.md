# Paper II: the adjacent eleven-cut quarter limit and its finite-grade debit

December 13, 2026 UTC · research-only companion · exact base d099a358e7bf944616fa1a859352f0cf191d163b. This proves a rank theorem for selected exact SU(2) subspaces, not a physical-energy or originality claim.

**Theorem.** Let \(q=\lfloor K/2\rfloor\ge1\), \(s=q+1\) and \(m=n-q\). Consider the eight center–leaf soft cuts on \(X,Y;a,b,c,d\), the adjacent leaf cuts \(ab,ac\), and the center cut \(XY\), in the six equal highest-weight \(n\) singlet space. Let
\[
 R_2=(n+1)(q+1)^2-q(q+1)(q+2)/2,\quad
 J_2=(q+1)^2+q(q+1)(2q+1)/3,\quad
 D_j=((j+1)^3+(j+1))/2,\quad F=11R_2-22J_2+4D_q.
\]
For \(n\ge7q+6\), the literal sum of the eleven ranges has rank in
\[
 \big[F-(8q+5-n)_+(q+1)^2,\ F\big].
\]
In particular the rank is exactly \(F\) for \(n\ge\max(7q+6,8q+5)\). At the actual inclusive quarter cutoff \(K=\lfloor n/4\rfloor\), \(q=\lfloor n/8\rfloor\), the simultaneous-kernel fraction tends to **\(1117/1536\)**. This limit holds along every residue class of \(n\bmod8\), not just the exact-range subsequence. For the five small integer offsets \(n-8q=0,\ldots,4\), exact finite equality is not asserted in general.

## 1. The original kernel is detected on the two powered components

Use the [actual pre-central matching lift](PAPER-II-ADJACENT-MATCHING-LIFT-2026-12-13.md), which proves rank \(10R_2-20J_2+4D_q\) at \(n\ge6q+4\). The two literal intersections with the central cut each have rank \(J_2\) and have zero mutual intersection, since \(2m>n\) in the shared leaf \(a\). Thus \(F\) is an analytic upper even before computing the extra central intersection.

In the original bracket model write a member of that central intersection as \([XY]^m H\), with center degrees \(q,q\), leaf degrees \(n,n,n,n\), and \(H\) diagonally invariant. By [the exact powered-component argument](PAPER-II-ADJACENT-PRIMARY-CENTRAL-2026-12-13.md), the product
\[
 \mathcal A=\prod_{z=a,b,c,d}(z\cdot\partial_X)^s(z\cdot\partial_Y)^s
\]
annihilates every spoke at the original degrees and commutes with leaf products. Hence \(\mathcal A([XY]^m H)\) belongs coefficientwise to \(I=([ab]^m,[ac]^m)\). The complete intersection has exactly the two detecting localizations \(P_0=(a_0,a_1)\) and \(P_1=([ab],[ac],[bc])\), without an embedded component. The earlier rank-one proof pays \(P_1\) at \(n\ge7q+6\), using the actual \(a=b=c\) three-to-one derivative ranges. A zero \(P_0\) residue would therefore force \(H\in I\). In the prescribed degree, splitting between the two generators and averaging the coefficients over SU(2) produces precisely the two original literal central–leaf intersections. In particular, the additional central intersection modulo those two spaces injects into the \(P_0\) residue space.

## 2. Keep the truncated leaf and use two opposite extreme rows

In the \(P_0\) residue, take the ordinary binary coordinates with \(b=e_0,\ c=e_1\), so that the ring in the \(a\)-coordinates is \(\mathbb C[a_0,a_1]/(a_0^m,a_1^m)\) after specializing nonvanishing other leaves. First use the legitimate coefficient-matrix test \(d=b\). This specializes the matrix, not the unknown polynomials or the claimed ranks of the original projectors. Each center operator is then
\[
 \partial_0^{2s}\partial_1^s(a_0\partial_0+a_1\partial_1)^s .
\]
Use an input monomial with \(a_1\)-exponent \(r\) and second-center-coordinate exponents \(i,j\) in \(H\). The allowed \(a\)-indices are \(s\le r\le m-1\). Use the grade \(w=r+i+j\); within that grade put \(u=i+j\). Expanding the two moving derivatives adds \(\alpha+\gamma\) to the \(a_1\)-exponent, \(0\le\alpha,\gamma\le s\). The output exponent \(r'\) must satisfy \(3s\le r'\le m-1\). Its two center exponents sum to \(w+m-2s-r'\). Thus the matrix splits by \(w\), and each fixed-\(r'\) output strip has contributions from precisely those possible input totals \(u'\) satisfying \(0\le r'-w+u'\le 2s\), subject to the individual exponent bounds.

*If \(w\ge2q+3s\)*, inspect the input totals \(u\) in decreasing order. For the strip \(r'=w-u\) one has \(r'\ge3s\) and \(r'\le m-1\), and only \(u'\ge u\) can enter. Once higher totals are known zero, \(u'=u\) forces \(\alpha=\gamma=0\). The center coefficient rectangle before this derivative is \(s\le X_1\text{-exponent},Y_1\text{-exponent}\le n-3s\). Here and below exponent notation refers to coefficients in the exact homogeneous polynomials, not evaluation at a point. For columns \(i\in[\max(0,u-q),\min(q,u)]\), choose the corresponding consecutive rows with exponents \(i+t,u-i+m-t\), using \(t=3s\) and \(m\ge6s\). Both exponents lie in the rectangle for every row. Factoring the nonzero falling factorials for the original derivative and the row/column signs leaves the minor with entries \(\binom m{t+i-i'}\), where \(i'\) indexes columns.

*If \(w\le m-2s-1\)*, inspect \(u\) in increasing order and choose \(r'=w-u+2s\). This lies in the allowed output interval, and only \(u'\le u\) can enter. Once the lower totals are zero, \(u'=u\) forces \(\alpha=\gamma=s\). The rectangle is now \([2s,n-2s]\) in each center, and the same row formula with \(t=2s\) is valid. It gives the same type of minor with this new shift and with nonzero row factors.

Every such binomial minor is strictly positive. In the classical [Gessel–Viennot path interpretation, §§1–2](https://sites.math.washington.edu/~billey/classes/561.fall.2019/past.articles/Gessel.Viennot.1985.pdf#page=2), take consecutive starting and ending heights displaced by \(t\); identical step patterns translated to consecutive heights give at least one nonintersecting identity family when \(0\le t\le m\), and any reversed order forces an intersection. This applies separately to the two genuine extreme derivatives. It does not assume sign positivity for the whole moving coefficient matrix.

The only unhandled integer weights satisfy \(m-2s\le w<2q+3s\). There are \(h=(8q+5-n)_+\) of them, with at most \((q+1)^2\) columns each. Thus the actual truncated coefficient matrix at this test specialization has nullity at most \(h(q+1)^2\), and has no kernel when \(h=0\). No bound on a single fixed direction replaces the moving powers; the full \(a\)-monomial grading is used.

## 3. Transfer this numerical dimension bound to the original invariant space

No independence assertion about \(H\) at coincident \(b,d\) is needed. Hold \(b=e_0,c=e_1\), let \(d\) vary, and use the unchanged monomial basis of the truncated ring and both centers. The matrix entries are polynomial in \(d\), so the rank at a generic \(d\) is at least the specialized rank from §2 by the same nonvanishing minors. All ordered triples of pairwise distinct projective leaves \(b,c,d\) are in one PGL(2) orbit: fix the first two points at \(0,\infty\) and scale the third to \(1\). Over \(\mathbb C\) the matrix representing this action can be normalized to determinant one; the remaining scalar rescalings of the three spinors act by nonzero scalars on the source and target because every leaf degree is fixed. The powered residue and the directional operators are covariant. Hence the same kernel-dimension bound holds at a single fixed generic triple, e.g. \(e_0,e_1,e_0+e_1\).

Evaluation at that triple, **followed by the powered residue**, is injective on the original extra-central quotient. If this evaluation is zero for an invariant \(H\), diagonal \(\mathrm{SL}_2\) invariance (equivalently the complexification of its finite-dimensional SU(2) invariance) and separate leaf homogeneity force zero residue on every distinct projective triple. On the open set \([bc]\ne0\) the residue coefficients are rational functions of \(b,c,d\), so such vanishing gives zero after localization at \(P_0\). The \(P_1\) result and primary contraction from §1 give actual global \(I\)-membership. The open set of distinct projective triples is essential here: a rank bound over their rational function field, alone, is not a bound on the dimension of arbitrary sections over \(\mathbb C\).

This proves the claimed finite rank debit without assuming the unseen rows or the intersection of noncommuting projectors vanish. The previous sufficient full moving-diagonal condition \(m\ge8s\) is not used in this step.

## 4. Quarter limit, independent checks, and prior work

At \(K=\lfloor n/4\rfloor\) one has \(n=8q+\rho\) with \(0\le\rho<8\). For all sufficiently large \(q\), \(n\ge7q+6\) in every residue class. The debit is at most \(5(q+1)^2\). The leading terms are \(F=(419/6)q^3+O(q^2)\) and \(D_n=256q^3+O(q^2)\), so the survivor fraction is \(1-419/1536=1117/1536\), about 72.72%. An independent squeeze uses ordinary monotonicity of the actual nested cut ranges: if the same grade is not in the floor-quarter exact range, lowering \(q\) by one is in it. The exact difference of the analytic uppers is \(11(n+1)(2q+1)-(109/2)q(q+1)-18=O(q^2)\), which again leaves the same limit. Neither argument assigns a finite-grade rank equality by extrapolation.

The [portable verifier](verify-paper-ii-adjacent-quarter-extremes-2026-12-13.mjs) checks 18,679,492 actual integer strips, 1,992 nonzero Bareiss minors and a separately assembled factorial-rescaled moving derivative over \(\mathbb F_{65521}\). It retains the genuine deficient lower-grade specialization at \((19,2)\). It also tests the uncovered weights directly for all five offsets for \(q=6,\ldots,12\) (10,920 columns over 35 specialized matrices); these finite ranks are evidence, not the proof of a uniform equality there. The earlier original invariants' finite exact evaluations and the disjoint graph remain unchanged.

The binomial minor, the underlying SU(2) bracket algebra (see [Howard–Millson–Snowden–Vakil, §2 and Theorem 1.2](https://arxiv.org/pdf/0909.3230#page=3)) and primary decomposition tools are established ingredients. The bounded-debit original-rank reduction using the two opposite extreme strips and the generic-triple invariant lifting is the specific nontrivial extension in this companion. These comparisons do not establish worldwide priority or independent external referee clearance. Readiness remains B. No all-25-cut rank, angle estimate, dynamics, or continuum mass gap follows.

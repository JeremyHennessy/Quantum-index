# Exact ambient fat-point threshold for every rectangular quadric grid

December 10, 2026 UTC · Track B · additive research only · base 946f2dfde4139fd8c13daa7fdcc433a0292f9959. The [nine-point calculation](AMBIENT-GRID-JETS-TRIPLE-LIMIT-2026-12-09.md) used in the genuine SU(2) ten-triple argument is part of a sharp rectangle classification. At the critical \(3\times4\) grid we also obtain its entire minimal-degree space for every order. This locates the limit of an ambient-valuation-only argument; it is not a new SU(2) rank outside the verified cutoff.

## Statement
Work over \(\mathbb C\). Let \(Z\) be the \(p\times q\) complete grid on a smooth quadric \(Q\) in \(\mathbb P^3\), with \(2\le p\le q\). Write \(V(d,m)=\bigcap_{z\in Z}(I_z^m)_d\) for homogeneous polynomials of degree \(d\) with **ordinary ambient order** at least \(m\) at every point. Define \(a(m)=\min\{d:V(d,m)\ne0\}\). With \(m=(q+1)s+r,\ 0\le r\le q\) in the first case, the exact answers are
\[
 a(m)=
 \begin{cases}
 2m-2s-\mathbf1_{\{r=q\}},&p=2,\\
 \lceil9m/5\rceil,&p=q=3,\\
 2m,&p\ge3,\ q\ge4.
 \end{cases}
\]
For \(p\ge3,\ q\ge4\), there are only two types of minimal forms. If \((p,q)\ne(3,4)\), \(V(2m,m)=\langle Q^m\rangle\). If \((p,q)=(3,4)\), let \(P\) be the product of the distinct twelve tangent plane equations at the grid points. Then a basis of \(V(2m,m)\) is
\[
 \{Q^{m-6j}P^j:0\le j\le\lfloor m/6\rfloor\}.
\]
In particular the degree-12, order-6 space has exactly two directions, only one of which is visible on the quadric. The diagonal boundary algebra in this case is polynomial in \(Q,P\), with multiplicity degrees 1 and 6.

## Two rows: an exact all-degree decomposition
The rows are disjoint lines. Choose coordinates to write one as \((u=v=0)\) and the other as \((x=y=0)\). Let \(A(x,y)\) and \(B(u,v)\) be the two degree-\(q\) polynomials cutting out the respective \(q\) marked points. Decompose each degree-\(d\) form by degree \(c\) in \((x,y)\) and \(d-c\) in \((u,v)\). The first row imposes divisibility of its \((c,d-c)\)-piece by \(A^{(m-d+c)_+}\): after choosing an affine chart along the line, every normal monomial of degree \(d-c\) leaves an independent binary coefficient subject to order \(m-(d-c)\) at every point. Summing terms of distinct normal degrees cannot cancel these orders. The second line symmetrically imposes \(B^{(m-c)_+}\). The two factors are in disjoint variables and are both necessary and sufficient. Thus
\[
 \dim V(d,m)=\sum_{c=0}^d
 [c+1-q(m-d+c)_+]_+\,[d-c+1-q(m-c)_+]_+ .
\]
This part uses only two skew lines with equally many distinct points, not the remaining ruling.

For a nonzero piece with \(c\le d/2\), the first requirement includes \(c\ge q(m-d+c)_+\) and the second \(d-c\ge q(m-c)_+\). The untruncated second is the stronger of the two lower bounds for \(d\): it is \(d\ge qm-(q-1)c\), versus \(d\ge qm-(q-1)(d-c)\). Nonnegative degrees already handle the vacuous negative sides. Therefore the criterion is exactly \(qm\le d+(q-1)\lfloor d/2\rfloor\). At \(d=2m-2s\) it always holds, at \(d=2m-2s-1\) it holds iff \(r=q\), and at \(d=2m-2s-2\) it never holds for the given residue. This gives the displayed exact integer rule, not just a limiting ratio.

## At least three rows and columns: sharp ambient restriction cost
Fix a row with \(q\) distinct grid points, and expand in two ambient normal variables to this line. A normal coefficient of total degree \(i\) is a binary form of degree \(d-i\) with root order at least \(m-i\) at all \(q\) points as long as \(i<m\). It vanishes identically when \(q(m-i)>d-i\). Thus the original surface has every row as an ambient multiple line to order at least \(\max(0,\lceil(qm-d)/(q-1)\rceil)\), and each column to the same expression with \(p\) in place of \(q\). If its restriction to \(Q\) is nonzero, each ruling factor has at least that order in the restriction. The restriction is of bidegree \((d,d)\); in particular \(d\ge pqm/(p+q-1)\). This necessary inequality comes from genuine ambient normal coefficients and is not a replacement by an intrinsic fat grid.

For \(p=q=3\), \(9/5<2\). If \(5d<9m\), the restriction is zero and division by \(Q\) gives \((d-2,m-1)\) with \(5(d-2)<9(m-1)\). This order reduction is valid because \(Q\) is smooth at every point and the associated graded local ambient ring is a domain. Iteration rules out a nonzero form. Nine tangent planes give degree 9 and order 5 at each point by elementary row and column incidence, so their product to power \(\lfloor m/5\rfloor\), times \(Q^{m\bmod5}\), attains \(\lceil9m/5\rceil\). At \(5d=9m\) the prior exact one-dimensional proof also follows from saturation of both ruling degrees and the same division argument.

For \(p\ge3,\ q\ge4\), the ratio is \(\ge2\); hence \(d<2m\) forces \(Q\) as a factor, and iteration proves the lower bound. At \(d=2m\) the inequality is strict except for \((3,4)\), so in the strict cases division exhausts \(Q^m\). For \((3,4)\) an unrestricted nonzero restriction must satisfy \(2m\ge3\lceil2m/3\rceil\) and \(2m\ge4\lceil m/2\rceil\); equivalently \(m\) is divisible by six. Both ruling degrees are then saturated, so the image of restriction is at most one-dimensional. Every tangent plane contains exactly the \(3+4-1=6\) grid points in its incident row and column, and conversely each point belongs to six tangent planes. Thus \(P\in V(12,6)\) and \(P^{m/6}\) spans the nonzero restriction image. Its restriction is nonzero because the ambient quadric is irreducible and is not a factor of a product of linear forms. The kernel of restriction is exactly \(QV(2m-2,m-1)\). Induct from \(m=0\), taking the one new lift only for multiples of six. Independence follows by successive exact \(Q\)-division (or the distinct \(Q\)-divisibilities of the listed forms). This proof permits arbitrary distinct row and column parameters and does not require root-system symmetry.

## Priority and actual manuscript use
- [Chiantini, Farnik, Favacchio, Harbourne, Migliore, Szemberg and Szpond, *Configurations of points in projective space and their projections*](https://arxiv.org/pdf/2209.04820#page=18), Lemma 1.13 and Corollary 1.14, identify the \(3\times3\) grid up to projectivity. Proposition 4.8 identifies two-skew-line complete grids from a small-projection-degree hypothesis. Neither assertion is the graded symbolic-power calculation. Credit the classical configuration, not a new grid construction.
- [Guardo and Van Tuyl, *Fat points in \(\mathbb P^1\times\mathbb P^1\) and their Hilbert functions*](https://arxiv.org/pdf/math/0203071), §§3 and 5, study intrinsic fat points and give exact Hilbert-function information notably in the ACM case. Their ring has two variable groups and functions on the surface; the ambient normal orders and the kernel \(QV(d-2,m-1)\) must be recovered separately. The two-line decomposition above is an elementary separate-variables argument, not a new theory of symbolic powers.
- [Calvo, Huizenga and Szemberg, *Waldschmidt constants of symmetric sets of points in \(\mathbb P^3\)*](https://arxiv.org/pdf/2507.11888#page=4), Theorem 1.3 and §2, obtain constant \(2\) for the projectivized \(D_4\) root configuration using its four coordinate planes. That set has 12 points but is not a \(3\times4\) quadric grid: any quadratic vanishing at every \(e_i\pm e_j\) has all off-diagonal entries zero and all pairwise sums of diagonal entries zero, hence all entries vanish over characteristic zero. The shared value \(2\) does not imply the grid's basis or its boundary algebra. The plane-factor/restriction style of proof has close precedents.
- Classification: the above is a proved elementary extension of the lab's nine-point calculation; independent referee and priority beyond these sources are unresolved. The smallest original-candidate feature to compare further is the exact extremal \(3\times4\) algebra, not just its constant. The genuine equal-label physical carrier problem has a projected \(3\times3\) grid, not a selectable \(3\times4\) grid. Because the \(3\times3\) ambient witnesses achieve the threshold, strengthening the actual ten-channel estimate past it requires additional constraints from the source relation (e.g. matching-plane normal jets) rather than the same nine ambient orders. No conclusion on the fifteen pair ranges, energies, mass gap, or manuscript readiness follows.

## Independent arithmetic check
See [fixture](verify-rectangular-ambient-grid-jets.mjs), a direct Taylor coefficient matrix on the three-dimensional affine chart at two choices of rational grid coordinates. The matrix is formed from shifted monomials, not a recurrence from the proof. Exact modular rank is a lower bound on the corresponding integer matrix rank; the exhibited subspaces and the separate-variables formula supply the matching characteristic-zero nullity lower bounds. Checks include the first degree below the predicted threshold in eight geometries and degree 12, order 6 on the critical grid. This is internal computational cross-check, not independent referee review.

Verified receipt: 152 matrices with 5,299,030 exact entries and 2,036 tangent incidences; critical nullities for orders 1 through 6 are 1,1,1,1,1,2.

# Paper II: polynomial descent for the central ninth SU(2) cut

December 13, 2026 UTC · Track B B2 · exact base e76ab79a502e513569e0b8722873a57d3829ec38 · additive internal proof and finite certificates.

**Result.** A genuine overlap of the ninth (center–center) cut with the eight original center–leaf cuts must vanish at **every leaf collision to order**
\[
 \alpha=1+\left\lfloor (n-3(q+1)+1)/2\right\rfloor
\]
in its residual central polynomial when \(4q+3\le n\le5q+3\). This forces a common leaf-discriminant factor, not just a zero on a rational fiber. At every simple collision the original local eight-spoke quotient has exactly computable Smith torsion exponents, yielding further independent integrality tests beyond that factor. The smaller remaining invariant problem gives full original nine-cut ranks at the new finite grades listed below, despite the known failure of generic central injection there. No uniform rank is asserted where the smaller problem or integral membership stays open.

## 1. Scope and the collapse which must be applied to an original relation

Let \(q=\lfloor K/2\rfloor\), \(s=q+1\), \(m=n-q\). Label centers \(X,Y\), leaves \(u_1,\dots,u_4\), with degree \(n\) in every original carrier. Let \(S\) be the sum of the eight original center–leaf soft cuts, and \(C\) the center–center cut. As in the [original bracket-power identification](TWO-CENTER-CUT-COLLISION-DESCENT-2026-12-11.md), \(F\in C\) is \(F=[XY]^m P\) with \(P\) an actual invariant polynomial of degrees \((q,q,n,n,n,n)\). Suppose \(F\) is also in **the original polynomial sum** \(S\). This is stronger than expressing \(F\) in the arm sum over the leaf fraction field.

Fix any pairing of the four leaves as \(a,b\) and \(c,d\). At generic distinct projective directions of \(a,c\), choose their homogeneous coordinates as \((1,0),(0,1)\). Take \(b=(1,z)\), \(d=(w,1)\) after homogeneous rescaling. The parameters \(z,w\) are ordinary collision coordinates for \([ab]\) and \([cd]\), up to units. No physical state space is replaced by the coalesced fiber; we are taking coefficients of a true original relation with polynomial coefficients. Let \(P_{r,t}(X,Y)\) be the coefficient of \(z^r w^t\) in \(P\) in this chart. A simultaneous diagonal \(SL_2\) scaling shows its nonzero monomials \(X_1^aY_1^b\), in center affine coordinates \(X_0=Y_0=1\), have
\[
 a+b=k=q-r+t .
 \tag{1}
\]
Indeed the four initial degree-\(n\) leaves have canceling weights at the two endpoints, \(z\) has weight \(-2\), \(w\) has weight \(+2\), and the centers have weight \(2q-2(a+b)\). Consequently \(P_{r,t}=0\) already if \(|r-t|>q\).

The evaluated arm relation at that bidegree has high X-exponents at least \(m-r\) for an arm in \(a,b\), because its \([Xb]^m=(zX_0-X_1)^m\) factor loses at most \(r\) powers of \(X_1\). For an arm in \(c,d\), its X-exponents are at most \(q+t\), by the corresponding factor with \(d=(w,1)\). The same is true in Y. The remaining polynomial coefficients of each arm cannot undo either support restriction. Thus the coefficient matrix of \([XY]^m P_{r,t}\) vanishes when **both** center exponents lie in
\[
 I=[s+t,n-s-r] .
 \tag{2}
\]
For the small-\(\min(r,t)\) indices below and \(|r-t|\le q\), both \(r,t\le2q\le m\); no negative bracket order is used. The original incidence, not the rational merged two-leaf space, gives this exact elementary coefficient condition.

## 2. Central double coefficient injectivity

Put \(H=m+k=n-r+t\). This is the sum of the two endpoints of \(I\), so the relevant output anti-diagonal \((i,H-i)\) has **all** positions \(i\in I\). Its length is \(n-2s-r-t+1\). The input anti-diagonal in (1) has \(s-|r-t|\) monomials, with \(a\) ranging from \(a_{\min}=\max(0,t-r)\) to \(a_{\max}=\min(q,k)\). Hence the output has at least the input length exactly when
\[
 2\min(r,t)\le n-3s+1 .
 \tag{3}
\]
In that case use the first \(s-|r-t|\) output positions in \(I\), and expand \([XY]^m\). After harmless row and column signs the square minor is
\[
 \left({m\choose j_0+i-j}\right)_{0\le i,j<s-|r-t|},
 \qquad j_0=s+\min(r,t).
\]
The constraints give \(0\le j_0\le m\). This minor is strictly positive by ordered nonintersecting paths with \(m\) steps of size 0 or 1; the parallel same-step family is present, and exchanging tails cancels intersecting permutations. This is the established [Gessel–Viennot determinant mechanism](https://doi.org/10.1016/0001-8708(85)90121-5), applied here to the *unreplaced torus weight* of the original Taylor coefficient.

As (2) says the output is zero, \(P_{r,t}=0\) whenever (3) holds. For each \(r<\alpha\) the entire polynomial in \(w\) vanishes, termwise by (3) or automatically by (1). This really is vanishing to order \(\alpha\) of \(P\) at the generic simple divisor \([ab]\), while \(d\) is still freely varying, not just a condition at two simultaneous collisions. Generic choice and equivariance give that divisorial order in the original polynomial ring. Each of the six leaf determinant primes is distinct and primitive there. Consequently
\[
  P=\mathcal D^\alpha Q,\quad
 \mathcal D=\prod_{1\le a<b\le4}[u_a u_b],\qquad
 Q\in\operatorname{Inv}\big(V_q\otimes V_q\otimes V_{n-3\alpha}^{\otimes4}\big).
 \tag{4}
\]
Negative residual degree means zero. The common discriminant factor commutes with all center apolar derivatives, since it only uses leaves. For example \(n=5q+3\) gives \(\alpha=q+1\) and shrinks the leaf degrees from \(5q+3\) to \(2q\). A mere fraction-field relation does **not** give (2) and cannot imply (4).

## 3. Local integral conditions that still survive this factor

Work in the height-one DVR of a single leaf prime \(\delta=[ab]\) with other leaves still distinct in its residue field. Let \(V\) denote the free degree-\(n\) binary coefficient module. The two colliding arms have the \(L\) and \(L+\delta T\) families in the [old merged-lane argument](TWO-CENTER-CUT-COLLISION-DESCENT-2026-12-11.md#2-all-possible-poles-and-their-exact-top-jets). Quotient out the fixed first \(s\) osculating monomials. The moving columns, indexed \(h=0,\ldots,s-1\), have entries \({n-h\choose r-h}\delta^{r-h}\), \(r\ge s\). A \(k\)-minor has order at least \(k^2\): the smallest sum of \(k\) row indices is \(ks+k(k-1)/2\), the largest sum of \(k\) column indices is \(k(s-1)-k(k-1)/2\). The minor on \(r=s,\ldots,s+k-1\) and \(h=s-k,\ldots,s-1\) has exactly this order. After removing nonzero row and column factorials its coefficient is the matrix of falling factorials \(r^{\underline h}\). Factor \(r^{\underline{s-k}}\) from each row; the rest is a monic consecutively graded polynomial Vandermonde at distinct nodes. The exact determinantal-divisor sums \(k^2\) therefore give Smith exponents
\[
 1,3,\ldots,2s-1 .
\]
The individual fixed \(a\)-range and two unaffected leaf ranges cause no additional torsion: the saturated merged family has its \(2s\)-node osculating limit, and it is a regular direct complement to the two unaffected families by the unit compound minor. Thus for each center \(V/A\cong R^d\oplus \bigoplus_{j=1}^s R/(\delta^{2j-1})\), with \(d=n+1-4s\).

The original local quotient by the eight arms is exactly \((V/A)\otimes_R(V/A)\) (identify the two copies with X,Y; tensor right-exactness suffices). This has free rank \(d^2\), two families of \(d\) copies of each exponent \(2j-1\), and one torsion summand of exponent \(\min(2j-1,2k-1)\) for each \(j,k\). Therefore the residual central form \([XY]^m Q\) in (4) has zero free part and retains **every** congruence in a torsion summand of length \(e>\alpha\), namely its coordinate must be divisible by \(\delta^{e-\alpha}\). The remaining local length is precisely
\[
 2d\sum_{j=1}^s(2j-1-\alpha)_+
 +\sum_{j,k=1}^s(2\min(j,k)-1-\alpha)_+ .
\]
This is an integral calculation in the actual arm coefficient module, not a count of dimensions of the central image. It neither combines conditions on different divisors as if independent nor assumes codimension-two gluing. A residual free-kernel failure at finite grades cannot, by itself, prove an actual intersection.

### Explicit Smith-dual testers

The congruences can be checked without solving a different arbitrary Smith basis over each field. In the same chart at the divisor take \(u_a=(1,0), u_b=(1,z), u_c=(0,1), u_d=(1,1)\), so the testing factor for the b-arm is \(\xi_0+z\xi_1\). Write \(N=n-3s\ge s-1\). Pair a dual homogeneous polynomial \(p(\xi)\) with coefficient polynomials by \(p(\partial_Z)\). Equivalently its pairing against the moving b-family of powers is a fixed nonzero factor times ordinary derivatives, of orders at most \(q\), at \(\xi=(-z,1)\): differentiate \((\xi_0Z_0+\xi_1Z_1)^n\) exactly \(q\) times before the evaluation. This explains the apolar multiplicity conditions, not a claim about an arbitrary vector moving with singular coefficients.

For \(b=0,\ldots,s-1\), let \(A_b(x)\) be the unique monic degree-\(b\) polynomial such that
\[
 \left[(d/dx)^j x^s A_b(x)\right]_{x=1}=0
       \quad(q-b+1\le j\le q).
\]
These are \(b\) linear conditions on the lower coefficients, and their determinant is nonzero: for columns \(x^{s+i}\), \(0\le i<b\), factor the first falling factorial from each column; the remaining consecutive degrees form a Vandermonde at \(s+i\) shifted by a constant. Include the empty case \(A_0=1\). The regular dual tester is
\[
 \xi_0^s\xi_1^s(\xi_0+\xi_1)^s
       (-z)^b\xi_1^N A_b\!\left(\frac{\xi_0}{-z\xi_1}\right).
 \tag{5}
\]
After expansion it is polynomial. It annihilates the a,c,d arms exactly. At the moving root its x-derivatives of orders \(q-b+1,\ldots,q\) vanish before multiplication by the unit factor \((x+1)^s\); the lower derivatives have orders at least \(s+b-(q-b)=2b+1\). Multiplication by that unit preserves the order bound for the entire \(q\)-jet, by Leibniz. Thus the evaluations on the moving b-arm are divisible by \(z^{2b+1}\).

Use also the full free testers with the fourth factor \((\xi_0+z\xi_1)^s\) and residual monomials of degree \(d-1\) (none if \(d=0\)). Modulo \(z\), the tests (5) and these free testers correspond to the consecutive independent residual monomials in exponents \(0,\ldots,N\); hence they give a full DVR basis of the dual of the quotient by the three fixed arms. Since the image of the moving arm in these coordinates is contained in the lattice with elementary exponents \(2b+1\), and the total index length \(s^2\) equals the Smith calculation, the containment is exact. Their tensor pairs give explicit independent tests at each prime, including mixed free/torsion pairings. In particular a pair of orders \(e_1,e_2\) requires the first \(\min(e_1,e_2)-\alpha\) coefficients (if positive) to vanish after dividing the global discriminant. An infinite order means a free tester. The other five leaf factors of \(\mathcal D^\alpha\) are units at this simple collision. In the tests below we impose these orders at one legal nondegenerate choice of the other three projective coordinates for **each** of the six leaf collisions; this is necessary for any true original relation.

## 4. Certified full grades and nearest precedent

In the [finite exact verifier](verify-paper-ii-ninth-collision-descent.mjs), use the genuine noncrossing bracket basis of the reduced invariant space in (4), with its original center degrees and reduced leaf degree. Test \(D_XD_Y([XY]^m Q)\) at distinct cross-ratio nodes with \(D_Z=\prod_j(u_j\cdot\partial_Z)^s\). This is a literal application of the annihilator of all four original arms at that center. For the low grades needing integral data, add the exact finite Taylor rows from (5) and the free testers at each of the six divisors, computed by interpolation of the polynomial basis in the moving leaf. Only **full column rank** is used: integer or rational coefficients reduce modulo 65521 using nonzero denominators (the Hermite minors are checked), so a full modular minor is a characteristic-zero lower certificate and proves zero overlap. For \((7,1),(11,2)\), where the free quotient is zero, use the independent original nine-range bracket chart directly and reach the analytical matching upper. No modular rank upper, statistical extrapolation, or recovered relation is asserted at a test with positive residual kernel. In every certified case the eight-cut rank is as already proved, or follows from the reached full matching upper in the direct check. Thus the nine-cut rank \(9R_2-12J_2\) is:

| n | q | Exact rank | Certificate |
|---:|---:|---:|---|
| 8 | 1 | 225 | Reduced central coefficient tests |
| 7 | 1 | 189 | Full original nine-range minor |
| 13 | 2 | 798 | Reduced central coefficient tests |
| 12 | 2 | 717 | Reduced central coefficient tests |
| 18 | 3 | 1938 | Reduced central coefficient tests |
| 17 | 3 | 1794 | Reduced central coefficient tests |
| 23 | 4 | 3840 | Reduced central coefficient tests |
| 22 | 4 | 3615 | Reduced central coefficient tests |
| 28 | 5 | 6699 | Reduced central coefficient tests |
| 27 | 5 | 6375 | Reduced central coefficient tests |
| 33 | 6 | 10710 | Reduced central coefficient tests |
| 32 | 6 | 10269 | Reduced central coefficient tests |
| 38 | 7 | 16068 | Reduced central coefficient tests |
| 37 | 7 | 15492 | Reduced central coefficient tests |
| 43 | 8 | 22968 | Reduced central coefficient tests |
| 42 | 8 | 22239 | Reduced central coefficient tests |
| 48 | 9 | 31605 | Reduced central coefficient tests |
| 47 | 9 | 30705 | Reduced central coefficient tests |
| 11 | 2 | 636 | Full original nine-range minor |
| 21 | 4 | 3390 | Reduced central coefficient tests |
| 26 | 5 | 6051 | Reduced central coefficient tests |
| 31 | 6 | 9828 | Reduced central coefficient tests |
| 36 | 7 | 14916 | Reduced central coefficient tests |
| 20 | 4 | 3165 | Reduced central coefficient tests |
| 25 | 5 | 5727 | Reduced central coefficient tests |
| 30 | 6 | 9387 | Reduced central coefficient tests |

For example at ((n,q)=(28,5)), after the discriminant the rational projection still misses one of 291 residual directions. The exact integral tests remove that direction. At ((20,4)) the rational projection sees only 19 of 165 residual directions, yet the integral tests reach all 165. These are substantive different failure modes from a coalesced field minor, not numerical tolerances. The table is finite: it does not complete a growing ninth-cut range.

The original invariant basis used in both checks is the [Howard–Millson–Snowden–Vakil noncrossing basis, Theorem 2.5](https://millsonhomepage.math.umd.edu/preprints/hmsvfinalversion.pdf#page=11). The established [original central apolar projection](TWO-CENTER-CUT-COLLISION-DESCENT-2026-12-11.md#3-the-ninth-pair-is-direct-with-a-sharp-localized-rank-test) has only rank \(d^2\) over the leaf field in the transition cases \(d<s\), no matter how many fibers are sampled with free rational coefficients. It does not assert the new discriminant exponent or original local torsion. Conversely the genuine new polynomial criterion is necessary but not claimed sufficient if the reduced map retains a kernel. The underlying invariant ring, determinant method and local Smith theory are standard; independent mathematical review and scientific originality remain open. The frozen manuscript and readiness B are unchanged. This says nothing about Wilson energy gaps or the full set of cuts. Next apply the exact torsion conditions to residual kernels that survive the discriminant reduction, instead of inferring actual defect from the lost rational columns.

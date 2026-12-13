# Paper II: exact ten-cut rank in a linearly growing coupled boundary strip

December 13, 2026 UTC · Track B · additive proof at base 9272566130a5d031d611e9be77c6a8389d249f4e. The frozen manuscript and readiness B are unchanged.

**Theorem.** Let the six SU(2) carriers have equal highest weight \(n\), let \(K\) be the inclusive soft pair cutoff, and put \(q=\lfloor K/2\rfloor\). Use the actual eight center–leaf cuts, the central cut, and one specified leaf chord. For every \(g\ge0\) and \(q\ge3g+1\), at
\[
 n=6q+4-g
\]
their rank in the original invariant space is exactly
\[
 10R_2-17J_2+2D_q,\qquad
 R_2=(n+1)(q+1)^2-\frac{q(q+1)(q+2)}2,\quad
 J_2=(q+1)^2+\frac{q(q+1)(2q+1)}3,\quad
 D_q=\frac{(q+1)^3+q+1}{2}.
\]
Together with the [previous exact \(n\ge6q+2\) result](PAPER-II-N6Q2-EXACT-TEN-CUT-BOUNDARY-2026-12-12.md), this includes every \(n\ge\min\{6q+2,\,6q+4-\lfloor(q-1)/3\rfloor\}\) for \(q\ge2\). The first new instance is \((q,n)=(10,61)\); the admissible strip widens linearly. In particular the limiting ratio \(K/n\) covered from below improves from \(1/3\) to \(6/17\) for this particular graph. There is no energy or frame conclusion.

The historical \(g=1,2\) lines were already closed by different arguments. The new ingredient is a joint estimate over **all** four moving variables: high triple coupling losses are excluded by a positive polynomial integral, and the remaining losses are eliminated by initial jets with a common Vandermonde variable. This does not extrapolate a finite-rank fixture or reuse the one-grade hinge as if it were uniform in \(g\).

## 1. The exact joint polynomial target

Use \([u v]=u_0v_1-u_1v_0\). Let the centers be \(X,Y\) and the leaves \(a,b,c,d\), with chord \(ab\). Set \(s=q+1\). The original soft range on any pair \(ij\) is the multihomogeneous invariant subspace divisible by \([ij]^{n-q}\), by multiplicity-free Clebsch–Gordan. In an original chord member of the eight-spoke sum, divide its actual chord factor in the polynomial ring. Apply the \(c,d\) directional derivatives to both centers as in the [prior critical endpoint proof](TWO-CENTER-CRITICAL-ENDPOINT-2026-12-12.md): each \(\prod_{u=c,d}(u\cdot\partial_Z)^s\) on \(Z=X,Y\) has precisely the two fixed-arm kernel, by dual multiplication. The resulting \(Q\) is genuinely polynomial of degrees \((q,q,N,N)\) in \((a,b,X,Y)\), \(N=n-2s=4q+2-g\). It satisfies
\[
 E_{aY}^s E_{aX}^s E_{bX}^s E_{bY}^s Q=0,\qquad E_{uZ}=u\cdot\partial_Z .
\]
All four arrows commute. The intermediate \(G=E_{aX}^sE_{bX}^sE_{bY}^sQ\) has degrees \(2q+1,B,d,3q+1-g\) with \(B=3q+2,\ d=2q-g\). Each of the three arrows is injective at its actual input: a slot raise by \(s\) is injective when donor degree minus recipient degree is at least \(s\); the three differences are \(3q+2-g,\,2q+1-g,\,2q+1-g\), and \(q\ge g\). Slot raising commutes with the pair bracket; on the determinant-index \(i\) block it has a nonzero coefficient whenever both weights of the remaining slot string exist. Thus \(E_{aY}^s G=0\) gives
\[
 G=[aY]^m H,\qquad m=2q+1-g,\qquad
             \deg_{a,b,X,Y}H=(g,B,d,q).
\]
Commuting arrows to the end gives two **simultaneous** image constraints: \((a,X)\) only has bracket indices \(\le q\), from \(a\)-degree \(q\) before \(E_{aX}^s\); \((b,Y)\) only has bracket indices \(\le 2q+1=m+g\), from \(b\)-degree \(2q+1\) before \(E_{bY}^s\). A pair bracket index means the Clebsch–Gordan summand of highest weight equal to the sum of the pair degrees minus twice that index. No low-temperature or transfer-energy interpretation is used.

## 2. The \((a,X)\) constraint forces an entire block of jets to vanish

Here is the exact binary fact used below. On bidegrees \(A,D\) and a weight with total second-coordinate count \(T\), write the monomial coefficients as \(\binom Ai\binom D{T-i}p(i)\) on \(I=[\max(0,T-D),\min(A,T)]\). The sum of pair indices at most \(J\) corresponds to restrictions of polynomials of degree at most \(J\) (with the natural cap \(|I|-1\)). Indeed subtract the maximal-spin eigenvalue \(T(A+D-T+1)\) from the diagonal lowering–raising operator. On the normalized coefficients its off-diagonal rates to \(p(i+1),p(i-1)\) are respectively \((A-i)(T-i)\), \(i(D-T+i)\), and the diagonal is minus their sum. It preserves polynomials through each degree \(j\), with leading coefficient \(-j(A+D+1-j)\). This equals the shifted eigenvalue on bracket index \(j\), and the weight-space eigenvalues are distinct. This is the elementary polynomial-weight version of [Koornwinder, §4](https://ir.cwi.nl/pub/6783/6783D.pdf#page=14), not an assumed new recoupling rule.

Set \(Y=e_0=(1,0)\), \(X=(1,x)\). Write
\[
 H(a,b,(1,x),e_0)=\sum_{v=0}^g a_0^{g-v}a_1^v\,H_v(b,x).
\]
In \(G\) the \(a_1\)-power is at least \(m\), as \([a e_0]=-a_1\). On the \((a,X)\) weight \(T=m+k\) with \(0\le k<q-g\), all normalized coefficients vanish at the \(m-k-1=2q-g-k>q\) admissible indices \(k+1,\ldots,m-1\), since \(d=m-1\). The polynomial fact forces the *entire* weight to vanish. In particular
\[
 [x^u]H_v(b,x)=0\qquad(0\le u<q-g-v).
 \tag{A}
\]
This uses the genuine image, not just one transvectant and not only a character count.

## 3. The \((b,Y)\) constraint removes all \((a,b,Y)\) coupling deficits \(r>2g\)

Treat \(X\) as a spectator. In the triple of degrees \((g,B,q)\) a diagonal highest weight \(B+q+g-2r\) has \(0\le r\le q+g\). A highest-vector basis is
\[
 W_{r,i}=a_0^{g-i}[ab]^i[bY]^{r-i} b_0^{B-r}Y_0^{q-r+i},
 \quad \max(0,r-q)\le i\le \min(g,r).
\]
The vectors are highest, and independent because in the frame \(Y=e_0\) they have distinct top \(a_1\) degrees and nonzero coefficients. Their number is the successive Clebsch–Gordan count since \(B-q=2q+2>g\). The \((b,Y)\) requirement on \([aY]^mH\) is equivariant for this triple, so it suffices to exclude a highest vector \(\sum_i c_i W_{r,i}\) for \(r>2g\).

Put \(L=\max(0,r-q)\), \(d_0=q-r\), \(A=B-r\). Remove the common factor \([bY]^{r-g}\), which shifts every \((b,Y)\) bracket index by exactly \(r-g\). In coordinates \(a=(1,w), b=(1,u),Y=(1,y)\) the remaining highest vector is
\[
 (y-w)^m \sum_{i=L}^g c_i(u-w)^i(y-u)^{g-i}.
\]
The remaining homogeneous \(b,Y\) degrees are \(P=B-r+g,\ Q'=m+q+g-r\). The coefficient of \(w^e\), \(L\le e\le g\), has total second-coordinate degree \(\ell=m+g-e\) in \(b,Y\). Both \(P,Q'\) are at least \(\ell\). Its top allowed transvectant index is \(\ell\); before the common factor was removed it is \(m+r-e>m+g\). Therefore this top projection is zero. Its scalar evaluation at \(b=Y=e_0\) is, up to a nonzero factor, the coefficient functional \(u^h y^{\ell-h}\mapsto (-1)^h(P-h)!(Q'-\ell+h)!\). This follows directly by expanding \((\partial_{b_0}\partial_{Y_1}-\partial_{b_1}\partial_{Y_0})^\ell\); **both** factorials are required.

Use the beta integral for these factorials with substitution \(u=-z/(1-z)\), \(y=1\). Set \(F(z)=\sum_i(-1)^i c_i z^i\). After dropping a common nonzero factorial, the equations become
\[
 0=\int_0^1 z^{d_0+e}(1-z)^A
       [w^e]\,(1-w)^m F(z+(1-z)w)\,dz,\qquad L\le e\le g.
 \tag{B}
\]
The integrand is polynomial for these exponents. Taylor expansion and \(j\) integrations by parts in the \(w^j\) term give
\[
 0=\int_0^1 z^{d_0}(1-z)^A F(z)p_e(z)\,dz,
\quad
 p_e(z)=\frac{(-1)^e}{z^{d_0}(1-z)^A}
       \sum_{j=0}^e\frac{\binom m{e-j}}{j!}
       \frac{d^j}{dz^j}\!\left(z^{d_0+e}(1-z)^{A+j}\right).
\]
The boundary terms vanish at 1 from the \(A+j\) exponent. At 0, when \(d_0\ge0\) the weight already vanishes through the required order; when \(d_0=-L<0\), combine \(F=z^L\widetilde F\) with the power \(z^{e-L}\), giving total remaining vanishing order at least \(e-j+1\) in every boundary term. By Leibniz, \(p_e\) has degree at most \(e\) and is divisible by \(z^L\) when \(L>0\). Its leading coefficient is
\[
 (-1)^e \sum_{j=0}^e (-1)^j\binom m{e-j}\binom{d_0+e+A+j}{j}
 =(-1)^e\binom{m-d_0-e-A-1}{e}\ne0.
\]
The binomial exponent \(m-d_0-e-A-1=-2q-g-2+2r-e\) is at most \(-2\) over \(r\le q+g,\ e\ge L\). The \(p_e/z^L\) span all polynomials of degree at most \(g-L\). The weight after factoring \(F=z^L\widetilde F\) and \(p_e=z^L\widetilde p_e\) is \(z^{d_0+2L}(1-z)^A\), positive on \((0,1)\) with nonnegative exponents. Testing against the coefficient conjugate of \(\widetilde F\) proves \(F=0\) over \(\mathbb C\); equivalently the rational moment matrix has full rank and extends by scalar extension in characteristic zero. This handles all \(g\) in the stated range, including the end of the highest-weight band \(r>q\). It is a bound on a genuine simultaneous polynomial image, not a special evaluation of \(H\) at fixed \(b\) or \(a\).

## 4. The remaining \(r\le2g\) are killed by the jets, with no finite-grade extrapolation

Both constraints are invariant under the common diagonal group of \(a,b,X,Y\). Take a highest vector of the complete \(H\) with total deficit \(k\) relative to the degree sum, and expand it by triple deficit \(r\le2g\). In each \(r\), let \(W_r\) denote the combined triple highest vector (not assumed to be a single basis element), with degree \(h=B+q+g-2r\) as a carrier. Coupling to \(X\) of degree \(d\) uses \(t=k-r\in[0,d]\); \(h\ge d\). With the usual diagonal lowering operator \(\mathcal D\) on \(a,b,Y\), the actual contribution is
\[
 \sum_{j=0}^t(-1)^j\binom tj\frac{\mathcal D^j W_r}{(h)_{\underline j}}\,
                     X_0^{d-t+j}X_1^{t-j},
\]
obtained by lifting \([zX]^t z_0^{h-t}X_0^{d-t}\) from an auxiliary degree-\(h\) carrier. On \(Y=e_0\) write
\[
 W_r|_{Y=e_0}=\sum_{v=0}^{\min(g,r)}
                 C_{r,v} a_0^{g-v}a_1^v b_0^{B-r+v}b_1^{r-v}.
\]
The lowering preserves the ideal \(Y_1=0\). At layer \(v\), once all \(C_{r,v'}=0\) for \(v'<v\), only lowering in \(b\) contributes to the coefficient of \(a_1^v\). For \(x^u=X_1^u\) after \(X_0=1\), the common \(b_1\)-exponent is \(k-u-v\), independent of \(r\). The \(r\)-dependent scalar is
\[
 (-1)^{t-u}\binom t u\frac{(B-r+v)_{\underline{t-u}}}{(h)_{\underline{t-u}}}\, C_{r,v}.
\]
If \(u>t\) this is zero. At \(u=0\) the prefactor is nonzero. Dividing each column by its \(u=0\) prefactor leaves the following polynomials in the distinct points \(\xi_r=(k-r)(B+q+g-k-r+1)\):
\[
 \frac{(-1)^u}{u!\,(B+v-k+1)^{\overline u}}
 \prod_{j=0}^{u-1}\!\bigl(\xi_r+j(2k-B-q-g-1)-j^2\bigr).
\]
Indeed pair the factors in \((t)_{\underline u}(h-t+1)^{\overline u}\); the formula still vanishes when \(u>t\). Consecutive \(\xi_r\)'s differ by \(B+q+g-2r>0\), and denominators are nonzero since \(k\le2g+d\). There are at most \(2g-v+1\) available \(r\)'s, all \(\ge v\). The jets (A) give at least that many equations since \(q-g-v\ge2g-v+1\). If a requested exponent \(k-u-v\) is negative, then every available column has \(u>t\), so it is a genuine zero row; for the first number-of-columns rows this cannot happen, because the available \(r\) form a subset of \([v,k]\). Degree-by-degree Vandermonde invertibility kills all \(C_{r,v}\). Induct on \(v=0,\ldots,g\), and then \(W_r=0\) by the triangular highest basis. Thus \(H=0\), \(G=0\), \(Q=0\).

## 5. Return to the original graph, verification and scope

The proof replaces the generic four-spoke endpoint step in [original divided-column descent, §3](TWO-CENTER-DIVIDED-COLUMN-DESCENT-2026-12-12.md#3-finish-the-actual-tenth-pair-on-the-critical-boundary), with the [actual corner reassignment](TWO-CENTER-TEN-PAIR-PHYSICAL-DESCENT-2026-12-11.md#4-the-opposing-corners-and-an-unaffected-projection) and [central chord-divisor unit minor](TWO-CENTER-MOVING-DIAGONAL-AND-CHORD-2026-12-11.md#3-a-true-leaf-chord-does-not-hide-a-new-central-pair-intersection). These are dependencies, not consequences of generic rank. Recheck their independent hypotheses: \(n\ge5q+4\) since \(q\ge g\); \(n+1\ge4s\), \(n>3q\), \(4q+1-n<0\); the internal corner cutoff \(\le q\) is unchanged because the divided chord degrees remain \(q,q\). The genuinely divided columns remove external same-leaf contributions. Integral collision extraction and opposite-corner reassignment then give the original four disjoint chord/spoke intersections, with rank \(4J_2-2D_q\). The eight spokes have rank \(8R_2-12J_2\), and the true central cut adds \(R_2-J_2\) after the chord. This is not inclusion–exclusion for arbitrary noncommuting ranges.

The [independent arithmetic fixture](verify-paper-ii-growing-chord-strip.mjs) compares literal top transvection to integrated moments, then checks the *full* remaining highest blocks before imposing any additional \((b,Y)\) restrictions. It includes \(r>q\) and boundary values \(q=3g+1\). It does not certify the original lower range outside the proof or replace the positive integral and polynomial Vandermonde argument. Keep the exact counterexamples at \(q=1,n=9\) and \(q=2,n=14\) to inferring physical loss from a generic endpoint kernel. The former known \(n=6q+3,6q+2\) papers already prove those individual lines, and their small-grade results remain necessary where not covered here.

Priority: [Koornwinder, §§3–4](https://ir.cwi.nl/pub/6783/6783D.pdf#page=14) identifies pair Clebsch–Gordan coefficients with Hahn polynomials, not the coupled moving-degree four-slot image above. [Howard–Millson–Snowden–Vakil, Theorem 1.2](https://arxiv.org/pdf/0909.3230#page=3) gives the invariant-ring presentation including the symmetric six-point case, not the marked ten-range rank at the prescribed degree. The substantive internal extension is the growing simultaneous-image argument and its application to that already defined original graph. Broader originality and a separate full referee remain open. No replacement of the frozen paper, no complete 25-cut rank, no all-cut frame, no inference about the common neutral physical gap.

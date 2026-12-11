# Exact ten-cut rank on the first previously unpaid boundary

December 11, 2026 UTC · Track B additive Paper II theorem · exact base ef73f0557486b3775eaf3c28bd971efbff4229e2. Frozen original manuscript and readiness B unchanged.

**Result.** The [exact ten-pair invariant rank](TWO-CENTER-TEN-PAIR-PHYSICAL-DESCENT-2026-12-11.md) now holds for **all \(n\ge6q+4\)**, including the entire first boundary \(n=6q+4\), where \(q=\lfloor K/2\rfloor\) for the common inclusive highest-weight cutoff. The rank of the eight center–leaf cuts, the central cut and one true leaf chord is
\[
       10R_2-17J_2+2D_q.
\]
The definitions are \(R_2=(n+1)(q+1)^2-q(q+1)(q+2)/2\), \(J_2=(q+1)^2+q(q+1)(2q+1)/3\), \(D_q=((q+1)^3+q+1)/2\). This is the rank of the sum of the actual polynomial \(\mathrm{SU}(2)\) singlet cut subspaces, not a rank over a field with the collision determinants inverted. For \(q\ge1\) the new step is a **simultaneous** elimination of the two chord endpoints. The local one-end critical kernel really exists and is not contradicted; it does not survive the two-parameter polynomial conditions. For \(q=0,n=4\) an exact integer minor supplies the finite physical proof, even though a small simultaneous local kernel exists in that special case.

## 1. Preserve the exact original multidegrees

Use the same degrees and notation as the preceding theorem: centers \(X,Y\), leaves \(a,b,c,d\), \(s=q+1\), \(m=n-q\), and \(S\) the eight-spoke polynomial invariant sum. A soft pair subspace consists precisely of invariant polynomials divisible by its bracket to power \(m\). Let \(F\in S\cap U_{ab}\), so \(K_0=F/[ab]^m\) is polynomial of degrees \((n,n,q,q,n,n)\) in the original slots. The missing step was that at \(n=6q+4\) the first sequential quotient by three fixed families has degree \(3q+1\) per center, where its two-center moving-end operator has a true \(q+1\)-dimensional kernel. See the [single-end boundary calculation](TWO-CENTER-CHORD-OPPOSING-JETS-2026-12-11.md#1-remove-both-chord-endpoints-from-the-fractional-spoke-test). We neither treat that map as injective nor assume a miracle among the poles of a single endpoint.

Fix distinct \(c,d\) and on each center apply the apolar operator \(E_c^sE_d^s\), where \(E_u=u_0\partial_0+u_1\partial_1\) acts on that center. It is surjective onto degree \(M=n-2s=4q+2\): its dual is multiplication by the two nonzero \(s\)-powers. Its kernel is exactly the sum of the \(c,d\) osculating families, since the two families are direct for distinct points and dimensions agree. Use this operation in both centers, leaving \(a,b\) as polynomial variables of degrees \(q,q\). The resulting polynomial \(Q\) has degrees \((q,q,M,M)\) in \(a,b,X,Y\). Since all relevant derivatives on one center commute and the \(c,d\) families are killed, the generic spoke condition places \(Q\) in the sum of the four ordinary families \(Xa,Xb,Ya,Yb\), now in center degree \(M\), with allowable transverse width still \(q\). Indeed the image of any \(a\)- or \(b\)-family is killed by the corresponding \(E_u^s\); in degree \(M\) that kernel is precisely the family divisible by \([Xu]^{M-q}\) in \(X\), and analogously in \(Y\). Nothing is divided by \([ab]\) during this projection except the preceding exact physical division defining \(K_0\).

It is enough to prove **this polynomial \(Q\) is zero for \(q\ge1\)** at \(M=4q+2\). The kernel of the tensor center projection then places \(K_0\) in the generic four-spoke sum from \(c,d\), as needed by the established physical descent. We now prove the two-variable assertion without using the high-dimensional full invariant basis or external fitting.

## 2. Extract the finite support of the simultaneous problem

The condition for \(Q\) is linear and equivariant under the diagonal \(\mathrm{SL}_2\) on \(a,b,X,Y\). It is given by the vanishing of \(E_{a,X}^s E_{b,X}^s E_{a,Y}^s E_{b,Y}^s Q\) as a polynomial: at generic distinct \(a,b\) the individual kernels at each center are direct and have the prescribed sum as the kernel of their product by dual multiplication. The polynomial identity then holds globally. It follows that a nonzero instance would have an irreducible constituent in this kernel. By finite tensor decomposition encode it as a nonzero diagonal invariant with an auxiliary spinor \(z\) of degree \(2j\), \(0\le j\le M+q\) (overall parity even). Coefficients of \(z\) are members of the asserted kernel, so the four-family support rule is unchanged. This argument can be made after fixing any generic numerical pair \(c,d\); no covariance of that fixed pair is assumed and a polynomial vanishing for each such pair vanishes in the original leaf field.

At \(a=e_0,b=e_1\) write first-component exponents \(x,y,\gamma\) in \(X,Y,z\). The weight balance is \(x+y+\gamma=M+j\) with \(0\le\gamma\le2j\). Hence the support in the integer square \(0\le x,y\le M\) is contained in
\[
 {\cal S}_j=\{(x,y): |x+y-M|\le j,\quad
                   x\le q\ {\rm or}\ x\ge M-q\ {\rm or}\
                   y\le q\ {\rm or}\ y\ge M-q\}.
\]
For distinct \(a,b\) reconstruct by replacing the coordinates of \(L=X,Y,z\) with \(([Lb],[aL])\) and dividing by \([ab]^{M+j-q}\). To verify the exponent, the simultaneous \(\mathrm{GL}_2\) determinant character of the invariant is \(q+M+j\), and the three substituted slots contribute inverse-frame degree \(2M+2j\). The resulting reconstruction agrees on all distinct pairs: an invariant with zero coefficients in the coordinate frame is already zero there and hence globally.

Now specialize, for extracting a necessary condition of polynomiality only, to \(a=(1,0), b=(1,t)\). The variables of each \(L\) become \((tL_0-L_1,L_1)\). For all \(u+v+w<M+j-q\) the coefficient of \(t^{u+v+w}\) with transverse powers \(u,v,w\) must vanish before division. Its dependence on the original chart coefficients \(c_{xy}\) is, up to a single sign independent of \(x,y\),
\[
      \sum_{(x,y)\in{\cal S}_j}c_{xy}
          \binom{x}{u}\binom{y}{v}\binom{M+j-x-y}{w}.
\]
In particular \(w=0\) gives all ordinary moments of total degree at most
\[
            D=M+j-q-1=3q+1+j.                                    \tag{1}
\]
We shall show those moments force every \(c_{xy}=0\). This is a high-order collision condition, not a chart inspection at distinct points.

## 3. Two elementary interpolation regimes, all \(q\ge1\)

**Small \(j\le q\).** Each of the \(2j+1\) allowed antidiagonals \(x+y=d\) contains at most \(2s\) support points: on it each border strip condition merges into one of two end intervals, each of length at most \(s\). For completeness, if \(d=M+k\) with \(k\ge0\), the feasible \(x\) interval is \([k,M]\); the left condition is absorbed by \(x\le k+q\) and the right by \(x\ge M-q\). The case \(k<0\) follows by reversing both coordinates. To isolate one point, multiply the \(2j\) linear factors for the other antidiagonals by a univariate Lagrange polynomial in \(x\) of degree at most \(2s-1\) on the target. Total degree is at most \(2j+2q+1\le D\). Thus (1) kills every coefficient directly.

**Large \(j\ge q\).** Let \(G=\{0,\ldots,M\}^2\), and extend \(c\) by zero outside the support. On the full integer grid put \(\omega_x=\prod_{\ell\ne x}(x-\ell)^{-1}\). The annihilator of the restrictions of polynomials of total degree \(\le D\), under ordinary summation, is exactly the arrays
\[
       (\omega_x\omega_y h(x,y))_{G},\qquad
       \deg_xh,\deg_yh\le M,\quad \deg h\le H=2M-D-1=M+q-j.
\]
Proof: by Lagrange interpolation \(\sum_x\omega_x x^u=0\) for \(u<M\). A product of test polynomial and \(h\) has total degree at most \(2M-1\), so one of the two powers in each monomial is \(<M\). This proves inclusion. Grid rows/columns reduce separate degrees to \(\le M\) without increasing total degree; tensor Vandermonde is invertible. The dimension identity is the reflection \((i,k)\mapsto(M-i,M-k)\) on the square of allowable exponents, so inclusion is equality. If \(H<0\) the annihilator is zero already. Otherwise \(H\le M\) in this regime. Since none of the barycentric weights vanish, \(h\) vanishes on \(G\setminus{\cal S}_j\).

We now remove \(H+1\) **parallel** lines \(x-y=0,-1,1,-2,2,\ldots\), in that order, each a factor of the polynomial remaining at its step. Put \(A=M-j\) and \(t_k=\max(0,\lceil(A-k)/2\rceil)\). At \(|x-y|=k\), the whole grid line has \(M-k+1\) points. Points outside the allowed antidiagonal band are the two end pieces of length \(t_k\) each. Points in the forbidden central square are the internal interval from \(s\) to \(M-s-k\) in the smaller coordinate. Hence the exact number of vanishing points on that line is
\[
 C_k=\begin{cases}
       M-k+1-2(s-t_k)_+,&k\le M-2s,\\
       2t_k,&k>M-2s .
     \end{cases}                                                 \tag{2}
\]
Indeed when the central interval exists, each side gap between it and the outer end has length \(s\), and the corresponding tail covers \(t_k\) of it, or all of it. In the second case only the two external tails count. Both sign lines have the same count.

At \(k=0\), \(C_0>H=A+s-1\). If \(t_0\ge s\), use \(M+1>A+s-1\) because \(j\ge s-1\). Otherwise \(C_0=2t_0+2s-1\ge A+2s-1\). For \(k\ge1\), the first visit to a sign line of that magnitude is at step \(2k-1\), with remaining degree at most \(A+s-2k\). In the central-interval case with \(t_k\ge s\), the excess is at least \(j-s+k+1\ge1\). With the interval and \(t_k<s\), use \(2t_k\ge A-k\) in (2) to get excess at least \(s-1\ge1\). Without the interval use \(C_k\ge A-k\), with excess at least \(k-s\ge s-1\ge1\). The second sign line is tested at even smaller degree, so the same bounds apply.

Consequently the restriction of the remaining polynomial to each selected line has more distinct zeros than its total degree, forcing the corresponding linear factor. The already-removed factors are nonzero constants on every subsequent parallel line, preserving all its vanishing points. After \(H+1\) factors the degree bound is impossible unless \(h=0\). This proves \(c_{xy}=0\) in the large-\(j\) regime. One-line collision tests or replacing moments by arbitrary point counts would not yield this conclusion.

## 4. Finish actual polynomial descent; handle the genuine \(q=0\) exception separately

The simultaneous lemma eliminates \(a,b\) generically for all positive \(q\) on the new boundary. Apply the [previous exact physical descent](TWO-CENTER-TEN-PAIR-PHYSICAL-DESCENT-2026-12-11.md#5-new-physical-descent-all-external-terms-can-be-reassigned) with this input. The relevant remaining thresholds are all met:

* The external same-leaf diagonal vanishes at \(n\ge6q+4\) by the two separate moving diagonals; at a mixed collision involving an external endpoint the merged projection then isolates the remaining regular component.
* At the distinct \(cd\) collision the lifted corners have denominators \([cd]^j\) with **this new use** \(j\le q\) from the original two degree-\(q\) chord slots, not the arbitrary auxiliary isotype of Section 2 above. Each polar term is killed by the unaffected external projector because each transverse exponent is \(<j\). The strip corners are disjoint already when \(n>3q\). Thus the reassignment to \(c,d\) spokes is in the true polynomial spaces; multiplication by \([ab]^m\) introduces no extra relation because the four-spoke ideal only uses \(X,Y,c,d\).
* Opposite intersections of these actual four terms have dimension \(D_q\) each; their same-leaf diagonal numerator has degree \(4q+1-n<0\). The central-cut projection is unit at the chord divisor when \(n\ge5q+4\). These bounds need no strengthening on this boundary. The counts then give the same \(10R_2-17J_2+2D_q\).

At \(q=0,n=4\) the simultaneous local assertion \(Q=0\) would be false: for \(j=1\) its complementary points are the three points \(x=y=0,1,2\), and \(h=x-y\) is a nonzero degree-one dual section. An explicit local kernel polynomial is \([XY]X_0Y_0\), independent of \(a,b\): in any simultaneous frame a symmetric bilinear times \([XY]\) has zero coefficient of \(X_0X_1Y_0Y_1\), the sole excluded center monomial. This is precisely why the strict excess \(s-1\) above cannot be replaced by zero. The genuine physical rank is nevertheless exact there. Here \(R_2=5,J_2=D_0=1\), and the eight-spoke theorem gives 28. At least two independent physical chord overlap lines arise from \([ab]^4[Xc]^4[Yd]^4\) and \([ab]^4[Xd]^4[Yc]^4\); they are independent by their distinct bracket factors. Thus the chord adds at most three. The central cut shares at least \([XY]^4[ab]^4[cd]^4\), so it adds at most four, giving rank at most 35. A deterministic exact lower certificate uses 50 actual invariant columns: for each cut \(ij\) and its remaining \(k,l,u,v\), take
\([ij]^4([kl][uv])^r([ku][lv])^{4-r}\), \(0\le r\le4\). Evaluate them at \(((1,x),(1,y),(1,z),(1,0),(1,1),(0,1))\) with \(x,y,z\in\{0,\ldots,4\}\). The verifier finds a deterministic 35-square minor of this \(125\)-by-\(50\) **integer** evaluation matrix and recomputes its determinant over the integers by fraction-free elimination:
\[
       250750861956825257214823791016056088166400\ne0 .
\]
This certifies the lower rank in characteristic zero; numerical precision and inference from the small local kernel are unnecessary.

## 5. Consequences and limitations

For the exact third-highest-weight cutoff \(K=\lfloor n/3\rfloor\), the theorem now includes **both residues 4 and 5 modulo 6**, not just residue 5. At \(n=6q+3\) the eight-spoke moving-diagonal polynomial degree reaches its genuine critical value, so this argument does not claim any further boundary. Neither the full 25-cut rank, the unequal-label case, a uniform conditioning bound, nor a physical excitation-energy bound follows. The original manuscript remains frozen. Any originality claim needs a separate referee and more targeted comparison, not simply passing the finite fixtures.

Attribution: the grid pairing uses ordinary Lagrange interpolation and complete-grid reduction (compare [Alon, *Combinatorial Nullstellensatz*, Theorems 1.1–1.2](https://www.tau.ac.il/~nogaa/PDFS/null2.pdf)); the named invariant ring is classical (compare [Howard–Millson–Snowden–Vakil, Theorem 1.2](https://arxiv.org/pdf/0909.3230#page=3)). Neither supplies this collision support, two-regime interpolation, or the factor sequence for the **specific antidiagonal-trimmed border**. The earlier one-moving-end and ten-cut polynomial descent are explicitly reused. The result is a specific extension of those known inputs, not a scientific-priority assertion.

[Exact verifier](verify-two-center-joint-endpoint-boundary.mjs): 6,326,804 diagonal inequalities, 15,223 independent complement counts, 42 direct small moment ranks including the true local \(q=0\) exception, and the exact nonzero physical \(q=0\) integer minor. The all-\(q\) theorem is the characteristic-zero argument, not a pattern extrapolated from these checks.

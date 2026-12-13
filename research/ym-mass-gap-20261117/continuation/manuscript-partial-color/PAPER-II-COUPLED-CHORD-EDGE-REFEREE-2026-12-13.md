# Paper II internal referee: the first missing chord boundary closes by an opposite-sign edge

December 13, 2026 UTC · Track B B2 · exact reviewed base ed031828b5a5efd6492eb49417eed0f9ae3bcaed · additive review, no external referee or priority claim.

**Decision.** The characteristic-zero [growing-strip joint-image proof](PAPER-II-GROWING-CHORD-STRIP-2026-12-13.md) passes its stated \(q\ge3g+1\) scope. Its first excluded boundary **\(q=3g,\ n=17g+4,\ g\ge1\)** is also exact. The ten marked pair ranges in the original six equal SU(2) carriers have rank \(10R_2-17J_2+2D_q\), with the same counts and integral descent. On this boundary the initial-jet proof can run one condition short; using the **first untested full pair weight**, not a further isolated jet, rules out the residual. It requires a positive coefficient ratio, while the other pair forces \(-g\).

For \(2g\le q\le3g\), let \(h=3g-q\). The actual ten-cut rank shortfall below that formula is at most
\[
 (q+1)\binom{h+2}{2}+\binom{h+2}{3};
\]
it is zero at \(h=0\) by the edge argument. This is a bound in the original invariant space, not a claim that a local kernel lifts. In particular \(h=o(q)\) has the same cubic leading rank wherever these grades lie. There is no new asymptotic cutoff ratio beyond \(6/17\), no second chord, no uniform all-cut frame and no physical-energy conclusion. The first newly settled grade not covered by the former fixed lines or growing proof is \(q=9,g=3,n=55\).

## 1. Confirm the actual polynomial target and both full images

Use \(n=6q+4-g,\ s=q+1,\ N=n-2s=4q+2-g,\ B=3q+2,\ d=2q-g,\ m=d+1\). Here \(m\) is a **local** bracket power, not the original cut power \(n-q\). Use centers \(X,Y\) and leaves \(a,b,c,d_{\mathrm{leaf}}\). The equal-carrier cut \(ij\) is the invariant polynomials divisible by the primitive \([ij]^{n-q}\). In a chord member of the original eight-spoke sum, divide the true \([ab]^{n-q}\) and apply \(s\) directional derivatives along each of \(c,d_{\mathrm{leaf}}\) in both centers \(X,Y\): our convention is \(E_{uZ}=u\cdot\partial_Z\), so \(Z\) loses degree. This gives a polynomial \(Q\) of four moving degrees \((q,q,N,N)\), coupled to both fixed-leaf polynomial slots, and
\[
 E_{aY}^s E_{aX}^s E_{bX}^s E_{bY}^s Q=0.
\]
The first three applied arrows have donor minus recipient differences \(3q+2-g,2q+1-g,2q+1-g\), all at least \(s\) when \(q\ge g\). Every assertion here concerns their actual slot \(\mathfrak{sl}_2\) strings; all four arrows commute because the multipliers occur only in the leaves. A bracket-index block is an irreducible for the *other*, diagonal spin group. On slot raising a matching bracket factor commutes with both actions. Consequently \(G=E_{aX}^s E_{bX}^s E_{bY}^sQ=[aY]^m H\), with
\(\deg_{a,b,X,Y}H=(g,B,d,q)\). Moving each arrow to the end of the three-arrow construction restricts the actual \((a,X)\) bracket indices of \(G\) to \(0,\ldots,q\) and the \((b,Y)\) indices to \(0,\ldots,2q+1=m+g\). No converse from these necessary constraints to actual membership in the three-arrow image is used.

## 2. Check the high triple deficits and retain their actual moment filtration

For \(X\) a spectator, the \((a,b,Y)\) highest vectors of total deficit \(r\) are
\[
 W_{r,i}=a_0^{g-i}[ab]^i[bY]^{r-i}b_0^{B-r}Y_0^{q-r+i},\qquad
 L=\max(0,r-q)\le i\le\min(g,r).
\]
In \(Y=e_0\), the maximal \(a_1\) power \(i\) is nonzero with a distinct value for every vector, giving independence; successive Clebsch–Gordan gives exactly this many since \(B-q\ge g\). The allowed \(r\) are \(0\le r\le q+g\). Write \(W_r=\sum_i c_i W_{r,i}\), \(F_r(z)=\sum_i(-1)^i c_i z^i\).

For \(r>g\), remove \([bY]^{r-g}\) from \([aY]^mW_r\). At coefficient \(a_1^e\) the top remaining pair transvectant index is \(\ell=m+g-e\); the *original* index is \(j=m+r-e\). It is strictly forbidden for \(e<r-g\), and is a legitimate pair and triple index for \(L\le e\le g\): \(j\le m+q\) by \(e\ge r-q\), \(j\le B\), and the remaining pair highest weight \(B+m+q-2j\ge g+1\ge e\). For an actual triple highest vector the coefficient \(a_1^e\) in this projected pair is its highest component, with a nonzero Clebsch–Gordan normalization. This checks why one cannot apply an arbitrarily high transvectant before testing both its degrees. Only these necessary top tests will be needed.

The [beta derivation](PAPER-II-GROWING-CHORD-STRIP-2026-12-13.md) is checked directly as follows. On the affine terms with total \(b,Y\) lowering \(\ell\), transvection at \(b=Y=e_0\) assigns monomial \(u^l y^{\ell-l}\) a coefficient proportional to \((-1)^l(P-l)!(Q'-\ell+l)!\) with \(P=B-r+g,\ Q'=m+q+g-r\). Both factors are necessary. The beta integral, with \(u=-z/(1-z),y=1\), yields
\[
 \int_0^1 z^{D+e}(1-z)^\alpha [w^e](1-w)^mF_r(z+(1-z)w)\,dz,\quad D=q-r,\quad\alpha=B-r.
\]
After integrating the \(j\)-th derivative by parts \(j\) times, the polynomial test divided by the weight is
\[
 p_e(z)=(-1)^e\sum_{\ell'=0}^e
     \binom{D+e}{\ell'}\binom{m-\alpha-\ell'-1}{e-\ell'}
       z^{e-\ell'}(1-z)^{\ell'} .
\]
To see this, expand the derivative by Leibniz and sum the remaining derivative orders by \((1+x)^m(1+x)^{-\alpha-\ell'-1}\); this is the same functional as the transvectant, not an assumed new special-function formula. The endpoint 0 is safe even for \(D=-L<0\): \(F_r\) has the factor \(z^L\), and every boundary term has combined vanishing order at least \(e-j+1\); at 1 the extra \((1-z)^{\alpha+j}\) suffices. The polynomial \(p_e\) is divisible by \(z^L\) and its leading term has coefficient \((-1)^e\binom{m-D-e-\alpha-1}{e}\ne0\), since the upper integer is \(-2q-g-2+2r-e\le-2\). The weight after dividing both polynomials by \(z^L\) is positive. Thus:
- At \(r>2g\) the tests \(e=L,\ldots,g\) exhaust the residual polynomial, so \(W_r=0\).
- At \(g<r\le2g\), in our \(q\ge2g\) regime there is no \(L\)-loss. The tests \(e=0,\ldots,r-g-1\) are full orthogonality of \(F_r\) to degrees through \(r-g-1\) against \(z^{q-r}(1-z)^{B-r}\). If its first \(v\) derivatives at \(z=1\) vanish and \(r>2g-v\), test against the coefficient conjugate of \(F_r/(1-z)^v\), of degree below \(r-g\). Positivity forces \(F_r=0\). The corresponding \(a_1\)-jets of \(W_r|_{Y=e_0}\) are \(C_{r,v}=(-1)^{r+v} F_r^{(v)}(1)/v!\). For \(r\le g\) no such orthogonality is needed.

This rederives the prior high cutoff and keeps information discarded by merely saying \(r\le2g\).

## 3. Hahn weights, Vandermonde normalization and the rank envelope

For \(Y=e_0\), \(G=(-a_1)^mH\). On pair \((a,X)\) of degrees \(A=2q+1,d\), at total lowering \(T\) divide each coefficient at \(a_1\)-index \(i\) by \(\binom A i\binom d{T-i}\). The maximum index \(q\) restriction gives a polynomial in \(i\) of degree at most \(q\) on the admissible contiguous rows. The shifted diagonal lowering–raising operator acts with rates \((A-i)(T-i)\), \(i(d-T+i)\); its degree-\(j\) leading eigenvalue is \(-j(A+d+1-j)\), the distinct Clebsch–Gordan component eigenvalue after subtracting the top-spin eigenvalue. Hence this is exactly the classical finite Hahn statement, not an estimate. When \(T=m+w,\ 0\le w<q-g\), the \(m-w-1>q\) missing rows \(i=w+1,\ldots,m-1\) force all the rows to vanish. Thus \(H_v=[a_0^{g-v}a_1^v]H|_{Y=e_0}\) has zero \(X_1^u\) coefficients for \(0\le u<q-g-v\) (take \(X_0=1\)). At \(w=q-g\), the degree test instead gives the exact polynomial with those **\(q\)** consecutive roots, up to a common scalar.

In a full four-slot highest vector of deficit \(k\), couple the \(r\)-triple of highest weight \(H_r=B+q+g-2r\) with \(X\) using deficit \(t=k-r\). Here \(H_r\ge d\) for every \(r\le2g\). The normalized highest vector is the polarization of \([zX]^t z_0^{H_r-t} X_0^{d-t}\); its \(j\)-th term uses \((-1)^j\binom tj \mathcal D^jW_r/(H_r)_{\underline j}\), where \(\mathcal D\) lowers the triple. At layer \(v\) after lower \(a_1\)-jets vanish, only \(b\)-lowering contributes. The nonzero \(u=0\) scalars can be divided out; the \(u\)-th row is then
\[
 R_u(r)=\frac{(-1)^u}{u!(B+v-k+1)^{\overline u}}
       \prod_{j=0}^{u-1}\big(\xi_r+j(2k-B-q-g-1)-j^2\big),\quad
 \xi_r=(k-r)(B+q+g-k-r+1).
\]
This follows by pairing \((t)_{\underline u}\) and \((H_r-t+1)^{\overline u}\). The extra row is zero when \(u>t\) exactly as the falling factorial says; normalization at \(u=0\) is legal because \(B+v-k\ge q+2-g\). Consecutive \(\xi_r\) differ by \(H_r>0\). The proof's prior Vandermonde mechanism is therefore checked, including the boundary weights and the fact the image conditions involve the very same \(H\).

If the first \(v\) coefficients of every \(W_r\) vanish, §2 leaves only \(v\le r\le2g-v\), with \(0\le k-r\le d\). The layer quotient of the necessary joint-image system thus injects into a Vandermonde null space of dimension at most
\[
 [\nu_{k,v}-(q-g-v)_+]_+,\qquad
 \nu_{k,v}=\big|[v,2g-v]\cap[k-d,k]\cap\mathbb Z\big|.
 \tag{1}
\]
The coefficient map on the quotient is injective by its kernel definition; it need not be onto that null space. This audits the original \(q\ge3g+1\) result and gives a stronger obstruction ledger. Specifically in \(q=3g-h,\ 0\le h\le g\), put \(d=2q-g\), \(a_v=2g-2v+1\), \(p_v=q-g-v\ge0\). As a function of \(k\), \(\nu_{k,v}\) is the convolution of intervals of lengths \(a_v,d+1\) up to a shift; the latter is at least the former. Summing (1) gives \(u_v(d-p_v+1)=(h+1-v)_+(q+v+1)\), where \(u_v=(a_v-p_v)_+\). This follows directly from the two ramps with levels \(1,\ldots,u_v-1\) and the plateau of length \(d-a_v+2\). The total is \((q+1)\binom{h+2}{2}+\binom{h+2}{3}\).

## 4. At \(q=3g\) the first full pair row forces the opposite sign

All \(v\ge1\) quotients in (1) vanish. The \(v=0\) layer has a possible one-dimensional residual only when every \(0\le r\le2g\) is available, i.e. \(2g\le k\le5g\). Suppose such a residual is nonzero. Let \(a=B-k+1\), \(t=k-r\), and normalize by the actual first row
\[
 u_r=C_{r,0}(-1)^t\frac{(B-r)_{\underline t}}{(H_r)_{\underline t}}.
\]
The equations for \(0\le u<2g\) imply \(u_r=\gamma\big(\prod_{j\ne r}(\xi_r-\xi_j)\big)^{-1}\) with \(\gamma\ne0\); hence each \(C_{r,0}\ne0\). Use \(R_u\) with \(v=0\) hereafter. The \(a_1^0 X_1^{2g}\) edge coefficient (common \(Y=e_0\) and common \(b\) monomial suppressed) is \(\gamma/[(2g)!a^{\overline{2g}}]\), because the normalized monic degree-\(2g\) term pairs to one with the barycentric weights.

For \(a_1^1\), lower once from \(a_0\) in \(C_{r,0}\) or lower only in \(b\) from \(C_{r,1}\). Exact factorial ratios give its coefficient at \(X_1^u\) as
\[
 \frac1{a+u}\sum_r(z_r-g u\,u_r) R_u(r),\qquad
 \frac{z_r}{u_r}=g(k-r)+(B-r+1)\frac{C_{r,1}}{C_{r,0}}.
\]
For \(u<2g\) the term with \(u_r\) sums to zero. The \(v=1\) vanishing equations \(u=0,\ldots,2g-2\) imply \(z_r/u_r=P(\xi_r)\) for an affine \(P\). This is precisely the two-dimensional complementary interpolation space over the fixed barycentric weights. At \(r=0\), \(C_{0,1}=0\), so \(P(\xi_0)=gk\).

At \(r=2g\), \(F_{2g}\) is the degree-\(g\) polynomial orthogonal to degrees less than \(g\) for \(z^g(1-z)^{7g+2}\), nonzero at 1 by the endpoint positivity test. The symmetric Jacobi differential operator
\(z(1-z)\partial_z^2+[g+1-(8g+4)z]\partial_z\)
has eigenvalue \(-g(9g+3)\) on this orthogonal degree \(g\) (integration by parts and its leading term). Evaluation at 1 yields \(F'(1)/F(1)=g(9g+3)/(7g+3)\). Thus
\[
 P(\xi_{2g})=g(k-2g)-g(9g+3),\qquad
 \xi_0-\xi_{2g}=2g(11g+3).
\]
The affine slope is \(+1/2\). As \(R_{2g-1}\) has negative leading sign, the coefficient at \(a_1^1 X_1^{2g-1}\) is \(-\gamma/[2(2g-1)!a^{\overline{2g}}]\). Its ratio to the \(a_1^0 X_1^{2g}\) edge is exactly **\(-g\)**.

But these are two consecutive rows of the **same** \((a,X)\) total pair weight \(T=m+2g\) in \(G\) (the other \(b\) monomial is the same). The missing \(q=3g\) earlier rows mean the nonzero normalized polynomial must be proportional to \(\prod_{i=2g+1}^{5g}(x-i)\). Undoing binomial normalization at \(x=m,m+1\) gives the required ratio
\[
 \frac{g}{5g+2}\frac{2g}{3g+1}(3g+1)=\frac{2g^2}{5g+2}>0.
\]
It cannot equal \(-g\). Thus the only possible layer-zero residual vanishes, and the other layers then vanish by (1). This exact sign uses the original pair image, not an extrapolation of rank or a new angle condition. For internal falsification, the fixture also retains the weakened jet-only systems: at the sampled \(q=3g\) grades they genuinely keep a terminal column at each \(2g\le k\le5g\), which disappears when the true edge equations are restored. We use no deficient modular rank as a characteristic-zero upper certificate.

## 5. Original invariant rank, dependency ledger and priority

The generic kernel result is not the original cut rank by itself. Return as follows:
1. Let \(S\) be the eight actual spokes and \(L_0=U_{ab}\) the original chord. When the genuine \(c,d_{\mathrm{leaf}}\) derivative image \(Q\) vanishes, the dual injective multiplication argument puts the divided chord member into the four internal families over the leaf field. Use [divided-column descent §3](TWO-CENTER-DIVIDED-COLUMN-DESCENT-2026-12-12.md#3-finish-the-actual-tenth-pair-on-the-critical-boundary) for the missing original polynomial step. The conditions \(n\ge5q+4,\ n+1\ge4s,\ n>3q,\ 4q+1-n<0\) hold for \(q\ge2g\) here. At the \(cd\) collision the cited corner lift pays the **external projection**, not each bare corner separately. Its polar transverse degrees are still \(<j\le q\) since the divided chord degrees did not change. This uses the exact same original operators and mild grade assumptions as the accepted descent, not the old \(n\ge6q+5\) sequential endpoint inequality.
2. The original kernel of \(F\mapsto Q\) in \(S\cap L_0\) is precisely the sum of the four genuine disjoint chord/spoke intersections, of rank \(4J_2-2D_q\) by the two opposite shared matching terms. Conversely those actual intersections are killed after exact chord division, by primitivity and the unchanged internal directional kernels.
3. To transport a *nonzero kernel bound*, keep the c,d slots: each has degree \(M=n+2s\) because each occurs in both directional factors. The four-slot joint kernel tensor with \(V_M\otimes V_M\), followed by the true full invariant projection, contains the derivative image of the excess. The latter tensor has each even irrep \(V_0,V_2,\ldots,V_{2M}\) just once; thus the invariant dimension is bounded by a sum of **multiplicities** at four-slot deficits \(k\), not by the full dimensions of their irreps and not by the number of arbitrary leaf coefficients. This gives the envelope in §3 without asserting any particular local highest vector descends physically.
4. The actual eight-spoke rank is \(8R_2-12J_2\). The [central split at the true chord divisor](TWO-CENTER-MOVING-DIAGONAL-AND-CHORD-2026-12-11.md#3-a-true-leaf-chord-does-not-hide-a-new-central-pair-intersection) adds \(R_2-J_2\) for \(n\ge5q+4\) using its unit minor independent of the new endpoint. Combining these exact parts yields the ten-cut formula minus the bounded excess. On the new edge it yields equality. The conventions and counts \(R_2,J_2,D_q\) are precisely those in the fixed proof, not rank estimates from Chebyshev or single-cut counting.

Credit [Koornwinder, §§3–4](https://ir.cwi.nl/pub/6783/6783D.pdf#page=14) for the normalized Clebsch–Gordan/Hahn correspondence; the Jacobi endpoint calculus here is ordinary Sturm–Liouville orthogonality. [Howard–Millson–Snowden–Vakil, Theorem 1.2](https://arxiv.org/pdf/0909.3230#page=3) supplies the symmetric six-point invariant presentation, not an exact size for this growing sum of marked bracket-divisibility subspaces. The nontrivial internal distinction is the link between the first full image row, the Jacobi extreme, and the same genuine integral overlap. This is a scoped internal reconstruction and strengthening, not a comprehensive Paper II referee verdict or established scientific priority. Frozen manuscript and readiness B stay unchanged. [Fixture](verify-paper-ii-coupled-chord-edge.mjs) uses literal derivative polarizations, beta integration before parts, and actual next Hahn-row conditions on small blocks, plus the closed envelope and Jacobi sign checks.

# The coupled-quarter surplus improves the survivor ceiling on all sufficiently large grades

December 7 UTC · Track B. A separate reconstruction of the [two-tail cubic construction](COUPLED-QUARTETS-POSITIVE-VOLUME-2026-12-07.md) gives both an alternative proof of the jet-order cap and an explicit extension to all sufficiently large integer grades. Combined with the certified direct volume, it gives the strict, small additive upper improvement
\[
 \limsup_{N\to\infty}\frac{\dim\ker_{\rm all}(N,\lfloor N/4\rfloor)}{D_N}
 \ \le\ \frac{101}{128}-\frac{1}{131072000000}.
\]
No exact leading mixed rank, full survivor limit, originality finding or physical gap is implied. This is a characteristic-zero count, not a finite-field extrapolation.

## Alternative jet cap: radial Euler extraction

Keep the previous two disjoint support triangles in $(u,v)$ and at first allow a common tail radius $q'$ in place of $q$. The $(X,Y)$ monomials have total degrees in $[0,q']\cup[d-q',d]$, at most $2q'+2$ distinct degrees. Let $E=X\partial_X+Y\partial_Y$. For any degree $\ell$ present and the set $\mathcal L$ of all allowed degrees, apply
\[
 \prod_{\ell'\in\mathcal L,\ \ell'\ne\ell}(E-\ell')
\]
to a supported polynomial. This extracts a nonzero constant times its degree-$\ell$ slice (or zero if absent). Since a first-order differential operator reduces vanishing order at $(1,1)$ by at most one, the slice of a polynomial of order $R$ has order at least $R-(2q'+1)$ if nonzero. Its monomials on the fixed degree have consecutive permitted $u$ indices in an interval of length at most $q'+1$. In a neighborhood of $(1,1)$ the slice factors as a unit times a univariate polynomial in $X/Y$ of degree at most $q'$. The coordinate $X/Y-1$ has nonzero linear term, so a nonzero slice has order at most $q'$. Therefore $R\le3q'+1$. This proof uses ordinary slice extraction rather than the mixed log-coordinate Vandermonde.

The two independent linearizations $(t_3-t_2,t_5-t_2)$ still preserve the first nonzero jet under the bracket ratio substitution. At fixed jet order its leading exponents are independent of the residual factor. The earlier characteristic-zero dimension count uses no assertion of surjective jet evaluation.

## Transfer actual nondirect witnesses to every grade

For any large integer $N$, write $N=n+R_0$, $n=640q$, $q$ divisible by ten, $0\le R_0<6400$. Thus the previous $m=20q$, $n=32m$, $s=q/10$, $T=28m$, $K=8m$ are defined. Multiplication by
\[
 M=[01]^{R_0}[23]^{R_0}[45]^{R_0}
\]
raises every old vertex degree by exactly $R_0$. The new reservation threshold is
$T_N=N-\lfloor N/8\rfloor=T+\Delta$, with $\Delta=R_0-\lfloor R_0/8\rfloor$ (equivalently $\lceil N-\lfloor N/4\rfloor/2\rceil$). Shrink each old support triangle from radius $q$ to $q'=q-\Delta$; every admitted monomial still reserves $T+\Delta$ on at least one of the original pairs $02,12$. No reserve from $M$ on these two pairs is counted. Hence each multiplied polynomial belongs to the actual quarter-soft sum at grade $N$.

For $q\ge320000$ we have $q'\ge .98q$. Vanishing to order at least $L=q+s+1$ imposes at most $L(L+1)/2$ equations. The dimension left is at least $(q'+1)(q'+2)-L(L+1)/2\ge q^2/3$; plugging $q'\ge49q/50$ leaves leading coefficient $0.9604-0.605>1/3$ and positive lower-order excess. The alternative order bound and the dimension $r+1$ of each homogeneous jet again give at least $q/10$ distinct orders. Vary the old two residual parameters over $0,\dots,s$ for every selected order, giving at least $q^3/1000$ distinct openings after multiplication. Indeed leading monomials multiply, and $M$ shifts all openings by the same vector $(R_0,0,R_0,0,R_0,0)$.

Recheck against **the new** cut threshold, not just the old one. In the shifted opening, vertex 0 still has all $N$ openings; every other vertex still supplies fewer than $T_N$ (all had a linear reserve margin except vertex 1, which receives no shift). Vertex 1's added demand is at most $R_0$, far below the pair threshold margin, and its prefix margin for a later destination is still its opening $o_1<T$. For the triple test each affine two-color deficit pair changes in absolute value by at most $12R_0$: each witness involves at most three positions per color, so the changes in the copies of $N$ cost at most $6R_0$, and the coefficient magnitude at most two times the opening displacement $3R_0$ costs a further $6R_0$. As the old lower margin is at least $15m-2(8q+4+4s)$, the shifted sum still strictly exceeds $8m+\lfloor R_0/4\rfloor$ when $q\ge320000$. These certificates rule out every direct pair and complementary triple at the new grade. No assumption about preservation of the complement of the direct region under an arbitrary shift is needed.

## Implication for the actual rank and independent cross-check

The direct opening count at all grades is
\[
 54(N/8)^3+O(N^2).
\]
Indeed the [prior exact direct polyhedral volume](MIXED-LEADING-EXACT-VOLUME-2026-12-06.md) is $54$ in the scale-eight variables; at integer feasible openings integral transportation makes a real crossing cost $\le N/4$ equivalent to an integer graph cost $\le\lfloor N/4\rfloor$. The same flow integrality applies to pairs, including parity. Thus rounding produces no uncontrolled loss; boundary lattice cells have quadratic order. Alternatively, the separately reviewed [neighboring mixed-rank stability theorem](NEIGHBORING-MIXED-RANK-STABILITY-2026-12-05.md) transfers the new *actual-rank* lower bound on the original progression to the same all-grade survivor limsup with only $O(N^2)$ error. This gives a separate route to the ceiling even without the shifted explicit witnesses.

The enlarged rank certificate adds the $q^3/1000$ different leading directions to the direct count, not their rounded percentages. Since $q/N\to1/640$ and $D_N\sim N^3/2$, the strict decrement is $2/(1000\cdot640^3)=1/131072000000$. Report the explicit small constant as a proof of strict improvement rather than as numerical significance. The exact full asymptotic and theorem-level originality still need work. Earlier frozen bounds and manuscript text are preserved; this additive result does not change readiness B.

The [separate fixture](verify-coupled-quartets-all-grade-rank-gain.mjs) checks every residue for the explicit margin transfer and uses ordinary binomial jets (not log derivatives) on independently assembled finite support grids. Finite-field checks corroborate the algebra, not characteristic-zero rank or scientific priority. This reconstruction is internal, not external peer review.

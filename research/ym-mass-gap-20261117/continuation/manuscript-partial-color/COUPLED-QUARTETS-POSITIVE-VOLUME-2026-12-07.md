# Two coupled opposing tails give a cubic family of nondirect leading directions

December 7 UTC · Track B · characteristic zero. The previous [one-jet coupled family](COUPLED-QUARTETS-QUADRATIC-FAMILY-2026-12-07.md) enlarged the quarter-cut rank certificate by only $O(n^2)$. Here a genuine **two-variable opposing-tail** construction produces at least $q^3/1000$ additional leading openings at every $n=640q$ with $q\in10\mathbb Z_{>0}$. These are outside the union of **all 25** direct regions, not merely outside the two cuts used to produce them. This proves a positive-order volumetric correction along that subsequence, with an intentionally small lower constant. The frozen manuscript is unchanged.

## Admissible two-tail space

Write $m=20q$, $s=q/10$, $K=8m$, $T=28m$, and $n=32m$. Here $s$ is a small integer slack in this note, not a spectral parameter. Put $a=17m+q$, $b=3m$, $c=8m$, and $d=a+c$, so $a+b+c=T+q$. For independent integers $0\le t,j\le s$ use a common residual factor with edge powers
\[
\begin{split}
Q_{t,j}={}&[01]^{4m-q-s}[04]^s[12]^t[14]^{s-t}
[23]^j[24]^{m-q-t-j}\\
 &\times[34]^{11m-s+t}[35]^{4m-q+s-t-j}[45]^{20m+q-s+t+j}.
\end{split}
\]
All listed powers are nonnegative. For $0\le u\le a,\ 0\le v\le c$, consider the graph polynomial
\[
Q_{t,j}[02]^{T+q-u-v}[12]^{b+u+v}[13]^{a-u}[03]^u[15]^{c-v}[05]^v.
\]
Its six degrees are exactly $n$, checked at $u=v=0$ and unchanged by the two bracket exchanges. For $u+v\le q$ it reserves at least $T$ copies of $[02]$; for $u+v\ge d-q$ it reserves at least $T$ copies of $[12]$ (even without the extra $t$ in $Q_{t,j}$). The associated pair cut has at most $2(n-T)=K$ crossings. The two corner triangles in the rectangle of indices are disjoint, each with $(q+1)(q+2)/2$ points. The graph at either corner and every listed generator belongs to the genuine soft-pair span.

Use $[ij]=t_i-t_j$ and lexicographic leading terms. At maximal $t_0^n$ select the leading $t_0$ term of every incident bracket, and factor out the top-$t_0$ coefficient of $Q_{t,j}$ times $[12]^b[13]^a[15]^c$. Put $x=1/t_1$. The remaining collection is given by the monomials $X^uY^v$ with
\[
 X=(1-t_2x)/(1-t_3x),\qquad Y=(1-t_2x)/(1-t_5x).
\]
These are first considered as independent polynomial variables. A nonzero polynomial supported on the admitted triangles has a finite order $r$ of vanishing at $(1,1)$; its first nonzero homogeneous jet becomes $P_r(t_3-t_2,t_5-t_2)x^r$. It is nonzero because the two linear forms are independent. Thus this substitution certifies the order of the actual bracket combination, not just a diagonal specialization. Its leading polynomial in $t_2,t_3,t_5$ has no $t_5$ in its leading monomial: simultaneous translation invariance and specialization $t_5=0$ imply this, since expansion of each monomial of the specialized polynomial in $t_2-t_5,t_3-t_5$ has that monomial as its leading one.

## At least linear many orders of vanishing beyond the reserve cushion

Let $L=q+s+1$. The rational vector space of polynomials supported on both tails and vanishing to order at least $L$ has dimension at least
\[
 (q+1)(q+2)-L(L+1)/2\ \ge q^2/3.
\]
Only the number of Taylor conditions of total order $<L$ is used; no surjectivity is presumed.

Every nonzero supported polynomial has order at most $3q+1$. In formal log coordinates $X=\exp(U+V)$, $Y=\exp(U-V)$, each term has exponents $\ell=u+v,\ k=u-v$. The number of distinct $\ell$ values is $2q+2$; for each $\ell$ the tail contains at most $q+1$ distinct $k$. If all mixed derivatives $\partial_U^i\partial_V^j$ with $0\le i\le2q+1$, $0\le j\le q$ vanished, first apply the $\ell$ Vandermonde in $i$ and then the $k$ Vandermonde in $j$, forcing every coefficient to vanish. The coordinate change has invertible linear part, and the largest total order used is $3q+1$. This gives the upper bound in characteristic zero.

For each fixed order $r$, the graded jet quotient has dimension at most $r+1\le3q+2$. Hence at least $q/10$ distinct orders occur in $L\le r\le3q+1$, since $q\ge10$ and $(q^2/3)/(3q+2)\ge q/10$. For each such order choose one polynomial; the same choice works for every pair $(t,j)$. If $t_2^{e_2}t_3^{e_3}$ is the leading monomial of the substituted jet, then $e_2+e_3=r$. The resulting opening is
\[
 (n,\ T+q+s-r,\ m-q-t+e_2,\ 15m-q-j+e_3,\ 20m+q-s+t+j,\ 0).
\]
For fixed $r$ it separates $t,j$ in the third and fourth coordinates, and its second coordinate separates different $r$ values. The number is at least $(q/10)(s+1)^2\ge q^3/1000$.

## Exclude every other direct cut

Only vertex 0 can supply $T$ openings: the second coordinate is at most $T-1$, and all remaining coordinates are smaller than $T$ even at the maximum allowed $r$. Vertex 1 has demand $n-o_1<T$ since $o_1\ge T-2q+s-1$. For any possible destination after vertex 1 the intervening reserve margin at 1 is $o_1<T$. This excludes all direct pair reservations. Analogously, the reserve-first test necessarily requires the indicated margin: remove $T$ from prior supply and pass the unchanged demand at vertex 1.

For each of the ten triple representatives, use the same two prefix witnesses as in the [previous coupled certificate](COUPLED-QUARTETS-QUADRATIC-FAMILY-2026-12-07.md), one prefix per color. At the old certified point $(n,T-1,m+1,15m,20m,0)$ their sums each exceed or equal $15m$. These affine prefix sums have coefficient magnitudes at most two (a given vertex appears in just one color). The new opening has $\ell^1$ distance at most $8q+2+4s$ from $(n,T,m,15m,20m,0)$ by $r\le3q+1$, $t,j\le s$, $e_2+e_3=r$; the latter is at distance two from the old certified point. Hence each sum is at least $15m-2(8q+4+4s)>8m$. The opposite directions counted by the two prefixes are disjoint. Thus all ten triple tests reject the new opening, without needing a numerical polytope boundary estimate.

Select one original soft graph for each directly feasible opening. Adjoining the specified combinations gives linearly independent vectors by distinct leading monomials. In particular the true cut rank exceeds the number of direct openings by at least $q^3/1000$ along every grade in this subsequence. Relative to the ambient dimension $\sim n^3/2$, this is a strictly positive asymptotic excess $\ge 2/(1000\cdot640^3)$ along the stated subsequence over the direct lower certificate, not a uniform tightening over **all** grades nor an exact survivor constant. The true improvement could be larger. The finite manuscript and readiness B remain unchanged pending independent mathematical review and theorem-level originality assessment. This algebraic result makes no excitation-energy or mass-gap claim.

[Exact finite checks](verify-coupled-quartets-positive-volume.mjs) test graph degrees, jet counts over a finite field, and the explicit exclusion margins independently of the characteristic-zero dimension and Vandermonde arguments. No equality of finite-field and rational ranks is needed.

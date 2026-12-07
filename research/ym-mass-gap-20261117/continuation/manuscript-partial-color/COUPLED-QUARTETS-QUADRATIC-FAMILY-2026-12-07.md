# A quadratic family of nondirect openings at every grade divisible by 32

December 7 UTC · Track B · characteristic zero. The [finite coupled-quartet counterexample](COUPLED-QUARTETS-NEW-OPENING-2026-12-07.md) is not confined to a small grade. At every $n=32m$, $m\ge1$, the quarter-cutoff cut span has at least $(m+1)(2m+1)$ distinct leading openings outside the exact direct graph region. This is an additive $O(n^2)$ correction to its lower rank, not an improvement to the leading survivor constant of a space of order $n^3$.

## Construction

Use $K=8m$, $T=n-K/2=28m$ and integers $m\le z\le2m$, $14m\le w\le16m$. Put $b=4m-z$, $a=32m-w$, $c=w+z-8m$ and $\ell=36m-z-w$. All exponents in
\[
 Q=[01]^{4m}[24]^z[34]^{w-4m}[35]^{4m}[45]^\ell,\quad
 A=Q[02]^T[12]^b[13]^a[15]^c,\quad
 B=Q[12]^T[02]^b[03]^a[05]^c
\]
are positive. Vertex degrees are $n$ on all six labels by direct summation, using $a+b+c=T$. $A$ and $B$ are admissible under pair cuts $02$ and $12$, respectively, because they each reserve exactly $T$ edges on the indicated pair; at most $2(n-T)=K$ cross the pair boundary. Both have the opening $(n,T,z,w,\ell,0)$, so both leading monomials cancel in $A-B$.

In the convention $[ij]=t_i-t_j$, first take the coefficient with maximal power $t_0$ (all brackets involving 0 contribute their $t_0$ term). Ignoring the resulting common residual factor, the difference is $[12]^b[13]^a[15]^c-[12]^T$. Its top $t_1^T$ cancels. The coefficient at $t_1^{T-1}$ has leading remaining term $(T-b)t_2$ (the other terms are multiples of $t_3$ and $t_5$). Multiplying the common factor back therefore gives the exact new opening
\[
 (n,T-1,z+1,w,\ell,0).
\]
Both alternative destinations 3 and 5 occur with positive exponents, so the changed support again uses five different vertices, not a single fixed quartet.

## Excluding every direct pair and triple

Only vertex 0 has at least $T$ openings at the new vector. Vertex 1 has demand $4m+1<T$, so it cannot be 0's destination. At the first intermediate vertex for any later destination the reserve-first margin is $n-(4m+1)=T-1$. Thus all 15 pair cuts are excluded.

For each triple $S$ containing vertex 0, and each prefix ending at $v$ belonging to one of its two colors $J=S,S^c$, define $D(J,v)=n-o_v-\sum_{i<v,i\in J}(2o_i-n)$. Past internal openings cannot supply more than their total, so at least $\max(0,D(J,v))$ edges must enter that prefix from the opposite color. Using one prefix per color counts disjoint crossing directions; the sum of the two raw deficits is a valid lower bound even if one is negative. The choices below give affine expressions $c_0+c_m m+c_z z+c_w w$. The last column is a uniform lower bound divided by $m$: take the worst corners of the parameter rectangle and use $c_0\le0$ and $m\ge1$. Every value exceeds $K/m=8$.

| Triple | Prefix endpoints for complement, triple | Coefficients (constant, m, z, w) | Lower bound / m |
|---|---|---|---:|
| 012 | 5, 0 | 0, 24, 2, 0 | 26 |
| 013 | 5, 0 | -2, 24, 0, 2 | 50 |
| 014 | 5, 0 | -2, 96, -2, -2 | 58 |
| 015 | 3, 0 | -2, 64, -2, -1 | 42 |
| 023 | 1, 3 | -1, 36, -2, -1 | 15 |
| 024 | 5, 4 | 0, 36, -1, -1 | 18 |
| 025 | 1, 5 | -1, 36, -2, 0 | 31 |
| 034 | 5, 0 | 0, 40, -2, 0 | 36 |
| 035 | 4, 5 | 0, 36, -1, -1 | 18 |
| 045 | 3, 0 | 0, 40, -2, -1 | 20 |

By the exact direct-opening definition, no single admitted bracket graph can have this opening. Distinct $(z,w)$ are distinct leading monomials, so the $(m+1)(2m+1)$ difference vectors are independent together with one vector for every direct pivot. The statement proves persistent growing-grade cooperation rather than a finite numerical artifact. The current certificate holds a single opening coordinate at $T-1$; its two-dimensional family has zero limiting 3D volume. Neither the enclosure 229/384–101/128 nor manuscript readiness B changes; no originality certification or physical implication.

14,638 exact checks: both graph degrees and openings, pair reservation failure, all affine triple witnesses, and an independent exact graph-inventory DP at small checked sizes. A fixture initially used affine values without removing the constant term; the verifier now checks coefficients against the recurrence. The proof is by the explicit formulas for every $m$, not size extrapolation. The next mathematical question is whether a controlled *higher-order* two-family cancellation can open a thickness of order $n$ in the fixed coordinate, instead of accumulating further boundary-layer cases.

[Exact validation script](verify-coupled-quartets-quadratic-family.mjs).

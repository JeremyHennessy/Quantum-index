# Exact common-plane jet kernels and the limits of using them to count soft cuts

December 5, 2026 UTC. Additive Track B. This addresses [the earlier plane-test failure](COMMON-QUADRATIC-NODE-PRESENTATION-2026-12-03.md) and [the transverse pole-cancellation obstruction](PLANE-JET-COMMON-POLAR-DIVISOR-2026-12-03.md). It gives exact information loss at *every* common plane-jet depth, in the full ambient space and on each individual true soft range. It does not give the rank of their mixed sum. No change to the frozen manuscript or readiness B.

## The classical divisor and the exact ambient kernel

Use the normal Segre cubic \(X=\{\sum x_i=\sum x_i^3=0\}\subset\mathbb P^5\), \(R_n=H^0(X,\mathcal O_X(n))\), \(R_m=0\) for \(m<0\), and the fifteen matching planes \(\Pi\) of \(X\). Define \(J_r\) on \(R_n\) by all generic divisorial plane jets below order \(r\); equivalently its kernel requires order at least \(r\) at the generic smooth point of each plane. This is a statement about jets on \(X\), not ambient polynomial differentiation in arbitrary directions.

Set \(E=e_5(x)\), the degree-five elementary symmetric polynomial. Its divisor is exactly the sum of all fifteen planes, each once. Indeed Newton identities give \(e_1=e_3=0\) on \(X\), and when \(E=0\), \(\prod_{i=0}^5(t-x_i)\) is even; its roots pair into opposite pairs. Conversely each matching plane satisfies these equations. The degree \(15=3\cdot5\) of the complete intersection makes every component reduced at its generic point. **This is prior art**, not a new geometric theorem: [van Straten (1993), §3, printed p. 863](https://download.uni-mainz.de/mathematik/Algebraische%20Geometrie/DvS-Publikationen/A%20Quintic%20Hypersurface%20in%20P%5E4%20with%20130%20Nodes_1993.pdf#page=7) states this complete intersection using \(\sum x_i^5\). [Elsenhans–Jahnel, Fact 2.1 and Remark 2.1](https://www.degruyterbrill.com/document/doi/10.2478/s11533-010-0036-1/pdf#page=2) give the symmetric section \(\prod_{i=1}^5(x_0+x_i)\) and the same divisor. The latter product equals \(E\) on \(X\): subtract the even/odd parts of the defining sextic polynomial at \(x_0,-x_0\), and cancel \(2x_0\) in the domain.

Normality of \(X\) now gives
\[
 \ker J_r=E^rR_{n-5r},\qquad
 \operatorname{rank}J_r=D_n-D_{n-5r}.
\]
In fact a ratio by \(E^r\) that is generically regular at every prime divisor is a global section of \(\mathcal O_X(n-5r)\) on the normal threefold. This uses generic divisorial conditions, not an arbitrary scheme-theoretic thickening in projective space. For \(r=o(n)\), the rank is \(O((r+1)n^2)\) while \(D_n\sim n^3/2\).

## Exact effect on each soft range

Use the [collision identification](SEGRE-COLLISION-IDEAL-IDENTIFICATION-2026-12-03.md) and the original equal-carrier inclusive cutoff \(K=\lfloor n/4\rfloor\). Write \(q=\lfloor K/2\rfloor\), \(k\) the largest integer \(\le K\) of parity \(n\) (negative means no triple range), and \(m=n-5r\). The shift result also holds outside the quarter regime whenever the corresponding residual orders are positive. For \(m<0\), all the individual intersections with the common jet kernel are zero.

- **A pair.** Its original vanishing order along one plane is \(a=n-q\). The quotient by \(E^r\) retains order \(a-r=m-(q-4r)\) there. Thus the invisible subspace is exactly \(E^r\) times the pair range in grade \(m\) with half-cutoff \(q-4r\), interpreted as zero if negative. For \(q'\ge0\) its rank is \( (m+1)(q'+1)^2-q'(q'+1)(q'+2)/2\), \(q'=q-4r\).
- **A triple.** The original node order is \(a_3=(3n-k)/2\). At a node the star formula for \(E\) has two unit factors and exactly three vanishing linear factors. Their degree-one classes are nonzero and the associated graded local ring is the domain of the rank-four tangent quadric; therefore the order of \(E\) is exactly three and orders add upon multiplication by \(E^r\). It also follows from the local expansion: the degree-three class of \(\sum x_i^5\) on the cubic is \((20/3)\sum u_i^3\) in transverse coordinates, nonzero modulo the tangent quadric. The residual order \(a_3-3r=[3m-(k-9r)]/2\) gives the actual grade-\(m\) triple range with parity cutoff \(k'=k-9r\), interpreted as zero if negative; parity of \(k'\) agrees with \(m\). Its invisible dimension is \(\binom{k'+3}{3}\) for \(k'\ge0\). In particular a single triple range admits nonzero false-zero tests through \(r=\lfloor k/9\rfloor\), but no deeper.

For the stated quarter regime and \(0\le r\le n/5\), residual divisor/node orders are positive, and all nonempty shifted cutoffs stay below their corresponding high-degree range (the trivial \(n=0\) may be omitted). This is a scalar-degree and rank argument; no identification of the carrier permutation action with untwisted coordinate symmetry is used.

## Individual injectivity is not enough for the mixed rank

At \(r_*=\lfloor q/4\rfloor+1\), these jet tests are injective on each of the 25 single ranges. Yet \(r_*/n\to1/32\) and the ambient capacity satisfies
\[
 \frac{\operatorname{rank}J_{r_*}}{D_n}\longrightarrow
 1-(27/32)^3=\frac{13085}{32768}.
\]
The stronger [matching-relation ceiling](FULL-MATCHING-RELATION-REFEREE-2026-12-03.md) for the combined removed rank is asymptotically \(155/384\) of the ambient dimension. Its saturation is **not** proved. If saturation is the target of a jet-only proof, that capacity is short by \(425/98304\) of the ambient dimension, even though every individual diagonal block is injective. A rank certificate based solely on these jets needs a strictly greater limiting depth than the minimum for individual ranges: its ambient capacity must at least meet the proposed rank, requiring \(\liminf r/n\ge[1-(229/384)^{1/3}]/5>1/32\) for an asymptotically saturating jet-only scheme. This is a necessary condition for that particular scheme, not a lower bound on actual mixed relations. In general the kernel of the tests on the sum need not equal the sum of the separate kernels.

The new scope is the project-specific pair and triple cutoff shifts and a rigorous obstruction for the proposed shallow jet rank strategy, not novelty for the divisor or Secant/Segre geometry. Exact mixed ranks and the standalone paper's originality remain open. Separate internal mathematical review checked the divisor, local order, residual cutoffs and rank capacity. The [fixture](verify-common-plane-jet-kernel.mjs) passed 1,200 exact plane section checks, ten node incidence checks and 4,800 finite-degree formula checks. These support, but do not replace, the proof.

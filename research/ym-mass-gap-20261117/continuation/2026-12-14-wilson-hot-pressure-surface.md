# Surface-order hot Wilson pressure and a fixed-coupling concentration test

December 14, 2026 UTC · Track A C/D1 · base 7e273e25909219a0ce406002bf5467b93c0b8c2a. Filled spatial SU(2) tori \(4\mid L,\ L\ge8\), original period; take the ordered time and then hot electric limit separately on each finite torus before the results below. All probabilities are the unchanged interacting laws on their respective tori.

**Result.** The actual determinant-weighted hot Wilson pressure has an all-volume limit with \(O(1/L)\) finite-size error, uniformly over bounded nonnegative magnetic coupling intervals. The seam cost uses inverse diagonals only under the two **actual endpoint laws** and preserves the coherent sector. For every fixed weak positive coupling at which the limiting radial pressure is differentiable, the retained magnetic score per site concentrates along the **whole** sequence of tori. In particular the retained susceptibility cannot have an order-volume peak at any such fixed coupling. At a locally quadratic regular point the susceptibility is \(O(L^2)\), not \(O(1)\). An explicit bounded-score comparator with analytic limiting pressure achieves the \(L^2\) size, so the surface-pressure argument alone cannot give uniform fixed-coupling covariance.

## 1. A finite seam estimate with no spectral cutoff

For the [original reduced law](2026-12-14-wilson-periodic-center-neutral.md), write \(N=L^3\), \(A_U=D_U^*D_U\) and
\[
 Z_L(z)=\int e^{-zW(U)}(\det A_U)^{-1/2}\,dU .
\]
The factor \((4\pi)^{3N/2}\) from integrating the auxiliary \(v\) is omitted everywhere and cancels in comparisons. Matrices are positive definite for Haar-a.e. \(U\) because two noncommuting generic holonomies leave no common parallel adjoint field. Conditional on the original links the actual auxiliary covariance is \(2A_U^{-1}\). Therefore for every site
\[
 E_{\nu_{L,z}}\operatorname{tr}(A_U^{-1})_{xx}
    =\tfrac12 E_{\mathcal P_{L,z}}r_x^2\le C_{z_*},\quad 0\le z\le z_* .
 \tag{1}
\]
This uses \(p=2,R=0\) of the [established true-law radial chessboard moment](2026-12-14-wilson-radial-chessboard.md); conditional Gaussian integration and nonnegative truncation justify the identity. The constant does not require a lower observation-wise eigenvalue.

Take \(\ell\mid L\), with both admitted sides, and compare the \(L\)-torus to the disjoint union of its separately wrapped \(\ell\)-tori. All links on both graphs use the same product Haar variable set by labeling each with its tail site and positive coordinate direction. Rewire only the seams. Let \(S\) contain both endpoints before and after of every changed link, so \(|S|\le C N/\ell\). Their matrices \(A\) and \(B\) have equal diagonal \(6I_3\), norm at most 12, and \(B-A=P_S(B-A)P_S\le24P_S\). Here \(P_S\) is the vertex-coordinate projection, not a color filter. Only \(O(N/\ell)\) anchored plaquettes change, even at intersecting cuts; the two upper face-coordinate layers count them directly. Thus \(|W_B-W_A|\le C N/\ell\) pointwise. The product graph conditional law is exactly a product of original \(\ell\)-tori, with its own positive determinant almost surely; (1) applies to each block.

The log-determinant tangent at \(A\) gives
\[
 \log\det B-\log\det A
 \le\operatorname{Tr}\big(A^{-1}(B-A)\big)
 \le24\operatorname{Tr}(P_S A^{-1}).
\]
Indeed diagonalize \(A^{-1/2}BA^{-1/2}\) and apply \(\log t\le t-1\) on each positive eigenvalue. This is a pointwise **one-sided** inequality even near singular links. The exact partition ratio is the expectation under the original \(A\)-law of the ratio of integrands. Lower-bound that integrand by the exponential of minus the magnetic surface debit and minus \(12\operatorname{Tr}(P_S A^{-1})\), then apply Jensen and (1). Swap \(A,B\) and take the same argument under the genuine product endpoint law. This proves
\[
 \left|L^{-3}\log Z_L(z)-\ell^{-3}\log Z_\ell(z)\right|\le C_{z_*}/\ell .
 \tag{2}
\]
Neither direction needs an inverse estimate on an interpolated geometry, nor absolute integrability of a log determinant evaluated under the other graph's law. It also does not posit independence inside a genuine big torus.

Compare arbitrary admitted \(L,\ell\) through any common multiple with at least two blocks on each side (for equal sizes the comparison is trivial). By (2) these pressures are uniformly Cauchy, and their limit has \(O(1/L)\) error. This is the conventional thermodynamic-limit boundary strategy for statistical mechanics (e.g. [Friedli–Velenik](https://www.unige.ch/~velenik/smbook/Statistical_Mechanics_of_Lattice_Systems.pdf)), here implemented with actual hot Wilson determinant endpoints and an unbounded Gaussian site field. No general priority claim is attached to the logarithm inequality or the pressure strategy.

## 2. A fixed coupling without selecting good volumes

At small \(w=z^2>0\), use the [even radial conditional pressure](2026-12-14-wilson-hot-radial-weighted-pressure.md): \(V_r(w)=\log E_{0,r}\exp(\sqrt w\sum_p F_p)\), \(F_p=1-W_p\), \(|V_r'|+|V_r''|\le CN\) on a fixed small interval. Let \(p_L(w)=N^{-1}\log E_{r,0}e^{V_r(w)}\). This equals the pressure difference in (2) between \(z\) and zero plus \(3\sqrt w\); hence \(\sup|p_L-p|\le C/L\) on the interval. Since \(p_L''(w)=N^{-1}(E_w V_r''+\operatorname{Var}_w V_r')\ge-C\), adding a fixed quadratic makes the limit convex. It is differentiable off at most a countable set in the interior; its derivative has a finite derivative almost everywhere in the sense of the monotone convex derivative.

Under the exact law at fixed \(w\), let \(X_L=V_r'(w)/N\). Taylor's theorem for the conditional action gives, for signed \(t\) within the interval,
\[
 N^{-1}\log E_w e^{Nt X_L}
          \le p_L(w+t)-p_L(w)+C t^2 .
 \tag{3}
\]
This is an upper on the true moment generating function, not weak convergence of the score distribution, and includes the full \(r\)-dependence. If \(p\) is differentiable at \(w\), for any deviation \(\delta>0\) choose one fixed small \(t\) of each sign so the linear remainder plus \(Ct^2\) costs less than \(\delta|t|/2\). The finite-size error \(2C/L\) is eventually less than \(\delta|t|/4\). Markov applied to (3) bounds each deviation of \(X_L\) from \(p'(w)\) by \(e^{-c_{w,\delta}N}\) for all sufficiently large \(L\); no coupling or volume subsequence changes. The score is deterministically bounded, hence \(\operatorname{Var}_w(X_L)\to0\). In original variables this is
\[
 D_L(z)=\frac{\operatorname{Var}_{\mathcal P_{L,z}}(E_z[W\mid r])}{N}
       =4z^2 N\,\operatorname{Var}_w(X_L)=o(N).
 \tag{4}
\]
The conditioning in the variance notation is the actual auxiliary radial lift of \(\nu_{L,z}\), not an extra law for physical states.

If in addition \(p(w+t)-p(w)-p'(w)t\le C_wt^2\) near zero in \(t\), optimize the Chernoff bound over \(t\), yielding for \(0<u\le u_0\) a two-sided bound \(2\exp[N(2C/L-c_w u^2)]\) (cap by one). For \(u\ge u_0\) use fixed tilts and the bounded score. Integrating the squared-deviation tail gives \(E_w|X_L-p'(w)|^2\le C_w/L\), hence \(D_L(z)\le C_w z^2 L^2\). The local quadratic condition follows at almost every interior point by differentiability of the monotone derivative after adding a quadratic. This all-volume bound is not as small as the previous good-volume-subsequence bound, and does not replace its scoped spatial result; it excludes the specific worst order-volume concentration at a fixed regular coupling.

## 3. What this argument cannot improve

Here is a strictly bounded-score countermodel to promoting surface-order pressure control to bounded susceptibility even at an analytic regular point. Let \(t=w-w_*\) and \(N=L^3\). At \(t=0\) take a mixture with weight \(1/2\) of a centered normal of variance \(1/N\) truncated to \([-1,1]\), and weights \(1/4,1/4\) of atoms at \(\pm L^{-1/2}\). Tilt by \(e^{N t X}\). Its score equals \(N X\) with zero second derivative in the individual exponent; \(X\) is bounded by one. For \(|t|\le1/4\) the truncated Gaussian term has log moment \(Nt^2/2+O(1)\) by completing the square (the shifted Gaussian remains within a fixed margin of the cutoff). The atoms satisfy \(\pm t L^{-1/2}\le t^2/2+1/(2L)\). The pressure thus converges with a uniform \(O(1/L)\) error to the analytic function \(t^2/2\). But at \(w_*\) the susceptibility \(N\operatorname{Var}(X)\) is at least \(L^2/2\) because of the two atoms. This is not the true Wilson radial marginal. It demonstrates that improving (4) to \(O(1)\) needs a genuine additional control of the actual typical radial configurations (or a propagation inequality not requiring full susceptibility). It is stronger than a two-phase cusp example for this logical purpose.

The seam and pressure result is static and ordered hot; it proves no connected pointwise spatial decay, no physical-time spectral bound, no inverse-5/2 physical moment, and no mass gap. The seam budget is compatible with both Maxwell-type softness and gapped extensive theories; neither a hidden sector nor logarithmically soft spectral weight is excluded. The precise remaining obstacle is mesoscopic (subextensive can still diverge) concentration or its source-specific dynamical cancellation, not just thermodynamic pressure existence.

[Checks](verify-wilson-hot-pressure-surface-2026-12-14.mjs): six exact wall ledgers, six numerical determinant tangents on compact noncommuting adjacency matrices with actual rewiring, and thirty pressure/variance checks on the Gaussian-and-two-atom comparator. The numerical fixtures test the algebra and countermechanism, not the true Wilson thermodynamic variance.

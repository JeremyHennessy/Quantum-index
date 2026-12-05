# Exact strict neutral correlation contraction across two adjacent full Wilson pulses

December 5, 2026 UTC · Track A C/D1 · base f59caf6796920b4171f30e7d1671ab2ea4444d7a. Take the [adjacent full-pulse Wilson geometry](2026-12-05-wilson-adjacent-pulse-thermal-scalar-covariance.md): two mirrored sides with their full interacting actions, all crossing kinetics and the original time period, one crossing face restored at full \(\beta\) at times 0 and 1 only. The rest of the magnetic interface stays absent. For \(\beta\ge1\) and sufficiently small relative long-ring error, **every** pair of square-integrable observables of the respective full interior histories has absolute centered correlation at most one minus a universal positive constant. The bound is uniform in side volume, supports and coupling. This is an upper bound on one genuine neutral channel, not a statement about decay under concatenation or the full physical stress trace. It is compatible with the previous nonzero thermal covariance floor.

## Actual crossed density and a bilateral lower estimate

By the [exact two-pulse calculation](2026-12-05-wilson-full-strength-two-pulse-neutral-seam.md), opening only the long complementary ring comparison replaces the joint interior law by the product of unmodified identical side laws tilted by
\[
 K_\beta(L,R)=\int \frac{k_\beta^{*4}(LhR^{-1}h^{-1})}{k_\beta^{*4}(1)}\,dh,\qquad 0<K_\beta\le1 .
\]
Here \(k_\beta(U)\) is the normalized one-link density proportional to \(\exp(\beta\operatorname{Re}U)\). By conjugation the kernel depends only on x and y, the two side thermal plaquette energies \(\beta(1-\operatorname{Re}U)\). It is positive semidefinite in the common unmodified radial law \(\mu\), by the nonnegative character coefficients in the prior proof. The exact original-period law differs from this opened law by a normalized relative density error of at most \(\delta=O(\epsilon_{N-1}+m\epsilon_N)\), with m the number of crossing edges and \(\epsilon\) as in the same result. There is no Gaussian approximation.

For a lower bound on the convolution, use the four-increment bridge whose product is 1, normalized by \(k_\beta^{*4}(1)\). If \(U=\exp(\theta\hat u)\), set \(q_j=\exp(j\theta\hat u/4)\). For bridge increments \(h_1,\ldots,h_4\), map \(h_j\) to \(q_{j-1}^{-1}h_jq_j\). This maps the endpoint to U and preserves product Haar in the first three free increments. Cyclicity gives the new trace \(\operatorname{Re}(h_j U^{1/4})\). The identity bridge law is invariant under simultaneous conjugation, so \(\mathbb E h_j\) is a real scalar at most 1. Jensen on the normalized ratio gives
\[
 \frac{k_\beta^{*4}(U)}{k_\beta^{*4}(1)}
 \ge \exp[-4\beta(1-\cos(\theta/4))]
 \ge \exp[-\beta\theta^2/8].
\]
This is an actual relative bridge comparison, valid on all SU(2), including \(\theta=\pi\) by any chosen root. The geodesic triangle inequality and \(\theta^2\le(\pi^2/2)(1-\cos\theta)\) then imply
\[
 K_\beta(x,y)\ge \exp[-c x-Cy],\qquad
 c=5\pi^2/64<1,\quad C=5\pi^2/16 ,
\]
using \((u+v)^2\le (5/4)u^2+5v^2\). On \(x,y\le M\), the symmetric inequality gives \(K_\beta(x,y)\ge\exp(-\pi^2 M/4)\).

## Uniform strict contraction for the opened law

Write \(d(x)=\int K_\beta(x,y)\,\mu(dy)\), \(Z=\int d\,d\mu\), and \(\nu(dx)=d(x)\mu(dx)/Z\) for either tilted radial marginal. The [one-face Wilson bound](2026-12-05-wilson-two-time-electric-adjoint-insertion.md#uniform-ceiling-and-what-it-does-not-buy) is \(\int e^{t x}\,d\mu\le A_t=(1-t)^{-3/2}\) for \(0<t<1\), volume-uniform at the original side period. In particular \(\mu([0,4])>1/2\). Therefore \(d(x)\ge a_* e^{-cx}\) with \(a_*=\tfrac12e^{-4C}\), and \(Z\ge z_*=\tfrac14e^{-\pi^2}\) by the square \([0,4]^2\).

The reversible radial Markov channel is \(P(x,dy)=K_\beta(x,y)\mu(dy)/d(x)\) on \(L^2(\nu)\). Its symmetric kernel on \(L^2(\mu)\), under \(f\mapsto\sqrt{d/Z}f\), is \(S(x,y)=K_\beta(x,y)/\sqrt{d(x)d(y)}\). This is the usual conditional-expectation operator for [maximal correlation](https://doi.org/10.1137/0128010), not a physical Hamiltonian or update-clock identification. It is positive semidefinite and Hilbert–Schmidt. For any fixed \(c<t<1\), the uniform kernel bound gives
\[
 \|1_{x>M}S\|_{\rm HS}
 \le a_*^{-1}A_t e^{-(t-c)M/2},\qquad
 \nu(x>M)\le z_*^{-1} A_t e^{-tM}.
\]
Choose M finite and independent of the side law so the first bound is \(\le1/8\) and the second \(\le1/16\). Then any normalized centered eigenfunction f with eigenvalue \(\lambda\ge1/2\) has tail norm at most 1/4 by its eigen-equation. The joint radial law relative to \(\nu\otimes\nu\) has density \(ZK_\beta/(d(x)d(y))\). On the core \([0,M]^2\) this is at least \(z_*e^{-\pi^2 M/4}\) since \(d\le1\). The Markov Dirichlet form restricted to that square gives
\[
 1-\lambda
 \ge z_*e^{-\pi^2 M/4}
 \left[\nu([0,M])\int_{[0,M]} |f|^2\,d\nu
       -\left|\int_{[0,M]}f\,d\nu\right|^2\right]
 \ge \tfrac12 z_*e^{-\pi^2 M/4}.
\]
Indeed both factors in the product are at least \(15/16\); by centering and Cauchy–Schwarz the squared integral is at most \(1/256\). Compactness and positivity of S handle the remaining spectrum. Thus the centered operator norm is at most \(1-\kappa\), with \(\kappa=\tfrac12 z_*e^{-\pi^2 M/4}>0\); this proof does not take a limit in \(\beta\).

For marks F,G of the entire respective side histories, under the opened law their conditional laws given x,y are the unmodified side conditionals and factor. Project to these conditional means with no discarded covariance: their pairing is exactly the radial pairing, and each projection contracts the tilted marginal \(L^2\) norm. The same maximal-correlation bound holds for arbitrary real signed square-integrable side marks.

## Restore the true period; exact limits of the result

Let Q denote the opened law and P the actual transformed-back two-pulse joint law. If \(1-\delta\le dP/dQ\le1+\delta\), then \(\operatorname{Var}_P(F)\ge(1-\delta)\operatorname{Var}_Q(F)\), by taking the infimum over constants. The covariance of Q-centered marks changes by at most \((\delta+\delta^2)\sqrt{\operatorname{Var}_Q(F)\operatorname{Var}_Q(G)}\), including the product of the P-mean shifts. Hence the true maximal correlation is at most \((1-\kappa+\delta+\delta^2)/(1-\delta)\), at most \(1-\kappa/2\) if \(\delta\le\kappa/8\). This remaining error is superpolynomial along the qualifying logarithmic-coupling, polynomial-volume, fixed-period sequence from the two-pulse report, but the explicit constant is not intended for useful numerical thresholds.

The bound does not say the correlation is small, only strictly less than perfect. In particular it controls both the direct scalar and any moment of the retained side exterior projected onto this channel, without dropping side interactions or treating a rare matching extreme as typical. A second interface changes the radial marginal and need not give a Markov chain of these two-pulse channels. A common neutral variable outside the cut can still correlate side means, and an order-one single-seam contraction can hold in a globally gapless model. No conclusion on the full magnetic seam, normalizing the complete signed stress source, or the missing inverse moment follows. The next decisive test is whether simultaneous restorations admit a comparable contraction for the actual conditional exterior law, without independence or a new probability normalization.

Separate internal mathematical referee verified the bridge map, global moment use, exact compact-operator estimate and true-period comparison. [Numerical diagnostics](verify-wilson-adjacent-pulse-neutral-contraction.mjs): 2,010 bridge-ratio cases using character quadrature, 20,402 angle-inequality checks and 999 normalized period comparisons. They are corroboration, not proof or peer review.

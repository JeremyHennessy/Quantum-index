# Several full Wilson seam connections contract, but moment control alone loses the gap exponentially

December 5, 2026 UTC · Track A C/D1 · base e07323960fc27d748b2b998b0b3ba845c3c172c5. The [single adjacent-pulse upper bound](2026-12-05-wilson-adjacent-pulse-neutral-contraction.md) extends to k actual simultaneous seam faces with disjoint crossing tracks. It uses the **correlated** side law, not independent scalar inputs. The proved gap below perfect transmission is \(\ge c_0e^{-C_0k}\) in the opened comparison and at least half of that for the original period under the stated error. An exact countercontrol with the **same compact kernels and all joint exponential bounds** shows that an exponential loss cannot in general be replaced by a k-independent constant using only these inputs.

## Simultaneous interactions and genuine joint moments

Use the same compatible periodic sides, mirrored and internally fully active as before. Each of the k selected interface faces has two crossing spatial edges. Assume those pairs of crossing edges are disjoint, and the associated internal side edges are distinct on each side. For each selected face restore its full magnetic coupling \(\beta\ge1\) at times 0 and 1; no other crossing magnetic terms are present. Retain all temporal kinetics. Given both side histories, the exterior crossing tracks in the opened comparison factor by pair. The [exact character integration](2026-12-05-wilson-full-strength-two-pulse-neutral-seam.md) therefore gives the joint side law as the product of the two full interacting side laws tilted by
\[
 K^{[k]}(x,y)=\prod_{i=1}^k K_\beta(x_i,y_i).
\]
The x and y arrays are thermal energies of the corresponding side temporal plaquettes. Their common single-side law \(\mu_k\) is not a product; any covariance between these actual bulk-connected side fields is retained. Conditionally on the arrays, the two interior histories factor. The original normalized joint law differs relatively by at most \(\delta=O(k\epsilon_{N-1}+m\epsilon_N)\) when this quantity is sufficiently small, with m the total number of crossing edges. This follows by multiplying the long-ring relative inequalities against the positive full-strength insertions before integration and normalizing. It does not expand in the coupling or treat interior edges as independent.

For \(0\le t_i<1\) on distinct internal temporal faces in the same step,
\[
 \int \exp(\textstyle\sum_i t_i x_i)\,d\mu_k
 \ \le\prod_i(1-t_i)^{-3/2}.
\]
To see this, soften the coefficient of the i-th actual temporal face from \(\beta\) to \((1-t_i)\beta\) on that single step. The [positive unnormalized kinetic multiplier bound](2026-12-05-wilson-repeated-temporal-mark-multipliers.md) is \((1-t_i)^{-3/2}\) on every link representation. Simultaneous link multipliers act on distinct tensor factors; their product form order survives gauge compression and the common magnetic sandwich. Taking the trace against the positive ordinary complement of length \(N-1\) at the unmodified period proves the displayed expectation bound, with no partition change in the denominator. This proof does not apply to repeated labels on one link without combining the exponents first.

## Quantitative gap on the correlated array

Set \(X=\sum_i x_i\), \(Y=\sum_i y_i\), \(A_t=(1-t)^{-3/2}\), \(c=5\pi^2/64<1\), \(C=5\pi^2/16\). The exact [compact bridge comparison](2026-12-05-wilson-adjacent-pulse-neutral-contraction.md) gives \(K^{[k]}\le1\), \(K^{[k]}\ge e^{-cX-CY}\), and \(K^{[k]}\ge e^{-\pi^2 Mk/4}\) on \(X,Y\le Mk\). The product kernel is positive semidefinite by tensoring the features, regardless of \(\mu_k\).

Fix \(c<t<1\), \(L=(\log A_t+\log 2)/t\), so \(\mu_k(X\le Lk)\ge1/2\). Then \(d(x)=\int K^{[k]}(x,y)\mu_k(dy)\ge\tfrac12 e^{-CLk-cX}\), \(Z=\int d\,d\mu_k\ge\tfrac14 e^{-\pi^2 Lk/4}\). Write \(\nu=d\mu_k/Z\). For the symmetric normalized kernel \(S=K^{[k]}/\sqrt{d(x)d(y)}\) on \(L^2(\mu_k)\), the joint moment estimate gives
\[
 \begin{aligned}
 \|1_{X>Mk}S\|_{\mathrm{HS}}
 &\le2\exp\{k[CL+\log A_t-(t-c)M/2]\},\\
 \nu(X>Mk)&\le4\exp\{k[\pi^2 L/4+\log A_t-tM]\}.
 \end{aligned}
\]
Choose one M making these at most \(1/8\) and \(1/16\) for all k≥1, respectively. The eigenfunction tail and core Dirichlet proof from the prior single-seam result now give
\[
 \rho_{\mathrm{opened}}\le 1-\kappa_k,\qquad
 \kappa_k=\tfrac18\exp[-\pi^2(L+M)k/4].
\]
Indeed every unit centered Markov eigenfunction with eigenvalue ≥1/2 has tail norm ≤1/4, and the core pairing in its Dirichlet form has density at least \(Z e^{-\pi^2 Mk/4}\) above \(\nu\otimes\nu\). Positive semidefiniteness and the square-integrable normalized kernel cover the rest of the spectrum. Arbitrary signed \(L^2\) bulk marks reduce by conditional expectation to these exact arrays. The original law satisfies \(\rho_{\mathrm{actual}}\le1-\kappa_k/2\) if \(\delta\le\kappa_k/8\) by the relative covariance and variance comparison. For growing k, this comparison needs an error smaller than the shrinking gap, not just an error \(o(1)\). For example, at logarithmic coupling and fixed physical period with polynomial m, it holds along k=o(N/\beta) in the stated compatible geometry. The resulting \(\kappa_k\) still deteriorates exponentially in k.

## Why the available moment information cannot buy a k-uniform result

Keep the exact scalar \(K_\beta\) at any fixed \(\beta\ge1\), but use an **imposed**, non-Wilson side-array law: for each even k give probability 1/2 to each of two complementary patterns of 0s and 1s, half ones per pattern. It obeys the entire displayed joint bound because \(e^{\sum_i t_i x_i}\le e^{\sum_i t_i}\le\prod_i(1-t_i)^{-3/2}\). Diagonal product kernel entries are both \([K_\beta(0,0)K_\beta(1,1)]^{k/2}\); off-diagonal entries are \(K_\beta(0,1)^k\). Their cross-to-self ratio is exactly \(r_\beta^k\), where
\[
 r_\beta=\frac{K_\beta(0,1)}
 {\sqrt{K_\beta(0,0)K_\beta(1,1)}}\in(0,1).
\]
Strictness follows from the two character features n=0 and n=1: the first is constant and the second differs for the two thermal energies; both have positive coefficient. The two-state centered eigenvalue is exactly \((1-r_\beta^k)/(1+r_\beta^k)\). This is a coherent correlated-side countercontrol with the genuine kernels, not an assertion that these patterns occur with such law in Wilson theory. It identifies what must improve: source-sensitive transverse control of the *joint* side configurations, not tighter single-face or joint exponential ceilings alone.

This does not cover shared crossing edges, a continuously active full seam, a uniform transverse mixing estimate, physical-time energy, or the complete signed stress-trace moment. The candidate mechanism must pivot from moment-only contraction and pay nonproduct relative likelihoods or neutral side dynamics typical of the actual interacting law. Separate internal review checked all estimates, the original-period error condition, and the negative control. [Diagnostics](verify-wilson-multiple-adjacent-seam-contraction.mjs): 1,500 budget checks, 700 pattern checks and seven kernel-ratio calculations. Numerical corroboration is not peer review.

# Small penalties per step need not be small on the physical-time observation window

The [even-source susceptibility estimate](2026-12-01-even-source-penalty-averaged-susceptibility.md) averages over \(\theta\ge0\) after adding the local symmetric penalty \(\theta D\) to the Wilson transfer. We test whether such a tilted estimate can be returned to the isotropic point by comparing finite physical-time paths with the same starting distribution. The answer from the available bounds is no, and a positive transfer fixture shows why the mismatch of scales matters.

## Exact actual-Wilson comparison identity

Use \(T_\theta=T_0e^{-\theta D}\), \(F(\theta)=\log\Lambda_\theta\), and the positive ground state \(\psi_\theta\). Let \(\mathcal P_0^{(n)}\) be the stationary zero-penalty path law of \(n\) transitions. Let \(\mathcal Q_\theta^{(n)}\) use the **same** initial distribution \(\pi_0\) but apply the tilted Doob transitions \(P_\theta\). Defining \(q_\theta=\log(\psi_\theta/\psi_0)\), the likelihood log ratio is exactly
\[
\log\frac{d\mathcal P_0^{(n)}}{d\mathcal Q_\theta^{(n)}}(x_0,\ldots,x_n)
=\theta\sum_{i=0}^{n-1}D(x_i,x_{i+1})
+n[F(\theta)-F(0)]+q_\theta(x_0)-q_\theta(x_n).
\]
At any fixed regulator, all densities are positive and log ratios are integrable. The expectation of the endpoint difference is zero under \(\mathcal P_0^{(n)}\) by stationarity. Thus
\[
\operatorname{KL}(\mathcal P_0^{(n)}\Vert\mathcal Q_\theta^{(n)})
=n[\theta m_0+F(\theta)-F(0)]
=n\int_0^\theta(\theta-s)F''(s)\,ds .
\]
For the tilted **stationary** path law in the second slot, one must add \(\operatorname{KL}(\pi_0\Vert\pi_\theta)\). Dropping this term is not a comparison of the two equilibrium theories.

The current result \(m_0\le C\sum w\) yields a path TV bound at most \(\sqrt{n\theta m_0/2}\) for the same-start law, by the usual relative entropy inequality. For fixed physical span \(t\) with \(n\sim t/a\), it proves transfer of bounded path statistics only when \(\theta=o(a)\) at bounded weights. It gives no transfer of observables with diverging norm. On the other hand the previous averaged bound controls the low spectral mass at some \(\theta\le H\) only at scale \(O(a/H)\), requiring \(H/a\to\infty\) to prove vanishing from that estimate alone. Neither statement excludes better Wilson-specific behavior. To bridge the mismatch would require control over the distribution of \(F''\) near zero and, for stationary comparison, the endpoint distributions. No new control over either follows from integrating \(F''\) over the half-line.

## Strictly positive two-state counterfixture to a general transfer argument

For \(0<a\ll1\), put \(\epsilon=a^2\) and use the ordinary positive symmetric transfer
\[
T_0=\begin{pmatrix}1-\epsilon &\epsilon\\ \epsilon &1-\epsilon\end{pmatrix},
\quad
D(x,y)=\tfrac12(x+y),\quad x,y\in\{0,1\}.
\]
This mark is a nonnegative symmetric endpoint potential. Its zero-penalty stationary marginal is \((1/2,1/2)\), and its zero-penalty slow eigenvalue \(1-2a^2\) has physical energy tending to zero. Under the same multiplicative penalty, matrix entries become \(T_{00}=1-\epsilon\), \(T_{11}=(1-\epsilon)e^{-\theta}\), \(T_{01}=\epsilon e^{-\theta/2}\). Positivity as a quadratic form follows also by diagonal multiplication on both sides. For every sequence \(\theta\to0\) with \(\theta/a\to\infty\), the top eigenvalue lies between \(1-\epsilon\) and 1, so \(F(\theta)=O(a^2)\). The per-step relative entropy is \(\theta/2+O(a^2)\); thus the linear-in-\(\theta\) estimate is sharp to first order in this regime.

With \(n=\lfloor t/a\rfloor\) for \(t>0\), the event that all states from 0 through n equal 1 has probability \(\tfrac12(1-a^2)^n\to1/2\) in the original law. Its probability in the tilted law with **the same initial distribution** is at most \(\tfrac12 e^{-n\theta}\to0\), since \(P_\theta(1,1)=T_{\theta,11}/\Lambda_\theta\le e^{-\theta}\). Hence even that same-start path TV has limit inferior at least 1/2. The tilted stationary marginal also concentrates at 0: the ground-state component ratio is \(T_{\theta,01}/(\Lambda_\theta-T_{\theta,11})=O(a^2/\theta)\). The obstruction needs no difference in the initial law. Direct diagonalization at \(a=10^{-2},10^{-3},10^{-4},10^{-5}\) with \(\theta=\sqrt a\) verified the formulas, with same-start no-exit probabilities \(2.27\cdot10^{-5},9.23\cdot10^{-15},1.86\cdot10^{-44},2.31\cdot10^{-138}\). This is **not** a Yang–Mills counterexample or a claim that the actual Wilson vacuum is sensitive in this way.

**Decision.** The zero-penalty transfer route now has two explicit barriers: endpoint curvature can concentrate, and the window that pays for the averaged bound can already change physical-time dynamics. Stop enlarging that averaging estimate alone. Retain the exact even-source susceptibility identity, but pivot to a genuinely local gauge-invariant source mechanism at \(\theta=0\), rather than assuming tilted-to-isotropic continuity at the scale needed to establish it.

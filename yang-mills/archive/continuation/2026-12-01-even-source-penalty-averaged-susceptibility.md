# Even Wilson action: a uniform susceptibility bound averaged over local penalties

This pursues the physical even source left open by the [odd-current estimate](2026-12-01-odd-bank-current-time-summability.md). It is a bound for actual Wilson transfers **averaged over a varying coupling**. The unperturbed isotropic point is not covered by the averaged bound.

Let \(D(x,y)\ge0\) be a bounded nonnegative weighted sum of the electric \(\beta(1-x_e\cdot y_e)\) and magnetic endpoint-averaged \(\tfrac{\beta}{2}[(1-\Re U_p(x))+(1-\Re U_p(y))]\) defects. Weights are fixed nonnegative local weights, or any finite weights with uniformly bounded sum. For the ordinary spatial transfer put \(T_\theta(x,y)=T_0(x,y)\exp[-\theta D(x,y)]\), \(\theta\ge0\). These are actual Wilson transfers with additional penalties on the selected plaquettes running through time, not arbitrary matrix surrogates in the proof. They are positive semidefinite: the magnetic factors act by multiplication on both sides, and the variable positive electric couplings admit the same linkwise positive factorization. Simplicity of the strictly positive top eigenfunction holds at fixed regulator. Let \(F(\theta)=\log\Lambda_\theta\), \(P_\theta\) its stationary Doob operator, \(\pi_\theta=\psi_\theta^2 dH\), and
\[
m_\theta=\mathbb E_\theta D(X_0,X_1),\quad
b_\theta(x)=\mathbb E_\theta[D(X_0,X_1)-m_\theta\mid X_0=x].
\]
All derivatives below are at fixed spatial regulator and volume; the analytic perturbation is legitimate for a simple isolated top eigenvalue of the compact analytic bounded-kernel family. The centered probe is gauge invariant.

## Exact curvature identity

Differentiating the eigenvalue and normalized ground function gives
\[
F'(\theta)=-m_\theta,\qquad (I-P_\theta)\partial_\theta\log\psi_\theta=-b_\theta .
\]
The derivative has zero mean by the \(L^2(dH)\) normalization. On differentiating \(m_\theta\) via the stationary pair density \(\psi_\theta(x)T_\theta(x,y)\psi_\theta(y)/\Lambda_\theta\), symmetry makes the two ground-function terms equal. The result is
\[
F''(\theta)=\operatorname{Var}_\theta(D)+
2\langle b_\theta,(I-P_\theta)^{-1}b_\theta\rangle_{\pi_\theta}.
\]
For n≥1 the stationary n-edge-lag connected covariance is exactly \(\langle b_\theta,P_\theta^{n-1}b_\theta\rangle\), including overlapping endpoints at n=1. Therefore the curvature is the coincident variance plus twice the summed positive-time covariance. The inverse uses the orthogonal complement of constants at each finite regulator. Its magnitude, and the ground-function derivative, are not uniform by this argument alone. No sign or identity for a renormalized stress combination with arbitrary coefficients is assumed.

## Actual-law averaged bound

Since \(F'\) is nondecreasing and nonpositive, for every H>0,
\[
\int_0^H F''(\theta)d\theta= m_0-m_H\le m_0.
\]
At \(\theta=0\) the [true vacuum chessboard tails](2026-12-01-vacuum-chessboard-latent-failures.md) bound each individual \(\beta\)-scaled defect's expectation by a constant, so the right side is at most \(C\sum w\), independently of spatial volume and large \(\beta\). No tilted-law chessboard argument is needed. If \(\nu_{\theta,b}\) denotes the spectral measure of \(b_\theta\) for \(P_\theta\), this yields
\[
\int_0^H\int_{[0,1)}\frac{d\nu_{\theta,b}(\lambda)}{1-\lambda}\,d\theta
 \le \tfrac12 C\sum w,\qquad
\int_0^H \nu_{\theta,b}([e^{-aE},1])\,d\theta
 \le \tfrac12 C(\sum w) a E.
\]
Thus at least one penalty in every window \([0,H]\) has low physical-energy endpoint spectral weight at most \(C(\sum w)aE/(2H)\). This even allows shrinking penalty windows \(H(a)\to0\) with \(a/H(a)\to0\), but the resulting varying tilted vacua need not approximate the original vacuum or retain the needed source normalization. The estimate is for an unrescaled microscopic source; powers of \(a^{-1}\) in a physical stress source can exhaust it.

The endpoint obstruction is genuine at the level of convexity: a family's slope change can remain bounded with most curvature in an arbitrarily thin interval at zero. For example \(F_\epsilon(\theta)=\epsilon e^{-\theta/\epsilon}\) has bounded slope and total curvature one, but \(F_\epsilon''(0)=\epsilon^{-1}\). This is a convex diagnostic, not a Wilson counterexample. To reach the isotropic point one needs a Wilson-specific local control of susceptibility or actual transfer of low-frequency weight between \(\theta=0\) and the selected tilted vacua; treating a small change per time step as a small ground-state change would be circular without spectral information.

The curvature identity was checked numerically on 48 strictly positive symmetric transfer fixtures (three penalty values for each of 16 nonnegative symmetric marks); the maximum comparison error between differentiated log top eigenvalue and operator curvature formula was \(2.32\times10^{-8}\), not used in the proof.

**Next test:** seek a limited, noncircular comparison between the zero-penalty and tilted low-energy measures at strictly separated physical times. If it costs the full susceptibility, pivot to a different Wilson-specific source identity rather than optimizing the averaging window. This is not a gap claim even for the tilted transfers.

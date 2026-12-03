# Positive polynomial truncation preserves the full localized Wilson response along its path

**2026-11-30. Quantitative mesh removal at fixed physical period, not an infrared estimate.**

The [positive shifted Poisson expansion](2026-11-30-positive-seam-degree-truncation-with-calibration.md) gives uniform relative likelihood control at ordinary endpoints. It also controls derivatives through the entire localized, heterogeneous [embedded-cube comparison](2026-11-30-embedded-cube-wilson-period-comparison.md), including the old wrap bank, the fresh faces and the original-cube retuning. No positivity of a separated calibration on an intermediate law is needed.

## Derivative bound without division by the coupling

Let the varying face set F have size m. Along a piecewise \(C^1\) real path fix a common \(0\le\lambda_f(\theta)\le\beta_*\), and fix the integer cutoff \(D=\lfloor K\beta_*\rfloor\). Use \(K>2\). Write \(h_f\in[-1,1]\) for the normalized plaquette trace, \(H'=\sum_f\lambda_f' h_f\) for the action derivative, and \(A_\theta=\sum_f|\lambda_f'(\theta)|\). In the conditional positive expansion the likelihood of keeping every degree cutoff, given all fields, is
\[
 p_\theta=\prod_{f\in F}
   \mathbb P(\operatorname{Pois}(\lambda_f(\theta)(1+h_f))\le D).
\]
For \(J(K)=K\log(K/2)-K+2\), put \(t_*= (K/2)e^{-\beta_* J(K)}\), \(\delta=mt_*\). Then \(1-p_\theta\le\delta\). More importantly, if \(C_D(\mu)\) denotes that Poisson CDF,
\[
 C_D'(\mu)=-\mathbb P(\operatorname{Pois}(\mu)=D)
\]
exactly, including the derivative at zero. The cutoff point probability is bounded by \(t_*\) for \(0\le\mu\le2\beta_*\), by applying the Chernoff bound at \(D\ge K\beta_*-1\). Hence \(|p_\theta'|\le 2 A_\theta t_*\) uniformly in all fields, without a \(1/\lambda_f\) singularity at the disconnected end. Four finite-difference checks verified this scalar derivative to \(4\times10^{-11}\).

Let \(\mathbb E_\theta^D\) denote expectation under the truncated law. Its density relative to the original law at that θ is \(p_\theta/\mathbb E_\theta p_\theta\), which differs from one by at most \(\delta/(1-\delta)\) if \(\delta<1\). For the fixed signed raw mark \(Y=X_S-R_1 X_0\) the exact derivative is
\[
 \frac{d}{d\theta}\mathbb E_\theta^D Y
 =\operatorname{Cov}_\theta^D(Y,H')
   +\frac{\mathbb E_\theta[(Y-\mathbb E_\theta^D Y)p_\theta']}
          {\mathbb E_\theta p_\theta}.
\]
The original derivative is \(\operatorname{Cov}_\theta(Y,H')\). Using \(|H'|\le A_\theta\), the difference is at most
\[
 \frac{(3\delta+4t_*)\,A_\theta\|Y\|_\infty}{1-\delta}.
\]
In particular the same external \(Y\) may be used for all paths, without differentiating a raw cutoff normalization or dividing by a potentially zero intermediate baseline.

For the complete embedded-cube path use the union of the three changed sets, with \(m=O(a^{-4})\) at fixed starting physical period and \(\int A_\theta\,d\theta=O(\beta_*a^{-4})\). The raw separated destination calibration is at least \(a^{8+o(1)}\) as in the previous note. Dividing the integrated derivative error by this **same endpoint calibration**, \(K=32\) gives
\[
 O\!\left(a^{\,B J(32)-16-o(1)}\right)=O(a^{\,5.81618-o(1)}),
 \qquad B=11/(3\pi^2).
\]
The higher face count here pays the bulk retune as well as both seam banks. The estimate concerns the replacement error of the actual connected response, not its absolute size. All factors and estimates precede the outer large-period limit.

## Positive character support at ordinary temporal seams

The single-face truncated factor \(e^{-\lambda}\sum_{m=0}^D\lambda^m(1+w_1)^m/m!\) has nonnegative SU(2) character coefficients and highest twice-spin at most D. Indeed each power of the normalized defining trace is a positive normalized character mixture by the [tensor multiplicity formula](2026-11-30-repeated-seam-words-singlet-subtraction.md), and the shift and outer Taylor coefficients are positive. As an ordinary temporal-face convolution this is positive semidefinite, of one-link rank at most \(\sum_{j=0}^D(j+1)^2\). On an ordinary lattice plane the tensor product and compression by the gauge projector preserve positivity and finite rank, as does multiplication by symmetric real slice weights on both sides. One can repeat such a truncation at every ordinary temporal face and keep a stationarily repeated positive transfer step; the changed face count is then of order \(a^{-4}\) for a fixed hypercubic period, still paid by the stronger cutoff. This does **not** give reflection positivity of the heterogeneous two-bank path, nor require it for the derivative bound. The finite rank still grows with cutoff and plane size.

The surviving finite-degree Wilson response includes both parities and interacting neutral loops. No bound on that response follows from suppressing its large-degree tail, and fixed-period UV control does not imply exponential decay in the later period limit.

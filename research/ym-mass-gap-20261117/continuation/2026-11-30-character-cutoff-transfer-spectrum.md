# Direct character cutoff controls the physical-scale ordinary Wilson transfer spectrum

**2026-11-30. SU(2), fixed physical spatial period. Research result only.**

The [polynomial truncation](2026-11-30-polynomial-wilson-response-path-control.md) pays for a localized heterogeneous path after separated calibration. There is a cheaper, different reduction for the ordinary stationary transfer spectrum: truncate just one temporal layer in the transfer kernel, and compare operator norms relative to the exact top eigenvalue. No marked-observable normalization or inverse full-volume partition function enters this estimate.

## Direct projection onto finitely many characters

For the half-trace \(h=\cos\theta\), \(\chi_j=U_j(h)\) is the SU(2) twice-spin \(j\) character. The [Bessel generating formula](https://dlmf.nist.gov/10.35) and [recurrences](https://dlmf.nist.gov/10.29) give
\[
 e^{\lambda h}=\sum_{j\ge0}c_j(\lambda)\chi_j,\qquad
 c_j=I_j-I_{j+2}=2(j+1)I_{j+1}/\lambda\ge0.
\]
At zero use \(c_0=1\) and all other coefficients zero. Define \(Q_D=\sum_{j\le D}c_j\chi_j\), \(D=\lfloor K\beta_*\rfloor\), \(0\le\lambda\le\beta_*\). For \(s>0\), positivity of the coefficients in the full bilateral generating series at \(e^s\) gives \(I_j(\lambda)\le e^{\beta_*\cosh s-sj}\). With \(|\chi_j|\le j+1\), summing the geometric tail at \(s=\operatorname{asinh}K\) gives
\[
 \sup_{\lambda,h}\left|Q_D/e^{\lambda h}-1\right|
 \le C_K(1+\beta_*)e^{-\beta_* L(K)},\quad
 L(K)=K\operatorname{asinh}K-\sqrt{1+K^2}-1.
\]
The same bound holds for the derivative of the ratio: use \(2I_j'=I_{j-1}+I_{j+1}\) for the omitted indices, and differentiate the dividing exponential, whose logarithmic derivative is bounded by one. There is no singularity as a face coupling goes to zero. In particular \(Q_D\) is pointwise positive for sufficiently large \(\beta_*\); separate from that assertion, its nonnegative character coefficients imply positive-semidefinite convolution.

## Operator comparison and its scope

Use the ordinary, real positive transfer kernel in temporal gauge, with the spatial action split equally on its two sides. Keep the spatial factors exact. In the kernel replace only each ordinary temporal-face factor by \(Q_D\); this gives the same approximating transfer step on every time layer. Relative pointwise error is at most \(\delta=O(a^{-3}\epsilon_D)\), where \(\epsilon_D=C_K(1+\beta_*)e^{-\beta_*L(K)}\), since a time layer has \(O(a^{-3})\) temporal faces at fixed spatial period. Gauge projection averages over transformations and preserves the kernel comparison; equivalently use the invariant subspace, which is closed under absolute value. The compressed truncated transfer \(T_D\) is positive semidefinite and finite rank: tensor the finite-rank link convolutions, multiply on both sides by the same spatial weight and compress by the gauge projector. Single-link rank is at most \(\sum_{j=0}^D(j+1)^2\).

Let \(T\) be the ordinary positive physical transfer, \(\Lambda=\|T\|\), \(\Lambda_D=\|T_D\|\), \(P=T/\Lambda\), and \(P_D=T_D/\Lambda_D\). Domination of real kernels yields
\[
 |\langle f,(T_D-T)g\rangle|\le\delta\langle |f|,T|g|\rangle
 \le\delta\Lambda\|f\|\|g\|.
\]
Consequently \(|\Lambda_D-\Lambda|\le\delta\Lambda\), and \(\|P_D-P\|\le2\delta\), by inserting \(T_D/\Lambda\). Both normalized operators are contractions. Telescoping gives \(\|P_D^n-P^n\|\le2n\delta\). At the existing Wilson tuning \(\beta_*\sim B\log(1/a)\), \(B=11/(3\pi^2)\), take \(K=8\) and \(n=\lfloor t/a\rfloor\) at fixed physical time:
\[
 \|P_D^n-P^n\|=O_t(a^{B L(8)-4-o(1)})
             =O_t(a^{0.88519-o(1)}).
\]
This is a within-mesh norm comparison on the same Hilbert space, not a construction of a limiting Hilbert space or a trace-norm estimate.

By min-max, the two ordered vacuum-normalized eigenvalue lists (padded by zeros as needed) differ by at most \(2\delta\) uniformly in the index. In each fixed bounded physical-energy window, the log \(E=-a^{-1}\log r\) on either list costs \(O(1/a)\): if one paired eigenvalue has \(E\le M\), it is at least \(e^{-aM}\), and the other is within \(2\delta=o(a)\). Thus bounded energies are paired with error \(O(a^{0.88519-o(1)})\). In particular a proposed order-\(a\) separation between the leading and second normalized eigenvalues, if established independently in the truncated transfer, carries over with \(o(a)\) loss, and conversely. The bound supplies no separation on its own and does not count levels within a window. No trace or growing-period estimate follows simply by raising the norm comparison to powers; the trace can see unbounded multiplicity. Spatial and temporal physical limits still need their own control.

## Separate calibrated path application

For the heterogeneous path of the preceding note, the product relative likelihood \(p=\prod_f Q_D/e^{\lambda_f h_f}\) need not be a thinning probability. Nevertheless \(|p-1|=O(m\epsilon_D)\) and \(|p'|=O(A_\theta\epsilon_D)\) for \(m\epsilon_D=o(1)\). Normalized covariance differentiation gives absolute derivative error \(O((m+1)A_\theta\epsilon_D\|Y\|_\infty)\). With the previous \(m=O(a^{-4})\), integrated variation \(O(\beta_*a^{-4})\) and raw calibration \(a^{8+o(1)}\), this gives \(O(a^{B L(K)-16-o(1)})\). At \(K=22\) the exponent is \(6.38012\); the one-link rank asymptotic ratio versus the degree-\(32\) Taylor cutoff is \((22/32)^3\approx0.325\). For a signed integral only, compare its endpoints instead; the exponent is \(B L(K)-12-o(1)\), positive already at \(K=16\). Neither path estimate implies reflection positivity for a heterogeneous seam.

## Checks and next question

I checked the coefficient representation against 41 half-trace samples at each of six strengths, including \(\lambda=0\), using 80 decimal digits, and checked operator domination and seven-step telescoping in 100 seeded positive-matrix fixtures. Naive double-precision character summation lost even relative order-one accuracy in the large-strength negative-half-trace tail; stable/certified arithmetic is required for numerical use. The analytical estimates do not rely on these fixtures.

The meaningful next test is an actual Wilson bound on the separation or collective low-energy weight in the retained transfer. Finite dimension, positivity and small cutoff error give no such bound. This is not an infrared estimate, a mass-gap result, or a priority claim.

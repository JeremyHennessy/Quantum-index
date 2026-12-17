# Extensive checkerboard resampling does not erase a signed neutral channel

Track A C, scoped negative control. Base f743dba533f5ee8b19de05961070522e5d378451. Use an exact, gauge-invariant Maxwell subsector with the same checkerboard line geometry as the [compact Wilson elimination](2026-12-17-wilson-ambient-transverse-mixed-hessian.md). Both conditional line precisions are uniformly massive on the lattice. Nevertheless the *complete alternating heat-bath sweep* has arbitrarily slow retained modes, and the signed pair-even plaquette predictor has positive sweep covariance asymptotic to 4/[9(2pi)^3] times m^-3. This falsifies the proposed implication from good conditional line contractions to exponential relaxation of this retained quadratic channel. The sweep index is deliberately not a physical time nor a physical transfer energy.

## 1. Gauge-invariant sector and the actual staggered update

Take Maxwell on a finite periodic 1-axis and an unrestricted three-dimensional spatial lattice in axes 2,3,4. Take the normalized zero 1-momentum of the direction-1 potential: in periodic lattice Fourier it is unchanged by gauge increments d_1 phi, since their sum over axis 1 is zero. Its spatial differences are exactly the same normalized zero-mode components of the curls F_1j, up to sign. This scalar polarization decouples at quadratic order from the other potential components, since at k_1=0 the mixed entries of d* d involving direction 1 vanish. With the common constant removed (or directly in the infinite three-dimensional Green field, where the pole is integrable), it is a centered Gaussian field with action (1/2) sum_{x,j=2,3,4} (A_(x+e_j)-A_x)^2. This gives one valid gauge-invariant Gaussian comparator without conditioning on gauge-dependent potential coordinates. The construction is a polarization of the Maxwell theory, not a replacement for the complete stress trace.

Color the 3,4 transverse coordinates by parity. Coordinates of a fixed parity interact among themselves only along direction-2 lines. Take exact Gaussian heat-bath updates of the full even block X given the odd block Y, followed by the full odd block given X, and repeat. The prior literature already treats checkerboard free-field updates and their critical slowdown: see [Horváth and Kennedy, Local Hybrid Monte Carlo for free field theory](https://arxiv.org/pdf/hep-lat/9311017#page=2). We use the literal infinite wrapping-line block, and compute the full signed marked covariance not supplied by that standard warning.

Plane waves on the two parity sublattices give the precision matrix
    [[a,-b],[-b,a]], a=6-2 cos k2, b=2(cos k3+cos k4).
These symbols can be represented on the full cube with identified k and k+(0,pi,pi); the sign of b flips under the identification. Conditional line precision a is at least 4 at every wavevector. The exact even mean operator has multiplier b/a with independent conditional noise precision a, and the odd update has the converse coefficient. Hence the retained marginal has precision D=a-b²/a and the stationary odd-to-odd sweep transition eigenvalue is r=(b/a)². Each stationary odd covariance at sweep lag m has multiplier r^m / D. This can alternatively be checked directly: innovation variance is 1/a+b²/a³, and adding this to r²/D gives 1/D. There is no factor of two in the two-half-step lag definition: m counts complete even-then-odd sweeps.

Near either identified infrared point, D=2|k|²+O(|k|⁴) and r=1-|k|²/2+O(|k|⁴), with k measured locally from that point. Thus both update kernels can have massive in-line conditionals while their composition has arbitrarily slow odd modes. For a fixed physical wavevector and mesh a_mesh this auxiliary relaxation uses order a_mesh^-2 sweeps. This is not a slowing rate for the quantum dynamics.

## 2. The paired signed predictor does not project these modes away

At a fixed even anchor consider the signed quadratic native transverse mark in this polarization
    M = (1/2) sum_{nu=3,4; eps=±} a_nu (X-Y_(eps e_nu))²,
    a_3=1, a_4=-1.
This is the difference of sums of squared gauge-invariant transverse curls in the chosen polarization. Let Z_(nu,eps)=E[X|Y]-Y_(eps e_nu). Since the Gaussian innovation variance of X is independent of Y and appears equally in every face, the exact retained mean Q=E[M|Y] is (1/2) sum a_nu Z_(nu,eps)², with no residual contact term or unsigned substitution. Its filters in odd Fourier coordinates are f_(nu,eps)=b/a-e^(i eps k_nu). They change sign under the checkerboard identification, so their covariance products are periodic on it. At 0,
    f_(nu,eps)=-i eps k_nu + O(|k|²);
at the second infrared point the overall sign reverses but products are unchanged.

Let T_(nu,eps;mu,eta)(m) be the cross-time covariance of these two linear filters. The exact integral on the full cube with uniform measure dk/(2pi)^3 is that of f_(nu,eps) conjugate(f_(mu,eta)) r^m / D. Equivalently one can use the reduced checkerboard cube with its probability normalization; there is no independent doubling of modes. The complement of fixed neighborhoods of the two infrared points is exponentially small since r<1 there. Near them, scale k by m^-1/2; the ratios f conjugate(f)/D are uniformly bounded, and r^m is bounded by a Gaussian in the scaled variable. Dominated convergence then gives
    m^(3/2) T_(nu,eps;mu,eta)(m)
      -> eps eta 1_{nu=mu} / [3(2pi)^(3/2)].
The two identical infrared neighborhoods supply two contributions of 1/2 from the Schur precision; the diagonal angular average of k_nu²/|k|² is 1/3, and the mixed average is zero. This establishes a signed-source statement not implied merely by exhibiting slow auxiliary linear eigenvalues.

Wick's formula gives Cov(Q(Y_m),Q(Y_0))=(1/2) sum a_nu a_mu T². The two matching-axis groups each contain four sign combinations with the same leading square, while the mismatched groups have zero leading coefficient. Consequently
    lim_(m->infty) m³ Cov(Q(Y_m),Q(Y_0)) = 4/[9(2pi)^3] > 0.
The thermal scalar cancellation is exact, yet the pair-even quadratic mark still transmits. No covariance of full four-dimensional Yang–Mills has been assigned this rate.

## 3. Consequence and next pivot

This is an extensive staggered resampling countertest, not the earlier [two-free-link axial static Maxwell tail](2026-12-17-maxwell-signed-staple-neutral-tail.md): it computes the exact Schur marginal, the complete alternating update dynamics and its projected signed quadratic covariance. It also supplies a counterexample to any proposed bound that relies only on the two massive conditional block precisions together with local signed projector error. The retained collective field is the missing input. The result neither rules out an interaction-specific Yang–Mills contraction nor warrants treating its update eigenvalues as physical energies. Do not optimize more generic sweeps; test magnetic source/energy comparisons or a condition that genuinely excludes this exact massless field. The complete physical normalized trace, inverse-5/2 moment and mass gap remain open.

[Independent Fourier fixture](verify-maxwell-checkerboard-signed-sweep.mjs) checks 1,404,928 modes for exact Schur and stationarity relations to numerical precision, and computes the Wick scaling over five sweep counts. At m=512, m³ times covariance is 0.0017900, versus the analytic limit 0.00179175. The numerical calculation is a finite quadrature check, not a proof of the asymptotic or a Wilson measurement.

# Synchronized local stress dilation separates the missing trace moment from null and spin-2 contamination

December 2, 2026 UTC. This uses the **actual** stress tensor and trace of the assessed ordered Wilson construction. It removes the null counterexample to the earlier readily measured full energy-charge rate and gives a scalar-exact test with two local insertions. No interacting upper for these tests is obtained.

## Fixed local tests, then vary their physical scale

Let a be a real nonnegative smooth nonzero unit-mass time profile compactly supported in [delta,D] with delta>0, and g a real nonzero smooth compact spatial profile with integral zero. In physical units use a_R(t)=R^(-1)a(t/R) and g_R(x)=g(x/R). Put

    T_R = T_00(a_R g_R),    Theta_R = Theta(a_R g_R),

with the actual named, normalized native labels and Wick convention of the [localized energy-charge test](2026-12-01-large-local-energy-charge-trace-test.md). Both labels have even time-reflection parity. In each phase and its positive mixture the spatial zero mass removes every constant one-point contribution. For a finite page one may enforce the discrete zero mass by subtracting an auxiliary fixed smooth bump with the exact discrete integrating factor at that R; this coefficient converges to the stated continuum value. The time smears remain at positive clearance, and all fixed R tests are covered by the separated n-point limit. Use fixed R with the prescribed mesh then selected-volume limits **before** any summation, time dilation comparison, or R→infinity. In particular no finite lattice continuum spin decomposition or finite mixed covariance sign is assumed.

## The full conserved tensor at null and massive momenta

Use signature (+---) and the scalar massive shell measure d³k/(2E), E=sqrt(|k|²+s), suppressing the common Fourier prefactor. At a massive rest momentum the stress tensor's conservation gives T_0b=0 as an amplitude. The spatial symmetric block under rotations splits into its scalar trace and its traceless spin-2 part. Let sigma_2 be the positive squared-mass measure multiplying the traceless projector (delta_ik delta_jl+delta_il delta_jk)/2−delta_ij delta_kl/3 there, and sigma the actual scalar trace measure. The two sectors have no cross term: the rest rotations make the spectral matrix equivariant. Boosting T_00 from rest contracts the spatial block with k_i k_j/s. Consequently the massive T_00 two-point weight is |k|⁴ times

    nu_M(ds) = (1/9)s^(-2) sigma(ds) + (2/3)s^(-2) sigma_2(ds),

since the scalar normalized spatial trace projection gives 1/9 and the traceless projector gives 2/3 in the k direction. This is standard massive tensor spectral algebra (see [Karateev, §3](https://arxiv.org/abs/2012.08538)); the labels and underlying phase measure are those of the actual [stress Ward result](2026-11-30-trace-ward-inverse-mass-moment.md). In particular nu_M is finite on (0,1] by integrating the actual positive T_00 measure on a fixed boosted spatial annulus, as that test includes both nonnegative sectors.

For completeness, the **full** nonzero null orbit has a constrained form even though its trace orbit is absent. The positive tensor spectral matrix on a representative frame has an image carrying a finite-dimensional positive-definite invariant inner product of the null little group. To see this from covariance by congruence, realize the matrix as D D* on its image with D injective from a space of its positive rank, then use D to transfer the positive metric. Every ambient null rotation acts unipotently in the finite tensor representation; on this unitary image it must act as identity. Conservation restricts this image to the symmetric square of span(p,e_1,e_2) in a null frame. Under e_i→e_i+c_i p, invariance for arbitrary c first kills the transverse–transverse block (from the new p e_i terms) and then the transverse–p block (from the new p p terms). Only p⊗p remains. The null T_00 law therefore has weight c_null |k|⁴ times the massless scalar shell, with c_null>=0. The off-origin Lorentz orbit argument can be justified by transport and disintegration as for the massive Ward comparison; the coefficient is independent of momentum within the nonzero null orbit. Possible phase means at the origin are separate and already removed. No statement about the absence of all massless excitations is made.

## Two exact local spectral filters

Let A(z)=int a(t) exp(−tz) dt. For y>=0 set

    Psi(y)=int |q|⁴ |g_hat(q)|² |A(sqrt(|q|²+y²))|²
                                      d³q / (2 sqrt(|q|²+y²)).

The full locally measurable reflected U_R=E[T_R theta T_R] satisfies

    U_R = int Psi(R sqrt(s)) nu_M(ds) + c_null Psi(0).

Indeed g_hat_R(k)=R³ g_hat(R k), and changing variables to q=Rk exactly cancels the overall R factors from shell measure, |k|⁴ and the two spatial weights. Synchronizing the time dilation is essential to the exact R-independent null term. Psi is finite at zero, strictly decreasing for positive argument because a is nonnegative and supported at positive times, and exponentially small at large y. Therefore

    D_R=U_R−U_(2R)=int [Psi(R sqrt(s))−Psi(2R sqrt(s))] nu_M(ds) >=0.

This removes **all** of the nonzero null contribution, not merely the example in which a free scalar improvement created a null floor.

There is also a scalar-exact local test. The actual Ward cross-density of T_00 against the trace on a massive shell is −|k|²/(3s), so the ordered mixed number X_R=−E[T_R theta Theta_R] is nonnegative and equals

    X_R = int Phi(R sqrt(s)) lambda(ds),   lambda(ds)=s^(-2) sigma(ds),
    Phi(y)=y² int |q|² |g_hat(q)|² |A(sqrt(|q|²+y²))|²
                                      d³q / (6 sqrt(|q|²+y²)).

The shell scaling has the extra factor R²s=y². The mixed test excludes spin-2 and null contributions by the actual trace leg, not an abstract spectral projector or a subtraction of two large spin-2 numbers. It is a cross correlation with a sign from the continuum Ward structure, not a claim about sign of a cross term before taking the limits. Phi is positive for y>0, O(y²) near zero, exponentially small at infinity up to a polynomial, and bounded below on every compact positive y interval.

## Exactly the weighted budget the stronger result still needs

For D_R the substitution y=R sqrt(s) in the positive integral over R>=R0 gives s^(-1/2) times a positive integral of Psi(y)−Psi(2y) from R0 sqrt(s) to infinity. The latter tends to (1/2)int_0^infinity Psi(y)dy at zero and has exponential large-mass decay. For X_R the same substitution gives a positive integral of Phi with the same conclusions. Temperedness handles the large-mass side at any fixed R0>0. Thus

    int_(R0)^infinity D_R dR < infinity iff int_(0,1] s^(-1/2) nu_M(ds)<infinity,
    int_(R0)^infinity X_R dR < infinity iff int_(0,1] s^(-5/2) sigma(ds)<infinity.

The full D test is sufficient for the trace, still not necessary if the massive spin-2 tail is worse. Its null limitation from the earlier fixed-duration charge test no longer applies. For the scalar-exact test, the dyadic sum sum_(j>=j0) 2^j X_(2^j) has the same finiteness criterion: for every small s at least one R sqrt(s) is in [1,2], and summing y Phi(y) on the smaller and larger dyadic tails is uniformly bounded using its small-y power and exponential side. In contrast the sum without the factor 2^j is already finite by the actual finite Ward lambda measure. The shell lower bound X_R>=c lambda([R^(-2),4R^(-2)]) demonstrates directly which mass band each measurable test must control.

For the ordinary free massless scalar with linear conserved improvement in the earlier charge counterexample, its one-particle null stress is removed exactly by D_R. Its canonical two-particle contributions have finite inverse half-moments: at rest their quadratic derivative matrix elements are O(s), and the massless two-particle invariant phase space is constant in four dimensions. This free comparator passes without implying any gap. Conversely the prior logarithmically improved gapless control with lambda(ds)=ds/[s(1+log(1/s))²] on (0,1] gives X_R of order (log R)^(-2), not integrable in R. To see that, change variables to y, use the fixed unit band for a lower, bound the range y<=sqrt(R) by the integrable Phi(y)/y times the logarithmic factor, and bound the rest exponentially by finiteness of lambda. Thus the exact new test still requires an actual Wilson-specific estimate stronger than Ward; it does not turn the r⁵ budget into r⁶, suppress hidden states in other channels, or bypass coherent/neutral and relative cutoff obstructions.

Independent internal check of tensor little group and spectral powers; [308 synchronized shell and spin-projector checks](2026-12-02-verify-synchronized-stress-kernels.mjs). Not a formal proof replay, novelty claim or computed mass gap.

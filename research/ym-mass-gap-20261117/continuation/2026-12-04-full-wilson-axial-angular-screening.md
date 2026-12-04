# Frozen Wilson axial geometry: symmetric quadratic ambiguity and uniform angular screening

December 4, 2026 UTC • Track A C/D1 • base `8a7b06ded7be61ed44051744a9b3d52dc381a4b5`. The [staple-orbit result](2026-12-04-full-wilson-staple-orbit-score.md) left open whether an intact symmetric nonlinear mark carries a hidden angular correlation. This note gives a genuine separate-time control: its angular part can change even at identical conditional path law and identical one-slot score laws; nevertheless that angular component is uniformly exponentially screened in this geometry, even at full Wilson coupling. The result is conditional on the specified frozen exteriors, not on their typicality.

## 1. Identical conditional law, different separated symmetric scores

Take the same actual periodic SU(2) Wilson trajectory geometry, with fixed identity temporal connectors. At time t realize the four retained staple targets by the four distinct neighboring parallel links as (A_t,A_t*,1,1) with A_t=cos(u)+sin(u)n_t a unit quaternion and n_t an arbitrary unit imaginary axis. These choices leave the sum h·1 with h=2+2 cos(u). Thus the entire conditional trajectory law (relative to product Haar probability) is
```
    proportional to exp[β Σ_t (h x_t + X_t·X_(t+1))],
    x_t=Re X_t, r_t=|Im X_t|, U_t=Im X_t/r_t .
```
Only the exact original action on the selected trajectory is integrated; no crossing term is deleted. With Q_t=Σ_i (1−W_ti)² over the four oriented normalized real traces and k=2 sin²(u), direct expansion gives
```
    Q_t = 4−2h x_t+(2+2 cos²(u))x_t²+k r_t²/3
                  +k r_t² Y_(n_t)(U_t),
    Y_n(v)=(n·v)²−1/3 .
```
Both the conditional trajectory law and every single-time Q law are unchanged by varying the schedules n_t. The latter follows from the common global angular rotation symmetry. Given the entire real-part trajectory, the unit directions U_t form an S² ring with bonds K_J(v,w) proportional to exp(J v·w), J_t=β r_t r_(t+1), normalized so the constant eigenvalue is one. The radial law after conditioning/integration is still the true axial trajectory radial law. By rotational invariance the conditional mean of every Y_n is zero, so all mixed radial-angular covariance terms vanish.

For distinct positions t,s, let L,R be the corresponding products of angular transfer kernels on the two arcs. They are simultaneously diagonal on spherical harmonic degrees and positive semidefinite; for J>0 each harmonic eigenvalue is positive. This follows from the positive tensor-power expansion of the exponential and the nonzero degree-matched tensor coefficient, or the usual Legendre integral. Thus for a common axis n the angular expectation D=Tr(M_Y L M_Y R)/Tr(LR) is a positive sum of squared matrix entries with a strictly positive degree-zero/degree-two contribution almost surely. Degree-two rotation covariance on both axes gives D P₂(n_t·n_s), P₂(z)=(3z²−1)/2. Hence the difference between aligned and perpendicular schedules in the connected covariance of Q at t,s is exactly (3/2) k² E[r_t² r_s² D]>0 if sin(u)≠0. The unconditional radial contribution in this **conditional Wilson trajectory law** is the same for the two exterior schedules. The quadrupole cannot be reconstructed from the staple sum or one-slot laws.

A separate one-slot control replaces (A,A*,1,1) by (B,B*,B,B*) on the same axis with Re B=(1+cos(u))/2. The full selected conditional trajectory law again matches; the exact difference in Q is (1−cos(u))²(x_t²−(Im X_t·n)²). The pinning bound below gives a limiting mean bracket of 1+O(β⁻¹), uniformly in the circle length. At fixed nonzero u√β this one-slot difference is Θ(β⁻²) for sufficiently large β. This control does not have matching one-slot Q distributions and is separate from the first.

## 2. Uniform pinning and a paid rare-arc cost

Allow arbitrary deterministic fields h_t in [13/4,4] along the common real direction e. Given the neighboring trajectory variables, the one-link Haar tilt field is H_t=h_t e+X_(t−1)+X_(t+1) with |H_t|≥h_t−2. Its fluctuation about Hhat_t=H_t/|H_t| satisfies ||X_t−Hhat_t||_p≤C_p β⁻¹/² for each fixed finite p, uniformly even conditional on the neighbors. Indeed y=1−X_t·Hhat_t has density proportional to exp(−β|H_t| y) sqrt(y(2−y)) on [0,2]. Integrating y≤1/(β|H_t|) provides a normalization lower bound c(β|H_t|)^(-3/2); the numerator's corresponding bound follows from the ordinary Laplace integral. Use |X_t−Hhat_t|²=2y.

Also, exactly,
```
 |H_t−(h_t+2)e|² = (|H_t|−h_t−2)² + |H_t|(h_t+2)|Hhat_t−e|².
```
The left side is the square norm of the sum of the two neighboring deviations. For D_p=max_t ||X_t−e||_p, the triangle inequality gives D_p≤C_p β⁻¹/²+2D_p/sqrt((13/4)²−4). The factor is <1, so ||r_t||_p≤||X_t−e||_p≤C'_p β⁻¹/². This estimate makes no independence assumption about the original axial ring.

More decisively, on an initial page h_t≥7/2 any real nonnegative tilt exp(v β Σ_(t in A)|X_t−e|²), v≤1/8, simply lowers h_t by 2v at the selected times and contributes a constant. All the tilted pages stay in the preceding range. Differentiating the log true normalizer of this normalized tilt gives β E_v Σ_(t in A)|X_t−e|² ≤ C|A|. Integration gives
```
 E exp(v β Σ_(t in A)|X_t−e|²) ≤ exp(C v |A|).
```
For a simple temporal arc of m edges, Σ_arc J_t≤β Σ_(m+1 vertices)|X_t−e|², by 2 r_t r_(t+1)≤r_t²+r_(t+1)². Thus the chance that more than half of the arc couplings exceed a sufficiently large constant M is ≤exp(−c m) by this exact positive tilt and Markov's inequality. Apply the test to both circular arcs; if d is the shorter length, the combined bad probability is ≤2 exp(−c d), uniformly in β and in the period.

## 3. Bound the original separated angular response

The normalized angular kernel has degree-l eigenvalue λ_l(J)=I_(l+1/2)(J)/I_(1/2)(J), for example by Legendre Rodrigues integration. From the [Bessel recurrences](https://dlmf.nist.gov/10.29), the ratio r_ν=I_(ν+1)/I_ν obeys r_ν'=1−(2ν+1)r_ν/J−r_ν². Its positive instantaneous root is exp(−asinh((ν+1/2)/J)), strictly increasing, and the true ratio starts strictly below it at zero (the small-J leading slopes are 1/(2ν+2) and 1/(2ν+1)). A first crossing would have r_ν'=0 and positive root derivative, which is impossible. Multiplying ratios gives λ_l(J)≤exp(−κ l) for J≤M with κ=asinh(1/M); all other bonds have λ_l≤1. The zero-argument case is the probability-Haar projection.

On good radii both arc kernels satisfy eigenvalue bounds exp(−κ l m/2) on arcs of respective lengths m. The matrix entry of Y between harmonic degrees l,l' vanishes if l+l'<2, by harmonic orthogonality and the pure rank-two identity for Y. In the positive square sum for D, use half of each exponential to extract exp(−κ d/2). The remaining longer arc can be majorized by the positive diagonal trace-class operator with eigenvalue exp(−κ l max(m)/4); its trace Σ_l (2l+1)exp(−κ l max(m)/4) is bounded by a universal constant for the fixed choice of M and max(m)≥1. The other envelope is a contraction, the two multiplications by Y are bounded, and the denominator is at least one from the constant harmonic. Thus D≤C exp(−c d) on good radii. On bad radii use D≤||Y||∞² and the higher radial moments with Hölder to obtain E[r_t²r_s² 1_bad]≤C β⁻² exp(−c' d). Including k² for |u|≤c₀/√β proves the uniform bound
```
 |Cov(Q_t,Q_s) attributable to the traceless angular term|
           ≤ C β⁻⁴ exp(−c' d)
```
throughout this frozen geometry. The same bound up to a factor two holds for the difference between any two time-dependent axis schedules at the same u. Neither shared radial covariance nor covariance between conditional exterior means is included. The angular effect is nonzero on the lattice but vanishes for fixed physical time separation under any polynomial normalization in the inverse mesh, since d grows as a⁻¹. This rules out a long-range signal **from this specific conditional axis mechanism**; it is not a result for arbitrary Wilson exteriors, nor an identification of a term in the full normalized stress trace.

Independent internal review verified the harmonic sum, both arcs, pinning, and the exceptional probability with the thermal prefactor retained. [Executable exact fixture](verify-full-wilson-axial-angular-screening.mjs) checks 13,770 quadratic coefficient, degree-two angular factor, and periodic arc bookkeeping assertions; not a Wilson simulation or peer review. The next source-relevant question is whether the actual Wilson exterior admits a weighted analogue of the axial tilt, or instead carries an orbit-common/low-energy mode the method cannot pay. No manuscript change or inverse-spectrum conclusion.

# Untwisted transverse zero modes survive in sign-even mixed-curvature probes

December 4, 2026 UTC. Track A, C/D1. Base `77fc908b95dd05de6d467dd7927d3ae79611c19c`. This gives a source-selective falsification of the idea that the [hard-parity sign reduction](2026-12-04-wilson-hard-parity-quotient.md) can reproduce the kinematic removal of zero modes by a twist. It combines an exact deterministic family of original Wilson configurations with a quantitative free Maxwell comparator. It is not a physical masslessness result for the interacting Gibbs measure.

## An exact sign-even compact Wilson family

Use untwisted periodic base and transverse lattice coordinates (x_0,x_1;y_2,y_3), with M transverse sites. Set U_0=U_1=1 and
```
U_alpha(x,y)=exp(i theta_alpha(x) sigma_3),  alpha=2,3,
```
for arbitrary real periodic angle fields on the base, constant over the transverse sites. Every pure-base plaquette is identity, hence this family has even preferred parity in every section. Every pure-transverse plaquette is identity as well, since the two compact links commute and are independent of y. The mixed face of orientation i,alpha has half-trace cos(theta_alpha(x+e_i)−theta_alpha(x)). Common center signs of base-link blocks cancel exactly in every mixed face, on and off this family. The original action on the family is
```
beta M sum_(x,i,alpha) [1−cos(Delta_i theta_alpha(x))].
```
Thus no mass term for the angles is created by the hard parity restriction in this sector. The exact finite-dimensional action Hessian at constant angles in this restricted family is beta M times the ordinary base difference form, with constant zero directions and small nonconstant momenta. The constant angles affect winding holonomies but the following local probe is blind to a strictly constant angle.

Let the mesh be a and take theta_alpha=a phi_alpha sampled from a fixed smooth periodic function of the physical base coordinates. Then the exact sign-even local source `2 a^(-4) sum_(i,alpha)(1−Re U_i,alpha)` tends to `sum_(i,alpha)(partial_i phi_alpha)^2` on this family. It has a nonzero response to a nonconstant long-wavelength commuting field, not just to a winding marker. This is an evaluation on specified configurations, not a bound on their Gibbs weight, nor an estimate of any interacting physical excitation energy.

## Actual zero mode in the free comparator

Take the unmodified free noncompact Maxwell law on infinite base R² and a fixed rectangular transverse torus of physical area A, and optionally d_c independent copies of its colorless curvature (d_c=3 gives the linearized color count). Write i,j=0,1 for base indices, alpha,gamma=2,3 for transverse indices, and r=|x|>0. The zero transverse momentum component of A_alpha is a massless two-dimensional scalar up to its irrelevant additive constant; its gauge-invariant derivatives exist as Gaussian distributions. The normalized transverse mean of the covariance of each scalar is the Green function `−log(r)/(2 pi A)`, up to an additive constant. Hence for each copy and separated points,
```
< F_i,alpha(x) F_j,gamma(0) >_0
 = delta_alpha,gamma (delta_ij−2 x_i x_j/r²)/(2 pi A r²).
```
In contrast, F_23 vanishes at zero transverse momentum, and the zero transverse mode of F_01 has only a contact two-point term: in the base Fourier variables its multiplier is (k_0²+k_1²)/|k|²=1. It does not contribute at separated base points. In the full Maxwell gauge covariance the gradient gauge term cancels between the two linear exterior derivatives, so this calculation is of curvature, not of a gauge-dependent longitudinal observable.

Let E_mix be the transverse **average of the local Wick squares** of the four mixed components, summed over independent colors. Wick squares here are used only in disjoint-point correlation distributions, or after smearing; the raw product at coincidence is not assigned a finite value. Orthogonality of transverse momenta in this averaged quadratic source leaves pairs q,−q. Thus there are no zero-plus-nonzero pairs. At q=0 the base derivative matrix is a reflection with Frobenius norm squared 2. Wick's rule, two transverse polarizations and d_c colors give
```
Cov(E_mix(x),E_mix(0))_0 = 2 d_c/(pi² A² r⁴).
```
For q≠0 the two-dimensional Green kernel has mass |q|. For example its normal-time Fourier form uses exp(−t sqrt(k_1²+|q|²))/(2 sqrt(k_1²+|q|²)) for t>0; the finite derivatives of the covariances do not lower that support (contact terms at t=0 excluded). Each opposite pair has threshold at least 2 q_min, where q_min>0 is the shortest nonzero reciprocal-torus wavevector. Away from contact the nonzero modes give an exponential remainder: each massive Yukawa Green kernel and its fixed derivatives cost polynomial factors in |q| and r times exp(−|q|r); the sum of their squares over the discrete two-dimensional q grid is bounded by an exponential at rate 2 q_min up to polynomial factors for r bounded away from zero. No interacting estimate is used here.

Integrating over the base spatial coordinate at positive Euclidean time t gives for the zero branch
```
C_0(t) = d_c/(pi A² t³)
       = integral_0^infinity exp(−t omega) [d_c omega²/(2 pi A²)] d omega .
```
So there is a bona fide positive quadratic spectral response down to zero frequency for this particular scalar. The result is a textbook free field worked out on the same untwisted compact geometry; it is neither the full four-dimensional infinite-volume Maxwell scaling law nor a result for the interacting trace. The normalization in A and the fixed compact lengths must be retained.

## A source cancellation test rather than just a soft-mode count

For a diagonal mixed quadratic probe with per-color coefficients c_(0,alpha), c_(1,alpha) multiplying the same Wick squares before averaging, the exact q=0 zero-base-spatial-momentum result is
```
C_(0,c)(t) = d_c/(8 pi A² t³) sum_alpha (c_(0,alpha)+c_(1,alpha))².
```
To see this, the squared diagonal derivative numerator is (x_1²−t²)² and the off-diagonal one is 4 t² x_1², both over (t²+x_1²)^4. They have the same base spatial integral pi/(4t³) before the common covariance factor. Wick's factor 2 yields the expression. Thus choosing opposite time and spatial coefficients cancels this branch at zero base momentum, while the mixed energy with equal positive coefficients retains it. An existence-of-modes claim does not suffice without the actual source pairing; conversely the cancellation in the opposite-coefficient comparator cannot be assumed for a signed, physically normalized Wilson stress trace with unknown effective coefficients.

## Consequence and scope

[Misumi v1 §II.1 and §V.1](https://arxiv.org/html/2612.00849v1#S2.SS1) uses a nontrivial transverse flux and a shifted compact adjoint spectrum. That is a different boundary problem. The allowed even sector here still contains the exact commuting Wilson family above, and its mixed-curvature source admits a free untwisted benchmark with explicit low-frequency weight. Neither hard parity nor removing a common center-sign error can be treated as supplying the compact infrared threshold of the twisted construction. On the other hand the comparator does not prove that these states carry analogous weight after interacting neutral fluctuations, after matching the complete project trace, or after the prescribed volume limit. The next primary question is whether the complete normalized Wilson source couples to these continuous channels, and how magnetic dynamics modifies such an overlap. We have used a known free comparator and do not claim originality or mass-gap closure.

Independent internal review checked the original Wilson geometry, zero-mode covariance constant, threshold selection and spectral normalization. [Fixture](verify-untwisted-mixed-curvature-zero-mode.mjs) checks 1,088 exact derivative tensors, 361 exact coefficient cases (using the analytic beta integrals), and 23,716 exact periodic Cartan mixed-face products. These fixtures support but do not replace the calculation.

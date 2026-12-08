# The first near-critical wave is louder in the signed trace than in total action

December 8 UTC · Track A C/D1. The preceding [paired action-drop calculation](2026-12-08-wilson-paired-onset-action-drop.md) found a drop of order d_N² at the first instability. For that same compact smooth family the [actual pinned scalar representative](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) has a signed harmonic response of order **d_N**, after explicitly factoring out its exact terminal multiplier. This is a deterministic native-source calibration, not a stochastic source-overlap claim.

## Use the literal native scalar, not a bare energy substitution on rough fields

Write a=1/N. On the admitted nonwrapping pages the pinned trace value is Θ_x=α+a^(-4)b Ψ_x with the fixed stencil Ψ and real nonzero b. Let L_x=c₀ Σ_(μ<ν)(1−Re U_(μν)(x)), with the fixed positive normalization c₀ matching its curvature symbol to the scalar reference invariant. The prior coherent calibration proves the quadratic jet of Ψ−L vanishes on two constant-curvature arguments; one nonconstant/high-pass leg is required on the fixed stencil. Its exact use here is restricted to the family of smooth connections
```
A₁(z,x)=(κ+z cos(2πx₃)) I,     A₂(z,x)=(κ−z cos(2πx₃)) J,
A₃=A₄=0.
```
The specified link exponentials are literally its edge transports because the coefficients are constant along their own link directions. On each fixed stencil use the radial gauge based at its anchor. Its link logs are O(a²), its face curls are a² times the anchor curvature plus O(a³), with these estimates uniform **in C²(z)** on bounded κ,z intervals. To see the derivative uniformity, radial parallel transport is the solution of a finite-path linear unitary ODE with smooth bounded parameter derivatives; rescale its path to the fixed reference stencil, Taylor expand at the anchor, and differentiate up to twice in z. In radial gauge the connection at the anchor is zero and its first spatial coefficient is determined by F(z,x); each parameter derivative satisfies the same spatial Taylor estimate. Compact log Taylor expansion is uniform near identity. The quadratic difference therefore has C²(z) size O(a⁵), while the analytic link-log remainder is O(a⁶) with two z derivatives (each log factor and derivative is O(a²)). Subtract the z-independent flat constant. This is the earlier high-pass calibration with the parameter derivatives retained, not a claim about rough Wilson fields.

For J_x=Ψ_x or L_x define the even centered response
```
Δ_e J_x(z) = [J_x(U(z))+J_x(U(−z))]/2−J_x(U(0)).
```
The calibrated difference a^(-4) Δ_e(Ψ−L) is **O(a z²)** uniformly, by the C² estimate and symmetric Taylor remainder. No exact finite-cutoff parity of Ψ is needed. In particular the bound survives when z² is much smaller than a; a merely uniform O(a) error would not.

## A zero-total-mass measurement resolves the cancellation

Use the physical signed weight w(x)=cos(4πx₃). Its lattice mean is zero and its total absolute mass under a⁴Σ_x is bounded by one. For the exact plaquette L, after dividing by c₀, its leading unsmeared response in the a^(-4) convention is
```
z²[(∂₃f)²−4κ² f²] + 2z⁴ f⁴,     f=cos(2πx₃),
```
with uniform error O(a z²) for bounded κ,z, including the forward-plaquette placement. This follows from the exact compact price at each basepoint in the previous report and the ordinary smooth discrete derivative. The signed average multiplies the f² part by 1/4, the sin² part by −1/4 and the f⁴ part by 1/4; the finite uniform lattice averages are exact for N≥7 (no alias up to the sixth harmonic). Consequently for the **pinned trace**,
```
a⁴ Σ_x w(x) Δ_e Θ_x(z)
   = c₀ b [ −(κ²+π²) z² + z⁴/2 + O(a z²) ].
```
In contrast the spatially constant weight has quadratic coefficient −d_N/2 exactly for the ordinary action, which approaches zero near κ=π. The cancellation that makes the total drop weak does not make the signed trace mark weak. At the predeclared minimizing amplitude z²=d_N/3, for d_N>0 and bounded κ near π, the signed coefficient divided by c₀ b is −(κ²+π²)d_N/3+O(d_N²+a d_N). In particular it is asymptotic to −(2π²/3)d_N in the joint near-onset limit, whereas the maximum one-wave total drop is d_N²/12+O(a²d_N²). No lower bound on b was introduced; the comparison is for the fixed scalar normalization or after explicitly displaying b, not a nonzero continuum expectation. Small-volume gauge modes themselves are classical (see [van Baal](https://arxiv.org/abs/hep-ph/0008206)).

## What remains unpaid

This is a coherence/signed-source mismatch in compact deterministic configurations. The signed weight is not a local exterior score, and the formula does not replace the full reflected trace pairing or provide a lower bound on its physical spectral weight. In particular one cannot use the earlier tight-profile probability bound to infer transmission in the rough exterior. The free Maxwell comparison also has nonconstant squared-curvature harmonics; it does not have the non-Abelian quadratic action cancellation at this onset, and neither fact proves a gap. Next seek an original-law conditional estimate for this signed harmonic through *two separated marks* while retaining the outer collective mean, instead of bounding it by the global action or a purely contact score.

Verification: analytic smooth C² transport and fixed-stencil high-pass argument, exact discrete moments, and an independent evaluation of 8,827 compact plaquette site values across mesh and detuning choices. The fixture checks the exact compact L calibration; it neither numerically evaluates Ψ nor samples the ambient law.

# Exact compact Wilson test: unmarked staple motion changes a retained commutator

December 7, 2026 UTC · Track A C/D1 · base `17c0027cebdfd4ca06e76a05b2f3778f27d9e260`. This is an original-law conditional calculation on a finite isotropic regulator. It follows the [Gaussian covariance-blind obstruction](2026-12-07-color-quartic-covariance-blind-subtraction-obstruction.md) with a concrete manifold of *attainable compact exteriors*. It does not use a surrogate exterior law or prove a lower bound on the physical stress trace.

## Actual Wilson exteriors with fixed axis and changing concentration

On a nonaliasing periodic four-dimensional hypercubic lattice (all side lengths at least five), fix a link X and orient each of its six incident plaquettes so the Wilson trace is w_i=X·B_i in unit-quaternion notation. The three-link staples B_i are exterior data. Each contains a distinct parallel opposite edge not in the other five staples. Set all other exterior links to identity and set each such edge, or its inverse according to orientation, to prescribe B_i. Thus the following exteriors are all attainable; the six-staple conditional density is the ordinary Wilson one, not a tilted auxiliary model.

Fix a unit imaginary quaternion e and choose
```
B_1, B_2 = exp(±θe),
B_3, B_4 = exp(±φe),
B_5, B_6 = 1,
κ = β (2 cos θ + 2 cos φ + 2).
```
Take fixed 0<θ<π/4 and vary φ in any small positive open interval. The conditional density of X is proportional to exp(κ X₀) in Haar on S³; its axis is exactly 1. All six relative staples and all exterior links can be as close to identity as desired. Nonempty open perturbations of each deterministic configuration have positive finite-volume Wilson marginal probability; this does not give a probability uniform in β, mesh or volume.

Write Z=E_Haar exp(κX₀), r=Z'/Z and m=Eκ X₁² for any imaginary component. The density is symmetric in the imaginary coordinates, and m=r/κ. One proof is the tangential integration by parts of the coordinate rotation X₀↔X₁ on the sphere; differentiating X₁ times the density gives Eκ X₀=κEκ X₁². Independently, the conditional Haar mean of X₁² at fixed X₀ is (1−X₀²)/3; the beta integrals give the same identity termwise.

## No fixed linear recombination of the six incident faces cancels this response

Set P=XB₁⁻¹, Q=XB₂⁻¹ and K=1−Re[P,Q]. The exact unit-quaternion identity is K=2|Im P × Im Q|². Since Q=P exp(2θe), its cross-product norm squared equals sin²(2θ)|Im P × e|². Right multiplication by B₁⁻¹ rotates the perpendicular plane without changing its squared length, so the exact conditional mean is
```
E[K | exterior] = 4 sin²(2θ) m(κ).
```
Meanwhile E[w_i | exterior]= r(κ) Re B_i. Any fixed linear combination of the six conditional plaquette means is of the form (a+bκ)r(κ) along this family, since the only varying real coordinate is cos φ, affine in κ. Constant terms in linear defect marks do not change this span.

For arbitrary fixed coefficients (even allowed to depend on β and θ), a flat retained residual on the φ interval would imply m(κ)=c+(a+bκ)r(κ). These real analytic functions agree on all positive κ if they agree on any open interval. Near zero, Z is positive and even, r odd and nonzero, and m even analytic with a removable value; hence a=0. Multiplying by Z then requires Z'/κ=cZ+bκ Z'. The exact series Z=Σ_{j≥0} κ^(2j)/(4^j j!(j+1)!) gives coefficient ratios (Z'/κ)/Z, **coefficient by coefficient**, equal to 1/[2(j+2)]. The first two coefficients force c=1/4 and b=−1/24; the third would require 1/8=1/12. This is impossible. A truly exterior-dependent coefficient could avoid this obstruction; it is not a fixed face combination. Any insertion with zero conditional mean on the link is an exact contact against link-avoiding partners; adding it cannot help with this retained variation.

## Size on a weak-field exterior family and limitations

Take θ=t/√β and φ=u/√β for fixed t>0 and u≥0, then κ=6β−t²−u²+O(β⁻¹). Elementary Laplace expansion of the Haar one-coordinate density proportional to sqrt(1−x²) on [−1,1] gives r=1−3/(2κ)+3/(8κ²)+O(κ⁻³) as κ→∞. For example the endpoint variable x=1−v/κ has density proportional to e^(−v) v^(1/2) (1−v/(2κ))^(1/2) on [0,2κ]; the first correction to its gamma mean is −3/(8κ), and the tail v>κ is exponentially small. Thus, writing Δ for the mean at u₂ minus that at u₁, and H₁=β(1−w₁),
```
Δ E[β² K | exterior] = (4 t²/9)(u₂²−u₁²)/β + O(β⁻²),
Δ E[H₁ | exterior] = (u₂²−u₁²)/(24β) + O(β⁻²).
```
The ratio for a nontrivial difference tends to (32/3)t². In particular a single scalar coefficient independent of t cannot match both families at first order. The all-six exact impossibility above is distinct: it is not a claim about the size of the best β-dependent fit on a shrinking interval. The weak-field calculation measures concentration sensitivity, not physical energy, connected decay or a lower bound in the actual exterior probability measure. The diagnostic is not the complete signed stress, and other compact source terms can cancel it. The next estimate is to integrate the retained response against a genuinely separated signed partner under the original exterior law, or find an exact source identity that cancels it without discarding that law. The mass gap and inverse moment remain open.

Internal checks: 1,688 exact Haar coefficient and perpendicular quaternion rotation fixtures, plus analytic verification of the exterior geometry, parity obstruction and asymptotic normalization. No novelty or peer-review claim.

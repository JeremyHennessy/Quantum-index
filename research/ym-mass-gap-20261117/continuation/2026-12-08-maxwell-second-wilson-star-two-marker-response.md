# The scalar Wilson-star quartic is detected by two separated Maxwell marks

December 8 UTC · Track A C/D1 · explicit falsification control for the [second-star scalar split](2026-12-08-wilson-second-star-rotational-split.md) and the [actual exterior projection](2026-12-08-wilson-second-star-exterior-link-projection.md). The genuine Wilson calculation identifies the coherent polynomial; the propagation calculation below is **one-color free vacuum Maxwell in infinite Euclidean space**, not a limit theorem for compact Wilson theory. It tests a specific premise: after quadratic subtraction, the quartic cannot couple to two separated scalar action marks.

## Fix normalization and all three insertions

Use the free curvature f=dA on R⁴ with scalar Feynman-gauge potential covariance δ_(μν)/(4π²|r|²). Only gauge-invariant curvature contractions enter. Independent components at a point are indexed by μ<ν. Let Q=Σ f_(μν)² and p=f12 f34−f13 f24+f14 f23. Put
```
P_scalar=−(Q²−p²)/3,
P_full=−(1/4) sum_μ (sum_(ν≠μ) f_(μν)²)^2 .
```
These are the homogeneous quartics, with the exact equal-weight sum convention and the commuting normalization of the linked Wilson result. Use Wick ordering, denoted by colons, with the same free reference at each point. This removes all lower-degree local contractions, not only the mean. The claims below are separated distribution identities, testable with disjoint compact smears. No unspecified coincident product is used.

At distinct x,y,z the exact result is
```
E[ :P_scalar(f(z)): :Q(f(x)): :Q(f(y)): ]
 = E[ :P_full(f(z)): :Q(f(x)): :Q(f(y)): ]
 = −120 / (π⁸ |z−x|⁸ |z−y|⁸).
```
The same expression for P_full−P_scalar is identically zero. Wick ordering alone guarantees the one-marker pairing with a single quadratic Q vanishes, but does not remove the two-marker pairing. This holds at every separated triangle, not just along an axis.

## Derivation

Differentiating |r|⁻² twice with the opposite sign for the derivative at the other endpoint gives the curvature matrix
```
C(r)= (π² |r|⁴)^(-1) ∧² I_r,   I_r=Id−2 rhat rhat^T .
```
For instance on the first coordinate axis, the three planes containing that axis have negative diagonal covariance and the other three have positive covariance, all of equal magnitude. Rotating this axis test to r proves the formula. Since ∧² I_r is orthogonal on the six orthonormal two-form components, C(r)C(r)^T is the scalar (π⁴ |r|⁸)^(-1) Id.

In the triple Wick expectation there can be no contractions within one of the three insertions. Every one of the four slots at z must contract with a slot at x or y, accounting for all four remote slots. So there is also no x−y contraction and no angular dependence from the shape of the triangle. For any homogeneous quartic P, the sum of cross contractions with the two normalized quadratic marks therefore equals
```
(π⁸ |z−x|⁸ |z−y|⁸)^(-1) Δ_f² P ,
```
where Δ_f is the ordinary six-component Laplacian, with derivatives acting on the polynomial (so it includes the Wick combinatorial factors). The finite-dimensional identities are Δ_f² Q²=8·6·8=384, Δ_f p²=2Q, and Δ_f² p²=24. Thus Δ_f² P_scalar=−120. For the full polynomial each three-component incident sum S satisfies Δ² S²=8·3·5=120, again giving Δ² P_full=−120. This also independently shows why the anisotropic piece is invisible to this specific two-marker test without assuming a scalar source projection of the Wilson law.

For nonnegative, nonzero disjoint smears the sign stays strictly negative. If all separations from z scale as R with the smears fixed, the pairing is order R⁻¹⁶ and no hidden exponential suppression occurs in this vacuum comparator. It is already integrable at long separations in this diagnostic and is not evidence against the weaker interacting inverse moment. It has no thermal-period, vacuum-Bohr, interacting normalization or overlap implication for the complete signed native trace. In particular the diagnostic cannot substitute for the actual Wilson three-point estimate.

## What this rules out and what it leaves

A procedure that removes a quartic because (i) its one-quadratic overlap vanishes after Wick subtraction, or (ii) its directional anisotropy disappears, is invalid for this two-marker response. The test distinguishes the rotation-scalar remainder from the removable frame component as measured by the two quadratic partners. The next interacting step is an original-law bound on the corresponding separated retained means with both actual signed partners and no assumption of Gaussian factorization. The free formula supplies a numerical calibration and an obstruction to the cancellation premise, not a mass-gap argument. Internal verification only.

[Fixture](verify-maxwell-second-wilson-star-two-marker-response.mjs): 288 exact independent Wick-pairing and curvature-matrix checks.

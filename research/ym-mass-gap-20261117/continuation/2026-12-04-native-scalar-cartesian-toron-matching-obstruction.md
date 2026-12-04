# Exact Cartan-flux test separates the literal native scalar from the anisotropic matched score

December 4, 2026 UTC · Track A / C–D1 · base `11781bf9a8d85804b801422b85182273dba9f705`. The [matched Wilson kinetic–magnetic derivative](2026-12-04-wilson-matched-weak-temporal-derivative-cancellation.md) cannot be identified by a uniform density comparison with the literal signed native scalar. The obstruction uses only the **exported** smooth-symbol contract and exact periodic compact Wilson fields, not any unverified evaluation of the classical section choice. It rules out a deterministic route via plain action variations and periodic divergences. It is not a statement about typical-field or spectral comparison.

## 1. The literal scalar information used

At the pinned upstream revision the [section contract](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Local.lean#L140-L147) supplies the smooth projected symbol, and [terminal orientation and real form](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Insertion.lean#L113-L114) allow the fixed real signed scalar lift. As in the [signed scalar reduction](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md), the actual token differs from a single fixed gauge-invariant stencil Ψ only by a shared nonzero scalar normalization and a constant. Its flat-subtracted smooth symbol has the same nonzero coefficient of the square of each curvature component. We do **not** identify its full unrestricted link Hessian or assume the published opaque choice equals a recovery witness.

On a fixed contractible stencil evaluate Ψ at affine Cartan constant curvature θ in a single coordinate plane. The local path is exactly the radial engineering scaling for the lowest jet, up to gauge: its link logarithms are linear in θ and its central curvature is θH for a common unit Cartan generator H. Thus Ψ−Ψ(flat)=q θ²+O(θ⁴) with nonzero shared q; choose the real scale once, not per orientation. The quadratic coefficient uses the low-jet contract only. The fixed finite analytic readout is even in θ since constant color conjugation negates H, yielding the indicated Taylor remainder. Equivalently a weaker o(θ²) remainder suffices below. Signed axis symmetry makes the single-plane results the same, regardless of which axis is called temporal.

## 2. Exact compact periodic witnesses and forces

On a side-L periodic four-dimensional lattice choose two axes μ<ν and angle θ=2π/L². Let H be a unit purely imaginary quaternion with exp(2πH)=1. At integer coordinates 0,…,L−1 choose commuting links
```
U_ν(x)=exp(θ x_μ H)
U_μ(x)=exp(−L θ x_ν H) on x_μ=L−1, and 1 otherwise,
U_i(x)=1 for the remaining directions.
```
The μν plaquette is exp(θH) at every base, including both seams: the corner exponent differs from the interior by −L²θ, one full period. Other oriented plaquettes are flat. On a lifted contractible halo of the fixed stencil this field is gauge-equivalent to an affine Cartan constant-curvature field: ratios of the two abelian link cochains have all plaquette coboundaries trivial and hence are vertex coboundaries. This holds also for stencils near the seams, with the standard deep nonaliasing requirement on L. It does not supply a gauge for the entire torus.

Both witnesses are exact stationary points of the ordinary Wilson action with any orientation-wise constant couplings, anisotropic or isotropic. Variation at a link pairs a forward and a backward face of the same orientation. Transported to that link's frame the Cartan elements are inverse, so their generator traces cancel in the derivative, also for variations not in the Cartan direction. Equivalently the imaginary parts cancel and perpendicular directions have zero first variation. Hence **every** differentiable link-flow action variation vanishes on both witnesses. The Haar divergence of a link flow is a different term and is not assumed zero.

## 3. Test the actual signs of the proposed matched source

Use one toron with a temporal-spatial plane and one with a purely spatial plane. Their flat-subtracted native *volume-averaged* readouts are identical, N_L, with N_L≠0 for sufficiently large L by the symbol just checked (including the actual common normalization on a qualified page). In the genuine anisotropic comparison model, let β=1/t, s=κt>0, and p(θ)=1−cos θ. The flat-subtracted **Euclidean log-weight** derivative t d/dt along that family, per volume, is
```
temporal-plane toron:   +β p(θ)
spatial-plane toron:   −s p(θ).
```
Indeed the temporal derivative uses tβ'=−β and the spatial one uses ts'=s. Including both spatial half factors yields precisely one spatial price per original periodic cell; configuration-independent kinetic-normalization terms cancel against flat subtraction. This sign test is about the original path density, not the sign of an individual physical transfer eigenvalue.

For any shared real coefficient c, even if it varies with the page, the two compared scores cβp and −cs p have opposite signs or both vanish. Thus
```
max( |N_L−c β p(θ)|, |N_L+c s p(θ)| ) >= |N_L| .
```
A deterministic periodic lattice divergence cannot change the volume average. Link-flow derivatives of the ordinary action cannot change either saddle value. Consequently neither class of corrections can repair this uniform relative mismatch between the matched score and the literal scalar. This is stronger than comparing an arbitrary witness to a plaquette proxy, because only the actual scalar's published low-jet symbol has been used.

There is also a qualified contact refinement. If a smooth field-redefinition generator is itself equivariant under the signed axis action, its divergence relative to product Haar is an invariant scalar because product Haar is preserved by that action. Its averaged contribution on the two axis-permuted saddles is the same; its action-flow contribution vanishes as above. Thus even allowing a common symmetric Jacobian offset J_L (flat-subtracted as appropriate), the two residuals differ by c(β+s)p(θ) in magnitude, so their maximum absolute value is at least |c|(β+s)p(θ)/2. This is not the preceding relative ≥1 bound with arbitrary J_L. It cannot preclude J_L carrying all of N_L if c=0, nor a nonsymmetric contact correction. No claim is made that actual native contact generators satisfy this symmetry.

## What this rules out, and what it leaves open

The result eliminates a uniform **density** identification with the previous anisotropic cancellation by a single scale, periodic divergence and action-flow terms alone. It does not exclude exact equality of some completed source *operator* after integrating the correct contacts, and does not estimate the actual probability or importance of these torons, an original-law Lᵖ error, or a normalized low-energy response. A source smeared with total mass zero annihilates these constant readouts; the test uses the local density or its nonzero-mass periodic sum only. Contact scores with anisotropic Jacobians or genuine endpoint/boundary terms remain live. The next useful proof question is either to compute those components from the actual native definition and control their separated response, or to bypass density identification with an original-law spectral estimate. The spin-independent scalar inverse moment and mass gap remain open.

[Exact modular fixture](verify-native-scalar-cartesian-toron-matching-obstruction.mjs) passed 1,233,201 integer checks of periodic plaquettes (including seam and corner), signed Wilson force cancellation, contractible patch gauges and the score sign inequality. It did not evaluate the opaque Lean choice or sample the actual Wilson ensemble. Separate internal referee checked the constant-curvature symbol, seams, stationary forces and the limited density claim. No external review, deployment or manuscript edit.

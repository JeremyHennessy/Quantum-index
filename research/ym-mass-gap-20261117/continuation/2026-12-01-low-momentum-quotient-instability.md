# The smooth-quotient instability persists for nonzero momenta and localized transverse directions

**Scope:** a Hessian at one actual compact quotient configuration, not a physical spectrum. This tests whether the [constant-variation obstruction](./2026-12-01-continuous-quotient-small-curvature-hessian.md) disappears if the zero-momentum mode is excluded.

Keep the same periodic background U₁(x)=exp(ε i), U₂(x)=exp(ε j), other links identity, and deform along the product geodesic with link angles ε+t f_x in direction 1 and ε−t f_x in direction 2 for a real lattice function f. Write u=sin ε, v=cos ε, and E_j=Σ_x (f_(x+e_j)−f_x)². For a 12 plaquette let A=ε+t f_x,C=ε+t f_(x+e₂), B=ε−t f_(x+e₁),D=ε−t f_x. The quaternion trace identity is

    Re[e^(Ai) e^(Bj) e^(−Ci) e^(−Dj)]
        = cos(A−C) cos(B−D) − 2 sin A sin C sin B sin D.

Direct differentiation gives r″ at t=0 as the sum of
- negative squared differences −(f_x−f_(x+e₂))²−(f_(x+e₁)−f_x)²,
- a positive local term 2u²(2f_x²+f_(x+e₁)²+f_(x+e₂)²),
- and −2u²v²(f_(x+e₂)−f_(x+e₁))².

For j=0,3 each of the 1j and 2j trace second variations is −(f_(x+e_j)−f_x)². There are no other changes. The quotient log-density second derivative contains also β² Var(Σ_p (dσ)_p r′_p | quotient)≥0, so for a lower Hessian bound it can be dropped independently of any plaquette covariance sign.

At the background, translation invariance makes each conditional center sign mean constant within a plaquette orientation. The tanh bound from the preceding note gives the 12 coefficient m₁₂≥tanh[β(1−2u⁴)] and all coefficients lie in [0,1]. The squared 1–2 diagonal difference is at most twice the sum of constituent squares. Since 1+4u²v²≤2, summing gives

    K″(0) ≥ β[8u² m₁₂ ||f||₂² − 2 Σ_j E_j].

The product metric tangent has norm squared 2||f||₂². Consequently its unit Bakry–Émery value is at most 2−4βu² m₁₂ + β ΣE_j/||f||₂². When ε=c/√β with c>1/√2, all real Fourier combinations with discrete Laplacian eigenvalues ≤(4c²−2−δ)/β for any fixed 0<δ<4c²−2 have strictly negative values for large β. The box must be large enough for the desired nonzero momenta. This bounds an entire span of directions at the background, not a count of physical eigenstates.

## Horizontal and supported examples

If f is independent of x₁,x₂, the deformation is orthogonal to the site gauge orbit, by telescoping the link-generator pairing in each active direction exactly as for the constant mode. Its momenta can be nonzero in directions 0 or 3. It can also be supported in a transverse square of side R, extended constantly in x₁,x₂. For instance the product of the first Dirichlet sine modes has ΣE_j/||f||₂²≤2π²/(R+1)² including zero-extension boundary differences. Taking R=ceil(A√β) with 2π²/A²<4c²−2 gives a strictly negative value at increasing β while every base plaquette is O(1/β) from identity. This is local in two transverse coordinates only; neither compact four-dimensional support nor probability of a similar instability under the true measure is inferred.

Checked 420 varied-angle stencils against centered second differences at step .00025 with error at most 4.21×10⁻⁷. The spectral and horizontal statements follow analytically.

**Decision:** removing only the global constant mode does not rescue pointwise curvature control, and the obstruction enters on a mesoscopic √β lattice scale even in horizontal directions. The genuine next test is an averaged or source-weighted bound on the frequency of such negative curvature regions, or a different real-space observable comparison. Negative Hessian on these prescribed backgrounds does not imply gaplessness or failure of an averaged method.
# The fixed native scalar responds on good-gap coherent Wilson exteriors

December 4, 2026 UTC. Track A C/D1. The [previous good-gap construction](2026-12-04-wilson-good-connector-lines-coherent-source.md) verified only a bare mixed-face contrast. Here the full fixed native scalar section has a strictly nonzero symmetric coherent response in that geometry. The [earlier imposed-boundary theorem](2026-12-02-native-trace-coherent-curvature-response-in-rough-wilson-box.md) established a different conditional comparison in compact whole-box charts. This calculation uses exact microscopic checkerboard integration and simultaneously keeps the local centered connector gap at thermal scale. It is not a second proof of a decay estimate or a generic rough-exterior calibration.

## Ramp and exact conditional law

Let Ψ be the fixed averaged [native scalar section](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md), with symbol E equal to the sum of color-metric squared curvatures. Use a fixed finite nonwrapping placement for its entire edge stencil. Enlarge the placement to include the one-face halo of every selected black μ-link in it. In the perpendicular slice of integer longitudinal coordinate k in this finite region, set homogeneous perpendicular links
```
U_i(k) = exp((θ+η k c_i)e_i),    i=1,2,3,
```
where e_i are quaternion units and c_i fixed real coefficients. Set retained white μ-links to one, and extend the designated links periodically by arbitrary values outside the halo. Only k in a fixed bounded set is needed for this finite readout. The finite placement is unchanged as a goes to zero. All relevant black μ-links lie in one-orientation transverse checkerboard positions, with perpendicular lengths even. Each has the six transported white targets exp(±η c_i e_i); opposite signs pair because the i-link generators within that direction agree on consecutive slices. Thus the exact conditional law of every relevant black link is axial about 1, with common parameter
```
κ(η)=2β Σ_i cos(η c_i).
```
The links are independent **given this exterior**: no original face touches two selected black links. This is not a claim about the distribution of the exterior. At θ=β^(-1/4), η=0,+a²,−a², the good-gap argument applies uniformly on the fixed halo and each relevant centered connector gap has βg→32. Indeed θ+ηk c_i differs from θ by O(a²) and |η|/θ→0 at logarithmic running.

## Uniform differentiation of the exact native conditional mean

Write Φ_(β,θ)(η) for E[Ψ | this exterior], and F_θ(η) for the same polynomial with the finitely many black link coordinates replaced by 1. For |η| in a fixed small neighborhood, κ≥3β. In an axial coordinate put y=1−Re U. Haar and the Boltzmann factor give density proportional to e^(−κy)√(y(2−y)); the cap-denominator estimate gives E_κ y^s≤C_s κ^(-s) for any fixed s≥0. The fixed readout and all its explicit η derivatives of bounded order satisfy
```
|∂_η^l (Ψ(exterior,U)−Ψ(exterior,1))| ≤ C_l Σ_b √y_b.
```
This follows from bounded derivatives of the fixed polynomial on a finite compact product, the prescribed smooth exterior derivatives with bounded k, and the quaternion chord |U−1|=√(2y). The subtraction removes only the frozen value in this calculation.

For a fixed explicit exterior, κ derivatives of the normalized expectation are joint cumulants with copies of −Σ_b y_b, since the common e^(mκ) cancels from numerator and denominator. Apply this to the subtracted polynomial; expansion into products of joint moments gives
```
|∂_κ^j E_κ[∂_η^l(Ψ−Ψ(exterior,1))]| ≤ C_(j,l) κ^(−j−1/2).
```
Every term has total j powers of the y sum, and the term containing the observable has the extra half-power bound; moment estimates or Hölder apply to arbitrary fixed half-integer orders. For j=0 this is the same direct estimate. Boundedly many spins only change the constant. This derivation controls derivatives, not merely weak convergence of U to one. Since derivatives of κ(η) through order three are O(β), the chain rule gives
```
||Φ_(β,θ)−F_θ||_(C³) ≤ C β^(-1/2)
```
on the stated fixed η interval, uniformly for small θ. Explicit derivatives of F_θ are smooth in θ; in particular F_θ''(0)=F_0''(0)+O(θ).

At θ=0 the fully frozen η tangent has only the transverse links k c_i e_i, so its linear curl is the constant two-form F_μi=c_i e_i and F_ij=0. The smooth section identity defining Ψ gives F_0''(0)=2Σ_i |c_i e_i|² in the chosen color metric. One can realize the tangent on this stencil by the smooth affine connection A_i(x)=x_μ c_i e_i with unit mesh replaced by a and η=a²; the link exponential matches exactly on the chosen affine field because x_μ is constant along each transverse edge. Hence higher noncommuting smooth curvature corrections do not change this constant-curvature coefficient.

Taylor's theorem with a uniform third derivative now yields
```
[Φ_(β,θ)(+a²)+Φ_(β,θ)(−a²)−2Φ_(β,θ)(0)]/(2a⁴)
 = Σ_i |c_i e_i|² + O(β^(-1/2)+θ+a²).
```
For nonzero c the limit is positive. For the lifted representative Θ=α+a⁻⁴ b Ψ the analogous symmetric average divided by the exact nonzero terminal coefficient b gives this ratio; α cancels. There is no lower estimate on b itself here, and no equality asserted with a different original bare representative before its own qualification.

## Decision

The centered connector-gap criterion does not force the **full fixed scalar section** to cancel its coherent response, even on true compact conditional laws where every relevant packet is well-conditioned. The operation is an even difference between specified exteriors, not a signed correlation of random exteriors, not an ambient covariance lower bound, and not evidence of gaplessness. The actual retained-field law, separation, terminal clock and the complete signed stress-trace low-energy weight remain unpaid. A further coherent example alone could not close them; pivot to a genuinely law-weighted, separated-source test.

Independent internal referee verified the scalar section scope, joint axial derivatives and taper-free finite halo. [Fixture](verify-native-good-gap-ramp-response.mjs) includes 306 exact affine curl checks and 210 numerical derivatives for scalar axial polynomial proxies; it does not evaluate unspecified coefficients of Ψ.

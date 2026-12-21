# The actual Wilson one-force spectrum has an exact star Gram and an order-one lattice band

December 21 UTC · C/D1 · compact SU(2), cubic periodic Wilson Hamiltonian in continuous time and true vacuum. A quantitative constraint on the charged legs in the [unchanged stress commutator](2026-12-21-wilson-exact-charged-force-localization.md). It does not bound the connected neutral return.

## Exact Gram from literal Wilson faces

Use H=−aΔ+κW, a=(2κ)⁻¹, W=Σ_p(1−Re U_p) in unit quaternions, G=H−E₀, and normalized positive vacuum Ω with measure μ=Ω²dHaar. Each of the six links incident at v is oriented outward; D_(v,e,α) is its unit left rotation along imaginary quaternion q_α. Write F_i=D_i W and w=E_μ Re U_p, independent of face by isotropy and the uniqueness of Ω. Different-star vectors are in mutually orthogonal local adjoint sectors for every spectral function of G. At a single star the true energy-weighted pairing is
```
 ⟨D_i Ω,G D_j Ω⟩ = (κ/2) E_μ D_i D_j W.
```
This follows from G D_jΩ=−κ F_jΩ and Haar integration of D_i(Ω²). No link independence is invoked.

Each link is incident to four faces. Each nonparallel pair of outward directions at v shares one elementary face; an opposite pair shares none. A crossing face is U_e R U_f^-1 based at v. Under two outward rotations its holonomy becomes e^(s q_α) U_p e^(-t q_β); the scalar part of the mixed derivative of 1−Re is −δ_(αβ) Re U_p. The remaining piece is linear in the imaginary part of U_p and averages to zero by gauge conjugation at v. For two derivatives of one link the scalar sign is positive, and the four faces add. This is the direct quaternion product rule, including possibly noncommuting same-link derivatives. Therefore the full star matrix is exactly
```
 Gram_D = (κ w/2) L(K_(2,2,2)) ⊗ I_3.
```
Its parts are opposite pairs. The eigenvalues of the graph Laplacian L are 0 (gauge sum), 4 (three within-axis differences), 6 (two between-axis contrasts), for each of the three colors. The gauge sum annihilates Ω and W. This fills in the actual cross entries beyond the diagonal [vacuum local kinetic estimate](2026-12-20-wilson-vacuum-local-energy-and-quadratic-ward.md).

## Uniform charged band saturation and one-leg bounds

Let c be any complex array of star directions and colors, projected off the local gauge sum. Let D_cΩ and F_cΩ denote the corresponding linear combinations, with m_j=⟨D_cΩ,G^jD_cΩ⟩. Different stars are spectrally orthogonal. Thus
```
 2κ w ||c||² ≤ m_1 ≤ 3κ w ||c||².
```
The [weak-Wilson vacuum energy upper bound](2026-12-17-wilson-weak-rest-fsum.md) gives κ(1−w)≤C_W since E₀/V is bounded and H≥κW; hence w≥1/2 eventually. That energy bound does not substitute a trial state in any matrix element.

The single-link logarithmic Hessian lower bound D_i²logΩ≥−2κ from the [actual vacuum Killing equation](2026-12-21-wilson-vacuum-coherent-fibre-cluster-debit.md) gives ||D_iΩ||²=−E_μ[D_i²logΩ]/2≤κ. With 18 directions at one star and exact orthogonality across stars, m₀≤18κ||c||². Also G D_cΩ=−κ F_cΩ. For one outward link,
```
 Σ_α |F_(v,e,α)|² ≤4 Σ_(p containing e)|Im U_p|²
                   ≤8 Σ_(p containing e)(1−Re U_p).
```
The first bound is Cauchy on the four literal derivatives, and the second follows from |Im U|²≤2(1−Re U). Sum the six links at one star, use Cauchy on component coefficients, then use distinct-star charge orthogonality to obtain m₂≤192 C_W κ||c||².

Take δ=1/72, A=768 C_W+1, and I=[δ,A] in **lattice Hamiltonian energy units**. The portion of m₁ below δ is at most δm₀ and the portion above A at most m₂/A; each ≤κ||c||²/4. Thus
```
 ⟨D_cΩ,G 1_I(G) D_cΩ⟩ ≥ (κ/2)||c||²,
 ||1_I(G) F_cΩ||² ≥ (δ/(2κ))||c||².
```
The latter follows from the exact commutator. In the other direction the low leg satisfies ||1_[0,η](G)F_cΩ||²≤18η²||c||²/κ, and its inverse-first quadratic form is at most 18η||c||²/κ. The full inverse-first pairing of F is exactly m₁/κ². These bounds apply to the one-force vectors, not all charged states.

## Implications and limits

1. **The charged lower endpoint is not a representative energy.** Here γ=8a/6=2/(3κ) is a floor. On I, for γ≤δ/2, the error when replacing the actual G^-1 by γ^-1 on F_cΩ is at least (2γ)^-1 sqrt(δ/(2κ)) ||c||, whereas ||G^-1 F_cΩ||=||D_cΩ||/κ≤sqrt(18/κ)||c||. Thus in the actual compact Wilson theory this proposed substitution has relative error at least a constant times κ when the star pattern is nonzero.
2. **Bare spatial phases do not attenuate the colored leg.** At a fixed normalized star pattern, multiplying by volume-normalized scalar plane-wave phases gives exactly the same one-leg spectral measure at every momentum. Different stars are orthogonal by their charges even for the full interacting G. This does not apply to operators with added parallel transports. Nor does it extend to the stress returned to the neutral sector, for which the crucial cross-star orthogonality is absent.

The band is measured in lattice units; its nonzero fixed lattice energies need not become soft in physical units. This is not an upper bound on the neutral inverse-5/2 moment or a claim that charged-sector depletion implies a gauge-invariant mass gap. The Maxwell/log-soft/hidden-neutral controls still apply. Do not replace the charged energy denominator by its lower endpoint; investigate the original connected neutral force return.

[Fixture](verify-wilson-charged-force-star-band-2026-12-21.mjs) passed 10107 mixed quaternion Hessian, exact graph-block and band-allocation assertions. True-vacuum and finite-band assertions follow from the analytic calculation. The underlying Hamiltonian is the standard [Kogut–Susskind compact construction](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395); no novelty certification.

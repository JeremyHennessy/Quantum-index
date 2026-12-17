# The original Wilson stress current detects negative curvature, with a source-weighted high-field debit

December 17, 2026 UTC · Track A C/D1. Work at the actual compact spatial Wilson Hamiltonian on a finite odd-sided three-torus, with continuous time. No continuum assertion. This closes the stress-gradient loophole in the [regular quotient example](2026-12-17-wilson-regular-quotient-curvature.md) and prices its high-density exceptional part under the unchanged vacuum law. It is not an upper bound on soft spectral weight.

## 1. The actual scalar has a nonsingular physical Hessian at the adverse point

Use the restriction of W to the regular Gauss quotient and the original nonstationary vacuum representative M=2κW/√V. Keep the constant quaternion links i,j,k, with all plaquettes −1 and winding centralizers showing the orbit is regular. In left-trivialized variations b_μ(x), set T_μ=Ad_{q_μ} τ_μ, with τ the periodic spatial shift, and d_μ=T_μ−1. The infinitesimal gauge orbit is the range of the covariant gradient (up to the common minus sign). The three T commute on adjoint fields since the plaquette commutators are central. This is the ordinary adjoint color-momentum splitting; compare [García Pérez et al., twisted color modes](https://arxiv.org/abs/1708.00841). Here the original links are periodic; no twisted path integral is substituted.

The left variation of a μν plaquette is d_μ b_ν−d_ν b_μ. For a curve with tangent b its trace expansion at −1 gives W_p=2−t²|d_μ b_ν−d_ν b_μ|²/2+O(t³); the second-order correction to the Lie algebra element does not enter the trace at the center. Thus Hess W on horizontal variation b is the negative covariant curl square. In a single color and Fourier mode the three d_μ have scalar values z_μ=s_μ e^{2πik_μ/L_μ}−1. The signs s_μ are +1 in the direction of that color and −1 in both perpendicular directions. On odd extents a negative-sign axis never has z_μ=0. In particular the covariant gradient has rank one in each complex mode, the curl-square on its Hermitian perpendicular is |z|² times the identity by the exterior-product identity, and
`8 sin²(π/(2 L_max)) ≤ |z|² ≤ 12`.
Reality follows by conjugate pairing of Fourier modes; the full regular horizontal dimension is 6V. The quotient Hessian agrees with this horizontal Hessian. This proves nonsingularity for the original M, though its geometric margin is not uniform in torus diameter. On a wholly even torus the relevant negative-sign modes can close and this argument fails.

Use a smooth orthonormal frame on a regular chart around q_* and the map F sending q to the components of ∇M(q). F(q_*)=0 and its derivative there is the nonsingular Hessian just proved, so F is locally a diffeomorphism. Let R be the unscaled vacuum Bakry–Émery tensor on that chart, including the orbit-volume term, and let ν=vψ² dvol_Q with its original normalization. For each sufficiently weak fixed κ, choose the chart within W>5V. A cone of arbitrarily short nonzero **actual** source gradients therefore has R(∇M,∇M)<0 on an open set of positive ν-measure. More strongly, for Ω_r the inverse in this chart of a Euclidean gradient ball of radius r,
`lim_(r↓0) [ ∫_{Ω_r} R(∇M,∇M)dν ]/[ ∫_{Ω_r}|∇M|²dν ] = tr R(q_*)/(6V)<0`.
In gradient coordinates ν has a smooth positive density h with h(0)>0. In the numerator the leading term is h(0) times the angular integral of uᵀR(q_*)u; the denominator uses |u|². Rotational averaging gives the trace divided by dimension; continuity gives a vanishing relative error. This is not a statement about Γ₂(M), which includes the positive Hessian-square term, or about all configurations of small gradient. In particular, simply checking positivity along the source rather than arbitrary gradients does not restore a pointwise R lower bound.

## 2. The ground-law part of this debit is exponentially small at high density

The following bound applies to the entire original event W≥5V upstairs, with constants independent of volume and κ sufficiently large. The notation ||·||₂ here uses unit product Haar, v is not absorbed into ψ, and all derivatives are upstairs. Use two smooth cutoff multipliers in W/V: χ supported in W/V≥4 with χ=1 for W/V≥5; ζ supported in W/V≥3 with ζ=1 for W/V≥4. Derivatives of the fixed one-variable cutoffs are bounded. The exact bound |∇W|²≤32W and identity ΔW=12(3V−W) imply |∇χ|,|∇ζ|≤C/√V and |Δχ|≤C. Put T=||1_{W≥3V}ψ||₂. The earlier [weighted heat bound](2026-12-17-wilson-exceptional-source-band.md) for U=κW, unshifted E=E₀, and E₀≤C V gives T≤exp(−κV/12) for κ≥C: compare u=3κV, E₀≤κV and I≥(u−E₀)²/(16u).

Test the actual eigenfunction by ζ²ψ. Exact integration by parts gives
`a||∇(ζψ)||₂² + ∫(U−E₀)ζ²ψ² = a∫|∇ζ|²ψ²`.
The middle term is nonnegative on the support. In particular ||1_{W≥4V}∇ψ||₂≤CV^(−1/2)T; this prices gradient localization without any pointwise bound on log ψ or assumption of favorable conditioning. On the whole product
`Δ(χψ) = χ (U−E₀)ψ/a + 2∇χ·∇ψ + (Δχ)ψ`.
The three terms give ||Δ(χψ)||₂≤Cκ² V T. The unweighted compact Bochner identity and Ric=2g imply ||Hess(χψ)||₂≤||Δ(χψ)||₂; on W≥5V this is the actual Hess ψ (the cutoff is flat). Therefore
`∫_{W≥5V} ψ² |Hess logψ| dHaar
 ≤ T ||Hess(χψ)||₂ + ||1_{W≥4V}∇ψ||₂²
 ≤ C κ² V exp(−κV/6).`
Use the Hilbert–Schmidt tensor norm. Since |∇M|²≤Cκ² and the quotient Hessian of logψ on horizontal vectors agrees with the product Hessian, the combined absolute ground-law curvature contribution obeys
`∫_{W≥5V} ψ² |2 Hess logψ(∇M,∇M)| dHaar ≤ C κ⁴ V exp(−κV/6).`
No gradient assumption is used on exceptional configurations; no scarce relative amplitude is divided out. For the **full** quotient curvature on Ω_r, take a compact closure of the regular chart inside W>5V; Ric_Q−Hess log v is bounded by a finite geometric constant C_chart there, giving an additional C_chart κ² exp(−κV/6). No volume-uniform bound on that chart constant, or global estimate across configurations close to singular orbits, has been established. The first inequality above controls the ground-law term even on all of the high-density **product** event, regardless of quotient singularities.

## 3. What changes

The actual source does see negative curvature, but this explicit extensive high-field component of the vacuum **curvature integral** carries exponentially little absolute weight. Positivity of the full integrated Bochner form, low-frequency suppression, dynamic cancellation with the mixed retained covariance and bounded exceptional patches at ordinary density are not implied. The estimate has no inverse-frequency power; no arbitrary UV/volume order or real-time spectral inference follows. Maxwell/log-soft, hidden-state, coherent accumulation and perimeter/relative-source controls remain. The decisive next step is a connected estimate on the ordinary-density retained current, including local exceptional configurations, not sharper estimates at the explicit extensive maximum.

[Independent integer fixture](verify-wilson-stress-current-negative-curvature-debit-2026-12-17.mjs): 42,648 exact checks of the twisted difference commutators, curl plus divergence identity, adjoints, Fourier parity and the numerical high-density exponent inequality. The cutoff derivative bound, Bochner estimate and gradient-map argument are analytic, not simulations of the vacuum.

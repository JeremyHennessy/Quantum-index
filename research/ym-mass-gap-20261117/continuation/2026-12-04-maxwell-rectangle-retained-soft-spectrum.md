# The contact-subtracted rectangle has a genuine gapless tail in Maxwell theory

December 4, 2026 UTC • Track A C/D1 • base `62510f18c25ddd49cb8dbbd5d90f572cc58d87ee`. The [actual Wilson rectangle split](2026-12-04-actual-rectangle-correction-contact-and-exterior.md) removes the private-link noise as an exact contact in the slab and leaves a square of an exterior mismatch. Here we compute the **matched Maxwell control** in infinite volume and time at unit lattice spacing. Its retained scalar has a faster algebraic tail than the earlier undifferenced loop but still has spectrum down to zero. This is not a Gaussian approximation to the physically normalized compact Wilson stress correlation.

## 1. The conditional projection becomes an exact contact

Use the massless real Gaussian curvature of one color with covariance Π, the orthogonal projection onto the closure of exact curls on the oriented plaquette ℓ² space. This follows the [previous exact-curl control](2026-12-04-wilson-exterior-loop-energy-maxwell-covariance.md). Let e be the same private outer transverse spatial link of the left plaquette. Its exact curl v=dδ_e has six ±1 incidences and norm squared 6. Choose the orientation so the plaquette variable f_P has coefficient +1 on v; the adjacent, coherently oriented f_Q has coefficient zero. Let L=f_P−f_Q and α=⟨v,F⟩ in the Gaussian curvature F. Splitting along v within the exact-curl space gives

    W=L−α/6,
    E[½L² | F orthogonal to v] = 1/12+½ W².

The independent Gaussian component of L along v has variance 1/6. The linearized compact rectangle correction is ½L²; the product of plaquette deficits is fourth order and does not contribute. The retained W is precisely the linearized exterior mismatch of the previous Wilson formula: the relative one-link targets, in the f_P frame, are f_P minus the six incidence-oriented curvatures. Their mean is f_P−α/6. This is an identity in the comparator, not a claim about the actual compact measure's distant covariance.

Because Πv=v, pairing α with any finite linear curvature mark just pairs its covector with v, so it is exactly zero when their plaquette supports are disjoint. The α_t/α_0 term is zero when the two incidence stars are disjoint, in particular for spatial rectangles translated by an integer t with |t|≥2. Thus for these separations

    E(W_t W_0)=E(L_t L_0),
    Cov(½W_t²,½W_0²)=½ [E(L_t L_0)]².

This cancellation accounts for both mixed terms and the incidence-incidence term with no sign assumptions on any of them.

## 2. Exact free transfer dispersion and low-energy density

The scalar potential Fourier representation is used only to compute curvature covariances, not to choose a gauge or condition gauge-fixed potentials. Use `p∈[−π,π]^3`, `p̂_i=2 sin(p_i/2)`, r=|p̂| and `E=2 asinh(r/2)`. A spatial xy curl adds the factor `p̂_x²+p̂_y²`; the adjacent horizontal difference multiplies by `p̂_x²`. Integrating lattice temporal momentum yields (e^{−E|t|}/(2sinh E)), by the one-dimensional Fourier coefficient of `1/[2(cosh E−cos p_0)]` (compare the [free-propagator form, Eq. 56](https://arxiv.org/pdf/hep-lat/9607022#page=21)). Therefore

    E(L_t L_0) = ∫ d³p/(2π)³ [p̂_x²(p̂_x²+p̂_y²)/(2 sinh E)] exp(−E|t|).

For small E change variables p→p̂. Its Jacobian in the measure is `Π_i(1−p̂_i²/4)^(-1/2)=1+O(r²)` uniformly in angle. Because `r=2 sinh(E/2)` and `sinh E=r cosh(E/2)`, the radial measure and denominator, including the four momentum powers, yield `r^5 dE/2`. The angular integral of `n_x⁴+n_x² n_y²` is `4π(1/5+1/15)=16π/15`. Thus the linear vacuum Laplace measure has density

    g(E) = E⁵/(15π²) + O(E⁷),   E↓0.

The centered quadratic comparator has half the convolution of this measure with itself by Wick. Its density near zero is

    ρ(E) = E¹¹/(1,247,400 π⁴) + O(E¹³),

since `∫₀¹ u⁵(1−u)⁵ du=1/2772`. This is for the ordinary lattice difference quadratic insertion. The retained quadratic has exactly the same separated sequence. In particular any positive spectral representation of that retained sequence with the same central time convention agrees on E<∞: after a fixed temporal shift all nonnegative integer moments in z=exp(−E) agree and polynomial density on [0,1] gives uniqueness of the finite shifted measure. Equivalently one can use the ordinary slice insertion as the representative of the contact-subtracted exterior pairing. Neither argument identifies a different finite-period thermal frequency measure.

Integrating the explicit density yields

    Cov(½ W_t²,½ W_0²) = 32/(π⁴ t¹²) + O(t⁻¹⁴)

per color, and three independent colors give three times this. The coefficient is positive. All fixed inverse moments of this *vacuum energy measure* below order 12 exist at the lower endpoint; the order-12 one diverges logarithmically. This is not the invariant-mass measure of the native stress, and no change of spectral variable is being assumed.

## Decision

Conditional removal and a horizontal difference genuinely improve the Maxwell tail relative to an undifferenced curvature square. They neither eliminate the exterior propagated mark nor prove an exponential bound, even when the full contact cancellation is exact and many inverse moments are finite. A compact Wilson proof must therefore exploit an interacting estimate beyond this mechanism. This result gives no upper bound for the actual Wilson separated exterior square, no native moment and no common gap.

[Exact fixture](verify-maxwell-rectangle-retained-soft-spectrum.mjs) verifies 806 incidence, angular moment and convolution/leading-coefficient checks. Independent internal review checked the contact algebra and positive far-field coefficient; the vacuum density was derived by the explicit radial change of variables. No peer review, main/production or manuscript change.

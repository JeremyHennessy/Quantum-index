# Fully low-action Wilson fields can retain non-Abelian negative waves seen by the latent neutral source

December 2, 2026 UTC. The earlier [constant-wave quotient obstruction](2026-12-01-continuous-quotient-small-curvature-hessian.md) is not confined to a spatially constant toron test. Here the negative direction can have **nonzero physical momentum**, and the **actual conditional neutral six-staple mean** has a signed second response along it. This is a deterministic good-field obstruction, not a probability lower for coherent fields under the ambient Wilson measure or a mass-gap argument.

## Exact all-face periodic action Hessian on transverse waves

On a nondegenerate four-dimensional periodic lattice take U_1=exp(t I), U_2=exp(t J), U_3=U_4=1, with fixed orthogonal imaginary quaternion units I,J and small t>0. Set z=(x_3,x_4), and let f(z) be a periodic real profile, extended constantly in x_1,x_2. Follow the actual product geodesic

    U_1(s,x)=exp((t+s f(z)) I),        U_2(s,x)=exp((t−s f(z)) J).

It is horizontal for the site gauge action at *every* s. The left tangents commute with the links on their own axis, and the inner product with each gauge variation telescopes in x_1,x_2 because f is constant along these coordinates. If both axis period holonomies are noncentral and around distinct axes, the gauge stabilizer is just the common center: a stabilizing value at a root must commute with both holonomies. The ordinary price Hessian along this regular quotient direction is therefore not a gauge-coordinate artifact. In limiting profiles one can avoid the exceptional discrete holonomy choices (and the product-space horizontal calculation does not require regularity).

The 12 plaquette price at z is exactly 2(sin² t−sin²(s f(z)))² by the SU(2) commutator formula. The 13,23,14,24 prices are 1−cos(s D_i f(z)) for the corresponding transverse direction i, and the 34 prices vanish. All first price derivatives at s=0 are zero. For the full unweighted Wilson action S=Σ_p h_p,

    S''(0) = −8 sin² t Σ_x f² + 2 Σ_x Σ_(i=3,4) |D_i f|²,
    ||U'(0)||² = 2 Σ_x f².

Thus a nonconstant transverse wave with −Δ_perp f=λ_perp f has action Hessian per unit squared norm exactly λ_perp−4 sin² t. Such waves have zero average and are not constant degrees of freedom. Any linear combination in the transverse Fourier band λ_perp<4 sin² t has negative quadratic form.

For a physical periodic mesh a, take t=aκ with fixed connection amplitude κ>0 in inverse-length units. Then every base plaquette price is O(a⁴), whereas a^(-2) times this Hessian tends to |k_perp|²−4κ² for a fixed allowed nonzero physical transverse wave vector k_perp. This gives a genuinely negative continuum-scale *test eigenvalue of the price Hessian restricted to these directions*, not a Wilson transfer eigenvalue. Alternatively t=β^(−α), 1/4<α<1/2, and periods admitting nonzero waves with λ_perp≤t² give β h_p→0 **uniformly over all faces** while the product-metric Ricci-plus-β-action Hessian is at most 2−c β^(1−2α) in these unit horizontal directions. The latter therefore tends to −∞. The two scalings should not be conflated.

The center-sign summation does not cure this negative low-wave curvature. In a smooth lift chart with all base traces positive, the first face derivatives vanish, so the sign covariance term in the derivative of the log quotient density is zero. Under the unfrustrated fiber at this base, E[T_p|Q]≥tanh(β Re U_p) by the [positive center expansion](2026-12-01-continuous-quotient-small-curvature-hessian.md), and E[T_p|Q]≤1. The 12 contribution to the log-density Hessian is positive and the transverse contributions negative. Hence the product SO(3) metric Ricci-plus-negative-log-density Hessian in this unit horizontal direction is at most

    2 + β[λ_perp −4 sin² t tanh(β(1−2 sin⁴ t))].

This directly obstructs a deterministic good-chart Bakry–Émery bound in the previously tested product metric, now on nonzero waves and even when β h_p→0. The product SO(3) link quotient by the center is not a claim about the Ricci tensor of the further quotient by site gauges. The non-Abelian commutator term has no counterpart for constant potentials in the quadratic Abelian action. Background-field instability has a long history, for example [Nielsen–Olesen](https://doi.org/10.1016/0550-3213(78)90377-2); this calculation concerns a prescribed noncommuting link background and is not a claim about that continuum background or the vacuum.

## The exact central averaging does not make the neutral source blind to this wave

For a link e in direction 1, put α=t+s f(z), γ=t−s f(z). The two direction-2 staples are the conjugates of exp(α I) by exp(±γ J). The four remaining staples are exp((t+s f(z'))I) for the four nearest transverse neighbors z'. Their sum lies in the 1,I plane. Right multiply it by exp(−α I) (which preserves its length), and write its real and imaginary I components as F and G:

    F(s)=2−4(sin²t−sin²(s f(z)))² + Σ_(z'∼z) cos(s d_(z')),
    G(s)=−2 sin(2α) sin² γ + Σ_(z'∼z) sin(s d_(z')),
    d_(z')=f(z')−f(z).

For direction 2 exchange the two amplitudes and I,J, equivalently use s→−s in the scalar formulas. Let σ=(F²+G²)^(1/2), the **actual** staple length. At s=0, F=6−4 sin⁴t, F'=0, and

    F''=16 sin²t f²−Σ_(z'∼z) d_(z')²,
    G=O(t³),  G'=O(t² f)+Δ_perp f,  G''=O(t f²).

Hence for eigenwaves with λ_perp≤Ct², differentiating σ gives σ'=O(t⁵ |f|) and

    σ'' = F'' + O(t⁴ f² + t⁶ Σ_(z'∼z) d_(z')²).

Here F/σ=1+O(t⁶), and the G'^2 and G G'' terms are O(t⁴ f²). The same estimates hold for direction 2.

The [actual bare conditional neutral mean](2026-12-02-actual-neutral-star-collective-variance-lower.md) is Z_e=β(6−σ r_(βσ)). For σ∼6 the radial mean gives dZ/dσ=−β[1+O(β^(-1))] and d²Z/dσ²=O(1): the first three scaled radial moments are uniformly bounded from the unit-quaternion vMF density, so the first and second derivatives of r_κ are respectively O(κ^(-2)) and O(κ^(-3)), and r=1+O(κ^(-1)). Combining the two directions and summing over the full periodic lattice gives

    (d²/ds²) Σ_(edges e in dirs 1,2) Z_e at s=0
      = [−32β sin² t + 4β λ_perp + O(βt⁴+t²)] Σ_x f².

In particular it is strictly negative for small t, large β and λ_perp≤t² with f≠0. This transfers the nonzero-wave sensitivity to the actual gauge-invariant latent mean, not just the raw plaquette energy. For t=aκ and β→∞ on the prescribed clock, division by β a² Σf² produces the nonzero price-response coefficient −32κ²+4|k_perp|² for the indicated range. It is a directional derivative of the local source, not an overlap bound in the ambient L² law and not a decaying correlation.

## Effect on the proof route

The previous [rare connected-cluster bound](2026-12-02-actual-spacetime-slab-rare-field-operator-bound.md) cannot discard these backgrounds using a number of large-action plaquettes: every face is in the low-action range. Neither removal of center signs nor exact central-link averaging makes the proposed simple convexity route work on this class. What remains plausible is a **source-weighted or effective** estimate that actually pays the occurrence or influence of coherent horizontal modes, rather than controlling local sitewise tails alone. These examples may be atypical under the actual law; no lower bound on their probability or contribution to an ambient covariance is claimed. The negative Hessian alone neither proves slow decay nor rules out an interacting mass gap. Physical D1 normalized decay, all typical neutral correlations, hidden states and full stochastic B remain open. No priority claim.

Independent internal checks of horizontality, quotient sign derivative, transverse modes and the actual neutral second derivative. The [finite quaternion and wave fixture](2026-12-02-verify-coherent-neutral-wave-hessian.mjs) checks the group identities and finite derivatives, not a physical-scale simulation.

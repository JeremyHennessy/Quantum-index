# A uniform finite-jet reduction on genuinely rough Wilson transverse fibers

December 8 UTC · Track A C/D1. In the [compact two-slab result](2026-12-08-native-trace-two-slab-collective-fiber.md) the paired covariance was computed on one specified smooth transverse fiber. For every transverse configuration of that same exact Haar disintegration, the actual action, and both complete native marks, admit uniform remainder estimates at the critical amplitude scale. This pays the high-order nonlinear terms with **no small-plaquette condition**. It leaves a concrete random low-jet problem, not a claim that rough fibers resemble the coherent one.

## Original Wilson weights: all high orders paid uniformly

Use the same fixed disk |z|≤Z in the exact two-phase anchor coordinates and freeze all transverse coordinates to an arbitrary w. The links move by exp(a f_z K) on the left, with f_z linear and phase coefficient vector of length one, signs as in the coherent construction. This includes the two anchors; unedited links are constant in z. No inverse chart derivatives arise along the fiber. Let S_w(z) be the full original Wilson action at the actual links. For any integer k≥1, a directional derivative along unit v of each edited unitary factor, including an inverse, has absolute norm at most a^k. The product rule puts a k-th derivative of a plaquette below (4a)^k, uniformly near every rough configuration. Summing six plane terms at N⁴ sites bounds the k-th directional derivative of S_w by C_k a^(k−4). Polarization gives the corresponding multilinear bound if desired.

With y=β^(1/4)z, retain the following **exact** tensors at z=0:
```
L_w=β^(3/4) D S_w,     Q_w=β^(1/2) D² S_w,
C_w=β^(1/4) D³ S_w,     G_w=D⁴ S_w.
```
The true conditional exponent β[S_w(z)−S_w(0)] differs from their degree-four Taylor polynomial P_w(y) (standard factorial denominators) by at most C a β^(−1/4)|y|⁵. The bound is uniform over all fibers and all y in the rescaled disk. In particular it is at most C a Z |y|⁴ there. Neither the number of links nor uncontrolled higher Taylor terms obstruct the two-amplitude critical scaling.

## The native signed factors: fourth and higher orders paid

On each slab use its exact signed smearing and divide out the explicit constant c₀ b as in the prior calculation. Call the resulting marks H_i,w(z). Each is a fixed polynomial stencil in compact links, multiplied by a^(−4) and smeared with uniformly bounded discrete total variation. Each k-th derivative therefore satisfies the same C_{i,k} a^(k−4) bound, irrespective of roughness, because each fixed monomial uses only a bounded number of factors. No replacement by a plaquette proxy is made. For covariance subtract H_i,w(0), which is constant on this fiber. The **complete** signed measurement then obeys
```
√β (H_i,w(β^(−1/4)y)−H_i,w(0))
= β^(1/4) DH_i,w[y] + (1/2) D²H_i,w[y²]
  + (β^(−1/4)/6) D³H_i,w[y³] + R_i,
|R_i| ≤ C_i β^(−1/2)|y|⁴.
```
In particular a generic rough fiber cannot quietly be declared even: both linear and cubic terms must be paid, or shown to vanish by an actual symmetry.

## Sufficient uniform criterion, and a hard limit on its scope

For any sequence of rough fibers on which the four action tensors and the three scaled tensors for each mark tend to finite limits and G_w[y⁴]/24≥c|y|⁴ uniformly, the rescaled law and all fixed polynomial moments converge to the normalized degree-four Gibbs density exp(−P(y))dy. Indeed the uniform remainder is at most CaZ|y|⁴, and the lower-degree bounded terms can be absorbed by a fraction of the quartic cost plus a fixed constant. On bounded y the remainder tends to zero. The covariance β Cov(H₁,w,H₂,w) converges to the covariance of the two resulting cubic polynomials under this actual conditional limiting law. The unfactored covariance still includes (c₀ b)². The result therefore isolates which finite set of actual random exterior quantities require estimates; no claim is made that they are tight under the original marginal.

Uniform quartic coercivity is false over all legal transverse coordinates. For even N multiply the prescribed coherent field, on every link of direction μ, by the central sign (−1)^(Σ_(ν<μ)x_ν). Each plaquette is then multiplied by −1, including seam faces; the anchor direction-1 links are unchanged and the signs can be moved entirely into the frozen residual coordinates or unedited links. These central multipliers commute with every amplitude motion. Consequently S_w(z) equals twice the number of plaquettes minus the original coherent action for **every** z and the critical quartic changes sign. The argument also explains why a deterministic uniform lower bound on all transverse fibers cannot be substituted for a source-weighted prevalence estimate. This specific adverse fiber is high-action and supplies no typicality result. Standard small-volume background is reviewed by [van Baal](https://arxiv.org/abs/hep-ph/0008206). A generic compact smooth-factor Taylor reduction, even with the exact source, does not rule out Maxwell or slowly decaying neutral comparators.

Next: estimate the first uncompensated actual exterior tensor at the critical scaling, starting with β^(3/4) DS_w or a justified rough-fiber centering, with the separated source weights. Do not infer its tightness from the higher-order remainder or from conditional two-slab positivity.

Verification: exact Taylor and quartic-domination proofs; independent compact products give 8,192 arbitrary-background action Taylor checks and 15,600 exact periodic sign-incidence checks. No ambient covariance bound or physical spectral claim follows.

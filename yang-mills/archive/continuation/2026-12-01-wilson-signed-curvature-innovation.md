# Signed curvature innovation from an actual Wilson link elimination

**Scope:** finite-cutoff isotropic four-dimensional SU(2) Wilson measure, one link conditioned on its actual complement. This is a test of a magnitude mechanism, not a further orientation-tube approximation. It does not give signed long-distance transport, a continuum estimate, or a mass gap. Wilson action convention follows [Wilson's plaquette formulation](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.10.2445), with the one-link density derived below.

## Exact conditional curvature Gram

Orient the six faces incident to a selected directed link so its quaternion X occurs forward in each trace. Let their unit-quaternion staples be B_i, with face trace w_i = X·B_i. The frozen-exterior density is exactly proportional to exp(β X·A), A = Σ_i B_i, against S³ Haar. Write n=A/|A| and κ=β|A| for A≠0. In the orthogonal splitting X = x n + Y, B_i=b_i n+v_i, axial symmetry implies E[Y|ext]=0, E[(x−E x)Y|ext]=0 and E[YYᵀ|ext]=τ(I−nnᵀ), with τ=E[1−x²|ext]/3. Put σ²=Var(x|ext).

For rescaled face curvature G_i=β(1−w_i), including with any exterior-measurable weights or centering constants, the conditional covariance is exactly

    Cov(G_i,G_j | ext) = β²[σ² b_i b_j + τ (v_i·v_j)].

In particular, a weighted mark c uses the *vector* Σ_i c_i v_i, not Σ_i |c_i v_i|. The conditional covariance is a sum of a rank-one radial Gram and a rank-at-most-three angular Gram. The uniform sum of the six incident energies has zero angular innovation because Σ_i v_i=0, not because individual angular covariances are positive. This exact local cancellation does not show the sum has a small radial innovation or that uniform six-face weights persist after eliminating another link. For A=0 the conditional Haar Gram is β²(B_i·B_j)/4.

## Negative entries persist inside small-field exteriors at the curvature scale

Choose the opposite faces displaced by one lattice unit in ±e₁ from the selected e₀ link. Starting with all exterior links equal to identity, put exp(+θ u) and exp(−θ u) on their respective far e₀-parallel edges, for a fixed unit imaginary quaternion u. These edges are distinct and belong to no other face through the selected link on a box with no short wraparound (spatial/temporal sides ≥5 suffice). The remaining four staples are identity. Thus n=1, κ=β(4+2 cosθ), b_+=b_−=cosθ and v_+=−v_−=sinθ u. Completing X=1, every plaquette in the box is within angle 2|θ| of identity; the entire exterior genuinely admits a small-field completion. A neighborhood of these exterior values has positive measure on every such finite torus at finite β. No β-uniform probability for this specific neighborhood is asserted.

Take θ=s/√β. The polar measure of α=arccos x has weight sin²α exp[κ(cosα−1)] dα. After z=√κ α, all fixed scaled radial moments converge by dominated convergence, using sinα≤α and 1−cosα≥2α²/π². The limiting z is the Euclidean length of a standard three-dimensional normal, and κ(1−x) converges in every fixed moment to z²/2. Consequently κ²σ²→3/2 and κτ→1. The exact pair covariance therefore has the limit

    β²[σ² cos²θ − τ sin²θ] → 1/24 − s²/6.

For fixed s=1 the limit is −1/8, whereas for s=0 it is +1/24. The threshold |s|=1/2 is only a leading-order sign boundary. A fixed nonzero negative response occurs at an angle of order β⁻¹ᐟ², not just in order-one bad plaquettes. This is a counterexample to any **pointwise conditional nonnegative off-diagonal scalar curvature response** based solely on the stipulated small-field exterior. It is not a counterexample to an annealed inequality, reflection positivity, a physically normalized decay bound or known gauge-theory correlation inequalities with different hypotheses.

## Independent numerical check of coefficients (diagnostic only)

One-dimensional midpoint quadrature in z on [0,min(16,π√κ)], 16,384 steps, s=1. Integrate respectively 1, D, D², β sin²α/3 against sin²α exp[−2κ sin²(α/2)], D=2β sin²(α/2); normalize and form the covariance as cos²θ Var(D)−β sin²θ·E[β sin²α/3].

| β | Var(D) | E[β sin²α/3] | conditional pair covariance |
| ---: | ---: | ---: | ---: |
| 8 | .042962065 | .164774790 | −.120210713 |
| 32 | .041991873 | .166222999 | −.123805468 |
| 128 | .041748029 | .166557559 | −.124701546 |
| 512 | .041687011 | .166639502 | −.124925398 |
| 2048 | .041671753 | .166659883 | −.124981350 |

## What remains

When both marks are projected over a hidden link, total covariance has two terms: this conditional innovation Gram and the covariance of the *projected mark means* over the physical Wilson exterior. For disjoint marks that never see the same selected link, that link has no common innovation at the initial layer. No claim about the projected exterior covariance follows from the local sign test. The actionable next test is to apply the signed Gram to a shared exterior **with nonoverlapping selectable links**, and determine whether the actual spatially weighted scalar source has enough divergence cancellation to suppress the innovation while controlling the remaining projected means. Do not replace signed transport of the magnitude by a nonnegative per-face comparison.
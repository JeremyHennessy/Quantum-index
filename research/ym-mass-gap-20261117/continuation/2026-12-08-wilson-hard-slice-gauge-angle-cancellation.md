# The gauge Jacobian cancels the hard-slice angle at every flat periodic holonomy

December 8 UTC · Track A C/D1. Extends the [full fixed-box Laplace integral](2026-12-08-full-periodic-wilson-central-logarithm.md) by computing one actual Wilson leading-order weight and its volume dependence. It is exact for the leading Gaussian density along flat constant links in the specified chart, not an estimate of the nonlinear integration error.

## Gauge plus hard coordinates for the actual Wilson Hessian

Use left-translated link tangent coordinates. Around a commuting constant flat tuple V, parameterize locally by the four constant links, mean-zero modes Y satisfying the **ordinary, unshifted** divergence constraint, and ordinary mean-zero site gauge directions. Take gauge parameters at the identity; the Jacobian of their exponential there is one. Haar in left tangent frames is Euclidean volume times a background-independent normalization. Keeping the constant link coordinates in Haar volume means their block adds no extra weight in the following comparison. The gauge orbit and hard-link linear map in each nonzero momentum block suffices to compute the **unweighted** leading Laplace density; an arbitrary deliberate chart bump is not being evaluated.

For a charged character let q=2πk/N, k≠0, p=q+θ/N with each principal θ_i∈[−π,π], and d(q)_i=e^(iq_i)−1. Write Q=d(q), P=d(p), and let E=Q^⊥. In a compatible left frame the differential of the gauge directions is P times a scalar, and the exact Wilson Hessian at flat V is the curl square |P∧w|² (a fixed scalar convention cancels in ratios). The former statement follows by differentiating U_μ(x)→g_x U_μ(x)g_(x+e_μ)^*; the latter by differentiating the plaquette at identity holonomy. The ordinary divergence-free coordinates use E, not P^⊥.

The slice angle is nondegenerate uniformly when the twist is in the principal cube. Choose each q_i in [−π,π]. For any nonzero q_i the two sines in d(q_i)=2i e^(iq_i/2) sin(q_i/2) and d(p_i) have the same sign, and their ratio of magnitudes is at least 1/2: |p_i|≥|q_i|/2 and |p_i|≤3π/2 suffice. Since |θ_i/(2N)|≤π/4, the real projection satisfies Re(Q*P)≥||Q||²/(2√2). The other sine ratio is bounded (sine has Lipschitz constant one and sin(|q_i|/2)≥|q_i|/π); for the coordinates q_i=0 the contribution to ||P||² is O(N⁻²), while ||Q||²≥16/N² at a nonzero label. Thus ||P||≤C||Q|| and the angle cosine below is bounded away from zero uniformly. The proof explicitly excludes k=0 and keeps that mode outside the Gaussian chart.

## Cancellation in the correctly weighted Laplace coefficient

Define c=|Q*P|/(||Q|| ||P||). The determinant of the Hermitian form |P∧w|² on an orthonormal basis for E is
    ||P||^(2(d−1)) c²,  d=4.
Indeed I−PP*/||P||² compresses to E as identity minus rank one of trace 1−c². For the gauge-plus-hard coordinate map (η,w)↦Pη+w, its volume determinant is ||P|| c, since only the component perpendicular to E contributes. Hence the Gaussian determinant and Haar Jacobian together give, per eigencharacter in the complex Fourier representation of the real cochain,
    (||P|| c) / (||P||^(d−1) c) = ||P||^(-(d−2)).
The real determinant is computed by all complex Fourier eigenvalues with their reality pairing, not by counting every complex mode twice. For the SU(2) adjoint the neutral component is unchanged, and the two conjugate charged components give total hard log-density ratio
    −2 [L_N(θ)−L_N(0)]
in d=4, with L_N the [moving soft-mode scalar log product](2026-12-08-flat-wilson-moving-soft-determinant.md) omitting k=0 in this principal chart. Consequently the change of the **actual flat leading hard weight** is bounded above and below uniformly in N, by exp(±C|θ|²). Ignoring the gauge Jacobian would leave in a spurious slice-angle factor and the wrong eigenvalue power. Switching principal chart across a tie is a separate hard/soft splitting issue; swapping equal omitted eigenvalues keeps this scalar ratio continuous there. The leading weight statement includes configurations approaching a central flat tuple, not generic nonflat backgrounds.

## What is still missing

The angle cancellation pays one flat normalization factor in actual Wilson coordinates, beyond merely computing a comparison determinant. It does not control the measure or chart Jacobian with nonzero hard fluctuations, or the source-weighted nonlinear remainder. The retained coherent scales and the soft rank seam must remain in the interacting calculation. There is no inference to the normalized local stress trace, its inverse moment or the mass gap. For background on twisted determinants see [Friedli](https://doi.org/10.4171/aihpd/66) and on small-volume gauge modes [van Baal](https://www.actaphys.uj.edu.pl/fulltext?page=295&series=Reg&vol=20); the normal determinant calculation is not a priority claim.

Next test: find and bound a nonflat deformation contribution measured after the exact gauge-angle cancellation, preferably for the complete source at separated supports. If a flat-background normalization stays bounded but its first source-bearing correction does not, pivot to a source-specific comparison instead of refining another flat determinant.

Verification: Hermitian rank-one proof and orthogonal volume argument; independent 1,400 exact integer Gram determinant identities plus 25,456 shifted momentum sanity checks. Those finite checks are not a proof of uniform nonlinear behavior.

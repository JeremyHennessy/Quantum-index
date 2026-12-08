# Exact compact magnetic coupling in a helical charged resonance

December 8 UTC · Track A C/D1. Tests the first nonlinear effect of the moving charged modes on the [flat quadratic chart comparison](2026-12-08-flat-wilson-smooth-soft-split.md). These are exact plaquette calculations in a restricted family, with separately specified restricted integration, **not** a covariance theorem for the unrestricted Wilson ensemble.

## A compact nonconstant family with a controlled twist

On the periodic N⁴ lattice use orthogonal imaginary quaternion generators I₁,I₂,I₃. On the covering lattice take g_x=exp(−π k x₁ I₃/N) for fixed integer k, and the constant tuple
    C₁=exp(γ I₃),  C₂=exp(u I₁),  C₃=exp(v I₂),  C₄=1.
Set U_μ(x)=g_x C_μ g_(x+e_μ)^*. All links descend to the torus because g_(x+Ne₁)=(−1)^k g_x, and the central signs cancel in each link expression. A winding loop can carry that center sign; no assertion that a center-twisted transformation is an ordinary periodic SU(2) gauge transformation is needed. Every local plaquette is an exact conjugate of the corresponding constant commutator. U₁ is the diagonal link at angle γ+πk/N. The adjoint rotation of U₂,U₃ has Fourier labels ±k in the x₁ direction. For k not a multiple of N and nonzero angles the fields are nonconstant. The quadratic charged detuning is set by γ, not the literal k=0 label. For the twisted spectrum context see [Friedli, The bundle Laplacian on discrete tori](https://doi.org/10.4171/aihpd/66).

The quaternion commutator identity gives exact plaquette deficits at every site:
    D₁₂=2 sin²γ sin²u,  D₁₃=2 sin²γ sin²v,  D₂₃=2 sin²u sin²v,
and all other planes vanish. The mixed action D₂₃ cannot be separated into scalar actions for the two modes: it is zero in either single-polarization configuration and strictly positive in the combined one. Using a same-color second generator would give zero magnetic interaction instead. In these families the one-link rotations are exact compact links, not a truncation of the Wilson action.

## Physical scaling of the mixed source

Take b=Nβ^(1/4)→∞, γ=α/b, u=x/b, v=y/b. The Boltzmann exponent for the four-dimensional box is exactly βN⁴(D₁₂+D₁₃+D₂₃) and converges to
    2[α²(x²+y²)+x²y²].
Thus magnetic interaction can survive at the same scale as the retained quadratic detuning, even as the individual link fluctuations vanish. The width in the **total charged twist** from the resonance is 2Nγ=2αβ^(-1/4). For mesh a with N a=ℓ, the normalized local magnetic plane source is β a^(-4) D₂₃→2 x² y²/ℓ⁴. For this restricted configuration it is independent of the site. It is neither an independently fluctuating plaquette nor the complete normalized scalar stress source.

## Restricted two-angle law and the near-resonant limit

For each fixed α>0, fix γ as above, integrate u,v independently with constant angular measure on [-δ,δ] (0<δ<π/2), and reweight by the literal compact Wilson factor on this two-angle family. This measure is not a disintegration of the full lattice measure. In x,y variables its normalized limit is the probability density proportional to exp[−2α²(x²+y²)−2x²y²]. The inequalities sin w≥c_δ w for nonnegative w≤δ and sin w≤w give a Gaussian integrable bound on the rescaled density at fixed α and dominate all fixed polynomial moments, including the exact normalized magnetic source. This applies as b→∞ with no separate limit on N at that fixed detuning parameter.

One can then send α↓0 in this limiting family (not interchange with the compact limit). Given X=x, Y is normal with variance 1/[4(α²+x²)]. Its marginal for X is proportional to e^(-2α²x²)/sqrt(α²+x²). For any fixed M, the mass |X|≤Mα tends to zero: its unnormalized integral stays bounded, while the denominator diverges at least logarithmically on α≤|x|≤1. Thus X²/(α²+X²)→1 in probability and in every finite moment. Because the conditional standardized Y can be taken as an independent N(0,1) variable Z, (XY)²=X² Z²/[4(α²+X²)] tends in law and moments to Z²/4. Hence the physical source β a^(-4)D₂₃ has limiting variance 1/(2ℓ⁸) when these limits are taken in order. Two separated copies have precisely that same covariance in this restricted coherent model. No ambient plateau lower bound follows. The restricted law does not normalize at α=0 after removing the angular cutoff; that order of limits is not silently assumed.

## Exact scope and next step

This is a nonlinear compact test of a charged branch, not just a different flat determinant. It gives explicit interactions even with essentially zero quadratic detuning, and shows that independent-mode bookkeeping cannot be carried over to magnetic source estimates without paying this coupling. It neither governs the probability of these configurations under the ambient law, nor gives the sign, magnitude or decay of the full stress trace or the inverse moment. Source normalization, integration over nonconstant hard fields, and the order of continuum and thermodynamic limits remain independent. Next test: establish a source-weighted restriction or cancellation for this coupling in the actual effective law; if the coherent test geometry does not provide that transfer, pivot toward a separated source estimate rather than another deterministic ansatz.

Verification: 5,550 exact rational quaternion checks on 150 families, covering nonconstant conjugation across central seams, the full six-plane action, and winding-sign changes. The closed-form Gibbs limit and variance are analytic; the script does not claim a stochastic or lattice-volume experiment.

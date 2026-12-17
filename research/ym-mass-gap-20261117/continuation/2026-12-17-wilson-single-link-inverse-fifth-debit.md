# One-link conditional elimination with an inverse-fifth remainder

December 17, 2026 UTC · A1/D1, actual compact spatial SU(2) Wilson vacuum, continuous Hamiltonian time, finite periodic regulator. This pays the cubic remainder of a single actual conditional elimination, not the retained source or its physical-scale limit.

Let H=aΣL²+κW, a=(2κ)^−1, Ω its positive normalized ground state, μ=Ω² dm and G=Ω^−1(H−E₀)Ω on L²(μ). The form is a∫Σ|∇u|²dμ. Take the physical gauge-invariant subspace and fix one spatial link e. Let P be conditional expectation given all other links under μ, Q=1−P. Conditioning commutes with gauge transformations since they act separately on the fixed exterior and missing link and preserve μ. These operators act on the true interacting law. No product-vacuum or update-time approximation is used.

## Actual conditional form floor

Split W=W_out+W_e where 0≤W_e≤C from the finitely many incident plaquettes (take a nondegenerate cubic torus). In the Feynman–Kac representation of Ω=e^(TE₀)e^(−TH)Ω, fix an exterior Brownian path and compare two initial missing-link values u and v while dropping W_e at cost between exp(−CκT) and 1. The endpoint functional is positive. For each fixed exterior path replace the remaining link path by its endpoint heat kernel k_(aT). Thus, pointwise for every exterior z,
    Ω(u,z)/Ω(v,z) ≤ exp(CκT) max k_(aT)/min k_(aT).
The factor depending on W_out, the exterior probability, Ω at the final endpoints and the vacuum-energy normalization cancel in this comparison by positivity. Compact SU(2) [short-time Gaussian bounds](https://www.math.uni-bielefeld.de/~grigor/semig.pdf#page=4) give max/min ≤ C exp(C/(aT)) for 0<aT≤1 (cut-locus polynomial losses may be absorbed); take T=1 for κ≥1. Hence the maximum/minimum of the conditional μ density on the missing link is at most Ce^(Cκ), uniformly in volume and in the exterior. In Haar variance choose the Haar mean as a trial center for the conditional weighted variance; comparing max and min of the density and using the first nonzero Haar Casimir gives
    a∫|∇_e q|²dμ ≥ γ ||q||²,   γ≥c a exp(−Cκ),   q∈Q∩H¹.
Use γ=c a exp(−Cκ) below. All exterior derivatives are nonnegative in the compressed form. Thus the Friedrichs operator D associated with restriction of the full form to Q has D≥γ, not a claim about the spectrum of G on physical states.

Domain check at fixed regulator: P preserves H¹ (differentiate the strictly positive smooth conditional density ρ on the compact manifold), so Q∩H¹ is closed in the form norm and dense in Q. For q∈Q∩H¹, the projected differential PGq is L² in the distribution sense: ∫ρq=0 implies that integrating each second exterior derivative against ρ reduces to terms with at most one derivative of q by differentiating this equality twice. On the missing link integrate by parts; drift terms are already first order. Each finite-regulator coefficient is bounded, with no uniform derivative claim. For q∈Dom D, use the form on Q tests and this identity on P tests to get Gq=Dq+PGq in L². In particular D^−j Qf lies in Dom G, j≥1. Alternatively the entire calculation uses smooth physical eigenvectors as tests, followed by spectral calculus. P need not commute with G.

## Cubic remainder for the original mark

Take f to be the complete centered magnetic representative of the original signed homogeneous rest stress after removing its stationary total H only at rest. Keep the original source scaling, including any multiplicative physical factor Z. Put q_j=D^−jQf and b_j=PGq_j. Since Gq_j=q_(j−1)+b_j, q_0=Qf, for a normalized physical eigenvector ψ at ω>0,
    <ψ,f> = <ψ,Pf−b_1> − ω<ψ,b_2> − ω²<ψ,b_3> + ω³<ψ,q_3>.
On 0<ω≤λ this is an exact signed identity; the retained polynomial must be added before squaring. With E the original spectral projector of G on (0,λ],
    ||G^−5/2 E f − [G^−5/2 E(Pf−b_1) − G^−3/2 E b_2 − G^−1/2 E b_3]||
       ≤ sqrt(λ) γ^−3 ||Qf||.
For unweighted shell [η,2η], the analogous bound is (2η)^3 γ^−3 ||Qf||. The moment estimate follows directly from the remainder G^1/2 E q_3, not a sum of uncontrolled eigenvector errors. Two terms instead of three leave ω^−1/2 q_2 in the inverse-fifth amplitude. This explains why a first-order approximation cannot use the same uniform spectral argument. Because the mark is an exact V^−1/2 sum of local defects and conditional projection removes all terms not incident to e, ||Qf|| ≤ C |Z| κ/√V. This gain applies to **one** eliminated link, not a uniform bound for O(V) sequential eliminations. A normalized exterior mean Pf alone is not the correct retained source, even with an actual Q-form floor.

Classical mechanism attribution: [Bach–Fröhlich–Sigal, Adv. Math. 137 (1998), §IV.2, Eqs. (IV.4),(IV.12), Thm. IV.1](https://www.math.toronto.edu/sigal/publications/53.pdf#page=46) gives the Feshbach/Schur elimination and eigenvector reconstruction. The contribution here is its exact three-lift inverse-fifth debit on the original Wilson mark with a volume-uniform, albeit crude, true ground-law single-link floor. It does not replace G by D or by an auxiliary stochastic energy.

## Falsification and next test

Let G on the nonvacuum two-dimensional space have eigenvectors (1,1)/sqrt(2) and (1,−1)/sqrt(2) with respective eigenvalues ε and 1. P retains the first coordinate (and the vacuum); f is the second coordinate. Then Pf=0, D=(1+ε)/2≥1/2, yet the original inverse fifth grows as (1/2)ε^−5. The first induced source −b_1 has first coordinate (1−ε)/(1+ε), so the soft amplitude remains in the retained system. More generally an independent gapped spectator can be eliminated while preserving all Maxwell or logarithmically improved gapless weight already in P. Neither conditionally gapped forms nor cubic error distinguishes these comparators. Coherent modes, hidden light states and cancellations are not discarded. The stronger floor here does not prove the projected signed source small; γ may also be too small relative to the lattice-to-physical conversion on the running coupling path. No isotropic transfer, continuum inverse fifth, or mass gap follows.

Next: bound the *joint* retained signed polynomial using the actual exterior dynamics, or prove a selective cancellation for these induced sources. Do not iterate single-link floors and call them a common gap; the actual extensive retained signed sum remains the obstruction.

[Exact arithmetic fixture](verify-wilson-single-link-inverse-fifth-2026-12-17.mjs).

# A separated Wilson anchor forces slow modes of the single-link heat bath

December 3, 2026 • Track A / C,D1. This is a source-specific obstruction to suppressing the full normalized stress trace by auxiliary single-link relaxation. It uses the actual normalized Wilson page with its full action and source support. It does not identify the update spectrum with a physical transfer spectrum.

## Exact equilibrium comparison within a spatial or spacetime cone
On the finite four-dimensional periodic link lattice use original Wilson Gibbs law μ. Let E_e be conditional expectation given every link except e. Each is a self-adjoint orthogonal projector in L²(μ). The positive heat-bath generator H_hb=Σ_e(I−E_e) has one rate-one update clock per link. For Λ retain only those updates, giving P^Λ_t, also reversible for μ. Each update depends only on links sharing a Wilson plaquette with e, at most D=18 on a nonaliasing lattice. The support graph is the **full Euclidean lattice**; t is only stochastic update time.

Assume F is supported on a set S and G at graph distance at least d≥1 from S. Put Λ={e:dist(e,S)<d}. P^Λ_t fixes G, so even for signed smears the connected pairing is exactly
```
⟨P^Λ_t F_c,G_c⟩_μ = ⟨F_c,G_c⟩_μ,
F_c=F−μF, G_c=G−μG.
```
To compare with the full P_t, use identical initial configurations and identical rate-one Poisson clocks and conditional sampling marks on Λ. An exact measurable sampler depending only on the finitely many staple links exists on this compact link space; it is the same conditional kernel in both chains. At their first difference relevant to S the backward dependency exploration must exit Λ. This requires a nearest-dependency walk of length d with a strictly ordered update at each of its first d vertices. For a fixed walk the expected number of such clock tuples is t^d/d!: repeated visits use distinct-in-time Poisson events and the factorial moment formula, not an independence assertion for repeated clocks. There are at most |S|D^d walks. Uniformly in initial conditions this gives
```
||P_t F−P^Λ_t F||∞ ≤ 2||F||∞ |S|(Dt)^d/d!.
```
The following argument uses only this classical finite-speed machinery (compare [Lubetzky–Sly, §2.1](https://arxiv.org/pdf/1501.00128#page=2)), not a high-temperature Ising contraction theorem. Crucially, all actual Wilson Gibbs conditional laws and the regions outside Λ are kept; this is not a product approximation to μ. Choosing t=d/(4eD) gives error at most 2||F||∞|S|4⁻ᵈ. Multiplying by ||G_c||₁ bounds the error in the original absolute normalized pairing.

## A low-update-energy source pair is compulsory
Suppose |Cov_μ(F,G)|≥c>0 and the preceding covariance error is at most c/4. Set M=||F_c||₂||G_c||₂≥c and λ=t⁻¹log(4M/c). Let E_lo be the spectral projection of H_hb onto [0,λ]. The high-spectral pairing has absolute value at most e^(−tλ)M=c/4. Therefore
```
|⟨P_t E_lo F_c,E_lo G_c⟩| ≥ c/2,
||E_lo F_c||₂ ||E_lo G_c||₂ ≥ c/2.
```
The exact inequalities no longer involve a global Gibbs tail or a spectral count; they concern the full two source vectors. The only joint heat-bath fixed functions are constants: zero Dirichlet form means independent of each link almost surely, and equivalence of the strictly positive finite Wilson law to product Haar promotes this to the common coordinate-independence statement. Thus the displayed weights have no zero-energy constant part. Gauge equivariance of the conditional expectation implies all projections preserve the gauge-invariant subspace, so this is genuine positive *gauge-invariant update spectrum*.

Apply this to any qualified full native trace pair on ordered sufficiently deep pages with physically separated compact supports and nonzero connected limiting pairing, using the [original stress anchor and normalization](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md). Fix an eligible period with a nonzero anchor bounded away from zero along its mesh sequence; zero-mass signed smears are centered by translation invariance, or use the already qualified connected anchor. Bounded test masses and the known cutoff envelope give ||F||∞,||G||∞≤a^(−4−o(1)); support sites are polynomial in a⁻¹ and graph distance is ≥c₀/a because each dependency arrow spans O(a) and the chosen torus supports are separated including across seams. Without such a qualified nonzero anchor this inference is not licensed. On admitted pages the covariance error is faster than any power of a, λ≤C a log(1/a), and each separate squared projected norm is bounded below by c²/(4 times the other source's full squared norm), hence by a constant times a^(8+o(1)). The gauge-invariant mean-zero heat-bath gap is therefore no larger than C a log(1/a) in unit rate per link. This implication is from the actual normalized anchor, not from guessing the amplitude of the bare thermal stencil.

## Consequence and limits
Uniform-in-mesh rapid stochastic relaxation in this normalization would erase a correlation already known to be nonzero, so it cannot be used to prove a physical decay estimate by itself. The result leaves genuine heat-bath low modes to control, rather than hiding exterior means in a hypothesis of uniform relaxation. This does not say those modes transmit to arbitrarily large physical separation, violate the physical stress moment, or are eigenstates of the physical transfer Hamiltonian. Indeed a gapped continuum theory can have nonzero correlations at fixed physical separation; Maxwell with a nonzero anchor would pass the same obstruction. A viable next step would use the actual Wilson neutral dynamics or an estimate connecting concrete source projections to the physically normalized transfer, not conflate the clocks.

Separate adversarial internal review passed the support-and-envelope-conditioned argument, Poisson ordering, centering, and spectral split. The [exact Ising algebra fixture](verify-native-anchor-heatbath-lightcone.mjs) checked 3904 precone generator coefficients and 24960 detailed-balance identities, not a Wilson simulation or a continuum proof. No priority claim.

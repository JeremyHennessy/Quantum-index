# Actual continuum-time marked retained source Schatten bound, with no independent-time Haar density cost

2026-12-29 17:30 UTC, start 55a4a3ece98e28ab355dc4d43aa4765baf5b3750. Track A C/D1. Combines the exact full Gauss integrated transverse retained positive Hilbert–Schmidt path transfer of 17:00 with the original *joint oscillatory Wilson source pressure* of Dec29 03:00. New repeated marked source operator and rare-source tail estimate at same original native period, not a statement of physical inverse-fifth or relative smallness of an arbitrarily tiny full mark. No independent-time product Haar qmax. All continuum time path integrals are those of actual finite spatial regulator/period compact Wilson Hamiltonian, including gauge seams. Original coupling, volume, period, source identities and calibration unchanged. Standard Schatten/trace and positive moment techniques are prior tools, not originality claim.

## 1. Actual bond marks and input pressure (including fallback independent of named-pressure regime)

Retain transverse y,z paths and integrated Gauss seams at each x-slice on a finite periodic cube/rectangle of transverse area A, normal period L_x (write L), and native time B. Let T≥0 be exact symmetric retained path transfer on probability law ν, kernel Z, Z_L=Tr T^L>0. All spatial yz magnetic factors belong to the slice law. Assign to x-bond R_x(t) its actual xy/xz plaquettes plus half yz of each adjacent slice, so Σ_x R_x=V exactly. Given all retained transverse paths and seams, x-bond conditional paths independent; conditional marks R_x include deterministic yz terms, not discarded. For smooth real mean-zero periodic profile χ choose periodic mean-zero primitive g'=χ, I=∫_0^B |g|². Define A_x=A^-1/2∫χ R_x, and exact symmetric M(η,ξ)=Z(η,ξ) E[A_x|η,ξ]. M is bounded HS at fixed B,κ,L_transverse; no mean removed artificially: time translation of actual law makes E A_x=0, including Perron limit whenever it exists. Dependence on seam and full conditional path is retained. The complete homogeneous magnetic root zero-mean temporal mark L^-1/2 Σ_x A_x corresponds exactly to half of signed root J=2V−H in integrated operator response (conserved H cancels); this does not replace conditional kinetic insertions or arbitrary finite-temperature source entries.

The prior actual Dec29 03:00 real-conjugation result in the named plaquette-pressure regime states
 log E_original exp(Σ_p ∫ g'_p(t) V_p dt) ≤ C Σ_p ∫ |g_p|²,
 whenever B max_{p,t}|g_p(t)|²≤c.
Here g_p are arbitrary deterministic smooth real periodic profiles, no independence. The prior regime is actual compatible even/dyadic spatial tori with N≥log(2+κ), B=n b, n multiple four, b∈[2,4], using actual one-time named exponential pressure. Exact archived dependency [joint oscillatory source pressure](../0300/ROOT-ACTUAL-JOINT-OSCILLATORY-WILSON-PRESSURE.md) (original local cycle, preserved separately). Do not extend to unqualified shapes/periods. A fallback with extra κ holds on every actual finite compact geometry: because Γ(G)=(2κ)^-1|∇G|²≤CΣ g_p² V_p≤Cκ Σ g_p² pointwise for G=Σ_p g_p V_p by bounded plaquette incidence, similarity transform of tilted FK evolution by e^G yields hermitian part H−Γ(G) ≥ H−Cκ Σ g_p(t)^2. Periodic G gives trace equality of actual tilted evolution and similarly transformed evolution; positive tilted FK integral bounded by trace norm. Finite Galerkin antisymmetric tensor singular-value differential inequality (Ky Fan) gives trace norm ≤exp(Cκ Σ∫g_p²) Tr_phys e^-BH. Weak compactness for smooth parabolic form solution at each fixed regulator and trace norm lower semicontinuity pass to full compact heat evolution (same prior proof). Thus exact fallback log mgf bound CκΣ∫g_p², no smallness condition. This only pays a κ-dependent bound, but avoids any need to assert named-pressure geometry uniformity for a Perron limit.

## 2. Even same-period marked trace: original interacting source all common levels

Take L even≥4. Because M selfadjoint HS, ||M||_{S_L}^L=Tr M^L≥0, cyclic integral at fixed regulator (bounded kernel, finite measure; L≥2 HS). Absolute value triangle and genuine conditional bond independence give
 Tr M^L ≤ ∫∏_x Z(η_x,η_{x+1}) E[|A_x||η_x,η_{x+1}] ∏ν(dη_x)
 = Z_L E_original ∏_x |A_x|.
This is not independent bond replacement: the final expectation is exact original full gauge path law. For any s>0, |a|≤cosh(sa)/s; multiplying and expanding all cosh,
 E∏|A_x| ≤ s^-L 2^-L Σ_{ε∈{−1,+1}^L} E exp(s Σ_x ε_x A_x).
Each actual xy/xz plaquette coefficient in this last time primitive is s ε_x g/√A; each yz half-shared coefficient s(ε_x+ε_(x−1))g/(2√A). Thus max primitive ≤ s||g||∞/√A; since there are O(AL) plaquettes total, Σ_p∫ g_p² ≤ C L s² I. Joint pressure at actual law applies if B s²||g||∞²/A≤c. Taking Lth root gives the exact source relative-to-unmarked-Schatten bound
 ||M||_{S_L}/||T||_{S_L} ≤ s^-1 exp(C s² I).
Optimize s=min(c'/√I, c'√A/(√B||g||∞)) for I>0, with fixed constants (if I=0 mark identically zero). Put D=√I+√(B/A)||g||∞, then bound C D. For harmonic χ=√2 cos(ωt)/B, I=1/(Bω²), ||g||∞²=2I/B, D≤C√I for A≥1. Thus no temporal Trotter refinement or qmax blowup. If named pressure not qualified, fallback replaces C s²I by C κ s² I for all s and gives C√(κ I) (use √max(1,κ) if desired). No constraint on A in fallback. No assumption of gaussianity or source pointwise relative PSD matrix.

Finite circle low-spatial-band P_η=1_{T≥λ0 e^-η}, λ0=||T||>0:
 ||P_η T^-1/2 M T^-1/2 P_η||_{S_L}
 ≤ e^η ||M||_{S_L}/λ0
 ≤ C e^η D Z_L^(1/L)/λ0.
The inverse here restricted to finite-dimensional nonzero low band. The normalization factor Z_L^(1/L)/λ0=||T/λ0||_{S_L} explicitly retained; may grow at physical size. If same fixed A,B,κ and same retained operators allow an unbounded sequence of compatible even normal lengths in the named-pressure regime, taking L→∞ gives ||M||≤C D λ0 and relative low-band operator bound Ce^ηD. In the fallback all even normal lengths at fixed other geometry valid, so op norm ≤C√(κ I)λ0. At fixed transverse regulator this also bounds source weight from Perron to any low spatial band (sum of squares after relative division ≤C² e^(2η) D²), but not its vanishing with η solely from this norm. For finite physical L use finite original Schatten estimate rather than secretly take Perron limit. Directly addresses previous qmax entropy bound failure, not the proved high-irrep relative-form counterexample (which is for all-state unconditional relative form). No extrapolation of a root norm to full T^-1 M on arbitrarily low λ.

## 3. Actual mixed marked trace and same-period blank spacing

Let a subset of m distinct bonds in an actual L-cycle have possibly different real mean-zero marks χ_i, primitives g_i, I_i, and positive s_i. Other bonds are unmodified T. For absolute cyclic trace of these insertions among blanks, same conditioning and expansion yield
 |Tr(cyclic product)| ≤ Z_L ∏_{i=1}^m [s_i^-1 exp(C s_i² I_i)]
 provided B max_i s_i²||g_i||∞²/A≤c' (a constant accounts for at most two half-site terms at adjacent bonds). Indeed each xy/xz belongs to one marked bond; yz has no more than two adjacent contributions. Sum primitive squares ≤CΣ s_i² I_i, irrespective of unmarked lengths; actual original pressure still required for whole ring. For each mark optimize separately as before, or fallback with κ. This is a no-dilution bound per marked bond, not using Hölder with full L across derivatives.

For integer k≥1 with m=L/k even and equally spaced identical marks, let B_k=T^((k−1)/2) M T^((k−1)/2) (selfadjoint). Cyclic trace equality Tr B_k^m=Tr(M T^(k−1))^m is valid by compact/HS trace ideal rules; actual blank powers k−1 integral, half powers only operator conjugation. Hence
 ||B_k||_{S_m}/Z_L^(1/m) ≤ C D
with identical per-mark cost rather than D^(1/k). It keeps actual period L,B and all common spatial transfer energies. This is an exact marked source propagation norm at continuum native time. No replacement of full source with product of independently centered conditional means beyond the exact conditional factorization.

## 4. Source-weighted rare-mark tail in original path measure

Define M_rare(u) kernel Z E[A_x 1_{|A_x|>u}|η,ξ], so M−M_{≤u}=M_rare exactly in original law. Symmetry inherited from actual symmetric mark and absolute cutoff. For |a|>u,
 |a|1_{|a|>u} ≤ (2/s)e^(−s u) cosh(2s a).
Use previous even marked trace with marked rare cosh factors and same joint pressure. For s≤s_*:=c'√A/(√B||g||∞),
 ||M_rare(u)||_{S_L}/Z_L^(1/L) ≤ (2/s) exp(−s u+C s² I).
Let D_*=√I+s_*^-1. For u≥D_* choose s=min(u/(8C I),s_*) (increase C≥1 if needed): then inverse s≤C D_*, Cs² I≤su/8. Deduce
 ||M_rare(u)||_{S_L}/Z_L^(1/L) ≤ C D_* exp[−c min(u²/I,s_* u)].
The same per-mark rare bound holds in mixed traces and equally spaced blank blocks with actual temporal/volume conditions. This is not punishing all high ancestral noises; exact full retained source ratio includes actual marked rare contribution in an operator norm against original transfer. It is still *absolute relative-to-transfer*, not relative to possibly much smaller actual full M, and not an upper on actual relevant physical spectral source.

For fixed nonzero native harmonic ω∈[ω0,ω1], in illustrative B∼h^-1, A∼h^-2 named-pressure regime, D_*∼√h, s_*∼h^-3/2. Choosing u=D_* log(1/h) gives exp(-c log²(1/h)) in normalized Schatten/mixed receipt, beating polynomial physical calibration in that normalized estimate, not unknown ||T/λ0|| factor nor relative full source. At physical soft harmonic ω∼h, D_*∼h^-1/2, so typical soft source not suppressed. Physical b/time/volume calibration must remain explicit.

## Decision and precise limitation
This is a new direct route around finite-grid qmax blowup from the prior actual high-irrep countercontrol: repeated path-weighted source traces, uniform continuum native-time bounded source relative on qualified low spatial band or finite-ring normalized Schatten. It does not prove physically normalized E_rest convergence, and cannot show spatial detuning equals temporal physical Bohr. Actual physical soft harmonic remains too large; all common thermal energies/near-ties retained. Conditional means not discarded. Need stronger interacting actual source suppression inside low physical band beyond Maxwell or paid relative covariance after hard-frequency subtraction. No physical inverse fifth, dense common threshold, continuum all compact simple groups or external originality established.

Prior archived dependency for the κ fallback: [Dec28 22:30 actual oscillatory Wilson source concentration](../../2026-12-28/2230/ROOT-ACTUAL-OSCILLATORY-WILSON-SOURCE-CONCENTRATION.md), original local proof and verifier, with §2 of Dec29 03:00 extending nonuniform multi-source profiles. The fallback uses the same conjugation/wedge proof with the elementary uniform scalar gradient bound instead of the named pressure. Exact prior receipts accompany those files as historical dependencies.

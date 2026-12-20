# A volume-uniform rare-tail debit for the complete Wilson rest source

Track A C/D1 · base `aaf1db94aaaec32b471fcd78bbdb974cfd725e3b`. The [natural-energy magnetic bound](2026-12-20-wilson-natural-energy-magnetic-chessboard.md) paid clipping at **one** plaquette, leaving its coherent spatial sum open. A compact-time frequency test now pays the full homogeneous sum, with no discarded cross terms and no square-root volume loss, in the same vacuum or cold Gibbs state. A logarithmically moving cutoff makes this removed part summable in the target weighted shell norm. This is a reduction to the ordinary retained stress, not a bound on that stress or a mass gap.

## 1. Rest mark and exact removed term

Use H=−aΔ+Σ_p V_p, V_p=κw_p, a=(2κ)⁻¹ on the same even periodic spatial boxes as the prior chessboard estimate. Write ρ for the vacuum or the original physical Gibbs trace at B≥2+b log(2+κ) for fixed b>0. The original strictly positive transition part of the homogeneous signed Hamiltonian stress is exactly represented by M=2Σ_p V_p/√N: its difference from this magnetic representative is proportional to H, with only zero differences. This is true for all common thermal energies and does not use a low-electrical-label restriction.

Choose a fixed smooth χ with 0≤χ≤1, χ(t)=0 for t≤0 and χ(t)=1 for t≥1. Set R_p=V_p χ(V_p−L), L≥1, and R=2Σ_p R_p/√N. The bounded ordinary source is M−R at this cutoff, with no change of state, Hamiltonian or normalization. The local estimate gives uniformly Tr ρ R_p²≤C exp(−cL), in the actual law. This alone cannot be summed using equal-time covariance: it would permit perfect coherence up to the box size.

## 2. Use the paid real-time cone only to justify a frequency-resolved spatial split

For every p,q, stationarity and Cauchy–Schwarz give

    |Tr ρ [τ_t(R_p),R_q]| ≤ 2(Tr ρ R_p² Tr ρ R_q²)^(1/2) ≤ C e^(−cL).

The same commutator also obeys a volume-uniform, not necessarily small-prefactor, all-distance bound

    ||[τ_t(R_p),R_q]|| ≤ C (1+κ)^4 (1+|t|)
                              exp(−μ d(p,q)+v|t|).

For a derivation, it suffices to consider L≤2κ (larger L makes R identically zero). The multiplication operator R_q has derivatives bounded by C(1+κ)^2 on its single-face stencil. Apply the prior [all-spin magnetic force cone](2026-12-17-wilson-all-distance-magnetic-cone.md) to τ_t(V_p) and B=R_q with that endpoint derivative bound. For the remaining smooth function of τ_t(V_p), extend F(u)=u χ(u−L) smoothly by multiplying by a fixed bump in u/κ equal to one on [0,2κ], and zero outside [−κ,3κ]. Fourier functional calculus and Duhamel's formula for [exp(is τ_t(V_p)),R_q] multiply the cone by at most C∫|s||F-hat(s)|ds≤C(||F||₁+||F‴||₁)≤C(1+κ)^2. The derivative norm is polynomial independent of L in the scoped range; χ derivatives occupy an interval of unit length. Because aκ=1/2, the speed v is independent of κ. This is the standard time-filter/locality method (compare [Nachtergaele–Sims](https://arxiv.org/abs/math-ph/0506030)), here without assuming a spectral gap or using a clustering theorem.

Fix t and take D=C₀[1+|t|+L+log(2+κ)] with C₀ large enough that the outside cone bound is ≤C e^(−cL) exp(−μ(d−D)) on d>D. Use the small state bound inside D and the decreasing cone outside. The cubic lattice shell volume gives, for each reference p and all original ρ above,

    Σ_q |Tr ρ [τ_t(R_p),R_q]|
        ≤ C e^(−cL) [1+|t|+L+log(2+κ)]³.

When the torus fits inside the radius the same estimate follows from its count; there is no extensive residual. Each local commutator used the actual shared link law; no independence or vanishing exterior covariance was assumed.

## 3. Full original positive shell and calibrated clipping error

Let η∈(0,1] be a lattice-unit frequency resolution, and h_η(w)=(w/η)sinc(w/(4mη))^(2m), m≥5. This odd kernel is nonnegative for w>0, is bounded below on [η,2η], and has an L¹ sine kernel of uniformly bounded norm supported on |t|≤1/(2η), as used in the [actual diagonal-to-rest bound](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md). The normalized complete commutator for R is 4/N times the sum of the local rows. Summing costs only the bounded number of plaquette orientations per site once the per-row estimate is used. Pair all original positive Bohr differences (with the original ρ_i−ρ_j weights); the same h test therefore gives

    μ_R([η,2η]) ≤ C_m e^(−cL) [1+η⁻¹+L+log(2+κ)]³.

For any shell I, √μ_F(I) is the Hilbert norm of the array of actual F matrix elements with the common positive transition weights. Thus the **unchanged** and clipped full rest sources satisfy

    |√μ_M(I)−√μ_(M−R)(I)| ≤ √μ_R(I).

This is a norm comparison and keeps the shared signed transition term. It does not assign independent spectral measures to the local summands. The clipped source is not a replacement physical hypothesis.

For a physical shell [r_j,2r_j], suppose the actual calibration is ω_phys=c_time ω and mark_phys=Z times the lattice mark, with c_time>0. Then use η=r_j/c_time when η≤1, multiplying the squared tail bound by |Z|². Put A_j=1+c_time/r_j+log(2+κ). For a sufficiently large constant K, choose

    L_j = K[1+j+log A_j+log(1+|Z|)+log(1+r_j⁻¹)].

Since A_j+L_j≤A_j(1+L_j), the cubic polynomial in L_j is absorbed by part of the exponential, and the remaining terms make r_j^(-5)|Z|²μ_Rj([r_j/c_time,2r_j/c_time]) ≤ C 2^(-j) uniformly for prescribed calibrated choices. If a cutoff exceeds 2κ the actual removed part is zero, and the estimate remains valid. By the reverse triangle inequality followed by ℓ² in shells, the original weighted inverse-fifth target and the moving-cutoff ordinary source differ by a finite, uniformly priced seminorm. This does not prove a calibration or mix data from different η in one physical spectral measure. It is a per-shell comparison, valid before the prescribed limits and with its uniform upper bound available after any separately justified limits.

## Scientific decision

The earlier warning against summing local clipping errors is resolved in this **finite-resolution retarded** sense, and with a moving cutoff. A fixed small norm of a clipped vector could still carry a line of weight ε² at positive frequency δ→0, yielding ε²δ⁻⁵; the fixed-L statement is therefore not an inverse-fifth bound on that omitted operator alone. Nor are first/third moments, natural-energy tails and locality enough to rule out the established massless Maxwell or log-soft rest spectra. The remaining obligation is the interacting **connected ordinary** rest shell with actual calibration. Hidden states and common mass gap remain separate. Next test a bound on that retained signal directly, not another refinement of the paid rare-field debit.

[Internal replay](verify-wilson-volume-uniform-rest-tail-clipping-2026-12-20.mjs): 39,521 explicit cone/cap spatial sums, positive-window constants and scaled dyadic tail-budget checks. Analytic Wilson cone and Gibbs spectral pairing were not replaced by those fixtures. No external referee or physical gap assertion.

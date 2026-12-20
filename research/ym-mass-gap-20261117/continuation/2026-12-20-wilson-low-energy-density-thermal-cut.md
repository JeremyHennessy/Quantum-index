# The entire sufficiently low energy-density sector is negligible in one original Wilson thermal regime

Track A C/D1 · December 20 UTC. The [preceding interacting bound](2026-12-20-wilson-direct-thermal-band-entropy.md) applied to polynomially many selected states. Here there is **no rank hypothesis**: at a fixed original positive thermal period, for an explicit nonzero magnetic interval, every pair with at least one sufficiently low-energy-density endpoint makes an exponentially small contribution to the complete original scalar detector. A separate colder clock is used only to prove a positive trace upper bound, never to change the measured signed estimator or to approximate the state by a vacuum.

## 1. Uniform pressure separation from the actual K and fixed periods

Use the established notation: even spatial cubic L, v=L³, native T(s), physical top Λ(s), fixed electric β>0 and one-link gap Δ, c=13, x=I₂(β)/I₁(β). Let A=T(s)/Λ(s) on the physical Hilbert space and Z_m=Tr_phys A^m. Fix integers N≥7n, n≥1, and let m>N. The previous lower bound is

    log Z_N / v ≥ b_N−a N s²,     b_N=¼ log(1+x^(4N)),   a=63c/Δ,
    |cs|≤Δ/16.

For the upper bound at period m only, let z_m be the unmarked **one-link** electric trace. The full ungauged product base path measure has partition z_m^(3v). Hölder over c disjoint-link spatial colors reduces the finite-period exponential tilt to one plaquette at a time exactly as before. For one plaquette Y=Σ_(t=1)^m χ₁(U_{p,t}) has |Y|≤2m and symmetric law: multiply one of its links at **every** time by the center sign, preserving the one-link periodic path. Thus E exp(cs Y)=E cosh(cs Y)≤exp(2c²m²s²). Division by c in Hölder and 3v plaquettes gives the magnetic debit 6 c m² s² v. Taking the physical trace only reduces a positive spectral trace. Also Λ(s)≥1: use the constant vector in the full positive operator K^(1/2)e^(sV)K^(1/2), apply Jensen with Haar mean zero for V, and recall that the full top lies in the physical sector. Therefore

    log Z_m / v ≤ 3 log z_m+6 c m² s².

Choose any finite integer m>N such that 3 log z_m≤b_N/4. It exists by the trace-class compact electric operator with simple eigenvalue one; for example z_m−1≤(1−Δ)^(m−1)(z_1−1). Choose |cs|≤Δ/16 and (aN+6 c m²)s²≤b_N/4. Then
    Z_m/Z_N ≤ exp(−b_N v/2).
These choices are independent of v, constrain an actual nonzero interval for s, and require neither a small norm for the full magnetic potential nor a physical vacuum gap. The upper bound uses the full electric product only as an upper bound; the actual Z_N lower bound counted independent physical Gauss vectors, not colored nonphysical states.

## 2. Marked low-energy-density contribution, all other endpoints kept

Put e_a=−log(λ_a/Λ)≥0, the vacuum-relative excitation in **step** units, so the physical energy is e_a/h. Let the cutoff be e_a≤εv. In the positive five-duration spectrum orient each pair by λ_a>λ_b. If either e_a or e_b is below the cutoff then e_a is below it; conversely the condition on e_a includes all such pairs. The detector's prefactor simplifies to 2|D_ab|²/(λ_a² v) times w_a and its duration quotient is at most 7n². Sum the whole row in b via ||D||≤C(β,|s|) vΛ, as in the previous proof. The low endpoint contribution is bounded by

    C(β,|s|) n² v / Z_N · Σ_(e_a≤εv) exp(−(N−2)e_a)
    ≤ C(β,|s|) n² v exp((m−N+2)εv) · Z_m/Z_N.

For any 0<ε≤b_N/[4(m−N+2)] this is at most C(β,|s|) n² v exp(−b_N v/4). This is a bound for **all** low-density common energies, even if the number of states there grows exponentially. The factor +2 is the actual native marked inverse-eigenvalue debit; bounding only the Gibbs probability and ignoring that factor would not prove the detector claim. The same result holds after fixed physical calibration with the specified h²Q_h² factor. At fixed n the estimate loses no high-frequency endpoint constraint. It does not bound the same original detector restricted to high common energies.

## 3. Sharp logical limitation: a gap in the vacuum does not cure hot transitions

An extensive tensor product with on-site spectrum (0,1,1+δ), δ>0, has a vacuum gap of exactly one. Take a local selfadjoint mark with unit offdiagonal element between levels 1 and 1+δ only, and a homogeneous sum divided by √v. The normalizing partition is (1+e^(−N)+e^(−N(1+δ)))^v at h=1. The exact complete spectator trace cancels all but one local partition factor, so the forward weight at δ is e^(−N)/(1+e^(−N)+e^(−N(1+δ))), independent of v. It stays nonzero as δ↓0 at fixed N. It is also a valid native slope comparator: deform the on-site Hamiltonian by this mark before exponentiating; the original-step midpoint form multiplies the local entry by (1−r)(1+r)/(2rδ) with r=e^(−δ), tending to one. Thus a strictly gapped vacuum can have arbitrarily soft forward thermal pairs with extensive common energy. At fixed N the two inverse moments are different; a thermal near-zero obstruction is not a vacuum threshold obstruction. This control does not assert a corresponding Wilson lower bound and does not interchange limits.

For the actual Wilson result the allowed s and ε shrink with colder N in this proof; the positive thermal complement, continuum scaling, complete source calibration and zero-temperature low-frequency bound remain unpaid. A real next target is a **local** source-weighted comparison at fixed physical resolution, not finer sorting of low-density bands or division by a global partition.

[Fixture](verify-wilson-low-energy-density-thermal-cut-2026-12-20.mjs): 834 exact heat-cut and full spectator-sum identities, alongside the analytic Wilson proof. No production, manuscript, external or threshold claim.

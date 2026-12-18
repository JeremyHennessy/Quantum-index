# A volume-uniform signed Wilson susceptibility trace under inhomogeneous coupling averages

2026-12-18 UTC · Track A/C–D1. Exact physical Gauss sector of the continuous-time compact spatial SU(2) Wilson Hamiltonian at finite spatial regulator; one fixed original lattice Gibbs period or the vacuum. This extends the [one-parameter homogeneous Ward sweep](2026-12-17-wilson-fixed-period-coupling-susceptibility.md) to simultaneously varied blocks and the full positive response matrix of their signed sources. It is **not** an estimate at the prescribed homogeneous coupling or an infrared improvement in exponent.

## 1. Literal gauge-invariant nonuniform experiment

Assign every original kinetic link and magnetic plaquette exactly once to any finite list of blocks, with no removal of straddling terms, and let T_i,V_i ≥0 be those parts of T_0/(2κ),κ W. Denote the original spatial site count by N. Put
```
H(t)=Σ_i (e^(−t_i) T_i + e^(t_i) V_i),          H(0)=H_original
S_i(t) = ∂_iH(t)/√N = (e^(t_i) V_i − e^(−t_i) T_i)/√N .
```
The sum at zero is the full signed original Hamiltonian source. At a general t all Wilson and Gauss interactions are kept with the indicated positive coefficients. Average the spectral responses over a smooth positive joint t-density ρ with coordinate scores bounded by L, i.e. |∂_i log ρ|≤L, and marginal moments E exp(±t_i)≤M uniformly. No independence of coordinates, geometry restrictions on the partition, or room for a missing exterior term is needed. For example independent marginals proportional to sech(t_i/δ)^2 meet both conditions for 0<δ≤1 with L=2/δ, and have bounded M in that range. Only the averaging is probabilistic; no disorder is inserted in the intended theory.

At any fixed t let μ_ij be the matrix-valued spectral measure at true positive frequencies, from Gibbs differences p_a−p_b times transition outer products of the S_i, or ground-state matrix elements in the vacuum. Use the real symmetric form for real tilts. Define Q_ij=∫ μ_ij(dw)/w and let Z_ij be the centered exact energy-block covariance (zero in the vacuum). Both matrices are positive semidefinite. For f(t)=F(t)/N, the exact fixed-period Hessian is
```
∂_i ∂_j f=δ_ij ⟨e^(−t_i)T_i + e^(t_i)V_i⟩/N −2Q_ij−β Z_ij .
```
In the Gibbs case this is the Duhamel canonical correlation, with two orderings on the positive Bohr differences and a separate stationary block. The derivation in the one-parameter note applies by taking any real directional derivative and polarization. All coefficients share an elliptic form core on the compact configuration manifold and preserve the gauge sector. No low-spin, conditional-mean, hot common-energy, or off-diagonal matrix entries are dropped in defining the response.

## 2. Why the energy needed for the integration is uniform even for unbounded tilts

For a fixed unperturbed vacuum trial vector the variational upper bound, then averaging, gives E F_β(t)/N≤M E_0(0)/N≤C M, with the same vacuum argument. Use the established [uniform unperturbed energy bound](2026-12-17-wilson-rest-dynamic-lower.md); ground-state positivity and Gauss invariance are retained in the trial vector. For Gibbs the thermodynamic energy satisfies
```
⟨H(t)⟩_β ≤ 2 F_β(t) − F_(β/2)(t) ≤ 2 ⟨H(t)⟩_(trial) + (2/β) log Tr_full exp(−β T(t)/2).
```
The first inequality is the chord bound for concave −log Z(β) (its derivative is the internal energy); the second is min–max because V≥0 and because dropping the Gauss projection can only enlarge the free-kinetic heat trace used for this lower free-energy bound. The independent link kinetic trace factors. The S³ spectrum has multiplicities (n+1)² and eigenvalues a fixed multiple of n(n+2). Comparison of its series to a Gaussian integral yields log trace ≤ C + (3/2) log_+(1/s) for heat parameter s. In the present product the parameter is proportional to β e^(−t_i)/κ. Thus E log trace ≤ C N[1+log_+(κ/β)+ max_i E(t_i)_+], where the notation E max_i^m here means the **maximum of the marginal expectations** E(t_i)_+, not the expectation of a sample maximum. Each is ≤M. Explicitly this follows by summing the expectation of C+(3/2)(log_+(κ/β)+ (t_i)_+) once per link. For β≥b log(2+κ), E⟨H(t)⟩/N≤C_b(1+M), independent of number or size of blocks.

## 3. Simultaneous matrix trace bound and exact limit of the method

Smooth cutoff integration by parts in the finite-dimensional t-space now gives
```
 E_ρ tr(2Q+β Z)
 = E_ρ ⟨H(t)⟩/N + E_ρ Σ_i (∂_i log ρ) ∂_i f
 ≤ (1+L) C_b(1+M).
```
Indeed Σ_i |∂_i f|≤⟨H(t)⟩/N exactly. First use a nonnegative increasing cutoff to 1 with uniformly bounded coordinate slopes vanishing pointwise; the cutoff derivative term tends to zero by that energy bound. The integral of tr(2Q+βZ) follows by monotone convergence, without assuming its integrability up front. The same proof in the vacuum omits Z.

Therefore for every η>0, E tr μ((0,η]) ≤ η C_b(1+L)(1+M)/2. For a nonnegative matrix including a full band, the operator norm is at most its trace. This pays all real unit directions of the block response, with one averaged trace budget regardless of the number of blocks and one Markov exceptional set for all windows. The unnormalized all-ones block direction has squared length equal to the number of blocks; the trace bound does **not** pay that direction uniformly. The known single homogeneous perturbation remains its own stronger one-direction budget. Both are averages. At fixed physical coupling and normalization neither provides the missing two-marker decay or inverse fifth.

A sharp caution about attempting to shrink δ: repeat independent cells with positive constituents T=e^(−t)(2I+σ_z+εσ_x), V=e^t(2I−σ_z+εσ_x), 0<ε≤1/2, and the original normalization 1/√N under one block per cell. Their exact vacuum inverse-first susceptibility per cell (before 1/N normalization) is
```
 q_ε(t)= ε² / (sinh² t + ε² cosh² t)^(3/2).
```
Writing H as scalar plus d(t)·σ, the offdiagonal squared is |d×d'|²/|d|² and the spacing is 2|d|. Directly |d×d'|=4ε. At zero q_ε=1/ε; on |t|≤ε, q_ε≥c/ε. For sech(t/δ)^2, normalized density ≥c/δ there when ε≤δ≤1; hence averaged q_ε≥c/δ. At each finite ε the independent-cell system has a positive vacuum gap at t=0, zero cross-cell propagation, and nevertheless a sampled coupling spike. At a prescribed original t=0 a uniform transfer from the average is false for these generic hypotheses. The [gapless Maxwell](2026-12-18-wilson-neutral-mixed-gaussian.md) and log-soft inverse-fifth controls also remain relevant: even a pointwise first inverse moment would not suffice. The new result preserves the complete varied block response and handles volumes and high common energies; it should not lead to another generic coupling sweep in place of a genuinely Wilson-specific estimate at the unchanged physical coupling.

Attribution: [Kogut–Susskind's canonical Hamiltonian](https://doi.org/10.1103/PhysRevD.11.395); [Kubo canonical linear response](https://doi.org/10.1143/JPSJ.12.570); prior internal one-parameter identity linked above. The differentiation itself is established machinery, not a manuscript originality claim. [Exact avoided-crossing fixture](verify-wilson-spatial-coupling-trace-budget-2026-12-18.mjs): 136,800 integer checks.

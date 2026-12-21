# A bright thermal resonance of the complete signed Wilson Hamiltonian source

Track A C/D1 · base 41e2150220d27c8e0c586d3807d257306bb5b67b. For the actual compact SU(2) continuous-time Hamiltonian on two adjacent open squares, with equal electric weights on all links and equal magnetic weights on both squares, a hot spectral band contributes a strictly positive limit to the dissipative inverse fifth as magnetic strength tends to zero. Its forward inverse-fifth contribution grows as 1/|g|. At g=0 its signal is identically absent and the vacuum gap remains uniformly positive. This is a fixed spatial chamber in the electric-dominated regime, not the physical isotropic running path or a counterexample to the mass gap.

This is distinct from the prior [finite-step electric crossing](2026-12-20-wilson-source-bright-electric-resonance.md) and [diagonal time limit](2026-12-20-wilson-fixed-period-thermal-no-uniform-time-limit.md): the kinetic operator here is the actual Casimir Hamiltonian at **equal** weights, no time/coupling detuning or mirror-odd mark is used, and the bright coefficient of the homogeneous signed source arises at second order. It complements the [two-square mirror-odd isotropic control](2026-12-11-isotropic-wilson-hot-doublet.md) rather than repeating it.

## Exact Gauss-space band and magnetic coefficients

Collapse the bivalent vertices of the open two-square graph to a theta graph with paths (3,3,1) between its two trivalent vertices. The spin basis has one physical state for each admissible triple (a,b,c) of highest weights satisfying |a−b|≤c≤a+b and even sum. Take a unit real invariant I_(a,b,c) at each trivalent vertex, and the same orientation from one vertex to the other. In the raw orthogonal basis f_(a,b,c)=<I, (D^a⊗D^b⊗D^c)(U) I>, the squared Haar norm is 1/[(a+1)(b+1)(c+1)]. This follows directly from coefficient orthogonality; the gauge-invariant functions of the subdivided path holonomies have the same norm. The ordinary holonomy action by fundamental trace is described in [Borja–Díaz-Polo–Garay–Livine, holonomy-operator section](https://arxiv.org/pdf/1006.2451#page=8).

In fixed electric energy units H(g)=K+gV, with K=3a(a+2)+3b(b+2)+c(c+2) on the corresponding basis vector and V the sum of the two fundamental plaquette traces. Up to an irrelevant constant the Wilson magnetic potential 1−Tr(U_p)/2 is g<0 in these conventions. Use the full signed scalar (K−gV)/sqrt(v) with fixed spatial normalization v (e.g. six sites). Its positive-frequency entries equal those of −2gV/sqrt(v) exactly because the difference is H(g)/sqrt(v). No electric off-diagonal entry is discarded by hand.

For one trace on paths i and j, consider inputs a,b on those paths and c on the spectator path (permute labels as needed). Write ε,ζ∈{−1,+1}. The raw coefficient to (a+ε,b+ζ,c), if admissible, is

    [2(a+1+ε)(b+1+ζ) − εζ(Cas(c)−Cas(a)−Cas(b))]
      /[4(a+1)(b+1)],  Cas(x)=x(x+2).

For a direct derivation, the fundamental trace is twice the matrix coefficient of the unit two-spin singlet. On each marked edge the plus/minus spin projector is (d_a^ε+ε σ·J)/(a+1), where d_a^ε=(a+1+ε)/2 and J is the original spin generator. Multiply the two projectors and take expectation in I⊗singlet. The singlet has zero single-spin mean and <σ_i^r σ_j^s>=−δ_rs. The original invariant has <J_i·J_j>=(Cas(c)−Cas(a)−Cas(b))/8 by total-spin zero. Tensor product multiplicities are one; the output lies in the unique invariant, so the coefficient between raw matrix coefficients is twice this probability, with both ends of the gauge graph projected. This gives the displayed formula, also checking phases without a convention for 6j signs.

The entire K=96 space P consists of (0,4,4),(1,4,3) and their reflections (4,0,4),(4,1,3), by finite enumeration of the nonnegative Casimir terms. The first off-band electric energy denominator is bounded away from zero because K is integral and has compact resolvent. A=PVP has two raw blocks [[0,1/2],[4/5,0]], giving orthonormal off-diagonal √(2/5) and slopes ±s with s=√(2/5). The entire quadratic coefficient is

    C = PVQ(96−QKQ)^(-1)QVP
      = diag(c₀,c₁,c₀,c₁), c₀=−247/9900, c₁=−601/8568.
    d=c₀−c₁=106489/2356200.

The two-step parity patterns are zero or (1,1,0) on (a,b,c), so first-to-second types cannot mix; reflected pairs cannot connect in two steps because an outer label differs by more than two. The diagonal exact sums for the first two states are respectively −3/100+1/36−1/44 and −1/16−1/80+15/544+1/7200−4/175. This includes every actual one-plaquette intermediate outside P because trace multiplication changes only two labels by one; no spectral truncation is assumed.

## Physical source and original Gibbs weights

The canonical analytic isometry U_g for this full isolated cluster has U'_0=Q(96−QKQ)^(-1)QVP and no first-order P block. Thus U_g*H(g)U_g=96I+g A+g²C+O(g³) and U_g*VU_g=A+2g C+O(g²). For the two moving slope projections P_±(g) in the canonical coordinates, project the first identity across them. The off-diagonal block of H(g) is exactly zero, so the corresponding block of A is −g times the block of C plus O(g²). Hence the squared block of the full signed source is

    (4g⁴/v)||P_- C P_+||_HS²+O(|g|⁵),    ||P_- C P_+||_HS²=d²/2,

where P_± are the original A slope projections from the two identical blocks. On either slope reflection exchanges the two square-orientation pairs, leaving one even line and one odd line in this two-square graph. The exact full scalar is reflection even, so any intra-slope positive lines between the two descendants have zero mark, including if degeneracy persists. Across slopes the positive physical difference is ω=2s|g|+O(g²). The formulas for g<0 exchange low and high slope groups without changing the coefficient.

Use the actual original trace denominator Z(g)=Tr exp(−βH(g)), β>0 fixed. Its continuity follows by the minmax bound for the bounded multiplication perturbation and the trace-class electric Gibbs state; shifting H by its vacuum value cancels in each normalized population. For the indicated cross-slope pairs, w_low−w_high=β exp(−96β) ω [1+O(|g|)]/Z(0). Their contribution to the dissipative inverse fifth therefore tends to

    β exp(−96β)/(v Z(0)) · 25d²/32   > 0.

For forward weights w_low (no population difference) the same computation gives a strictly positive limit after multiplying the inverse-fifth contribution by |g|, with factor exp(−96β)·2d²/[v Z(0)(2s)^5]. Outside this band the measure is positive; no cancellation can remove the band contribution, and finiteness of the *entire* inverse moment at fixed g is not asserted. All positive-frequency masses nonetheless tend to zero in total since the bounded off-diagonal representative −2gV/sqrt(v) has squared Gibbs norm ≤4g²||V||²/v. At g=0 the full signed source commutes with K. The vacuum electric gap 12 is stable at small |g| (at least 12−8|g| since ||V||≤4).

## Limits and consequences

This is an interacting, compact, equal-link-weight Hamiltonian example in which weak absolute convergence of the complete thermal signal to zero and a true vacuum gap fail to give uniform integrability at the dissipative target. It identifies the exact unscaled thermal cost (an actual Boltzmann factor), with the genuine second-order scalar rather than a shadow low-label operator. It does not prove failure at fixed arbitrarily strong magnetic coupling, at physical spatial refinement, at vacuum-first temperature, or for the complete four-dimensional stress normalization. Maxwell, the logarithmically soft vacuum control, hidden neutral state and contracted-versus-retained channel tests are unaffected. The decisive next estimate must distinguish a populated bright resonance from genuine uniform low-energy spectral suppression, or prove a specified order of cooling before removing the cutoff.

[Exact replay](verify-wilson-hamiltonian-two-square-bright-resonance-2026-12-21.mjs) passed 212,201 rational assertions, checking Haar-adjoint relations, projector probabilities, full band closure and the exact two-step matrices. The perturbation and Gibbs limits are proved separately above.

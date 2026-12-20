# The thermal inverse fifth is not uniform through fixed-period time refinement

Track A C/D1 · December 20 UTC · actual compact SU(2) on a fixed cubic spatial torus. The [full vacuum midpoint limit](2026-12-20-wilson-native-full-midpoint-time-limit.md) remains valid. Its proposed extension uniform down to zero magnetic coupling at positive physical temperature fails as the time step tends to zero. This is not a failure at fixed nonzero magnetic coupling or on the physical isotropic spatial path.

## 1. Low-window mass control uses the actual thermal transition measure

Use T_s=W_s K_β W_s, W_s=e^(sV/2), h=1/β, and M_s=β(−β∂_β T_s−s∂_s T_s), with partial derivatives of independent native parameters. Fix β and an integer period N≥3 temporarily. For positive eigenvalues λ_i>λ_j and actual frequency ω=h^−1 log(λ_i/λ_j), the dissipative midpoint squared weight is
`[(λ_i^N−λ_j^N)/(v Tr(T_s^N) λ_i λ_j)] |(M_s)_(ji)|².`
This retains the original midpoint denominator, spatial normalization and thermal population difference. On 0<ω≤R, λ_j≥λ_i exp(−hR); the difference-of-powers identity therefore gives
`(λ_i^N−λ_j^N)/(λ_i λ_j) ≤ N exp(hR) λ_i^(N−3)(λ_i−λ_j).`
Near s=0 and at fixed β,N,R,v, the trace denominator is bounded below by the top eigenvalue to power N, and λ_i^(N−3) is bounded. Hence Hilbert–Schmidt Cauchy–Schwarz gives
`μ_s((0,R]) ≤ C_(β,N,R,v) ‖[T_s,M_s]‖₂ ‖M_s‖₂ = O_(β,N,R,v)(|s|).`
This includes degeneracies and arbitrarily high common energies; the inequality does not assume analytic eigenvectors or a globally defined inverse midpoint norm. Both K_β and its β derivative are Hilbert–Schmidt at each fixed regulator by the smooth compact group convolution kernels and bounded Gauss projection. Multiplication by W_s and its derivatives is locally norm analytic, so T_s and M_s are locally analytic in Hilbert–Schmidt norm. Their commutator at zero is zero because K_β and its β derivative are simultaneous sector multipliers. This proves the claimed small-s bound and includes the case where the mark itself is nonzero but has no positive dissipative transitions.

## 2. Time refinement with a fixed nonzero physical period

Use the [explicit high-spin source-bright Wilson sequence](2026-12-20-wilson-weak-electric-resonance-sequence.md), β_k∈(2k,3k). For arbitrary P>0 set h_k=1/β_k, N_k=max(3,ceil(Pβ_k)); then N_k h_k→P. At each k keep β_k,h_k,N_k fixed while making the small-s selection. The existing resonance proof, with these legitimate parameters, supplies distinguished positive Bohr gaps of order O_k(s) and a contribution to the inverse fifth of at least c_k s^−4, c_k>0. The rescaling from D to M_s merely rescales c_k, without changing its positivity. Shorten the allowed s interval to (0,δ_k) so all distinguished gaps are at most one. No uniform lower estimate on c_k is invoked: the probability of the high common electric bands can be exceedingly small.

At each k choose s_k>0 so small that
```
s_k<δ_k,    β_k s_k ≤ min(1/k,1/(35·8192)),
μ_{s_k}((0,k]) ≤ 1/k,    c_k s_k^−4 ≥ k.
```
This is possible because the second and third conditions hold on a sufficiently small interval, and the fourth also holds whenever s is small enough. In particular one may demand additional arbitrarily fast decay of κ_k=β_k s_k. Thus all bounded positive energy windows have mass tending to zero, **but the inverse fifth on (0,1] diverges** despite arbitrarily fine time refinement at the specified nonzero physical period. At s=0 the corresponding electric Hamiltonian stress commutes and its dissipative measure is identically zero; the example does not need identification of a full finite-temperature limit to falsify the uniform inverse-moment claim. The chosen positive magnetic couplings lie inside the regime with the independent uniform vacuum gap, so the discrepancy is genuinely about thermal differences, not vacuum excitations.

## Decision

Bounded-window convergence and an actual vacuum gap do not justify passing the inverse fifth through this fixed-temperature time limit uniformly over magnetic coupling. A fixed nonzero coupling, vacuum-first limit, positive lower energy cutoff, or spatial physical path could behave differently. The remaining thermal problem requires a joint estimate on the true small difference, signed source and population along the specified path. The exhibited sequence lies on neither the physical isotropic trajectory nor a fixed nonzero magnetic Hamiltonian line. It does not advance the spatial continuum, scalar threshold, null exclusion or dense physical mass-gap obligations. This is a counterexample within actual Wilson transfer, complementary to the Maxwell, log-soft and hidden-state comparisons.

[Exact replay](verify-wilson-fixed-period-thermal-no-uniform-time-limit-2026-12-20.mjs): 16551 exact arithmetic checks. This checks the difference-of-powers envelope and an illustrative diagonal selection, not the spectral input or its constants.

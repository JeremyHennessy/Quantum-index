# Electric occupation at both original Wilson midpoints

December 18 UTC · Track A. Finite compact SU(2) cubic spatial torus, side lengths at least three. This estimate uses the original Wilson step and original integer period N≥1, with no Hamiltonian-time limit, changed coupling, or omitted common thermal energies.

## Operators and a local partition comparison

Let K be the product of the single-link normalized convolution kernels proportional to exp(β Re Tr(g)/2), β>0. Let M multiply by exp(bΣ_p A_p), A_p=Re Tr(U_p)/2, b≥0. Isotropic Wilson uses b=β in these conventions. Scalar factors independent of fields cancel in the normalized trace. The two positive versions are
```
T_K=K^(1/2) M K^(1/2),     T_M=M^(1/2) K M^(1/2).
```
All factors commute with gauge projection. Traces below are on Gauss states unless marked ambient. T_K and T_M have the same nonzero eigenvalues by polar decomposition of M^(1/2)K^(1/2). Their common partition function is Z=Tr(T_K^N). The kinetic convolution is trace class by its factorial eigenvalues; all finite positive powers used here are trace class. For k=0,1,... write λ_k(β)=I_(k+1)(β)/I_1(β) with multiplicity (k+1)^2, including λ_0=1. The character integral against the SU(2) Haar density gives the ratio (equivalently the sine-character orthogonality integral and I_k−I_(k+2)=2(k+1)I_(k+1)/β). The [Bessel series](https://dlmf.nist.gov/10.25.E2) bounds λ_k≤(β/2)^k/(k+1)! term by term.

For link e delete its q=4 incident spatial multipliers, retaining its kinetic convolution. Write M=M_0 exp(V_e), V_e=bΣ_{p∋e}A_p, and let C=M_0^(1/2)K^(1/2). Put D_K=C*C, D_M=CC*. These commute with the one-link degree, and degree projections Q_s pass through C. V_e has norm ≤qb and jumps degree by ±1. On eigenvectors ψ of D_K of fixed degree, Cψ has that same degree, so ⟨Cψ,V_e Cψ⟩=0. Scalar exponential Jensen gives ⟨ψ,T_K ψ⟩≥∥Cψ∥²=⟨ψ,D_K ψ⟩. Jensen again for x↦x^N on the nonnegative axis, then trace over this basis, yields Z≥Z_0=Tr(D_K^N)=Tr(D_M^N) with no volume prefactor.

The reference exterior magnetic-midpoint operator has a pointwise positive kernel, as does its Nth power, because only the unmodified convolution K (not any pointwise-positive claim about K^(1/2)) and positive multiplication are used. Hence its ambient gauge-twisted trace at each g is nonnegative. Gauge averaging at fixed link degree therefore gives z_n≤(n+1)^2 z_0 exactly by the character bound, with n=0 the deleted graph physical trace. The resulting normalized restricted partition ratio, in either reference convention, obeys
```
Tr(Q_s D^N)/Z_0 ≤ min(1,S_s),  S_s=Σ_{n≥s}(n+1)^2 λ_n(β)^N.
```
Charged exterior fibers are included by the gauge average; the gauge factor is never omitted from the partition denominator.

## Original-period expansion

The actual kinetic trace numerator is Tr(Q_k D_M exp(V_e) ... D_M exp(V_e)), with N copies of each; cycle C through the trace and commute its one-link Q_k. In the magnetic convention the numerator can be written Tr(Q_k exp(V_e/2) D_M exp(V_e) ... D_M exp(V_e/2)), with N copies of D_M, N−1 full exponentials and two half exponentials. In both cases expand only the incident exponentials and group terms by total Taylor order r. The sum of scalar absolute coefficients times norm bounds for r fixed is exactly x^r/r!, x=Nqb, by the multinomial formula (the half coefficients add to one). Every term with r<m stays in degrees at least s=k−m+1 if it starts in Q_k. Insert Q_s at all factors for these terms. Trace Hölder with N factors D_M in Schatten N and all other factors bounded gives Tr(Q_s D_M^N) times the coefficient norms; for r≥m use Z_0 instead. All expansions converge absolutely in trace, and restrictions follow by the exact finite-degree shifts. Therefore for either convention σ=K or M and 1≤m≤k+1,
```
Tr(Q_k T_σ^N)/Z ≤ min(1, min(1,S_{k−m+1}) Σ_{r<m} x^r/r! + Σ_{r≥m} x^r/r!).
```
Taking m near k/2 gives two factorial-type tails for fixed β,b,N, with a volume-independent bound for **one link**. No positivity of the signed spin transition amplitudes was used, and N is not reduced.

## Source consequence and exact remaining scope

The kinetic normalized derivative mark β∂β log λ_n, when used for one temporal link with its positive step eigenvalue, is at most n+β²/4 in absolute value. Indeed β∂β log I_(n+1)=n+1+β I_(n+2)/I_(n+1); the series bounds the last ratio by β/[2(n+2)], and the subtracted n=0 correction is in [0,β²/4]. Any specified diagonal polynomially growing mark at this midpoint has squared electric-cutoff norm bounded by the sum of its squared degree envelope times the corresponding degree tail. At the magnetic midpoint each original bounded plaquette multiplier has the two local cutoff errors from [the previous marked comparison](2026-12-18-wilson-gibbs-electric-source-tail.md), now with these finite-step tails and using the magnetic trace. For a self-adjoint component and the exact native transfer, the weighted Bohr matrix uses (λ_i(T)λ_j(T))^(N/2)/Z and contracts under window restriction. Scalar AM–GM bounds the weighted Hilbert norm by the ordinary Gibbs norm just estimated. The midpoint comparison of these versions via the polar unitary (injective, dense factors) is exact as an identification of Hilbert spaces, preserving the norm and window *if the operator is transported too*. It does not identify their different raw link projectors, or automatically equate an arbitrary signed point-split stress insertion with the marks above. This estimate can control concrete pieces without replacing their original normalization.

The result is at fixed finite regulator and N. The factor x=Nqb can grow under physical refinement; no uniform refinement, full stress trace estimate, angular cancellations, or absolute bound on the retained neutral signal is claimed. For b=0 choose m=1 to recover the bare heat bound. A degree-zero spectator with gapless source remains unchecked by this argument, with arbitrarily small physical transition frequencies; hence this is not mass generation. A gapped extensive ensemble need not have small global heat trace, and none was used. The next decisive target is the complete retained normalized response, or the source-weighted control needed to remove the full-period growth; optimizing the factorial prefactor would not pay D1. [Priority comparison](manuscript-partial-color/PAPER-I-NATIVE-STEP-TAIL-PRIORITY-2026-12-18.md); [exact fixtures](verify-wilson-native-step-mark-paths-2026-12-18.mjs).

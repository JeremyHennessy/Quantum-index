# Finite-period Wilson innovations are governed by physical energy differences on multiplication probes

2026-12-02 UTC. This carries part of the [stationary inverse-energy estimate](2026-12-02-actual-coherent-innovation-inverse-physical-energy.md) to the **original periodic law**, without a bound on either absolute thermal energy. The extension is a true inequality for single-slice multiplication probes and the corresponding source functional. It does not identify the normalized stress insertion as a matrix in this description.

## A true periodic four-slice comparison

On a genuine compatible Wilson page take four distinct successive slices U_−1,U_0,U_1,U_2. Use the [same two-slice coherent groups](2026-12-02-actual-many-orbit-physical-band-energy-comparison.md) on U_0 and U_1. Retain their relative records, all inactive data and all temporal links; let H include the entire complement of the two coherent orbit variables per group, in particular the full slice U_−1. The periodic Gibbs conditional law of those variables is exactly the same product of Wilson rotor pairs as in the local stationary calculation, since all other factors are fixed. Let H_g be the exterior-measurable event of suitably strong unary fields in all groups. No `Ω` endpoint weight is assumed.

For real gauge-invariant multiplication F on a whole slice write
```
B_g F = 1_(H_g)(F(U_0)−E[F(U_0)|H]),
D_P(F)=E_period |F(U_0)−F(U_1)|².
```
The tensorized capped variance comparison holds with a fixed constant on good H; its capped innovation is bounded by the untruncated conditional comparison with the predictor F(U_1). Full cap failure has conditional probability at most ε=C₀Σ_j exp(−cβm_j), uniformly in good H. The two-copy variance complement has two kinds of terms: F(U_0)² weighted by the actual failure event, and F(U_0)² weighted by its conditional probability. In both, move the squared weight to the full H-measurable beginning slice using |x|²≤2|y|²+2|x−y|². The latter term costs the true one-step periodic squared difference, by stationarity, and the H-measurable beginning value is paid exactly by the uniform conditional cap tail. No additional factor counts the number of groups. Thus
```
||B_g F||² ≤ C[D_P(F)+ε ||F||²_(2,period)].
```
This holds by density for all real L² multipliers. If one removes the guard, the additional variance of a bounded F costs at most C||F||∞² Pr_actual(H_g^c), with the true marked price tail paying Pr_actual(H_g^c)≤CN exp(−cβm_min) or a localized finite union. That is not an unguarded uniform arbitrary-L² operator bound.

## Exact difference weight without vacuum selection

Let N denote the number of transfer steps in the period P=Na and λ_i the eigenvalues of the actual normalized positive slice transfer K. Put Z_N=Tr K^N. For entries F_ij of a real self-adjoint multiplication operator in a real eigenbasis take
```
w_ij=(λ_i^N+λ_j^N)/(2 Z_N),
d_ij=|log λ_i−log λ_j|/a,
α_P(d)=[(1−e^(−ad))(1−e^(−(P−a)d))]/[1+e^(−Pd)].
```
The thermal norm is Σ w_ij |F_ij|². With q=min(λ_i,λ_j)/max(λ_i,λ_j), the adjacent mixed trace divided by its thermal weight is (q+q^(N−1))/(1+q^N). Subtract it from one and use periodic stationarity to get exactly
```
D_P(F)=2 Σ w_ij α_P(d_ij)|F_ij|².
```
Pairs of zero weight are immaterial; use limits for a zero eigenvalue otherwise. This identity matches near-degenerate pairs at **any** common absolute energy. In particular α_P(d)≤a d min(1,(P−a)d), with quadratic behavior for d≪1/P. A multiplication probe confined to differences ≤D therefore obeys ||B_g F||²≤C[aD min(1,PD)+ε]||F||²_(2,period). For arbitrary L² multiplication functions use convergence from bounded approximants. No restriction to a finite basis of deterministic fields in the covariance proof is made.

## The thermal source-functional consequence and its limit

For a real paid L² path observable J with E[J|H]=0 and supported on good H, the pairing E[J F(U_0)] equals E[J B_g F]. The preceding form bounds its size by the weighted Hilbert norm of the matrix array Y_ij=sqrt(w_ij) F_ij, with multiplier α_P+ε. Extend from the real self-adjoint **multiplication image** by the Hilbert-space extension theorem. It has a symmetric representative X satisfying
```
E[J F(U_0)] = Σ X_ij sqrt(w_ij) F_ij,     Σ |X_ij|²/[α_P(d_ij)+ε] ≤ C||J||²₂.
```
This is an actual finite-period inverse **difference** estimate for this source functional in the stated probe class. It is a representative afforded by extension from that class; it is not an equality to the specific signed insertion N_J. An arbitrary thermal Hilbert–Schmidt low-difference projection need not be a multiplication probe and the multiplication image need not be invariant under its spectral filter. At low d the weight is proportional to a(P−a)d², not one physical vacuum energy.

Even a real two-state positive transfer shows the missing step in such an identification. Take K proportional to the two-by-two matrix with diagonal entries 1 and equal off-diagonal entries b, 0<b<1. Both eigenstates have identical squared configuration amplitudes, so every configuration multiplier has equal diagonal expectations in that basis. The weighted-HS diagonal vector with entries sqrt(w_−−), −sqrt(w_++) is invisible to *every* multiplier. It sits at energy difference zero and can be added to any representative without changing the pairing. This is an algebraic comparator, not a claim that the real Wilson insertion has that component. Thus a separate native matrix-identification or source-specific bound is essential; neither arbitrary near-degenerate thermal pairs of the actual normalized trace nor its retained mean are bounded here. No change to the missing infrared moment or mass-gap status follows.

Independent internal review verified conditional variance, thermal normalization, exact difference factors and the extension limitation. [156 finite checks](2026-12-02-verify-periodic-coherent-difference-form.mjs) support the transfer algebra.

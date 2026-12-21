# Near-degenerate thermal pairs in the quartic neutral stress model

Track A C/D1 · December 21 UTC · All common energies in the leading interacting constant-mode model, not the original Wilson transfer.

The preceding [vacuum calculation](2026-12-21-quartic-neutral-stress-scaling.md) used two exact commutators but did not bound transitions between excited states; these can have small positive differences despite the fixed-model vacuum gap. Here detailed balance gives a uniform positive-temperature bound for the **dissipative** measure on this model, with sharp cooling asymptotics. The leading Hamiltonian and scale are due to [Lüscher (1983), §§4–5 and Appendix C](https://www.sciencedirect.com/science/article/pii/0550321383904364). The logarithmic-mean estimate is the elementary standard Duhamel bound, rederived below; no originality claim.

## Complete physical thermal sum

Let H=aK+bV, K=−Δ, V=Σ_(i<j)|x_i×x_j|², and S=aK−bV on the same Gauss-singlet Hilbert space. It suffices to use eigenvectors of H with energies E_i, counting multiplicities, and R=|x|². Fix inverse temperature B>0 and p_i=e^(−B(E_i−E₀))/Z. Use the positive dissipative convention μ^D(dω)=Σ_(E_j>E_i)(p_i−p_j)|S_ji|² δ_(E_j−E_i)(dω); no contribution at equality, and no subtraction from pairs with positive difference. Thermal placement and division by the partition function are explicit. A conserved term H/3 can be subtracted without altering this measure.

The two commutators yield S=H/3−[H,[H,R]]/(12a) in matrix elements, hence for every positive difference w=E_j−E_i,
```
 w^−5 (p_i−p_j)|S_ji|² = (p_i−p_j)|R_ji|²/(144 a² w).
```
There is no lower bound assumed on w. Indeed (p_i−p_j)/w=∫₀ᴮ p_i^(1−t/B) p_j^(t/B) dt≤B(p_i+p_j)/2 by weighted arithmetic–geometric mean and integration. Thus the full positive-frequency inverse fifth is at most B Tr(ρR²)/(288 a²). More sharply, if both E_i,E_j≥E₀+M, the same contribution is at most B Tr(ρ 1_[M,∞)(H−E₀) R²)/(288 a²). Each unordered pair contributes each endpoint once. These are exact tails on the same state and period, not high-energy matrix elements set to zero. The forward measure with p_i instead of p_i−p_j does not admit this step.

For domains and finiteness, at a=b=1 the elementary pair oscillator form estimate gives H≥c(−Δ+|x|) by averaging the kinetic and linear confining inequalities. The comparison has finite heat trace at every positive time by Golden–Thompson for its scalar potential (the product heat-kernel integral is finite), followed by eigenvalue min–max; restriction to the Gauss subspace only reduces this upper bound. For each normalized eigenfunction ψ with energy E, the weighted form identity q(fψ)−E||fψ||²=∫|∇f|²|ψ|² and confining form imply ∫⟨x⟩^(k+1)|ψ|²≤C_k(1+E)^(k+1), inductively from k=0 with truncated f=⟨x⟩^(k/2). The gradient term is bounded by the previous moment, and the truncation limit uses Fatou. In particular Tr(e^(−θH)R²)<∞, and the same weighted identities supply the first derivatives to justify the two weak commutators by cutoffs, as in the preceding derivation. Each cutoff expression can first be verified on smooth local tests, then paired against the polynomially weighted eigenfunctions; the differential coefficients have polynomial growth.

## Sharp joint cooling, not merely a B-dependent bound

Set e=a^(2/3)b^(1/3), θ=Be, write H₁,S₁ for the unit model, and let I₁(θ) be the last thermal inverse-fifth moment for S₁. Let δ>0 be the fixed unit-model vacuum gap. Splitting ground-to-excited from excited-to-excited pairs in these unit variables gives:
* Ground-to-excited pairs contribute Σ_(j>0)(1−e^(−θw_j)) |S₁,j0|²/[Z(θ) w_j⁵]. This converges to I₁(∞)>0. For θ≥1, the coefficient difference from its vacuum value is bounded by C exp(−δθ), using Z(θ)−1≤exp(−δ(θ−1))Tr(e^(−(H₁−E₀))) and w_j≥δ.
* Excited-to-excited pairs contribute at most C θ exp(−δθ) for θ≥1, by the all-common-energy tail at M=δ and the finite heat-weighted R² trace at time 1. No gap among excited energies is used.

Therefore |I₁(θ)−I₁(∞)|≤C(1+θ)e^(−δθ) for θ≥1. A fixed dimensionless shell [d,D] contains nonzero ground transition weight (since RΩ is not proportional to Ω). For every θ≥θ₀>0 its contribution has a uniform positive lower bound using (1−e^(−θ₀ d))/Z(θ₀); the full upper bound is uniform on the same range by the preceding estimate and the bounded thermal interval [θ₀,1].

For a=c_a g²/L, b=c_b/(g² L) and the *same* physical homogeneous normalization Z_cal L^−3/2 S, the full moment exactly equals
```
 |Z_cal|² L^−3 e^−3 I₁(Be) = |Z_cal|² I₁(Be)/(c_a² c_b g²).
```
For Be≥θ₀, restricting to (0,1] yields the same two-sided scaling as soon as eD≤1, by the one fixed bright shell and the full upper bound. If e→0 and Be→∞, the scaled coefficient tends to I₁(∞)/(c_a² c_b): the discarded excited-pair contribution vanishes altogether and the discarded vacuum tail tends to zero by summability. Near-degenerate thermal transitions therefore make a finite, controllable contribution here; the scaled divergence is inherited from the true vacuum, not a high/common energy or temperature artifact.

## Decision for the original Wilson programme

This is a full interacting **reduced-model** calculation. It closes no Wilson proof obligation: the exact compact Wilson stress and full physical transfer have not been matched to this matrix-element double clock, and a separate residual could cancel the reduced amplitude. Any clock-based proposal should supply a bound for the **unchanged source** in the dissipative inverse-five norm including its residual and actual calibration, not merely suppress excited pairs or bound an unweighted norm. Even a successful generic double-clock representation is insufficient without a physical-scale bound on its residual radius susceptibility; the quartic example quantifies why.

The [exact arithmetic replay](verify-quartic-neutral-thermal-clock-2026-12-21.mjs) checks spectral factors, degeneracies, one exact Boltzmann test case, and scaling. It does not compute eigenvalues, prove a Wilson identification or constitute external review.

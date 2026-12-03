# Exact compact action error is small on a prescribed finite soft bank

2026-12-02 UTC. Complements the [local Gaussian low-band calculation](2026-12-02-local-scalar-shell-low-band-bridge-comparison.md). This tests full-strength non-Abelian Wilson plaquettes on fields containing finitely many long modes, over simultaneously growing boxes. The input is a prescribed **modal Gaussian law**, not the actual Wilson low-mode marginal after integrating the other modes.

Take a transverse n³ torus and T normal steps, with identity endpoints and T comparable to n. Choose a fixed number of normalized real transverse Fourier modes b_j with bounded integer momentum indices as n grows. Their tangential link coefficients satisfy |b_j|≤C n^(-3/2), first translated differences ≤C n^(-5/2), and stiffness κ_j=O(n^-2). Constant harmonic modes are allowed. Let the real three-color y_(t,j), zero at both ends, follow the product Gaussian Dirichlet law with energy

    S_G=(1/2) Σ_(j,t) |Δ y_(t,j)|² + (1/2) Σ_(j,t) κ_j |y_(t,j)|².

Embed the sample into **actual SU(2) links**: take all normal links one and tangential links exp(X_(t,e)) with (X_{t,e}=\beta^{-1/2}\sum_j b_j(e)y_{t,j}). Let S_W be β times the exact compact Wilson sum of (1−\Re U_p), not a Taylor-truncated interaction. By Fourier orthogonality (S_G=\beta\sum_p|(dX)_p|²/2) exactly on this domain, with normal X=0. The shape tests the collective non-Abelian fields themselves rather than pretending arbitrary Wilson draws contain only these modes.

## Uniform deterministic face bounds

A normal plaquette compares exp X and exp Y at successive copies of the same edge, with exact price half their squared quaternion chord. For M=|X|+|Y| and Δ=X−Y,

    |h−|Δ|²/2| ≤ C M² |Δ|².

Near identity this follows because the difference of the imaginary sinc components differs from Δ by O(M²|Δ|) and the difference of the real cosines is O(M|Δ|). Globally the exponential map is chord-Lipschitz with constant one (its radial derivative is unit and transverse derivative is bounded by |sin r/r|≤1), so the same inequality holds outside any fixed small ball with a larger constant. There is **no cubic temporal cross cost**.

For a tangential plaquette let M bound its four oriented link log norms and ℓ be their signed linear sum. In a fixed small ball the product log equals ℓ+O(M²), including the full compact commutators. The radial price then gives

    |h−|ℓ|²/2| ≤ C (|ℓ| M² + M⁴).

The global extension when M is not small uses h≤2 and |ℓ|≤4M. These deterministic inequalities therefore do not require a maximum cutoff over all sites or times.

## Action budget and the scope of reweighting

The bridge covariance is dominated by the κ=0 bridge (adding nonnegative mode stiffness decreases the covariance in every linear direction). For any fixed finite moment order, ||y_t|| is O(√T) and ||Δ y_t|| is O(1) in that moment norm. Thus a constituent log is O(√T/(√β n^(3/2))), a normal increment is O(1/(√β n^(3/2))), and the tangential linear curl is O(√T/(√β n^(5/2))). Hölder on each face and summation over O(n³T) faces prove, for any fixed p≥1,

    ||S_W−S_G||_p ≤ C_p [
        T²/(β n³) + T^(5/2)/(√β n^(5/2)) + T³/(β n³)].

For T comparable to n the right side tends to zero as O(β^-1/2+β^-1), uniformly in n. This tests exact interactions on a growing box even on a logarithmic β(n) schedule. It does not require that temporal Gaussian increments form a smooth path or that lattice gauge fields commute. It does not estimate couplings to the omitted ultraviolet modes.

For a safe limited reweighting statement, restrict both **auxiliary modal-coordinate** laws to a common deterministic set where each of (T^{-3}\sum|y_t|^4), (T^{-5/2}\sum|y_t|^3), and (T^{-2}\sum(|y_t|+|y_{t+1}|)^2|\Delta y_t|²) is at most K (combine the fixed number of color/mode components in the Euclidean norms). The Gaussian probability of its complement is O(1/K) by the same moments. The deterministic face bounds give sup action difference O(K/√β) there for bounded aspect ratio. The normalized densities proportional to (e^{-S_G}) and (e^{-S_W}) **with respect to the same Lebesgue mode coordinates on this set** then have a likelihood ratio (e^{\pm O(K/\sqrt\beta)}), hence vanishing TV for fixed K. This is an induced finite-mode comparison, not Haar restriction to a zero-measure submanifold or the actual marginal of the Wilson ensemble. Without further control outside the set, an expectation bound on action error alone does not justify exponentiating it under the full measure.

The pure soft bank cannot explain an order-one nonlinear change of action in this controlled experiment. The main unresolved physical mechanism must be sought in the actual distribution of the retained low modes coupled to the omitted modes, in their source weight and nonlinear integration, not an extrapolation from this imposed probability law. This is consistent with massless and neutral comparators and gives no stress decay, arbitrary-depth physical trace bound or mass gap.

Independent mathematical checking and the [2,048 compact face checks](2026-12-02-finite-low-modal-action-fixture.mjs) verified the temporal and tangential error estimates. No simulation or priority claim.

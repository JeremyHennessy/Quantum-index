# The weak-Wilson rest comparison uses the force cone and a first-moment time tail

December 17, 2026 UTC. Track A A1/A2 and D1. Actual continuous-time compact spatial SU(2) Wilson Hamiltonian, exact base dbc00b98dc4f0d014ebcb0f2b1e493e57153ecd0. This pays a deterministic part of the fixed-resolution thermal-to-vacuum comparison. It is **not** a bound on the unchanged infrared signal, on equilibrium covariance, or on the isotropic finite-step theory.

## Claim

Use H=aΣL²+κW, a=(2κ)^−1, κ≥1, and the complete original signed homogeneous source of the [fixed-resolution certificate](2026-12-17-wilson-fixed-frequency-local-certificate.md). At strictly positive energies its matrix elements equal those of the bounded-local-density magnetic representative S=V^−1/2 Σ_p B_p (up to a common sign); the removed global H term has only zero-frequency contributions. Normalize B_p=g w_p with the same common factor g, not an observable chosen for better decay. Write M=C|g| so ||B_p|| and all its first link-derivative norms are ≤M.

For two translation-invariant stationary states ρ and υ with **positive** oriented spectral measures of S (in particular original Gibbs and vacuum), let their first positive-frequency moments be m1ρ,m1υ; include any physical source factor consistently in M and these moments. Let δ_R be the trace norm of the difference of their restrictions to the link ball of radius R about a fixed endpoint plaquette (take the maximum over the three orientations). Then with v=C√(aκ), T=R/(8v), and the positive three-harmonic measurement D at fixed b>0,

    |D_(ρ,b) − D_(υ,b)| ≤ C M² b^−5 [ (1+v/b)^3 δ_R + exp(−c R) ]
                       + C (m1ρ+m1υ) b^−6 (1+bT) exp(−bT).

Constants are box- and weak-coupling-uniform in these lattice units; R is larger than the fixed stencil and smaller than the diameter if a proper spatial cutoff is used. This avoids the order-κ interaction-norm speed and avoids its three-dimensional causal-ball volume factor **in the real-time tail**. It does not remove that volume factor from the local state discrepancy. The [first-moment bound](2026-12-17-wilson-weak-rest-fsum.md) pays the new tail coefficient uniformly in the stated vacuum and cold weak regime, prior to any physical rescaling. For comparison, the earlier estimate used the trivial commutator norm throughout the long-time tail, incurring M² b^−5(1+v/b)^3 there as well.

## 1. Use an actual compact truncated generator only for a local comparison

Use the established [all-distance force cone](2026-12-17-wilson-all-distance-magnetic-cone.md): for two plaquette marks,

    ||[τ_H^t(B_p),B_q]|| ≤ C M² min(1, a|t| exp(−μ d(p,q)+μ v |t|)).

The same Volterra proof applies when an arbitrary set of whole plaquette terms is absent: its local path matrix is simply bounded above by the original positive matrix. Projection to physical states is not used in the force iteration. Removing a whole plaquette term preserves gauge invariance. The distance is original link-graph distance. Counting links and plaquettes in periodic balls gives O((1+r)^3) in a ball and O((1+r)^3) as a safe upper bound even for a shell; for the full norm sum split at d=2v|t| and count the cone interior as one ball. The fraction outside is bounded by a geometric tail. Thus for the full or any truncated evolution,

    Σ_q ||[τ^t(B_p),B_q]|| ≤ C M²(1+v|t|)^3,

because outside twice the cone the extra a|t| exp(−μ v|t|) is bounded by C a/v, which is uniform on this path. These estimates do not use an extensive heat trace.

Retain every kinetic link term, but only plaquettes lying completely within the radius-R ball; call the resulting operator H_R. Its Heisenberg evolution on B_p is supported in the ball, since the exterior contributes only a commuting kinetic sum. For t≥0, the bounded perturbation form of Duhamel (valid also with unbounded common kinetic part) gives

    ||τ_H^t(B_p)−τ_(H_R)^t(B_p)||
      ≤ κ ∫_0^t Σ_(q removed) ||[w_q,τ_(H_R)^s(B_p)]|| ds.

The omitted plaquette supports are at distance ≥R−O(1). Inserting the force cone yields ≤ C M (1+R)^3 aκ t² exp(−μ R+μ vt), after a harmless constant for the fixed stencil. Unlike a norm-κ iteration, the factor a remains. For t≤T this costs at most C M (1+R)^5 exp(−cR) because aκ T²=O(R²). Retain only second marks within R/2; the discarded full-evolution spatial sum is ≤ C M² at (1+R)^3 exp(−cR) in the same time interval, which is exponentially small after absorbing powers of R and using uniform a/v. Replacing the first mark for each of the retained terms costs at most the norm difference times CM(1+R)^3; again absorb powers into the exponent. The resulting sum of commutators is supported inside the ball, and its norm is bounded by the truncated-evolution ball estimate above. Comparing the two state expectations for t≤T therefore costs at most C M²[(1+v t)^3 δ_R+exp(−cR)].

Translation invariance cancels the one factor of V in the homogeneous normalization; the three orientations contribute only a constant. Ball restriction is of states on the kinematic link algebra with original Gauss invariance; no product decomposition of the gauge-invariant space is assumed. Cutting the generator here is a norm estimate for an operator, not changing, filtering or conditioning either state. Correlated exterior means are not set to zero.

## 2. Pay long times with actual positive first moments, not causal volumes

Write C_η(t)=∫ sin(wt) μ_η(dw) in the already matched normalization. The positive measure and |sin(wt)|≤w|t| give

    |C_ρ(t)−C_υ(t)| ≤ (m1ρ+m1υ)|t|.

This uses the whole positive **frequency-difference** measure in the original state; no upper common-energy cut, spectral gap or absence of subharmonics. It is applied only in the time tail after the state comparison, not as a bound on a truncated-state moment. The positive Laplace weight of the [existing filter](2026-12-17-wilson-fixed-frequency-local-certificate.md) is H(z)=e^−z(1−e^−z)(5−3e^−z)/120≤e^−z/24 and D=b^−4∫H(bt)C(t)dt. For t≤T insert the verified local comparison and extend its positive majorant to all t, giving the first bracket. For t>T,

    ∫_T^∞ t exp(−bt) dt = b^−2(1+bT) exp(−bT).

This proves the second term with no factor (1+v/b)^3. This comparison uses the native continuous-time Hamiltonian clock. Generic norm-based quasi-local comparison with unbounded on-site terms is standard ([Nachtergaele–Sims–Young](https://arxiv.org/abs/1810.02428)); the inputs paying these particular constants are the compact force cone and original source first moment.

## 3. Falsification and next dependency

A light cone by itself exists in Maxwell. A line with w=ε and mass ε^−1 has m1=1 and a bounded regulated readout at fixed b, but inverse fifth ε^−6; similarly the logarithmically improved gapless continuum still defeats the desired uniform b↓0 bound. Strong first moments, exact weak-local propagation, and making the Gibbs/vacuum state discrepancy zero in a comparator do not pay absolute infrared weight. Decoupled gapped spectators do not demand any improvement to a global heat trace. Hidden low-energy states still need dense-family coverage. No state normalization or rare-field cost is silently removed. The unresolved work is still the actual small positive Wilson spectral share, the reduced-state/source calibration at physical scale and finite-step transfer comparison, not a better long-time cutoff alone.

The [exact fixture](verify-wilson-force-cone-rest-cooling-2026-12-17.mjs) supports the factorization, integrated Duhamel order, periodic shell and adverse spectral controls with 5,704 assertions. The analytic estimates, not the validation grid, give the stated uniform comparison.

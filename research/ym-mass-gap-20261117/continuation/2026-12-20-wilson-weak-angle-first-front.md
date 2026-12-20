# Weak-angle contraction of the actual axial Wilson first current

Track A C/D1 · base `54b9b95f95efd8ae3922d1caa57e304b8257569d`. Replaces the rare order-one rotation cost in the [axial first-front bound](2026-12-20-wilson-axis-current-first-front-contraction.md). Within that same unique-route geometry, every individual plaquette reduces the mean-square transmitted tangent by at least a constant times 1/κ in the actual vacuum on the Hamiltonian scaling a=1/(2κ), κ≥1. No weak-field model, independence of distinct plaquettes, or lower bound on the probability of a particular near-flat exterior is assumed.

## 1. Symmetric one-link shift of the true vacuum law

Work on the same finite spatial Wilson lattice, H=−aΣℓ Δℓ+V, V=κΣp(1−Re q_p), with unit SU(2) quaternion metric and a>0. Let Ω>0 be the normalized ground state, also gauge invariant by uniqueness. Shift just one link at time zero by exp(±r n) on the left, with |n|=1 imaginary. From a product Brownian trajectory X (generator aΣΔ) started at the unshifted configuration g, form Y± on that link by left multiplication with h±(t)=exp(±r(1−t)n), 0≤t≤1. Other trajectories are untouched. Endpoints coincide exactly at t=1. The right-trivialized Brownian driver of Y± has martingale part √(2a) Ad_(h±)dB and drift ±rφ′n, φ(t)=1−t. The adjoint rotation preserves n, so changing measure to remove the drift gives

    Z± = exp(∓[r/√(2a)] ∫₀¹ φ′ n·dB − r²/(4a)).

This follows directly from the deterministic-drift Girsanov formula (a standard compact-group path translation; see [Driver](https://mathweb.ucsd.edu/~bdriver/DRIVER/Papers/Drivers_Papers/A7-Cameron-Martin.pdf) for general quasi-invariance background). The geometric mean of the two weights on the common original path is exactly exp(−r²/(4a)); there is no stochastic term left. Each affected plaquette uses the shifted link only once, with either orientation. Averaging the two real traces multiplies the original real trace by cos(rφ), so (V(Y+)+V(Y−))/2 − V(X) ≤ (mκ/2)r²φ² with at most m=4 affected plaquettes in three spatial dimensions (as before exclude degenerate wraps). Applying Cauchy–Schwarz to the two ground-state Feynman–Kac expectations, with exactly the original final Ω on the common endpoint, gives

    [Ω(exp(rn)g) Ω(exp(−rn)g)]^(1/2)
        ≥ exp(−r²[1/(4a)+mκ/6]) Ω(g).

Here exp(±rn)g means one-link shift only. Constant factors exp(E₀) match. This is a lower midpoint inequality, NOT a lower ratio for either shift separately. Normalize on the fixed link exterior (same normalizer for all three arguments). The conditional density f therefore satisfies (f(hg)+f(h⁻¹g))/2 ≥ exp(−r²[1/(2a)+mκ/3]) f(g). This holds for every equal-time exterior, not for conditioning on complete exterior trajectories.

## 2. Uniform directional loss at one plaquette, using only small shifts

For the prior unique axial route write q=s+z and T(q)=−(sI+[z]×)O, with O fixed as the bottom x-link is varied. For any real input v,

    |Tv|² = |v|² − (z·Ov)².

Set w=Ov/|v| when v is nonzero. For each current q let A=Im(q)·w and B_i=Im(e_i q)·w in a fixed orthonormal imaginary basis. Because q,e₁q,e₂q,e₃q are an orthonormal quaternion basis, A²+Σ_i B_i²=1. A rotation ±r of q gives the projection cos(r)A ± sin(r)B_i. Such rotations are precisely left shifts of the active bottom link; exterior and O are unchanged.

Take δ=1/(4√κ) for κ≥1, and six possible pairs (axis i=1,2,3, tan(r)=δ or δ/4). For each q at least one pair has both shifted projections of absolute value ≥δ/10: if |A|≥2δ, either radius suffices; otherwise some |B_i|≥1/2. If |A|≤δ|B_i|/2, take tan(r)=δ and use the reverse triangle inequality, giving normalized margin ≥δ|B_i|/2 before multiplying cos(r). Otherwise tan(r)=δ/4 gives margin ≥δ|B_i|/4. In both cases cos(r)≥4/√17. This simultaneous two-sign test is necessary: a one-sided density ratio does not follow from the midpoint estimate.

Let G_w denote the good set |z·w|≥δ/10, and S_j the starting points for which both members of tested pair j lie in G_w. The six S_j cover the whole sphere. Integrate the conditional midpoint inequality over each S_j. Left translation preserves Haar and both images belong to G_w, so P(G_w|exterior)≥ exp(−(1+m/3)/16) P(S_j|exterior) for every j on a=1/(2κ). Summing gives probability ≥e^(−7/48)/6 with m≤4. Thus uniformly for the retained v,

    E[ |T(q)v|² | exterior ] ≤ (1−c₀/κ)|v|²,
    c₀ = e^(−7/48)/9600.

This is genuinely interacting even in a narrowly concentrated weak-field law. No event at a fixed order-one angle is invoked. The finite-angle rank-one directional defect would vanish for the frozen linearized Hessians used in transverse Maxwell; neither pure harmonic transport nor a coherent fixed-axis configuration alone gives the result.

## 3. Route bound and what it does not pay

An axial route has one private bottom x-link for each T_i; that variable enters no other T_j, although the variables under the Wilson law need not be independent. For each fixed basis vector v, condition on all variables except the active link of T₁ and apply Section 2 with T₂…T_k v retained. Remove T₁ from the integrand, then repeat under the *same marginal law* by using the original full joint law to take the next conditional expectation. This gives E|T₁…T_kv|²≤(1−c₀/κ)^k. If the arm is written in the reversed transpose convention, its operator norm is unchanged; use the displayed product orientation for the estimate. Three fixed vectors bound the expected square operator norm by the Hilbert–Schmidt square. The prior exact finite-cylinder reflected Gram and Jensen, followed by vacuum convergence, consequently give

    0 ≤ EΩ[c_axial] ≤ M² min{1, 3(1−c₀/κ)^k}.

M bounds the input gradient; c_axial is the first coefficient after the same known derivative prefactor is removed. Thus the contraction length in **lattice links** is polynomial (O(κ)), replacing the earlier exponential scale. In physical spatial units with mesh ε the bound contains exp(−c₀ k/κ), whose exponent grows at fixed axial distance when εκ→0, for example if κ runs logarithmically in 1/ε. This is a conditional scaling statement for this coefficient only, not the construction of the physical limiting stress source. The derivative order grows with distance; later coefficients, multiple shortest routes, propagated source normalization, the inverse-5/2 moment, hidden neutral states, continuum existence and a common gap remain open. In particular a gapped or gapless full spectral measure is not determined by its first nonzero distance-dependent derivative. Do not infer long-time decay from the axial estimate or replace any exterior-mean term by independent link means.

## Internal checks and next experiment

[Replay](verify-wilson-weak-angle-first-front-2026-12-20.mjs): independently formed quaternion products verified the directional-loss formula, both shift signs, the six-pair covering margin, both orientations of the plaquette potential, and the Cameron–Martin paired kinetic cost (102,500 checks). This is not a simulation of the Wilson measure or external referee review. The analytic measure step above carries the result. Next decisive test: the first nonunique front where two signed routes share active links. Seek a bound on their combined Gram, without replacing a physical sum of signed routes by a single-route proxy.

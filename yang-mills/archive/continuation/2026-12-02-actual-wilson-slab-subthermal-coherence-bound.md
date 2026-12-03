# Extremely rigid curvature profiles are uniformly suppressed in actual Wilson slabs

December 2, 2026 UTC. This tests the occurrence of the [all-very-low-action coherent profiles](2026-12-02-coherent-good-field-nonzero-wave-neutral-hessian.md), not just whether a deterministic profile exists. It gives a **pointwise relative bridge bound** for subthermal plaquette caps, and transports it to the slice law of every low transfer-band vector. The bound does not rule out ordinary thermal noise around a coherent mode.

## Uniform genuinely compact conditional small-ball bound

Use the ordinary periodic SU(2) Wilson action at β≥1 and a slab with spatial-link boundary variables at its two endpoint slices. Conditional on all raw links except one integrated link e, its law is probability Haar on S³ tilted by exp(β U_e·S_e), where the sum S_e contains at most six unit staples. Hence its concentration κ=β|S_e| is at most 6β, with the zero case exactly Haar. The density has supremum at most C(1+κ)^(3/2): in its normalization integrate a cap of radius c/(1+κ)^(1/2) around its center, where the exponential is within a constant factor of its peak and Haar mass is at least c'(1+κ)^(-3/2).

When one retains a marked plaquette with e as its only unfixed edge, its holonomy is a left and right multiplication of U_e or U_e^(-1) by fixed unit quaternions. This is a Haar isometry. Every spherical or chordal cap in the resulting plaquette variable of radius ρ/√β therefore costs at most

    p(ρ)=min(1,C ρ³),

uniformly over its center and **every** exterior. The cap center is allowed to be a measurable function of fixed exterior links. Two antipodal caps to test the center quotient only double C. In particular βh_p≤ε, with h_p=1−Re U_p, has p≤min(1,C ε^(3/2)) since chord²=2h_p. Neither an axial gauge nor a favorable Gibbs boundary is used.

There is also a strict single-cap bound for any **fixed** thermal-scale radius ρ. By layer cake, the probability of a spherical cap under this decreasing zonal density is maximized when it is centered at the mode: each cap intersection is bounded by the smaller volume, attained by concentric caps. For the aligned cap its probability increases with κ, by the nonnegative covariance of its increasing indicator and the axial coordinate. Thus the worst case is κ=6β. A chord ρ/√β cap is contained in the angular cap of radius 2ρ/√β when ρ≤√β/2. For sufficiently large β at fixed ρ, the angular ring [(2ρ+1)/√β,(2ρ+2)/√β] lies in [0,1] and has mass at least c exp[−C(1+ρ)²] under the worst tilt: integrate its Haar factor sin²θ using 1−cosθ≤θ²/2, and use the normalizer of exp[−6β(1−cosθ)] ≤C β^(-3/2). Hence in the one-cap case one may replace p(ρ) by

    min(C ρ³, 1−c exp[−C(1+ρ)²])

on those pages, with the first term most useful as ρ→0. We do not use this improvement for two antipodal caps.

## Select independent pivots in an arbitrary marked set

Take k distinct plaquettes in the slab, each with at least one integrated edge. This includes every temporal plaquette in the slab and every spatial plaquette strictly inside it. Purely spatial endpoint marks cannot be pivoted there. Assign one such edge per marked face before conditioning. In the conflict graph join marks if their assigned edges coincide or share **any** elementary action face, marked or unmarked. A given link is in at most six faces, and it can share these with at most 18 other edges. Each edge can be assigned by at most six marks. Thus the conflict degree plus one is at most 114; a deterministic greedy subset keeps at least k/120 marks. No retained face depends on another retained pivot: since it contains its own pivot, such a dependency would make a conflict. The true conditional Wilson density factors exactly over the retained pivots after all other edges are fixed. This does not treat the original mark events as independent.

If each retained cap center is fixed by that exterior, their joint cap probability is at most p(ρ)^(k/120) (one can instead use the exact retained count). In particular this assertion is automatic for the price threshold βh_p≤ε or its center-even version. For arbitrary varying centers the stated measurability condition is required; it cannot be replaced by centers fitted using the same pivots. A pass can condition also on another replica and put the cap around its corresponding holonomy, if the first arm still has the usual conditional Wilson law at these pivots. This holds for two independent bare arms or arms sharing only fixed boundary variables, not for an unspecified coupled posterior or normalized stopped construction.

The preceding bounds hold uniformly for fixed slab endpoints, since the integrated pivots are not among those endpoints. Integrate the remaining exterior links in both cases with the same positive factors. Let A_E be the event kernel, and T_0^m the full unmarked length-m Wilson kernel. Then **pointwise in the same endpoints**

    0 ≤ A_E(x,y) ≤ p(ρ)^(k/120) T_0^m(x,y).

This is directly relative to the actual unmarked bridge, unlike the [large-action slab operator bound](2026-12-02-actual-spacetime-slab-rare-field-operator-bound.md), whose arbitrary-boundary conclusion is only a norm bound. The result here follows from the particular uniformly small conditional cap; it does not require the chessboard-period compatibility imposed in that note. For a signed multiplier bounded by the event, absolute kernel values obey the same pointwise estimate. For two different signed endpoint vectors this implies an absolute operator bound, not a ratio to a potentially canceled signed unmarked matrix element.

One may also test whether an unusually large fraction of a **fixed** k-face set is in subthermal caps: requiring at least γk for 0<γ≤1 costs at most 2^k p(ρ)^(γ k/120) by taking all subsets of size ceil(γk). This is exponentially small for sufficiently small fixed ρ at the specified γ. At a fixed order-one radius the strict single-cap estimate controls the event requiring **all** of many prescribed marks, not a typical fraction; the subset entropy can overwhelm that weaker rate.

## A genuinely relative bound for all low-band slice vectors

Write K=T_0/Λ_0 for the actual normalized positive transfer, and Π_u for its spectral projector onto [e^(−u),1]. For E in a single spatial slice, use it as the **interior** slice in a two-step slab. Its multiplication operator is M_E and the normalized slab kernel is K M_E K. Applying the pointwise estimate with the middle-slice spatial pivots yields ||K M_E K||≤p(ρ)^(k/120). If working on gauge-invariant states E is taken gauge invariant (as βh≤ε is). For any φ in the low band, invert K only on that band, so ||K^(-1)Π_u||≤e^u. We then obtain

    ||Π_u M_E Π_u|| ≤ e^(2u) p(ρ)^(k/120).

This is a bound on squared state weight, uniform over all signed/complex superpositions, with no gap assumption. It uses inversion of a **bounded-away-from-zero band**, not a perturbation of the ground state. It remains uniform for u=aE_0 corresponding to a fixed low physical transfer energy. No analogous statement is claimed for a source not belonging to this band.

## Consequence for the coherent test and limitation

For the prescribed constant-link background of the previous nonzero-wave test with t=β^(−α), α>1/4, the largest scaled price is O(β^(1−4α)), tending to zero. Any gauge-invariant tube defined to retain this subthermal size on many specified plaquettes has a weight bound of order (C β^((1−4α)3/2))^(k/120) under the true bridges and in the low-band slice test with the appropriate marks. The physically smooth scaling t=aκ also fits any fixed sufficiently small scaled threshold eventually. This pays that **rigid configuration class**, even in actual source-band states, instead of inferring its probability from the deterministic curvature computation.

It does not pay a weak coherent component superimposed on typical microscopic Wilson fluctuations, a mode defined by an average over many order-one plaquette fluctuations, or low-disagreement fields characterized only by collective averages at thermal scale. These are precisely the neutral cases still requiring an interacting source-weighted bound. No improvement to the full D1 scalar inverse moment, no across-depth blocked law bound, and no gap or general extrapolation from a phase-space volume estimate. The suppression of very small caps is also compatible with free Maxwell.

Independent internal review checked the compact density, pivot independence and band inversion. The [finite arithmetic/geometry fixture](2026-12-02-verify-wilson-subthermal-pivots.mjs) checks the conflict budget and compact cap rates, not a simulation of long-distance Wilson covariance.

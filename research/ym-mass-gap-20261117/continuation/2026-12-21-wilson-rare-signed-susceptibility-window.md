# Two-sided Wilson rare-source variation: an interacting bound on the signed mixed susceptibility

December 21 UTC · Track A A3/D1. Actual compact periodic SU(2) Hamiltonian and its unique physical vacuum, at continuous Hamiltonian time and fixed spatial regulator. We vary a bounded local potential on **both sides** of the undeformed Wilson point. Even for arbitrarily large volume the complete signed mixed rare/ordinary inverse-first response is exponentially small in an explicitly specified parameter integral. This is stronger than a positive-frequency lower cutoff estimate within that integral. It is not a pointwise result on the original low-energy source and does not solve D1.

## 1. Uniform exponential rarity in the genuinely perturbed ground states

Let V be the number of sites, a=(2κ)^−1, W=Σ_x W_x, where W_x is the nonnegative sum of plaquette defects anchored at x. At x use exactly the fixed-stencil gauge-invariant high excess β_x from the [Wilson local excess proof](2026-12-17-wilson-local-excess-stress-hessian-debit.md), with 0≤β_x≤1 and support in D_x≥τ>0. Set Y=Σ_x β_x W_x, so 0≤Y≤W. At fixed κ consider the common-domain analytic family

    H(s,t)=−aΔ+κ[(1+s)W+tY],      |s|≤s₀≤1/4,  |t|≤t₀.

Here t₀>0 is fixed sufficiently small as a function of τ and fixed stencils only. Both positive and negative t are included. No source or dynamics is replaced within the response at each (s,t); this is an auxiliary two-parameter comparison, not a change to the original construction or a claim of uniform perturbation theory in volume.

For the selected fixed patch S_x, let D^(s,t)_x be the actual excess above the minimum of (1+s)W+tY on its fibre. Only a uniformly bounded number of Y summands change on that fibre. If L bounds their oscillation, the elementary inequality min(A+B)≤min A+max B gives D^(s,t)_x≥(1+s)D_x−L|t|. Choose t₀ with L t₀≤τ/8 and t₀≤1/4; hence D^(s,t)_x≥τ/4 where D_x≥τ/2. In particular a negative perturbation is not allowed to destroy the local floor on the cutoff support.

The exterior bottom E_S(s,t) is that of the original exterior Laplacian with the **new exact fibre minimum** as potential. The previously used normalized Haar tilt applies here to the bounded Lipschitz *touched* part of (1+s)W+tY. For a tilt exponent γ≥2 the selected kinetic and exterior-score costs are O(γ²/κ); score cross terms with the exterior vacuum integrate to zero by fibre normalization. The tilted excess is O(log γ/γ) uniformly, from a γ^−1 ball around a fibre minimizer and the fixed dimension. The exterior Lipschitz constants are uniform because only bounded local stencils are involved and the approximate minimizer is not differentiated. Taking γ=κ^(2/3)(log(2+κ))^(1/3) gives E₀−E_S≤C κ^(1/3)(log(2+κ))^(2/3) as before, uniformly over the rectangle and volume. The full exterior kinetic form is common to the comparison. One can implement the tilt with a smooth approximation on the fixed stencil at error γ^−2 and uniformly bounded first derivatives or use its Lipschitz form directly.

For the heat weight take F_x=κ times a smooth nonnegative fixed cutoff supported in D_x≥τ/2 and equal to κ on supp β_x, choosing strict margins by smoothing D_x. Both F_x and its gradient are supported where D^(s,t)_x≥τ/4, and F_x+a|∇F_x|²≤Cκ D^(s,t)_x there. For a small fixed positive heat time choose θ(0)=0, θ'>0 and θ'+θ²≤1/C, as in the [weighted heat identity](2026-12-17-wilson-exceptional-source-band.md). It follows that ||exp(θF_x)exp(−u(H−E_S))||≤1 at that time u. Applied to the exact vacuum the exterior energy debit has logarithm o(κ), whereas the event weight has logarithm cκ. Therefore for the true vacuum ψ_(s,t),

    <ψ_(s,t), β_x W_x ψ_(s,t)> ≤ C exp(−cκ),

with the same constants for every x, (s,t) and periodic volume. This argument is one-patch data used in every true perturbed vacuum, not a product assumption, trace comparison, or conditioning of its exterior.

## 2. Signed connected response and unmodified endpoint

Set A=H−E₀ and define M=κW/√V, Q=κY/√V, O=M−Q. When used in a spectral form these marks are centered by the exact vacuum. For real U,V put

    χ_(UV)(s,t)=Re <U_c ψ, A^−1 V_c ψ>,

using the inverse only on the orthogonal complement of the vacuum. At finite box the positive improving heat kernel gives a simple gauge-invariant vacuum and the compact elliptic resolvent gives an isolated eigenvalue. The inverse here is the genuine physical Hamiltonian inverse; no auxiliary rate is substituted and no bound uniform in volume on its norm is claimed. Nonnegative positive-frequency restriction of the form preserves Cauchy–Schwarz.

Write E(s,t)=E₀(s,t)/V. For these bounded affine source variations the differentiated normalized eigenvalue equation gives

    E_t=κ<Y>/V,    E_s=κ<W>/V,
    E_tt=−2 χ_QQ,  E_ss=−2 χ_MM,  E_st=−2 χ_MQ.

This is the usual reduced-resolvent formula (cf. [isolated-eigenvalue perturbation, eq. (1)](https://academic.oup.com/epl/article/140/3/ac9e72/8765152)). In contrast to the [log-coupling average](2026-12-17-wilson-fixed-period-coupling-susceptibility.md), the affine family differentiates neither the kinetic term nor the thermal period, and prices a specific rare source against the complete original magnetic representative. Section 1 proves 0≤E_t≤ε, ε=Cκe^(−cκ). Also 0≤E_s≤C, since the potential on the rectangle dominates κ W/2 and a product tilt around identity with squared link width O(κ^−1) gives E₀≤CV. For that trial, each link kinetic energy is O(aκ)=O(1), and each plaquette mean defect O(κ^−1) by the triangle inequality for product geodesic distances and the fixed Haar tilt moment; the full upstairs positive vacuum realizes the physical bottom.

Let I=[−s₀,s₀], J any subinterval of [−t₀,t₀] of length |J|. Integrating the true positive form gives, for each s,

    ∫_J χ_QQ(s,t) dt ≤ ε/2,

and, for each t, ∫_I χ_MM(s,t) ds≤C/2. Consequently for any measured family of Borel bands B_(s,t) (including all positive frequencies), write χ^B for the same form restricted in the physical spectrum. Integral Cauchy–Schwarz gives

    ∫_(I×J) |χ^B_MQ| ≤ C sqrt(|J| ε),
    ∫_(I×J) |χ^B_OQ| ≤ C [sqrt(|J| ε)+ε].

All signs are retained: this is an upper bound on the integral of the **absolute cross form**, not a cancellation over parameter values. It controls the difference of the complete and clipped squared inverse-first amplitudes, since χ^B_MM−χ^B_OO=2χ^B_OQ+χ^B_QQ. For the exact signed stress of H(s,t), deleting its stationary H(s,t) gives the actual off-vacuum vector of 2[(1+s)M+tQ]; the ordinary comparison is 2(1+s)O. The difference is exactly 2(1+s+t)Q, with bounded coefficients on the prescribed rectangle, so the same bounds apply. For the unmodified endpoint t=0 there is also the exact static consequence ∫_I|E_s(s,t)−E_s(s,0)|ds≤C sqrt(|t| ε), by integrating E_st along the segment joining 0 and t. This is an anchored comparison of energy derivatives, not a comparison of their positive-frequency measures. The original s=t=0 spectrum remains unchanged.

Restricting bands to ω≥η allows the same mixed-form bound for inverse fifth after the explicit price η^−4 (apply positive-form Cauchy–Schwarz with ω^−5≤η^−4ω^−1). Nothing permits η→0 uniformly. The true integrated gain is for inverse first all the way to zero, not an inverse-fifth estimate.

## 3. Thin-spike falsifier and decision

A positive two-state example verifies why the parameter average is essential even with tiny pointwise slopes. Put H_t=(λ/2)[[1,−1],[−1,1]]+t ε diag(1,0). Its positive heat semigroup and isolated ground state are genuine. Its lowest eigenvalue is (λ+t ε−sqrt(λ²+t²ε²))/2. Its slope lies between zero and ε everywhere, but −E''(0)=ε²/(2λ), and the true first inverse response is ε²/(4λ). Taking λ≪ε² defeats the pointwise inference. Tensorize independent copies and normalize the extensive source by 1/√V to retain these exact values at any volume. This control is not the interacting Wilson model and has a tiny mark in operator norm, more restrictive than needed for the slope obstruction. The prior hidden-state, Maxwell, log-soft, and rare relative-error controls remain necessary.

The next decisive step on A3 is not another compensated power or a wider parameter average: establish a Wilson-specific positive-frequency constraint on such narrow response peaks at the original point, or pivot directly to ordinary connected neutral dynamics. This pass pays the actual mixed rare susceptibility in a two-sided averaged sense, including both negative and positive perturbations, but leaves the prescribed physical coupling, common high thermal energies, continuum scaling and dense gap unpaid. [Exact arithmetic replay](verify-wilson-rare-signed-susceptibility-window-2026-12-21.mjs): 19,236 fibre-minimum, signed Hessian and sharp-spike checks; the compact Hamiltonian rarity follows from the analytic estimates above.

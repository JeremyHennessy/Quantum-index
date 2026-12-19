# A positive scalar band from five Wilson block durations at the same native period

December 19 UTC · Track A C/D1 · actual compact Wilson transfer. A same-period difference of five physical scalar-coupling block responses gives an exact **positive forward** band kernel, with all common thermal energies retained, and no assumption that the exterior is cold. It fixes the sign problem of comparing two-duration traces with unequal total periods. It is an upper test for a genuine soft-frequency shell, not a bound on the unknown interacting magnitude of that test.

## 1. Change only the length of the perturbed block, not the full trace period

At a fixed finite spatial regulator let T=T_0>0 be the original Gauss-space Wilson step, with native physical time h. Let T_s use the actual common scalar action deformation: both bare spatial and temporal couplings are multiplied by e^(−s). There is no change in h. For integers N≥7n, define

    Φ_j(s)=V⁻¹ log Tr(T^(N−j) T_s^j),  0≤j≤N,
    D_N(n)=3 Φ_n''(0) − 6 Φ_(2n)''(0) + Φ_(3n)''(0)
          + 3 Φ_(4n)''(0) − Φ_(6n)''(0).

The same integer N is used in every trace. Each factor is the actual transfer, not an operator with projected exterior adjoint states. A scalar normalization of T_s produces a term proportional to j, canceled identically here. The five weights annihilate 1,j,j². The contact term, including the true single-step second derivative and all double-derivative factors at the same step, contributes only a multiple of j. Differentiating the logarithm subtracts the square of the first derivative, proportional to j². More generally the entire equal-energy block including degenerate states is polynomial of degree at most two in j: in the T eigenbasis a pair of equal eigenvalues has a constant lag contribution. Thus these are exact cancellations at each regulated N, not omissions of one orientation or a prior claim of contact positivity.

Write w_a=λ_a^N/Tr(T^N), D=T'_0, λ_b=rλ_a with r=e^(−hω), ω>0, and

    M_ab=(1+r) D_ab/(2r λ_a√V).

This is the normalized midpoint source for the unchanged scalar. For each distinct physical pair oriented λ_a>λ_b, its contribution to Φ_j''(0) is

    2 w_a [4r/(1+r)²] |M_ab|²
       Σ_(d=1)^(j−1) (j−d)(r^d+r^(N−d)).

This is the exact second derivative from the j perturbed slots: two possible derivative orderings per pair and j−d slot pairs of lag d. Both cyclic orientations are kept. The covariance between diagonal source entries is precisely among the polynomial terms canceled above. At the native compact regulator these differentiated transfer kernels are smoothing; alternatively their differentiated finite traces come from a bounded original link action times a smooth positive path density. The formula can be justified summing finitely in slots and taking the trace, with nonnegative distinct-pair summands before the finite linear combination. No fictitious truncated state detector is used.

## 2. Exact positive kernel and an original-frequency shell estimate

Let Δ_n² denote the centered second difference in j with step n. The combination −3Φ_n''+3Φ_(2n)''−Φ_(3n)''+Φ_0'' equals Δ_n²Φ_n''−Δ_n²Φ_(2n)''. For the lag sum the centered second difference is a triangular average with multiplier

    Σ_(d=−n+1)^(n−1) (n−|d|) r^d
       = r^(1−n) (1−r^n)²/(1−r)².

The difference between centers n and 2n multiplies this by (1−r^n)(r^n−r^(N−2n)). Subtract the resulting duration n expression from the same duration 2n expression, keeping N unchanged. This gives the five-coefficient D_N(n) above and the exact pair kernel

    D_N(n) = Σ_(λ_a>λ_b) [8 w_a r²/(1+r)²] |M_ab|²
                  [K_(2n)(r)−K_n(r)]/(1−r)²,
    K_j(r)=(1−r^j)^3 (1−r^(N−3j)).

In the balanced period N=7n, put q=r^n. The kernel is exactly

    K_(2n)−K_n = 2 q (1+q)(1−q)^4.

It is positive, has a fourth-order zero at the physical zero-frequency end for fixed n,N=7n, and exponentially suppresses high frequencies in t=nh. At any N≥7n the exact unspecialized expression is
    (1−q)^3[(3q+3q²+q³)−r^(N−6n)(1+3q+3q²)].
As r^(N−6n)≤q it is bounded below by the balanced kernel and above by 7 q(1−q)^3. Hence the sign is uniform in the actual anchor length. With any real multiplicative physical calibration Q_h and t≥2h, define B_(h,N)(t)=h² Q_h² D_N(n). On the shell [1/t,2/t], r≥e⁻¹, q∈[e⁻²,e⁻¹], and h²/(1−r)²≥1/ω². Thus a numerical C independent of N, volume and h gives

    ν^forward_(Q_h M,N)([1/t,2/t]) ≤ C t⁻² B_(h,N)(t),   N≥7n.

This is an actual finite-period **forward** source measure w_a|Q_h M_ab|², not just a commutator measure or a cold approximation. No common-energy cutoff appears. The five weights also leave the balanced test with strong high-frequency localization, unlike a single three-duration difference. When N is increased at fixed h,V,n to reach the vacuum, the kernel is still nonnegative with the same lower bound and a universal high-frequency envelope. Passing to physical regimes requires either the intended order of cooling or a uniform bound in N; samples solely at N=7n do not justify extrapolating to the vacuum.

The exact native middle-slice correction for J is still
    J_ab−M_ab = −(k/2)(cosh(hω)−1)W_ab/√V
for the scalar coupling choice, from the [Wilson placement identity](2026-12-19-wilson-boundary-clock-subtraction.md). Keep its cross term by using the triangle inequality on the full original measure. On this shell N hω≥7, so the forward weights cost at most (1−e⁻⁷)⁻¹ times the same-period dissipative weights. Thus the correction's inverse-fifth debit over a disjoint dyadic collection at a **common** suitable N is bounded by C(Q_h k)²h⁴ times the magnetic inverse-first budget on the union of these resolved shells. If the period changes across shells, a summable family of correction budgets or a uniform ordered-cooling argument must instead be supplied. Do not claim complete physical source matching.

## 3. Constructive obstruction at the sharp scale, and the next actual target

The [finite Maxwell two-domain test](2026-12-19-wilson-two-domain-interface.md) showed that total periods that change across the comparison can give a strictly negative signal. Fixed N and the exact slot cancellation above avoid that mechanism. They do not imply an infrared gain. In the same original-step noncompact transverse Maxwell comparator, at N=7n after the spatial thermodynamic limit at fixed mesh, the scalar midpoint pair entry is asymptotic to a nonzero constant times w at small oscillator frequency w (the native placement correction is two powers smaller). The finite-period forward occupation factor on the pair line is (1−e^(−Nhω/2))⁻². On the band ω≈1/t this factor is bounded above and below, and the true shell remains Θ(t⁻⁵) for a fixed nonzero calibration. Outside the shell, the squared source cancels the soft ω⁻² multiplier; the balanced test gives q(1−q)^4 and the occupation factor costs O(1+(tω)⁻²). Spatial momentum phase space then gives B_(h,7n)(t)=Θ(t⁻³), by scale substitution and an interior annulus lower bound. Factors of h and the calibration are fixed here. A gapped extensive product oscillator with a fixed positive one-mode frequency minimum has an exponentially small per-volume band contrast by the same high-frequency kernel; a small global heat trace is not required. Neither comparator implies anything about the actual Wilson soft density, high common-energy mixing or a dense family of physical states.

The [exact original-slot replay](verify-wilson-fixed-period-block-band-2026-12-19.mjs) compares literal ordered derivative slots against the triangular formula and the balanced factorization, verifies the three polynomial cancellations, and checks positive envelopes with 14,259 exact rational assertions. This is a concrete five-trace design for the complete finite-period interacting scalar derivative; it introduces a usable upper shell bound without an unmeasured exterior approximation. The next decisive test is whether the actual interacting five-trace curvature gains a summable factor over t⁻³ in the proper physical normalization, not another duration identity. The inverse fifth, physical trace calibration, and dense-family mass gap are still unproved.

# A source-weighted phase-slip estimate for the unchanged Wilson scalar band

December 19 UTC · Track A C/D1. Following the [spatial positivity obstruction](2026-12-19-wilson-native-band-spatial-reflection.md), this uses the signs jointly rather than discarding the negative temporal harmonics. A genuine compact, gauge-invariant cyclic phase label gives a quantitative two-source comparison in the original Wilson path law. The coherent part of the contrast is supported **only on relative phase jumps exceeding one seventh of the full period**. The cost of replacing the actual time harmonics is kept explicitly in an original, finite-period spatial screened norm. Neither that cost nor the weighted slip probability is currently bounded at the required physical scale.

## 1. Exact winding-coordinate algebra; no approximation of the Wilson source

Let N=7n≥14 be the original Wilson time period. Choose a spatial axis of length L and allocate each original scalar action density symmetrically across its two neighboring axial planes when it uses a normal link. This only changes the choice of density: the summed first-order action mark and the same five-duration Hessian are unaltered. Let F_j(x) be this mark at time j on axial plane x, summed over the transverse plane with the inverse square root of its area. Let F_m(x)=N⁻¹/² Σ_j exp(−2π imj/N)F_j(x). All fields are in the actual periodic Wilson ensemble; nonzero time characters have zero mean. Write a_m for the exact balanced detector coefficients. Centering and actual one-slot contact terms are canceled as before, and the native five-duration normalized rest test before h²Q_h² equals the sum over all axial displacements of

    K(r) = (1/N) Σ_m a_m E[overline{F_m(0)} F_m(r)].

This includes the actual magnetic and electric first derivatives. It uses time stationarity, not a light-energy, cold, or spatially factorized approximation.

Choose a real gauge-invariant cyclic label J_x in Z_N, transforming by addition under time translation, with phase u_x=exp(−2π iJ_x/N) transforming in the same character as F_1. Such a label exists without imposing a frame on the gauge links: use the first time Fourier mode of the sum of the real plaquette deficits for one tangential spatial orientation on plane x, and round its argument to the nearest N-th-root sector. The complex mode is not identically zero, since a variation of one tangential spatial link at one time with all others identity changes the designated plane sum only at that time. Its zero set and the finitely many rounding rays have Haar measure zero: the real analytic functions detecting these lines are not identically zero because a time shift rotates the mode by a non-real N-th root. The Wilson density is absolutely continuous. This is an auxiliary phase label of the genuine law, not the physical transfer energy, not proof of collective alignment, and not a stochastic update scheme.

For any reflection-even real time-invariant scalar packet f_x on the same spatial strip, put G_m(x)=u_x^m f_x. Conjugate pairs are exact. The whole signed combination for the proxies reduces pointwise by inverse Fourier transform:

    (1/N) Σ_m a_m overline{G_m(0)}G_m(r)
       = f_0 f_r W_N(J_r−J_0).

For d=dist_(Z_N)(J_r,J_0), 0≤d≤N/2, literal block-length counts give

    W_N(d) = 0                         for 0≤d≤n,
             2(d−n)                    for n≤d≤2n,
             10n−4d                    for 2n≤d≤3n,
             −2n                       for 3n≤d≤N/2.

Both wrapped lags are included. In particular the proxy contrast is bounded by 2n E[|f_0 f_r| 1_(d>n)], and a coherent local phase change by n steps or less contributes *exactly zero*, however strongly f_0 and f_r correlate. This keeps both signs rather than using orthogonal spatial positivity for their sum. It is not a bound on the slip probability itself.

## 2. Pay replacement with two spatial gaps, without cooling

For separated spatial strips, the norm need not be the raw local source norm. Fix a strip radius ℓ large enough that every insertion is strictly inside (one may take ℓ≥2), with 2ℓ≤r≤L−2ℓ. Let T_x be the original positive compact transfer through the orthogonal spatial axis and Z_x=Tr T_x^L. Encode a field F (with its native complex time character) by its marked strip operator A_F through 2ℓ axial steps, keeping the original cut integration. Reflection in the strip center gives A_(overline F)=A_F† for the reflection-even axial density and phase packet. These representations are just the usual transfer contraction: keep all other original weights and integrate the actual strip variables. For the two remaining gaps d=r−2ℓ and e=L−r−2ℓ, the actual cylinder correlation is

    E[overline{F(0)} F(r)] = Tr(A_F† T_x^d A_F T_x^e)/Z_x
                         = ||T_x^(d/2) A_F T_x^(e/2)||_HS²/Z_x.

As usual, when a gap vanishes use the identity there. The bounded insertions have well-defined marked-strip products; the cuts are kept away from insertions. No spectral truncation, removal of gauge states inconsistent with the native transfer, or approximation of one gap by a vacuum is used. This is positivity of *each* time character, not positivity of K. Let ||A||_(d,e) denote this screened norm and w_m=|a_m|/N. Define

    B = Σ_m w_m ||A_(F_m)||_(d,e)²,
    C = Σ_m w_m ||A_(G_m)||_(d,e)²,
    E = Σ_m w_m ||A_(F_m)−A_(G_m)||_(d,e)².

The Hilbert norm identity and Cauchy–Schwarz over harmonics give the actual comparison

    |K(r)| ≤ 2n E_μ[|f_0 f_r| 1_(dist(J_0,J_r)>n)] + √E (√B+√C).

This is a two-ended inequality at fixed original periodic geometry for the **unchanged** source. E is not silently replaced by a raw variance or small relative total variation. All quantities are original-law observables or marked strip forms. The physical factor h² Q_h² multiplies the entire right side. Overlapping spatial strips still need a separate exact contribution; summing the bounds requires physical normalization and signed or sufficient absolute control. No spatial cylinder limit or proof of a bound independent of L is claimed.

For a direct diagnostically measurable choice of f, the pointwise minimizer of the *bare* diagonal error Σ_m w_m|F_m−u^m f|² is f=(Σ_m w_m u^(−m)F_m)/(Σ_m w_m), which is real and time invariant by conjugate pairing, and axial-reflection even. Its exact error equals the weighted pairwise variance of the demodulated harmonics. This convenient diagnostic is not necessarily the minimizer in the screened norms.

## 3. Why local phase matching alone is the wrong acceptance test

For an ordinary massive Gaussian with a local linear slot source at a spatial plane, the complex normalized Fourier coefficients F_1 and F_2 are independent circular Gaussians with variances bounded above and below (fixed native mesh and fixed positive mass). For any unit phase u, independent of the choice or whether it is fitted to the whole field, the diagonal weighted least-squares error includes

    (w_1 w_2/Σ_m w_m) E[(|F_1|−|F_2|)²] ≥ c n.

The inequality comes from the pairwise variance formula and the reverse triangle inequality; independence ensures a strictly positive sum of two amplitude variances. The weights obey w_1,w_2≍n and Σ_m w_m≍n by the exact signed coefficients and |a_m|≤C N²/min(m,N−m)² for m≠0. Thus demanding small **unscreened** phase alignment would reject even a gapped comparator with good physical decay. The comparison must use propagated source errors or a genuinely quantified signed cancellation. Conversely a slow phase along one axis is not proof of a transfer gap; hidden neutral components can remain in the residual. In the established Maxwell control the unmodified full spatial sum remains critical, so these bounds cannot force both integrated contributions to be summably small there.

The [exact fixture](verify-wilson-native-phase-slip-comparison-2026-12-19.mjs) checks 14,120 cases: original cyclic slot counts against independent exact finite-field Fourier inversion, the first reachable slip contribution in a reversible lazy ring control, and direct finite-period two-gap Hilbert norm identities and comparisons. The clock is constructed in the *actual* compact path law above; the checks are not a Yang–Mills simulation. Rare phase slips must be paid with the displayed actual source product, and the complete screened residual is indispensable. The next decisive test is a genuinely non-Abelian estimate on one of these two propagated terms with a provable control over the other; the inverse-5/2 scalar moment and dense physical threshold remain open.

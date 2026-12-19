# The exact Wilson temporal score differs from its log factor by an all-spin weighted debit

December 19 UTC · Track A C/D1 · actual original-step compact SU(2) transfer, finite spatial regulator. This pays a specific unfrozen input of the [common-energy factor cancellation](2026-12-19-wilson-common-energy-log-factor.md): the **temporal score minus kinetic log**. It neither drops hot common energies nor makes that difference disappear as the true transition frequency goes to zero.

## 1. A non-asymptotic bound on the literal single-link score

Use z≥4, character label m=2j+1≥1, k_m=I_m(z)/I_1(z), L_m=−log k_m, S_m=z∂_z log k_m. Write d=m²−1, v=m²+1, u_m=z∂_z log I_m and U=u_m+u_1. The [existing exact Riccati and birth-weight comparison](2026-12-19-wilson-coupling-score-transfer-log.md) gives d/U≤S_m≤d/(U−2) and 0≤S_m≤2L_m. In particular each is zero for m=1. See [NIST DLMF 10.25](https://dlmf.nist.gov/10.25) for the Bessel equation and positive series.

The individual Riccati equation z∂_z u_m=z²+m²−u_m² also gives

    z−1 ≤ u_m(z) ≤ sqrt(z²+m²)  (z≥1).

For the lower comparison start at z=1, where u_m>0; the logarithmic derivative of z−1 is z and the RHS there is 2z+m²−1≥z. The square-root upper function has nonnegative logarithmic derivative and zero RHS there; the two values agree at z↓0, and the integrating-factor boundary term vanishes since u_m and the supersolution are at least m. Thus 2z−2≤U≤2z+v/(2z). Comparing to d/(2z) gives

    d/(2z) × (1−v/(4z²)) ≤ S_m(z) ≤ d/(2z) × (1+4/z).
    d/(2z) × (1−v/(12z²)) ≤ L_m(z) ≤ d/(2z) × (1+2/z).

The second line integrates the first on the logarithmic tail, using L_m(z)=∫_z^∞ S_m(y) dy/y. If m≤z, U(y)≤3y for all y≥z, so L_m≥d/(3z). Then |S_m−L_m|≤[d/(2z)](4/z+v/(4z²)), and insert d/z≤3L_m. If m>z, integrate only over y≥m to get L_m≥d/(3m)≥5z/16; use |S_m−L_m|≤L_m. Together,

    |S_m−L_m| ≤ (8/z)(L_m+L_m²)       for every m, z≥4.

No truncation at a growing thermal label or expansion beyond its domain is made. The all-spin penalty is substantive. At arbitrary fixed z, the positive series gives I_m(z)=(z/2)^m/m! × [1+O_z(1/m)] and the birth identity gives u_m=m+O_z(1/m). Thus S_m/L_m→0 as m→∞ at fixed z. A uniform pointwise bound C L_m/z alone for all z,m is impossible. At fixed m>1 as z→∞, the [standard fixed-order Bessel expansion](https://dlmf.nist.gov/10.40) gives S_m−L_m=d/(4z²)+O_m(z⁻³), consistent with the previous fixed-regulator smooth-vector coefficient. Neither asymptotic is used to prove the boxed full-label inequality.

## 2. An original-transfer, polynomial-energy row bound

Let B=Σ_ell L_ell be the kinetic log on the full link product restricted to the physical Gauss space, S the sum of original link scores, T=M exp(−B)M, D=−log T, U the polar unitary from exp(−B/2)M=U T^(1/2). Write A=−2log M≥0. These are the actual compact Wilson operators, with the [original positive transfer](https://bib-pubdb1.desy.de/record/396349). The one-link bound lifts to a signed form inequality

    −(8/z)(B+Σ L_ell²) ≤ S−B ≤ (8/z)(B+Σ L_ell²).

The sum of squares is local in links; replacing it by B² is a subsequent bound only. The earlier exact polar identity yields U* exp(B) U=T^(−1/2) exp(−A)T^(−1/2)≤exp(D) in forms. For 0<s≤1, inverse-resolvent monotonicity in the positive power integral (or Löwner–Heinz for positive forms) gives

    G_s := U*(exp(sB)−1)U ≤ exp(sD)−1.

To see the unbounded form step, use the integral of t/(λ+t) for t^s, with resolvents at λ>0 and monotone integration; unitary covariance of powers is exact. Since B≥0, B+B²≤3s⁻²(exp(sB)−1) pointwise. The transported mismatch R=U*(S−B)U satisfies −24 G_s/(zs²)≤R≤24 G_s/(zs²). On the row from absolute transfer energy x_i in the true window 0<x_f−x_i≤η, choose s=(1+x_i+η)^−1. Factor the form through G_s^(1/2), compress to the band plus ψ_i, and apply Bessel's inequality once to that row. Since exp(s x)−1≤(e−1)s x for each endpoint,

    Σ_f |R_fi|² ≤ [24(e−1)/z]² (1+x_i+η)² x_i(x_i+η).

This controls **all** common-energy rows by a polynomial instead of an exponential pressure tail, and does not equate any electric label with physical energy. The two-step mark multiplies the mismatch by cosh((x_f−x_i)/2)/sqrt(V); multiply the bound by cosh²(η/2)/V, then sum with the exact original integer-period occupation exp(−N x_i)/Tr T^N. The dissipative measure can also keep its exact extra 1−exp(−N(x_f−x_i)). At fixed finite regulator all polynomial moments are finite: normalized K has rapidly decaying eigenvalues with the ordinary compact Peter–Weyl multiplicities, T is bounded and smoothing, and x^q exp(−N x)≤C exp(−N x/2). This does not establish a volume-independent physical moment, and x_i is **absolute** log energy. No vacuum-relative shift is allowed on this bound without further proof.

On a resolved dimensionless difference interval [a,η] with a>0, the forward inverse-fifth price for this term alone is at most (h/a)^5 times the displayed full-row budget, with physical frequency (x_f−x_i)/h. This is an explicit way to retain the exact score when applying the polar-factor comparison, not a way to sum over a↓0. In the full two-step signed amplitude this term must be kept with the centered log terms, the placement factor, and the original physical calibration. The Maxwell, logarithmically soft, high-common-energy and hidden-neutral controls still apply. The remaining problem is an interacting infrared gain on the **complete** retained amplitude, not a better coefficient in the Bessel asymptotic.

[Verification](verify-wilson-score-log-all-spin-debit-2026-12-19.mjs): 28,574 exact arithmetic checks of the two spin regimes and 1,255 separate floating direct-series checks at z=4…256 and labels m through 890. The analytical comparison, not floating cancellation or the finite grid, gives the uniform result.

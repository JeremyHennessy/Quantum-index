# The original Wilson temporal score has a volume-uniform first moment

December 19 UTC · Track A C/D1 · actual compact SU(2) Wilson transfer at the original time step, integer N≥2 and every common thermal energy. This extends the [quadratic Casimir result](2026-12-19-wilson-native-electric-fsum.md) to the **literal nonpolynomial temporal coupling score**. The prior differential-order termination is not used.

## 1. The exact Bessel score changes by at most one per single-link shift

For temporal coupling z>0 and m=2j+1, let u_m=z∂_z log I_m(z), S_m=u_m−u_1. From the [positive series and Bessel equation](https://dlmf.nist.gov/10.25), u_m=m+2 E_m H, where H is distributed with weights (z²/4)^h/[h!(m+h)!]. For m+1 instead of m, the likelihood ratio, up to a positive constant, is 1/(m+h+1), decreasing in h. The independent-copy covariance identity shows E_(m+1)H≤E_mH. Hence u_(m+1)−u_m≤1. For the other direction, the exact difference d_m satisfies

    z∂_z d_m = 2m+1 − (u_(m+1)+u_m) d_m,     d_m(0+)=1.

It is positive by the integrating factor, or the strict inward derivative at a first zero. Thus 0≤S_(m+1)−S_m≤1, uniformly over z>0 and all labels, and 0≤S_m≤m−1. The one-unit shift here is exactly the fundamental tensor-product shift made by an original plaquette meeting the link. This is a bound on the actual score **increment**, not replacing the score by a quadratic polynomial.

On the full compact-link space, write S_l for its central single-link spectral operator. A nonconstant Wilson plaquette multiplier expands in at most 16 shifts of the four labels; for a fixed shift, the initial label subspaces and corresponding outputs are mutually orthogonal. The norm of the shift is bounded by the plaquette multiplier norm. It follows from the increment bound that each [S_l,W_p] and [S_m,[S_l,W_p]] is bounded by an absolute constant whenever the named supports meet. In the second formula each spectral coefficient is the product of two signed increments; this also covers m=l. Both vanish if the required incidences are absent. Thus no norms of the total unbounded score are used. Gauge restriction preserves the established inequalities.

## 2. Polar first-moment identity without a differential-order cutoff

Let A=kW≥0, M=exp(−A/2), K the exact normalized Wilson convolution, T=MKM, and X=K^(1/2) exp(−A) K^(1/2)=UTU* in the exact polar frame. This is the [positive physical Wilson transfer](https://bib-pubdb1.desy.de/record/396349), with no alteration of temporal step. Take R=V^(−1/2) Σ_l S_l on the polar frame, so that U*RU is exactly the normalized temporal score in the physical matrix entries. R commutes with K and with Gauss. Define f(θ)=Tr X^(N−1) exp(iθR) X exp(−iθR)/Tr X^N just as in the previous Casimir result. The same spectral expansion gives

    −f''(0) = 2 Σ_(δ>0) w_i (1−e^(−(N−1)δ))(1−e^(−δ)) |(U*RU)_fi|² ≥0,

where x_i=−log(λ_i), δ=x_f−x_i and w_i=λ_i^N/Tr T^N. The Bessel growth bound S_m≤m−1 and the original smoothing convolution justify these differentiations through normalized traces at finite spatial regulator.

Set R_±=exp(±A/2)R exp(∓A/2), P=(R_++R_-)/2 and Y=(R_+−R_-)/(2i). Conjugate the second derivative's double commutator by the magnetic factors. Direct algebra, with no expansion, gives

    −f''(0) = ⟨2i[P,Y] − 4Y²⟩_(T^N/Tr T^N).

Indeed the conjugated double commutator is R_+²+R_-²−2R_+R_-, with R_±=P±iY. This exact negative square retains all cross-link terms. Each local R_{l,±} is S_l plus a bounded correction B_{l,±}. To see locality with no volume factor, write A=A_l+A_out, where A_l is the sum of the original face terms meeting l, each kept once, with norm O(k). The factors commute as multiplication, and A_out commutes with S_l, so the conjugation of S_l uses A_l only. Its correction is the integral of conjugates of [A_l,S_l] along the bounded parameter interval ±1/2. Bounded first commutators imply the magnetic conjugations preserve the score graph domain (also directly by the finite shift expansion). Smooth vectors and the original thermal smoothing justify the quadratic-form products in the identity.

The same integral and the two-score shift bound give
    ||B_{l,±}|| ≤ C k e^(Ck),
    ||[S_m,B_{l,±}]|| ≤ C (k+k²)e^(Ck)
when m is in the bounded star of l, and zero otherwise. In the second inequality apply [S_m,·] to the integral: the derivative of each conjugating exponential costs at most its norm bound times |s| ||[S_m,A_l]||, and differentiating the commutator costs ||[S_m,[A_l,S_l]]||. Corrections on disjoint stars commute. Expanding [P,Y] therefore gives a V^−1 sum over O(V) overlapping stars only, with a norm upper bound C(k+k²)e^(Ck). No estimate on a separate extensive Y variance or a spatial correlation length was assumed. The identity proves both −f''(0) and 4⟨Y²⟩ are bounded by the same C(k+k²)e^(Ck), indeed their sum is so bounded.

## 3. What is paid, with the literal placement and detailed balance

For δ≤1 use 1−e^(−(N−1)δ)≥(1/2)(1−e^(−Nδ)) and 1−e^(−δ)≥(1−e⁻¹)δ. The positive original commutator first moment of the transported **exact** temporal score on this band is at most C(k+k²)e^(Ck), independently of V, all temporal couplings z>0 and all original N≥2. The actual two-step temporal placement multiplies the entry by cosh(δ/2); on δ≤1 it changes that upper bound by at most cosh²(1/2). With physical frequency δ/h use the factor 1/h and retain any further physical source calibration explicitly. On the ordered path k=hκ with κ fixed this term's displayed first-moment bound divided by h is uniformly finite in h, without dropping any common thermal energies or assuming a matched vacuum. This **does not** hold as a full physically renormalized bound merely by naming that calibration.

This pays the nonpolynomial temporal part at first order; the nonpolynomial log-factor mismatch has no uniform shift bound of the same kind (its large-spin behavior differs). The full signed spatial/temporal joint amplitude and the inverse fifth are not paid, and generic first moment controls also hold in gapless settings. The next meaningful step is a Wilson-specific stronger low-window estimate or signed interaction, not another increase in the size of the first-moment constant.

[Exact replay](verify-wilson-native-score-fsum-2026-12-19.mjs): 77,922 rational matrix/shift checks and 156 independent floating direct-series increment checks. The full original Wilson estimate, signed square, graph-domain and overlap bounds are analytic.

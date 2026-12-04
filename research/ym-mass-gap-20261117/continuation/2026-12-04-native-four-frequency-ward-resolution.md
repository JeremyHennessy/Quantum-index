# Undifferenced native four-frequency response: the Ward-paid resolution budget and exact singular mass kernel

December 4, 2026 UTC · Track A C/D1 · base `9737c27a5f9614eae93341ac6fddb1bb12c5c84b`. Start from the [ordered full native Bohr limit](2026-12-04-native-ordered-bohr-limit-fixed-frequency-certificate.md). Test the undifferenced fixed-token response directly, not the local polarization filter rejected in the preceding scheduled research, and not a different magnetic/plaquette source. Under the already stated assessed reconstruction, fixed separated-token convergence, and stress Ward hypotheses, the complete ordered-limit response has a universal regularized invariant-mass singular part plus a remainder which has a finite limit with an explicit O(delta) error. The existing Ward inverse-second mass budget pays the **integral over resolutions**, but does not pay the missing uniform bound. This is a quantitative partial result at the correct physical frequency, not new Wilson-specific infrared suppression or a new mass-gap claim.

## 1. Exact original-source ordered response in the shell variable

Retain b=1, original integer period M and the same fixed real smooth spacetime test f, even in time about the block midpoint and supported strictly in the central time window, with compact spatial support and nonzero integral m_f. Use the entire native trace with its fixed reference label, literal cylinder and running normalization. Write F(E,k) for the Fourier-Laplace transform of f relative to the midpoint. The inherited continuum anchored measure xi has density e^-E |F(E,k)|² d³k/(2E) against the positive invariant squared-mass measure sigma(ds), with E=sqrt(s+|k|²) and no off-origin null trace shell. The phase atom cancels in the four-frequency response. Absorb the same spatial Fourier convention in both sides; here d³k/(2E) has no additional (2pi)^-3.

Take the mesh limit at each suitable fixed period and then the selected increasing-period limit at fixed 0<delta<=delta0<=pi/8, using the earlier positive folded-measure result. Let I(delta) denote that ordered limit of the original four-node statistic; no existence of a moving-delta limit is assumed. With r=e^-E, q_j=4 sin²(j delta/2) and H(E)=2(cosh E-1), the earlier positive kernel is K_delta(r)=(1-r²)r²/[2 product_j((1-r)²+r q_j)]. Including both orientations and the actual anchor e^-E exactly cancels the apparent linear exponential correction:
    e^-E K_delta(e^-E)=sinh E / product_j(H(E)+q_j).
Consequently
    I(delta)= integral_(s>0) integral_R³
      [ (sinh E/E) |F(E,k)|² / product_(j=1..4)(H(E)+q_j) ] d³k sigma(ds).          (1)
There is no division by the measured source amplitude or removal of low-energy modes. Equation (1) is for the ordered limit under the prior premises, not an invariant-mass disintegration of a finite periodic thermal measure.

Set z=delta² and, using the same sigma, define
    L_z(s)= integral_R³ d³k / product_(j=1..4)(|k|²+s+j² z),
    J(z)=integral_(0,1] L_z(s) sigma(ds).
The cutoff 1 is in the same fixed physical mass units as the prior Ward result. The existing Ward bound W=integral_(0,1] s^-2 sigma(ds)<infinity, together with the fixed separated norm xi((0,infinity))<infinity, is all the infrared input used below.

## 2. Exact singular kernel and uniformly controlled remainder

For z>0, partial fractions in k² and cancellation of their constant terms give
    L_z(s)=2pi² sum_(j=1..4) sqrt(s+j² z)/product_(i!=j)((j²-i²)z).
To check the sign: the coefficient of 1/(k²+a_j) in the product inverse is minus 1/product_(i!=j)(a_j-a_i), for four factors. The k² numerator in radial integration gives a common divergent constant that cancels, and the remaining integral is -pi sqrt(a_j)/2, with angular factor 4pi. This is a positive third divided difference of sqrt, not a signed measure or a subtraction of infinite physical responses.

An equivalent expression with no alternating numerical terms follows by the elementary positive Feynman-parameter identity for four positive denominators. If t is uniform probability on the simplex t_j>=0, sum t_j=1, let U=sum_j j² t_j in [1,16]. To derive the identity, use 1/A_j=integral_0^infty exp(-y_j A_j)dy_j, then y_j=v t_j, with Jacobian v³; integrate v and use the uniform simplex normalization 6. The remaining radial integral is integral_R³ (|k|²+w)^-4 d³k=pi²/(8 w^(5/2)), by the beta integral. Thus exactly
    L_z(s)=(pi²/8) E_t[(s+Uz)^(-5/2)].                                    (2)
In particular it is bounded between (pi²/8)(s+16z)^(-5/2) and (pi²/8)(s+z)^(-5/2).

The main quantitative claim is
    I(delta)=|m_f|² J(delta²)+R(delta),
    |R(0)|<infinity,
    |R(delta)-R(0)| <= C_f delta W + C_f delta² [xi((0,infinity))+sigma((0,1])]. (3)
R(0) means the limit of the **integrable kernel difference**, not the difference of two possibly infinite quantities. Constants depend on the fixed profile, delta0 and physical units.

Proof: on E<=1, A(E,k)=(sinh E/E)|F(E,k)|²=|m_f|²+O_f(E²). Indeed F is even in E by midpoint time reflection and |F|² is even in k by reality, so its linear Taylor terms at zero vanish; |k|<=E. Smooth compact support pays the local second derivatives. For 0<=z<=delta0², the sine nodes are analytic functions of z there, with q_j=j² z+O(z²) and q'_j=j²+O(z). Write D_j=H(E)+q_j, D_j^0=E²+j²z. Both are uniformly comparable to E²+z; their difference is O(E⁴+z²), and its z derivative is O(z). Product telescoping of the inverses gives
    |1/product D_j - 1/product D_j^0| <= C(E²+z)^-3.
Differentiating each telescoping term gives a bound C(E²+z)^-4, since every derivative of an inverse gains one factor (E²+z)^-1 and the derivative of the original denominator difference is O(z). The corresponding numerator A-|m_f|² costs O_f(E²) in both estimates, and A itself does not vary with z. Hence the difference of the exact integrand in (1) and |m_f|²/product D_j^0 is bounded by C_f(E²+z)^-3 and its z derivative by C_f(E²+z)^-4. Integrate in k on E<=1; the bounds extend to the whole radial domain, costing C_f(s+z)^-3/2 and C_f(s+z)^-5/2 respectively. At z=0 the former is sigma-integrable by W. For the change from zero integrate the derivative over 0<=v<=z. The result per s is at most C_f min(z s^-5/2,s^-3/2). After factoring out s^-2, min(z/sqrt(s),sqrt(s))<=sqrt(z)=delta; integrating pays the first term in (3). Every step is valid at s>0 and absolute integral bounds justify passage over the actual positive sigma, including atoms.

For E>1 the true term in (1) is more conveniently expressed as 2K_delta xi. The original r formula has denominators bounded below uniformly, so K_delta and its z derivative are bounded there, also at z=0. This contribution and its O(z) change cost the finite anchored xi mass. For the subtracted model kernel J with 0<s<=1, restrict its remaining tail to E>1; its value and z derivative have uniformly finite radial integrals (E^-8 and E^-10 envelopes, and E>=1). These cost sigma((0,1]) and O(z) times that mass. This proves (3) with the actual profile, reflection, original normalization and ordered-limit spectral form intact. It does not require a finite coincident native variance or uniform convergence as delta and the lattice mesh both change.

The same argument shows that the change in the remainder between delta and delta/2 is O(delta W+delta² times the finite masses). On the other hand differentiation of (2) gives
    L_(z/4)(s)-L_z(s) comparable to z (s+z)^(-7/2)
with positive absolute constants, using U in [1,16] and integrating the exact derivative over [z/4,z]. Therefore the positive measured increment I(delta/2)-I(delta), up to the controlled remainder, is a localized positive invariant-mass response at the scale s~delta². The formula does not claim that one such increment bounds all unresolved scales.

## 3. What the Ward estimate actually buys

For every s>0 and U in [1,16],
    integral_0^infinity (s+U delta²)^(-5/2) ddelta
       = 2/(3 sqrt(U) s²).
The substitution delta=sqrt(s/U) v reduces this to integral_0^infinity (1+v²)^(-5/2)dv=2/3. Tonelli with (2) yields the exact integrated universal budget
    integral_0^infinity J(delta²) ddelta
      = (pi²/12) E_t[U^-1/2] W.
This integrates the mathematical singular part over all resolutions, **not** the original sine-node response outside its domain. On 0<delta<=delta0 equation (3) then proves
    integral_0^delta0 I(delta) ddelta < infinity,
    sum_(j>=0) delta_j I(delta_j)<infinity, delta_j=delta0 2^-j,
    delta I(delta) -> 0.
For the dyadic bound use monotonicity of the positive original limiting kernel as delta decreases; the interval [delta_j/2,delta_j] has integral at least (delta_j/2)I(delta_j). Alternatively the last little-o follows directly from dominated convergence in (2): delta times s²(s+U delta²)^-5/2 is uniformly bounded and tends to zero at every fixed positive s, and (3) is bounded. The bounds are at the already qualified continuum/volume ordered limits and use the actual unfiltered native source. They require no new finite-period high-common-energy or vacuum-purity estimate.

The still-missing D1 condition is the **unweighted** uniform bound sup_delta I(delta)<infinity. Equation (2) and monotone convergence make this equivalent to integral_(0,1] s^-5/2 sigma(ds)<infinity; (3) proves the nonsingular remainder cannot decide that question. The difference between the Ward-paid resolution budget and the missing one is a full extra resolution power (or the corresponding integrable improvement in the soft invariant-mass tail). The result is sharper than merely locating a singularity: it separates the entire potentially divergent part with its exact coefficient and a controlled convergent remainder. It is not a stronger invariant-mass estimate than Ward itself, and a source-specific uniform small-delta upper still requires genuinely new input. Do not interpret the weighted sum as D1 or the trace criterion as a common gap.

## 4. An admissible stress-control sharpness calculation

Use the already recorded [genuine translation-generating free-phase mixture](2026-12-03-translation-generating-ward-phase-mixture-falsifier.md), not an actual Wilson counterexample. Its linear improvement gives sigma(ds)=C s^(3/2)ds, 0<s<=1, C=9c²/2 in that convention, plus a quadratic contribution bounded near zero by C' s^(5/2)ds. The latter is integrable in the missing moment and cannot cancel the positive former term. Its hard spectator and phase centering are as in that report. For the singular integral with coefficient C, split at s=delta². The low part is O(1) by L_z<=C_0 delta^-5 and the integral of s^(3/2) there. For s>=delta², (2) gives L_z(s)=(pi²/8)s^-5/2+O(delta² s^-7/2), uniformly with U<=16; the error integrates to O(1). Thus
    I(delta) = (pi²/4) |m_f|² C log(1/delta) + O(1).
In particular the integrated resolution budget and little-o(1/delta) hold despite divergence of the original unweighted response. This uses the earlier mixture satisfying translation-generating Ward identities, not a substitute proof about the selected fixed Yang-Mills phase. For the dimensionless illustrative measure C=1 the exact coefficient is pi²/4=2.4674011002723. No claim of measuring this coefficient in compact Wilson data.

## 5. Executed checks and research disposition

[Fixture](verify-native-four-frequency-ward-resolution.py) executed in Python 3 with mpmath 1.3.0 at 65 decimal digits: 1,160 exact rational assertions and 131 numerical checks. Exact partial-fraction coefficients and their vanishing moments were verified at varied rational masses, shifts, and radial points; the simple min-envelope used in (3) was also checked. Independent radial quadrature compared to the four-node divided difference on 20 mass/scale pairs (including s=0 in the regularized scalar model), with maximum sampled relative discrepancy 1.321748294e-40. Sixteen integrated scalar denominator cases and the positive sine/hyperbolic identity were checked, as well as the derivative remainder on a constant-profile scalar grid. The maximum sampled scaled derivative remainder was 7.49092686242, not a certified uniform constant. The example sigma=s^(3/2)ds gave J at delta=0.1,0.01,0.001,0.0001,0.000001 of 1.909355638233,7.3772673565673,13.056379982231,18.737758073758,30.100559826311 respectively. Numerical quadrature uses a finite logarithmic integration window for that diagnostic and is not a certified error enclosure. Executed local script Git blob `fcf1aa95365ba5afad9a24a179847f9d23d27032`. These are algebra and scalar numerical checks, not Wilson simulation, external peer review, Lean replay or verification of the inherited assessed premises. The analytic derivation requires independent review.

The missing singular part is now identified without discarding the native monopole and with a quantitative Ward upper on its averaged response. A proof of the required uniform bound still needs stronger Wilson-specific control of this undifferenced invariant-mass tail; repeating spectral kernel manipulations or changing the profile cannot supply it. The concurrent [nine-cut path result](manuscript-partial-color/NINE-CUT-PATH-RANK-2026-12-04.md) and its scheduled receipt remain intact. No new publication, originality claim, Phase 15, main, frozen manuscript or UI change.

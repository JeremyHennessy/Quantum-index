# A two-port spatial test prices the tail of a non-sharp physical energy filter

Track A C/D1 · base `cebb15cd31a3b26390b46b80bee978729118ae4b`. The [sharp-band obstruction](2026-12-20-sharp-physical-band-no-positive-spatial-screening.md) showed some far spatial Hankel form fails positivity. The present estimate identifies two explicit sites on the scale of a physical energy window, and shows that even a *non-sharp* nonnegative filter needs a spatial momentum tail of at least the same order as the local signal in the canonical comparison models. This rules out calling the tail a negligible additive repair before using positivity. It gives an exact test for any true Wilson spectral-spatial profile, not an interacting upper bound on that profile.

## Two ports give a quantitative necessary inequality

Take any finite even nonnegative momentum measure μ for the spatial covariance after applying a real nonnegative physical vacuum energy multiplier. Write C(r)=∫cos(kr) μ(dk), with k in [−π,π]. This Fourier measure is nonnegative because the filter commutes with translation and is a nonnegative function of the physical Hamiltonian. Reflection positivity of the *filtered* spatial kernel would also require for the two ports R and R+d that

    D(R,d) = C(2R)−2C(2R+d)+C(2R+2d)
           = −4 ∫ sin²(dk/2) cos((2R+d)k) μ(dk) ≥ 0.

Let K>0 and choose positive integers R,d with (2R+d)K≤π/3. In |k|≤K, cosine is at least 1/2 and sin²(dk/2)≥d²k²/π². Everywhere else the integrand in absolute value is at most four. Thus, with L_K=∫_(|k|≤K) k² μ(dk) and T_K=μ{|k|>K},

    D(R,d) ≤ −(2/π²) d² L_K + 4 T_K,
    D(R,d) ≥ 0  ⇒  T_K ≥ d² L_K/(2π²).                         (1)

The stronger right debit replaces T_K by ∫_(|k|>K) sin²(dk/2) [−cos((2R+d)k)]_+ μ(dk); a positive tail need not be useful just because it has mass. For the actual finite-volume translation-invariant Wilson vacuum (along a spatial lattice direction), the same algebra applies to discrete momenta and any actual gauge-invariant bounded local seed for the signed rest response. It does not assert positivity of D or estimate L_K or T_K for that law. The argument preserves the original source norm; all weights in (1) scale by its normalization squared.

## Maxwell: a repair cannot be little-o of the local soft signal

In the [unchanged lattice magnetic quadratic Maxwell scalar](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md), let h_η(E) be any nonnegative multiplier bounded below by a fixed h₀>0 on [1.2η,1.5η], with a finite covariance measure; it can have an arbitrary non-sharp tail. On positive six-dimensional boxes of side cη with p and q both near 0.67η e₁, the total energy is in that interval, k=p₁+q₁ has absolute value comparable to η, and the exact two-photon density is bounded below by cη². Thus for small η, choosing K=4η keeps all these boxes inside and gives L_K≥c η¹⁰: six phase-space powers, two magnetic powers and two powers from k². The band convention is in the same lattice units as the prior Maxwell calculation; the lattice dispersion is asymptotic to |p| uniformly in those boxes.

Set R=d=floor(1/(32η)). Then (2R+d)K≤3/8 and d≥1/(64η) for η≤1/64. If the filtered spatial reflection were nonnegative even for just these two sites, (1) forces T_K≥c'η⁸. Also |k|≤(π/2)E, so the part of the original filter creating this tail lies above E=8η/π, strictly above the target band. In particular its local spectral weight above that energy cannot be o(η⁸), the order of the genuine local sharp-band signal. If the actual tail is o(η⁸), the specific two-port reflected form is bounded above by −c''η⁸ for all sufficiently small η. A spatial correction supported on a bounded number of contacts cannot reach the three separations 2R,2R+d,2R+2d. Even if unconstrained there, a uniformly o(η⁸) covariance alteration cannot repair the form (sum of absolute port weights is four).

## A genuinely gapped quadratic control has the same relative obstruction

For the local massive Gaussian scalar vacuum with mass m>0 and the Wick-square density, let h_δ be bounded below on [2m+δ/3,2m+2δ/3]. The exact two-particle measure has smooth positive weights bounded above and below near zero momentum. For an energy E≤2m+δ one has |p₁+q₁|≤π sqrt(2mδ+δ²). Choose K=C_m sqrt(δ) with C_m large enough to contain that full near-threshold window. Co-aligned momenta in open boxes of side c_m sqrt(δ), centered so each excitation energy is m+δ/4, lie in the strict positivity interval and give |k|≈sqrt(δ); their volume is O(δ³) with a positive lower coefficient. Thus L_K≥c_m δ⁴ for small δ. Take R=d=floor(1/(12K)), so (2R+d)K≤1/4 and d² is bounded below by a mass-dependent constant times 1/δ. Then spatial reflection positivity forces T_K≥c_m' δ³. This is of the same threshold order as the local quadratic band, even though the comparison theory has a genuine mass gap and local Gaussian action.

## Decision

A non-sharp filter can still be a useful signed tool. What fails is assuming its spatial positivity while relegating all off-window weight to a uniform little-o of the signal: the two-port test forces such weight to contribute at leading order in both controls. Neither example implies the actual Wilson neutral field is Maxwell-like. To use a spatial approach, retain the tail quantitatively or prove a genuinely interacting improvement for the unchanged mixed response. Do not pursue another generic filter positivity redesign as a substitute. The C/D1 inverse moment, finite-period thermal estimate and common gap remain open.

[Exact fixture](verify-wilson-spatial-reflection-tail-debit-2026-12-20.mjs): 792 rational checks at 99 port separations, using a symmetric low-momentum unit-complex rational pair and an optional high-momentum π atom to independently verify the signed finite difference and a nonnegligible tail threshold. The Maxwell and massive continuum-of-momenta statements above are analytic, not simulation claims.

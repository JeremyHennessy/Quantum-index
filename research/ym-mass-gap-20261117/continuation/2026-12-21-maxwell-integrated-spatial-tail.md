# The unchanged Maxwell inverse-fifth response has a positive spatial tail

December 21 UTC · Track A A1/D1 · exact continuum control, not an interacting Wilson estimate. The [single-packet obstruction](2026-12-19-maxwell-signed-spatial-packet-sharp.md) left a possible loophole: perhaps the oscillatory spatial terms of successive energy shells cancel after the entire frequency-weighted sum. They do not in this control. A sharp upper frequency cutoff and a positive Euclidean time shift give the same positive coefficient at large separation, despite different ultraviolet behavior. This calculation gives a spatial target for an interacting scalar and rules out cancellation by merely regrouping the unchanged Maxwell contributions.

## 1. Original signed source, sharp ultraviolet cutoff

Use the physical two-polarization free vacuum and the unchanged Wick scalar O = :(E²−B²):. Fix the Fourier convention C(x)=(2π)^−3∫exp(i p·x)F(p)d³p and retain the exact two-photon density normalization of the prior packet calculation: at total momentum of magnitude p the spectral density per dE is π(E²−p²)² on E≥p. The relative electric/magnetic sign was already taken before squaring. The result below is consequently for the complete signed observable, not separately positive electric and magnetic tests.

Integrate the exact density with E^−5 1_(0,Λ](E) for fixed Λ>0. For 0<p≤Λ the resulting radial profile is exactly

    F_Λ(p)/π = log(Λ/p) − 3/4 + (p/Λ)² − (p/Λ)^4/4,

and vanishes for p>Λ. The isolated infinite value at p=0 causes no local-momentum integrability problem; F_Λ is integrable on R³. This construction takes the infinite-volume free continuum density first and defines the position kernel by its legitimate integrable Fourier integral. It does not exchange a conditionally convergent spatial sum with a signed shell decomposition.

Put r=|x|>0, u=Λr and g(v)=v[log(1/v)−3/4+v²−v⁴/4]. The three-dimensional radial formula is

    K_Λ(r) = Λ²/(2πr) ∫_0^1 g(v) sin(uv) dv.

Here g(0)=g(1)=g'(1)=0, and v g'(v)→0 as v↓0, so two integrations by parts are justified by first starting at a positive lower endpoint. Since g''(v)=−1/v+6v−5v³,

    r³ K_Λ(r) = [ Si(u) − ∫_0^1 (6v−5v³) sin(uv) dv ]/(2π).

One integration by parts bounds the polynomial sine integral by C/u. Dirichlet integration bounds Si(u)−π/2 by C/u. Thus K_Λ(r)=1/(4r³)+O(Λ^−1 r^−4). In particular the full summed response is strictly positive for sufficiently large r. On [R,2R] the signed spatial integral tends to π log 2; outside any fixed ball the cumulative integral grows as π log R+O(1). A bounded-range contact change cannot affect this coefficient. Local cancellation in individual signed spatial shells is compatible with, but does not pay, the resulting logarithmic budget. The inverse-cubic kernel is consistent with the classical logarithmic Fourier symbol in [Chen–Weth, Theorem 1.1](https://arxiv.org/abs/1710.03416); the calculation here fixes the coefficient from the actual signed two-photon weight, including the sharp upper cutoff.

## 2. Independent positive-time computation and a usable scalar criterion

For a fixed T>0 use E^−5 exp(−TE) instead. Its positive Laplace representation is (1/24)∫_T^∞(t−T)^4 exp(−tE)dt. In the Maxwell continuum the Euclidean scalar covariance is rotationally invariant at separated points. With the normalization in section 1,

    C(t,0) = (1/(2π)) ∫_0^∞ exp(−tE) [∫_0^E p²(E²−p²)² dp] dE
           = (192/π)t^−8.

The inner integral is (8/105)E^7. Rotation gives C(t,r)=(192/π)(t²+r²)^−4. One may integrate the Fourier–Laplace formulas in either order for T>0: the absolute integral in momentum and time is bounded by the same positive t-integral at r=0, finite at both ends. For each r>0 the shifted kernel is therefore positive,

    K_T(r) = (8/π) r^−3 ∫_(T/r)^∞ (v−T/r)^4/(1+v²)^4 dv.

The integral at T/r=0 is π/32, e.g. substitute v=tan θ. By the positive-part fourth power difference it changes by at most 4(T/r)∫_0^∞v³/(1+v²)^4 dv=(T/r)/3. Thus K_T(r)=1/(4r³)+O(T r^−4), proving the same coefficient by a time-domain route with no sharp-cutoff ringing.

More generally, **conditional on** an already constructed rotationally invariant continuum scalar vacuum covariance C(t,r)=c(sqrt(t²+r²))≥0 and the ordinary spectral/time reconstruction with the exact physical source normalization, the shifted weighted spatial tail is controlled above and below by the single positive radial integral of u^7 c(u). In polar coordinates r=u cosθ, t=u sinθ, the positive tail ∫_(r≥R) K_T(r)d³x is at most (π/6) times the angular factor ∫_0^(π/2) cos²θ sin⁴θ dθ times ∫_(u≥R)u^7 c(u)du. For the lower bound integrate only θ∈[π/6,π/3] and u≥4max(R,T); there r≥R and (t−T)^4≥(t/2)^4. Nonnegativity permits Tonelli even if the result is infinite. Consequently an actual radial bound c(u)≤C u^−8/(log u)^(1+δ), δ>0, is sufficient for the spatial tail, whereas c(u) bounded below by a positive multiple of u^−8 fails; no false improvement can be attributed to the signs of the shell kernels. Bounds at r≤R also need finite separated covariance and the same integrable large-u tail; with T>0 there is no ultraviolet contact. For a positive rest spectral measure the exponential factor and the sharp cutoff give equivalent finiteness **at zero** (they are comparable there); ultraviolet convergence of the exponentially weighted rest integral must be established separately if it is used. The angular bound itself is a statement about the positive coordinate kernel and is not a license to identify a raw lattice observable with the continuum scalar.

The logarithmically improved gapless comparator remains essential. For example, a positive Lorentz-invariant scalar mass-squared density proportional to s²/(log(e/s))^(1+δ) on 0<s<1 has no positive threshold and passes the inverse moment ∫s^−5/2 dσ in the forward rest normalization σ'(s)=ρ(s)/(2 sqrt(s)), up to a fixed normalization: it reduces to ∫s^−1/(log(e/s))^(1+δ) ds. A genuinely gapped massive scalar control instead has exponential spacelike decay and passes. The actual compact Wilson regulator does not furnish the continuum radial positivity and strict gain for free. Neither this Maxwell falsification nor the conditional bound pays the unchanged interacting moment, excludes hidden states, handles retained exterior means, or licenses any physical limit exchange.

[Independent replay](verify-maxwell-integrated-spatial-tail-2026-12-21.mjs) checks the two separate sharp-cut quadratures, phase-space constant, beta integral, and positive-time coefficient approach. It is numerical cross-checking, not a substitute for either analytic derivation.

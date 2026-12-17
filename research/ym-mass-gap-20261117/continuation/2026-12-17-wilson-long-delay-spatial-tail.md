# Long Euclidean delay: a controlled spatial tail for the original Wilson stress band

December 17, 2026 UTC · Track A A1/D1. Actual interacting compact spatial SU(2) Wilson vacuum at continuous Hamiltonian time. We localize a specific, observable combination of long-delay connected correlations with an arbitrarily small polynomial spatial tail, without discarding any exterior fields. This is an upper certificate for the unchanged rest shell if the remaining signed interior sum is bounded. No such interior gain is asserted.

## 1. A nonnegative band test using only positive Euclidean delays

Use H=aΣ_e L_e²+κW, a=(2κ)^−1, G=H−E₀, Ω the real positive vacuum. As in the [original signed rest identity](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md), subtract the stationary H contribution **only in the homogeneous mark**. Its strictly positive spectrum is that of the unchanged magnetic representative V^−1/2 Σ_x B_x, where B_x is the fixed sum of the three original plaquette defects with its original coefficient. Center B_x in the original vacuum; let M bound its norm and fixed first derivatives (M≤Cκ in these lattice units). No sitewise replacement of the full moving stress is claimed.

For t≥2, even k≥4, d=log(2k), define a band test on ω≥0 by
```
F_(t,k)(ω) = exp(−tω) (1−exp(−d tω))^k.
```
It vanishes at ω=0 and 0≤F≤exp(−tω). On tω∈[1,2] it is at least e^−2/2 by Bernoulli's inequality. Thus the filtered full rest weight dominates the actual shell [1/t,2/t] with a constant independent of k. The filtered two-point kernel is the **signed** difference of actual connected Euclidean responses at positive delays t(1+jd), 0≤j≤k:
```
U_(t,k)(x) = <B_0 Ω,F_(t,k)(G) B_x Ω>
           = Σ_j (−1)^j binom(k,j) <B_0 Ω,exp(−t(1+jd)G) B_x Ω>.
```
Its full spatial sum is exactly the filtered volume-normalized rest response by translation invariance. No thermal/common-energy comparison, conditional independent exterior sampling, or absolute value inside this sum enters the identity. Since F(G)≥0, the uncut real sum is nonnegative, not necessarily each spatial entry.

## 2. Retarded-force estimate for the actual signed tail

For ω>0 use the classical sine transform of s/(s²+b²), ∫_0^∞ s sin(sω)/(s²+b²) ds=(π/2)e^(−bω), in the signed combination. Write
```
K(s) = (2/π) Σ_j (−1)^j binom(k,j) s / [s²+t²(1+jd)^2].
```
It is absolutely integrable after combining the terms. At infinity this follows also from the bound below; near zero each term is O(s). The sine multiplier is therefore obtained by ordinary integration of the combined kernel; at zero both sides vanish. Finite sum and spectral boundedness permit exchange with the original vacuum pairing. By realness of the compact Hamiltonian and mark, the sine pairing is one half, up to a fixed sign and i, of the original real-time plaquette commutator expectation.

With Q=t(1+kd), expand each rational denominator through the first k/2 terms in z_j=t²(1+jd)²/s². The sums of polynomial coefficients vanish: the j-polynomial at geometric order m has degree 2m<k. The exact geometric remainder (denominator 1+z_j≥1) gives
```
|K(s)| ≤ C 2^k Q^k / s^(k+1),    and    |K(s)|≤C 2^k/s.
```
These are estimates of the actual signed kernel, not an absolute-value estimate of k+1 Euclidean signals. For link-graph separation r≥R, split the sine integral at S=r/(2v), using the [actual compact force cone](2026-12-17-wilson-all-distance-magnetic-cone.md) with v=C√(aκ). Below S, its estimate CM² a s exp(−μ r+μ v s) times the crude bound on K integrates to CM² (a/v) 2^k r exp(−μr/2). Above S the trivial commutator bound CM² and the cancellation estimate give CM² 2^k (2vQ/r)^k/k. Adjust fixed-radius plaquette stencil offsets into constants. Shell multiplicities are at most C(1+r)² in the periodic cubic link graph; one can instead count on comparable anchored spatial max-norm shells and increase v by a fixed factor. For R≥max(1,4vQ), summing radii establishes, uniformly in volume,
```
Σ_(r>R) |U_(t,k)(x)|
 ≤ C M² [ (a/v) 2^k (1+R)^3 exp(−cR)
            + R³ 2^k (2vQ/R)^k / (k(k−3)) ] .
```
The last sum uses the integral bound on r^(2−k). If R already contains the torus, the omitted sum is zero. This uses absolute values **after** retaining the signed time test, not separate spatial positivity.

Because v can be taken as a fixed positive constant on a=(2κ)^−1, for every L>0 choose even k comparable to C_L log(2+t) and R=16 v t(1+kd)+O(1). The second bracket becomes bounded by R³·4^−k; increasing C_L also pays the R³ and logarithm factors. The first is exponentially small after absorbing the growing k and powers of R. Thus the actual shell obeys
```
ν_rest([1/t,2/t]) ≤ 2e² [ Σ_(r≤R) U_(t,k)(x) + C_L M² t^−L ],
R ≤ C_L (1+v t log(2+t) log log(4+t)).
```
The estimate bounds only the spatial omission error, not the remaining normalized connected sum. In physical time T with spatial units ℓ and ω_phys=ω/ℓ, take t=T/ℓ and multiply the error by the physical squared source factor |Z_ℓ|². Arbitrary L can pay polynomial growth of |Z_ℓ|²M², but the radius in physical units grows logarithmically under this choice and the largest delay is t(1+kd). This is not fixed-physical-scale convergence or preservation under unrestricted refinement; it addresses a native vacuum spatial-tail debit only.

## 3. The unchanged Maxwell control prices the interior

Use the exact free transverse lattice Maxwell magnetic scalar, with same rest sign convention, Wick contraction and projection trace as in the [sharp diagonal-to-rest control](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md). In infinite volume at fixed lattice units, ν_rest([1/t,2/t])≥c t^−5; therefore the full filtered signal is ≥c′t^−5 for this entire k family. At every spatial displacement the positive momentum-pair weight is bounded by C ω(p)ω(q), times a unit spatial phase. Since F≤exp(−t(ω(p)+ω(q))), its absolute pair integral is ≤Ct^−8 uniformly in x and k (each momentum integral of ωe^(−tω) is O(t^−4)). Hence any r≤o(t) contributes o(t^−5): the complete non-summable strength really needs collective distances of order t or more. The log-soft and hidden-state controls likewise are not excluded by cutting only the exterior of the propagation region. This comparison is for the unchanged Maxwell scalar in the present delay test, not an argument that Wilson is gapless.

**Next decisive estimate:** prove a real Wilson-specific gain for the signed sum inside this region, including correlated exterior means of the true vacuum, or use another actual mechanism that controls the same complete physical source. With L>5 the removable tail alone does not pay the core. No implication for the separately normalized isotropic finite-step thermal response, the inverse-fifth target, or a common gap. The [exact fixture](verify-wilson-long-delay-spatial-tail-2026-12-17.mjs) checks stencil cancellations, signed rational tail inequalities, the k-independent band-lower-bound algebra, and the Track B graph comparison. Analytic force-cone and oscillator arguments, not the fixture, supply the physical estimates.

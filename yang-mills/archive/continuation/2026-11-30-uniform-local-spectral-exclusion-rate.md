# A uniform decay rate for local Wilson weight in Hamiltonian-forbidden energies

Research only, fixed spatial spacing and weak real v=g/t. Unlike the [full isolation result](2026-11-30-growing-box-full-wilson-band.md), this statement has no restriction at all on spatial box size relative to t. It concerns spectral weight of an arbitrary bounded continuous gauge-invariant multiplication observable F supported on a fixed finite patch of spatial links. Let K_E be a compact subinterval of a fixed forbidden interval common to the physical open-box Hamiltonians H−e, for example strictly between 0 and 5.94, or strictly between 6.06 and 25/4. Then there exist C_F and α>0 such that for all sufficiently large t, every open rectangular box containing the patch, and all g in a sufficiently small fixed closed interval,
     
    ||1_(K_E)(E_t) F Ω_t||² ≤ C_F t^(−α),
     
where E_t=−t log U_t for the actual normalized transfer and Ω_t is its ground state. The same bound holds if the probe is centered, since K_E excludes 0. This does not exclude eigenstates invisible to a fixed patch at finite t.

## Uniform approximation of polynomial moments

In the given box retain a smaller rectangular box containing the observable patch plus a spatial collar of width D, clipped at the actual box boundary (leave actual boundaries unchanged). Newly introduced cuts are distant from the support. The [spatial comparison for the temporal column model](2026-11-29-commute-temporal-spatial-local-limits.md) bounds the discrepancy of the two-point stationary moments at any integer lag by C_F exp(−κD). In the argument the sum of local oscillations of the insertion product is bounded independently of that lag, and the spatial column comparison was uniform in t. Adjacent-cut distance and coordinate width are equivalent up to a fixed factor because cofacial transitions have bounded diameter.

Use X_t=e^(−E_t) in the given large box. Its mth moment (m≥1 integer) is the U_t^(tm) covariance, which is within C_F/t of the integer lag floor(tm) covariance: uniformly in 0≤u≤1, the fractional exponent change of at most one costs sup |log u| u^floor(tm)≤C/(tm). In the clipped box with P′≤C_F(1+D)^3 faces, take the Hamiltonian variable X_H=e^(−(H−e)). The [quantitative norm-resolvent estimate](2026-11-30-growing-box-full-wilson-band.md) gives for S_t=t(I−U_t)
     
    ||(1+S_t)^(-1)−(1+H−e)^(-1)||≤C(P′+1)²/t,
     
and the same order for the ground projector discrepancy. Within the clipped box the scalar functions U_t^floor(tm) and exp(−m S_t) differ by O(1/t) in norm, uniformly in integers m≥1: on S_t energies x≤t/2, the logarithm expansion bounds the error by C exp(−mx/2)(x+mx²)/t, and the remaining tail is exponentially small in mt.

The exponential of a nonnegative generator as a function of its shifted inverse is f_m(x)=exp[−m(1/x−1)] on 0<x≤1, flat at zero. Its first three derivatives on this interval have suprema O((1+m)^3) for all integers m≥1: each inverse power of x is absorbed by exp[−(1/x−1)], after leaving the explicitly differentiated m factors. Extend by zero for x≤0 and by the endpoint Taylor polynomial times a smooth cutoff for x≥1, giving a compactly supported W^(3,1) extension with norm O((1+m)^3). Fourier integration and the bound ||e^(iξR)−e^(iξS)||≤|ξ|||R−S|| then show operator norm Lipschitz continuity on self-adjoint contractions with constant O((1+m)^3). The ground-vector discrepancy follows from the ground projector bound with phases aligned. The m=0 case follows directly by the same ground comparison and by spatial comparison at coincident times.

Taking D a sufficiently large constant times log t, the resulting discrepancy between the X_t spectral measure tested on F Ω_t in the original box and the X_H measure tested on the same F in the clipped Hamiltonian box, for all integer moments m≥0, is at most
     
    C_F (1+m)^3 (1+log t)^6/t.
     
The clipped box automatically satisfies t≥C(P′+1)² for large t. No relation between the original box volume and t entered.

## Positive polynomial spectral test

In the X coordinate, the target interval e^(−K_E) has a fixed positive distance from every clipped Hamiltonian spectrum. Choose a slightly larger interval [a,b] inside that gap and a common separating distance δ>0 both from target to the endpoints and from the larger interval to the physical Hamiltonian spectrum. For M≥1 let p_M(x) be the polynomial probability that Binomial(M,x)/M lies in [a,b], for x∈[0,1]. It is nonnegative and bounded by one everywhere there. By [Hoeffding's bounded-sum inequality](https://doi.org/10.1080/01621459.1963.10500830), p_M≥1−2 exp(−2Mδ²) on the target and p_M≤2 exp(−2Mδ²) on the Hamiltonian spectrum. Its coefficient ℓ¹ norm in monomials is at most Σ_k binom(M,k) 2^(M−k)=3^M. Applying the moment bound to that polynomial yields
     
    ||1_(K_E)(E_t)F Ω_t||²
        ≤ C_F [exp(−2Mδ²) + 3^M(1+M)^3(1+log t)^6/t]
     
for M large enough to ensure p_M≥1/2 on the target. Choose M=floor(log t/(4 log 3)). The second term is bounded by C t^(−1/2) for sufficiently large t, and the first by a fixed negative power of t. This proves the assertion. The constants can deteriorate as the target approaches a band edge or the support of F increases.

What is controlled here is arbitrary fixed local spectral visibility uniformly beyond the growth restriction in the full rank proof. A family of delocalized or otherwise invisible states could still exist in the forbidden interval at finite t in very large boxes. The result neither excludes such states nor proves a spatial continuum gap.

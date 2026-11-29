# Local higher-spin weight in the finite-step Wilson energy window

Research only, fixed spatial spacing. The [uniform Hamiltonian overlap](2026-11-29-local-all-spin-uniform-hamiltonian.md) and [joint time/space correlation convergence](2026-11-29-commute-temporal-spatial-local-limits.md) transfer a strictly positive amount of spectral weight to the discrete Wilson operator without assuming its first band is isolated.

Fix j≥2 and a real nonzero g small enough for both results; set v=g/t. Let U=T/λ₀ and S=t(I−U). Consider the positive spectral measure μ of S against the exactly vacuum-centered local source (χ_j(U_p)−⟨χ_j⟩)Ω, where p is a fixed bulk plaquette (equivalently translate the box so p is fixed). Write B=[5.94,6.06], and choose a bounded open interval J strictly containing B with positive lower endpoint. Then for sufficiently large t and bulk depth, uniformly in the remaining box extent,

    μ(J) ≥ (a_j²/4)|g|^(2j−2),

where a_j is the positive coefficient from the Hamiltonian result. The thresholds may depend on j, g and J. The same conclusion holds for the measure of −t log U against the same source.

## Compact moments, then an interior cutoff

The Hamiltonian result shows every finite open box has at least M=(a_j²/2)|g|^(2j−2) in the closed interval B, after decreasing the allowed g. Push energies of the centered Hamiltonian source and of the centered discrete source to y=exp(−E)∈[0,1], including y=0 in the compactification. Their masses are uniformly bounded by ||χ_j||∞² since centering is orthogonal projection. Equal-time variances give convergence of the zeroth moments. At each integer n≥1 the Hamiltonian moments converge by the local correlation theorem's spatial limit. For the discrete measures the difference between the integral of exp(−nE) and the transfer correlation at time floor(tn) tends uniformly to zero: (1−E/t)^floor(tn) converges to exp(−nE) on compact E and its positive tail is bounded by exp(−nE/2) throughout 0≤E≤t for sufficiently large t. Exact centering is compatible with convergence since one-point means converge as well. Thus along every joint limit the discrete moments converge to the same moments as the Hamiltonian open-box sequence. Polynomial approximation on [0,1] then gives weak convergence with the same limit, without requiring control of high-energy tails in the original variable.

The closed-set inequality applied to the image of B gives limit mass there at least M. Pick a continuous cutoff between zero and one, equal to one on B and compactly supported in J. It is continuous under the compactification including y=0. Its integrals approach a limit at least M, giving the claimed M/2 for sufficiently large t and bulk depth. In particular the joint result supplies such thresholds, not merely one convergent box sequence. To replace S by −t log U, first choose the cutoff supported in an interval strictly inside J which still contains B. The map x↦−t log(1−x/t) converges uniformly to x on its compact support, so that support is eventually sent into J. No decision about an atom at a window endpoint is needed.

This finds a nonzero local spectral window at fixed g in the actual transfer. It is not a bound uniform as g→0, a claim that the window is a spectrally isolated island at finite step, or a continuum mass-gap result.

## Independent fixed-t quasimode without spectral isolation

For fixed t, a simpler uniform estimate detects the j-th probe near its own free transfer eigenvalue ℓ_j=(I_(j+1)/I₁)^4, in particular the first-band location for j=1. It does not locate the low-energy weight of a higher-spin probe.

Let c_e(f) be the oscillation of log f when varying one edge, other edges fixed; consider continuous positive f and put d=tanh t. Product convolution by K_t contracts c_e by d. For two starting configurations differing only at e, integrate the other outputs using their identical kernels. The resulting positive function h of output edge e has log oscillation ≤c_e(f). Interpolate h^s, 0≤s≤1, in the remaining one-edge integral. The difference of the derivatives of the two log integrals is the difference of expectations of log h in two tilted one-edge kernels. Their log ratio has oscillation at most 4t, so their TV distance is ≤d by the likelihood-ratio bound used in the [column comparison](2026-11-29-temporal-column-spatial-limit.md). At s=0 both integrals equal one. This proves the asserted contraction after integration in s. Each exp(vV/2) factor raises c_e by at most a=4|v| because at most four spatial plaquettes meet the edge. Thus T sends c_e≤c to c_e≤dc+a(1+d). Iterate on 1, obtaining the size-independent bound b=a(1+d)/(1−d). At fixed finite box the normalized powers on 1 converge to the positive vacuum in L² by simplicity and compactness; one additional smoothing application of T turns this into uniform convergence, since its continuous kernel has uniformly bounded L² rows on the compact configurations. The positive vacuum satisfies c_e(Ω)≤b.

For F=χ_j(U_p), the exact ground-state transformed one-step transition P applied to F can be compared with the free K_t F=ℓ_j F. Condition on all output edges outside p. In the Markov kernel the output density is the free product kernel times the tilt exp(vV(y)/2)Ω(y), normalized. On the four local edges the tilt's log oscillation is ≤4(a+b), independently of the other output values and the input. The conditional TV bound is tanh(a+b), yielding

    ||PF−ℓ_j F||∞ ≤ osc(F) tanh(a+b).

The result for centered F in stationary L² has no larger residual, since centering subtracts the stationary mean of this residual. Given exterior edges, the conditional stationary density Ω² on p is at least exp(−8b) relative to local product Haar. Minimizing over constants and using the mean-zero unit Haar variance for j≥1 gives Var(F)≥exp(−8b). The spectral theorem for the stationary transition (unitarily equivalent to U) now gives mass in (ℓ_j−δ,ℓ_j+δ) at least

    exp(−8b) − osc(F)² tanh²(a+b)/δ²

for any δ>0. The total displayed mass may be replaced by zero if this bound is negative. This is uniform in box size and positive at small enough |v| at any fixed t and δ, but deteriorates in t and does not quantify nearby spectral multiplicity or exclude other states.

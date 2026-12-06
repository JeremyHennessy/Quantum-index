# A physical clock for the fully magnetized compact Wilson cycle

December 6, 2026 UTC · Track A C/D1 · base `6c6b50f6052d20b2654aa4525d673986cabeb053`. This extends the [static fully magnetized countercontrol](2026-12-06-wilson-fully-magnetized-cycle-freezing.md) to a moving temporal clock and **growing spatial edge count**. It identifies a complete, normalized finite-period dynamic limit and a nonzero positive-frequency gauge-invariant source packet. It is not an isotropic 4D Wilson stress-trace theorem: the geometry has just one spatial plaquette, a g-gon, and the large temporal coupling below is not logarithmic.

## Model and assertions

At each of N periodic time steps use a simple spatial cycle of g edges (g≥3, possibly g→∞), one magnetic Wilson face around the entire cycle, coupling b_s>0, and actual temporal Wilson plaquettes on each edge with coupling b_t>0. The [exact class-space cycle reduction](2026-12-01-isotropic-wilson-single-plaquette-spectrum.md) applies with g instead of four: after the Gauss projection a spin-j closed cycle has the same character on every edge, and its kinetic eigenvalue is (I_(j+1)(b_t)/I_1(b_t))^g. Multiplying class functions by the class Haar sine factor and changing x=sθ identifies the physical space with L²(0,πs), with Dirichlet sine modes n=j+1. Remove the field-independent kinetic scalar, which cancels from normalized traces. Set
```
s=(b_t b_s/g)^(1/4),  h=sqrt(g b_s/b_t),
b_s=h s², b_t=g s²/h,
K_n=(I_n(b_t)/I_1(b_t))^g,  M(x)=exp[-b_s(1-cos(x/s))],
T=M^(1/2) K M^(1/2).
```
Every slice is magnetized, and the original periodic normalizer is Tr T^N. Do not replace it by the vacuum projection. Consider joint s→∞, h→0, and for the main assertion Nh→τ∈(0,∞). An explicit scaling with increasing spatial edge count is g=N, b_s=log(N+1), b_t=g b_s(N/τ)². If the physical edge spacing is a=L/N, then the spatial circumference ga and time period L are fixed on that sequence, while the magnetic mark still wraps the whole single face. This is not a chart for a local field in an increasing hypercubic volume.

Writing E_j^(s,h)=−log(λ_j(T))/h in increasing order, the unshifted levels converge to E_j=3/2+2j, the odd oscillator levels of `H=−(1/2)∂²+x²/2` on the positive half-line with Dirichlet boundary. Ground-relative physical frequencies are obtained from −log(λ_j/λ_0)/a, not from the auxiliary electric labels n. Under the same joint scaling all fixed interior time-fraction one- and two-source traces of the **bounded actual Wilson face mark**
```
F_s(x)=exp[-2ρ s²(1−cos(x/s))],   ρ>0,
```
converge with the actual normalization to their oscillator traces, with multiplication F(x)=exp(−ρx²). The positive original-period ground-to-first packet therefore survives restoration of all magnetic slices. Conversely if Nh→∞ instead, the ground-relative trace concentrates at the vacuum and the connected covariance at every fixed interior time fraction tends to zero. No assertion about all Nh→0 sequences is needed.

## Uniform form and compactness

The identity
```
(I−T)/h = (I−M)/h + M^(1/2)(I−K)M^(1/2)/h
```
is an identity of quadratic forms; it does not require K and M to commute. The potential part is bounded below by c min(x²,h⁻¹) on the entire scaled interval since 1−cos θ≥2θ²/π² and 1−e^(−u)≥c min(u,1). It tends to x²/2 on fixed compacts.

For t=b_t, use the normalized even circle weight exp(t cos θ). Elementary Laplace localization gives Eθ²=t⁻¹(1+o(1)), Eθ⁴=O(t⁻²), I_1/I_0→1 (Gaussian change of variable and 1−cos θ≥2θ²/π²). Taylor's bound for the cosine, with no frequency-dependent domain cutoff, then yields, uniformly for n/s in bounded sets,
```
(g/h) log(I_n(t)/I_1(t)) = −(n²−1)/(2s²)+o(1).
```
In detail the remainder is bounded by o(1)(1+n²)/s²+C(g/h)(1+n⁴)/t², which tends uniformly to zero there because g≥3 and t=g s²/h. This gives (1−K_n)/h→p²/2 locally uniformly at p=n/s. The same expectation with 1−cos nθ≤n²θ²/2 gives (1−K_n)/h≤C(n/s)² globally, using 1−r^g≤g(1−r) for 0≤r≤1.

For a global lower bound and trace tail use the [modified-Bessel Turán inequality](https://arxiv.org/abs/1202.4853) and the three-term recurrence. The ratios r_l=I_(l+1)/I_l decrease in l, so 1/r_l−r_l≥1/r_(l−1)−r_l=2l/t. Thus r_l≤exp(−arsinh(l/t)) for l≥1. Multiply l=1,…,n−1 to give
```
−log K_n ≥ c g min(n²/t,n)     (n≥2).
```
For instance a fixed fraction of the factors have l≥(n−1)/2, and arsinh obeys the requisite linear/saturated bound. In particular (1−K_n)/h≥c min((n/s)²,h⁻¹) for n≥2; the single n=1 exception is at momentum 1/s→0.

Let u_s be normalized with bounded forms. The potential estimate makes its zero extension tight in x. For v_s=M^(1/2)u_s, ||v_s−u_s||²≤∫(1−M)|u_s|²=O(h). The high-momentum tail of v_s over n/s>P therefore has norm at most C/P for fixed large P and sufficiently small h. Its low-momentum partial sum, zero-extended, has H¹ bound ≤C(1+P), as the sine waves vanish at the interval endpoints; Rellich on finite intervals, spatial tightness of u_s, and the controllably small difference from the partial sums give L² precompactness. This is not a Hilbert-Schmidt convergence assertion for the kinetic operator on the whole growing interval.

For the liminf along a strongly convergent sequence, first retain compact x and bounded p in the two nonnegative form terms. The restricted sine coefficient sums converge to the corresponding continuum sine-transform integrals. For compactly supported smooth functions this is the Riemann sum with sampled coefficient s^(−1/2) times the continuum sine transform at n/s. For the convergent v_s use compact smooth approximants: the exact discrete sine isometry and the continuum Plancherel bound control the replacement error under any bounded momentum weight. Using the uniform multiplier convergence and then increasing both cutoffs gives the oscillator liminf. For the upper comparison start with a smooth test supported in a compact subset of (0,∞). Then M^(1/2)u converges to u in H² on that support. The global kinetic upper bound and sine H² norm bound the omitted weighted momentum tail by C/P², and the test form converges. Such tests are a form core for the half-line oscillator: cut off infinity and approximate in H¹_0 at the origin, with the potential bounded on each fixed truncated interval.

The finite-dimensional variational upper comparison on approximated oscillator eigenspaces gives limsup bounds for each fixed eigenlevel of (I−T)/h. For the lower comparison, normalized eigenvectors for bounded levels are precompact; any finite set of orthonormal vectors has orthonormal strong limits. Apply the liminf to every linear combination, then oscillator min–max. By induction the limit of the eigenvector of each fixed level is the corresponding normalized oscillator vector up to phase, since the limit levels are simple and the lower levels have already converged. Possible essential spectrum of (I−T)/h at h⁻¹ is above all the fixed variational levels. Replace (1−λ)/h by −log λ/h on each bounded level, incurring o(1).

## Original denominator and source-weighted tails

For any real m≥1 with mh bounded away from zero, [Araki's trace inequality](https://doi.org/10.1007/BF01045887) gives Tr T^m≤Tr(M^m K^m); compact positive operators here are trace class when needed, and the inequality follows from finite-rank approximants. The sine diagonal of K^m is bounded by (2/πs) Σ_n K_n^m. For n≤b_t the preceding ratio product is Gaussian on scale s because gm n²/b_t=(mh)(n/s)²; for n>b_t it is exponentially bounded by exp(−cgm n). The exceptional n=1 term is O(1/s). Thus this diagonal is O(1) whenever mh≥c₀>0, and M^m≤exp(−c mh x²). Integration gives a uniform trace bound. In particular the unnormalized tail of Tr T^N at levels E≥A is at most e^(−Nh A/2) Tr T^(N/2). By low-level convergence and this tail, Tr T^N→Σ_j exp(−τ E_j), which is positive and finite.

For k/N in [η,1−η] with η>0, expand the exact mark pairing Tr(F_s T^k F_s T^(N−k)) in the **physical** eigenbasis. Terms with E_i≥A use one half of the blank factor on that endpoint to gain exp(−η Nh A/2). The other blank factor is at most one, and Σ_j |(F_s)_ij|²≤1 by the multiplication operator bound. The remaining trace is bounded by Tr T^(k/2) or Tr T^((N−k)/2), according to the endpoint. This handles both routes without assuming equal splits; it is not an assertion at time coincidence. Bounded local-uniform convergence of F_s and eigenvector convergence handle the low matrix elements. One-mark traces converge likewise, so the connected subtraction is legitimate at the original period. 

On the half-line, the first two normalized modes are restrictions of the odd full-line Hermite states at indices 1 and 3, times √2. Elementary Gaussian integration gives
```
<0|F|1> = −sqrt(3/2) ρ/(1+ρ)^(5/2).
```
The phase convention for the Hermite eigenvectors only affects the sign. Thus the two directed terms of this pair in the original symmetric thermal separation have total limiting weight `2 exp(−τ)(1−exp(−2τ)) · (3/2)ρ²/(1+ρ)^5`. Their physical Bohr frequency magnitude tends to 2τ/L. Centering and subtracting the zero-frequency plateau cannot remove this pair. Neither uniform positivity near zero physical frequency nor the target inverse stress moment follows.

For Nh→∞ instead, normalize A=T/λ_0. At m₀=⌈1/h⌉, Tr A^m₀≤C because λ_0^(−m₀) is bounded by the fixed lowest-level convergence. The next relative eigenvalue satisfies (λ_1/λ_0)≤e^(−ch) for some c>0, and all higher ones are smaller. For m≥m₀ the nonvacuum trace is at most C e^(−c h(m−m₀)). Both interior split lengths then diverge in h-units, so each blank power tends to the vacuum projector in trace norm, the full normalized partition tends to one, and the connected bounded mark trace tends to zero. The limit is at fixed physical separation only under the stated nonisotropic clock.

## Scope, falsification and evidence

This gives a positive-frequency countercontrol to any universal claim that fully restored magnetic slices force static retention or immediate decay regardless of relative couplings. The earlier static example stays valid on its own clock. The proof does not discard the gauge singlet: the entire one-cycle Gauss-neutral space is included in the normalization. It does discard none of the original period, but it has one collective angle and a nonlocal physical face when g grows. The argument cannot be applied face-by-face in a coupled lattice: overlapping faces have a joint Gauss-projected kinetic form, not independent sine modes. Moreover this bounded mark is not the signed physically normalized full stress trace. Maxwell and gapless neutral comparators remain valid objections to transferring a one-coordinate oscillator rate to an ambient continuum gap. A decisive next test is how complete gauge-invariant source normalization behaves when spatial cycles share links and the transverse extent grows with refinement, under one common physical period.

Separate internal review checked the local form, compactness, true transfer clock, normalized split-source tails and mark coefficient. The [numerical fixture](verify-wilson-growing-cycle-physical-clock.mjs) solves projected original radial matrices at g=N=18,36,72,144, checks residuals, repeats with a larger sine cutoff and compares with a four-edge clock; it is floating-point corroboration, not norm certification or a substitute for the variational proof. At N=144 it gives levels 1.498156, 3.496395, 5.493236 and mark magnitude 0.216425 at ρ=1, versus limit 0.216506. No inference about the 4D continuum spectrum or manuscript novelty.

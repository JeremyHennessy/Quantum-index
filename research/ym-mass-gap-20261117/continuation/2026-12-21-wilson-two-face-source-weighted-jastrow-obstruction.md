# Shared-link variance survives source weighting in the two-square Wilson reference

December 21 UTC · C/D1 · actual compact SU(2) Hamiltonian on a fixed open two-square chamber with a shared electric link. This tests the proposed escape from the [pointwise residual obstruction](2026-12-21-wilson-plaquette-jastrow-residual.md): weight by the signed-scalar magnetic representative within the chosen reference instead of atypical field configurations. Prior work uses products of one-plaquette wavefunctions and local-energy importance sampling, e.g. [Chin, Long and Robson, PRD 31 (1985), 3201](https://authors.library.caltech.edu/records/64788-r9w50) and [Carlsson, McIntosh, McKellar and Hollenberg, §2.1](https://arxiv.org/pdf/hep-lat/0207019#page=3). This note makes no priority claim.

Write δ=aκ₀, κ>0, where K=−Δ has one-link fundamental energy κ₀. On the two faces set S=χ₁+χ₂, H=aK+κ(2−S/2), u_t=exp(tS), and dμ_t=u_t² dHaar/∫u_t² dHaar. For R_t=(Hu_t)/u_t the uniform and source-weighted best quadratic residuals obey
```
lim_{κ/δ→∞} inf_{t,E∈R} ∫|R_t−E|² dμ_t /(δκ) = sqrt(17)−4,
lim_{κ/δ→∞} inf_{t,E∈R}
  ∫ |R_t−E|² (S−μ_t S)² dμ_t / [δκ ∫(S−μ_t S)² dμ_t]
  = (sqrt(2035)−44)/3 .
```
Both constants are strictly positive. These are residual variances with an optimal scalar E separately in each norm, not stress response inverse moments. The homogeneous signed source differs from a multiple of S by H and a constant, as in the [same chamber exact stress calculation](2026-12-21-wilson-hamiltonian-two-square-bright-resonance.md); the weight here uses its centered magnetic representative in **the trial law**, not the exact vacuum spectral measure. Its overall normalization cancels in the displayed weighted ratio. No projection onto true low energies is performed.

## 1. Exact compact variance formula

Orient the two face loops to use the shared link in the same direction and begin at its tail. This is legitimate because trace equals inverse trace for SU(2). Write their holonomies as unit quaternions (x,v),(y,w). Conditional on the shared link and all but one distinct outer link per face, the two holonomies are independently Haar; multiplication or inversion of those two remaining Haar links proves this. Thus μ_t induces independent radial variables x,y with density proportional to e^(4t x) sqrt(1−x²) on [−1,1], and independent uniform directions given x,y.

Differentiation in the unit-round metric of the shared outgoing link gives gradient vectors of the traces −2v and −2w in the same Lie frame; each individual face has four equal squared contributions. For the kinetic metric multiply round squared length by κ₀/3. The exact operator product rule then gives, up to an additive constant,
```
R_t = (8δ t−κ)(x+y)
     − (16δ/3)t² [(1−x²)+(1−y²)] − (8δ/3)t² v·w .
```
The cross term is not a magnetic-potential modification. It is the actual shared-link kinetic derivative. Conditional on x,y its mean is zero and variance is (8δt²/3)² (1−x²)(1−y²)/3, since the squared dot product of independent unit vectors in dimension three averages to 1/3. Both the unweighted measure and the centered-source reweight depend only on x,y, so the angular variance adds to the radial variance, with zero mixed term.

## 2. Exact scaling and optimization

Let R=√(κ/δ), k=|t|, s=sign t, λ=k/R. If λ tends to a positive finite number, U=4k(1−s x) and V=4k(1−s y) converge in every fixed moment to independent Gamma(3/2,1). Indeed each has density proportional to e^(−u) sqrt(u) sqrt(1−u/(8k)) on [0,8k]; dominated convergence also controls polynomial reweighting. After subtracting constants, the radial term divided by √(δκ) is exactly
```
(s/(4λ)−2/R−8λ/3)(U+V) + (U²+V²)/(3R).
```
The angular term has the limiting distribution in moments of −(4λ/3)√(UV) D, with D the independent spherical dot product. The bounded moment convergence follows also from k(1−x²)=U/2−U²/(16k)≤U/2.

Unweighted, T=U+V has variance 3 and E UV=9/4. The centered-source weight becomes the law tilted by (T−E T)² and normalized; E T→3. In the limit T is Gamma(3,1); its central second, third and fourth moments are 3,6,45, so the tilted mean and variance are 5 and 11. The independent beta splitting of two gamma variables gives E[UV|T]=3T²/16, so E_tilt UV=27/4. Combining the radial and angular pieces gives exactly the limiting functions
```
unweighted:  3/(16λ²) − 4s + (68/3)λ²;
weighted:   11/(16λ²) − (44/3)s + (740/9)λ².
```
Optimizing λ>0 and s=±1 gives the two asserted constants, each at s=+1.

No escaping optimization sequence is lost. Along λ→∞, k→∞ and the exact conditional angular variance divided by δκ grows proportionally to λ² in either law by the same moment limits. Along λ→0 with bounded k, the radial fluctuation is asymptotically −κ times the fluctuation of x+y, whose unweighted and weighted variances stay strictly positive uniformly on compact parameter intervals (continuous positive density, even at t=0). After division by δκ this diverges. If instead k→∞ with λ→0, divide the radial fluctuation by κ/(4k). The coefficient of U+V tends to s along each sign subsequence, and the remaining polynomial coefficients tend to zero, so the variance after division by δκ again diverges. Subsequence compactness and the test t=λ_opt R therefore prove the limits of the actual infima.

## 3. Interpretation and pivot

A radial product reference can be tuned to suppress radial residuals in a simple well, but the shared link leaves a conditional angular fluctuation. At the natural chamber energy scale √(δκ), changing the additive offset cannot remove it, even with the specified source emphasis in the reference law. This is a fixed-chamber, trial-state obstruction and not a continuum limit, mass-gap lower bound, or disproof of a more general correlated wavefunction. It is compatible both with a gapped chamber and with the independent Maxwell/log-soft/hidden-state controls on any claimed spectral conclusion. It also does not show every useful source-weighted comparison needs small variance in this norm.

[Reproducible moment and minimization fixture](verify-wilson-two-face-source-weighted-jastrow-2026-12-21.mjs) passed 24018 numerical assertions; the conditional Haar and moment arguments, not quadrature, prove the result. The earlier worst-case reference test and this different weighted test now both rule out carrying the same one-plaquette scalar amplitude to the desired physical conclusion by changing only the error norm. **Pivot away from this family.** Work directly on retained magnetic dynamics or the actual correlated vacuum and unchanged source, not on another radial-parameter optimization.

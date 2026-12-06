# A shared thermal twist survives between far Wilson faces without a shared-all edge

December 6, 2026 UTC · Track A C/D1 · base `555eb80699d1cb8a7f92770a6cbf3d8c69897334`. Replace the [many-face fan](2026-12-06-wilson-growing-fan-ambient-twist-covariance.md) by actual adjacent Wilson faces, so no edge belongs to more than two spatial faces. A retained gauge twist carries a leading covariance between distant bounded face marks. At fixed positive thermal period the **lag-dependent remainder** is nevertheless exponentially small in the separation of the two face indices. These results hold after the compact diffusion-clock limit at each fixed number of faces, not uniformly through arbitrary simultaneous compact refinement and not for the full stress trace.

## 1. Adjacent compact geometry and diffusion clock

Take r+1 internally disjoint equal-length paths P₀,…,P_r between two vertices, in linear planar order. The magnetic faces are Y_i=P_(i−1)⁻¹P_i for 1≤i≤r, all present at every time step. Temporal plaquettes on every edge retain the genuine compact SU(2) Wilson kernel. Use the [fully coupled theta-graph clock](2026-12-06-wilson-growing-theta-odd-singlet-clock.md), b_s=h s² and b_t=g s²/h, with g the path length, s→∞, h→0, Nh→τ∈(0,∞). Fix r for this limit, and only then send r→∞.

In root coordinates W_i=P₀⁻¹P_i the original kinetic action is exactly the product of independent path central convolutions and one diagonal convolution, commuting as in the fan. The simultaneous adjoint constraint is the sole remaining Gauss condition; separating it by face would change the law. Unlike the fan, the exact magnetic potential now uses W_(i−1)⁻¹W_i, with W₀=1. It confines the fixed-r root logarithms by the bi-invariant triangle inequality: the sum of squared root angles is at most C_r times the sum of squared adjacent angles. The earlier fixed-r core convergence and really compact form argument apply with this confinement and the exclusive convolution domination. In the same trace estimate the kinetic Haar diagonal is O_r(s^(3r)); the integral of the magnetic weight to the mth power for mh≥c>0 is O_r(s^(−3r)), by the confinement and Haar's θ² radial factor at each site. Thus the original-period denominator and bounded marked traces converge on the actual projected Hilbert space, with no division by an unprojected trace. Constants in this argument need not remain bounded as r grows.

After linearization put y_i=w_i−w_(i−1) with w₀=0, so the harmonic potential is Σ|y_i|²/2. Each y_i increment is a difference of two neighbouring independent original path noises. The resulting oscillator has kinetic matrix D_r=tridiag(−1,2,−1) in face indices; the common-root effect has canceled algebraically without dropping the projection. Explicitly the difference matrix taking r+1 independent path increments to r face increments has BBᵀ=D_r. There are r normal vector oscillators of diffusivity ω_k², frequency ω_k and mode function
```
ω_k=2sin(πk/[2(r+1)]),   φ_k(i)=sqrt(2/(r+1)) sin(πki/(r+1)),  1≤k≤r.
```
A genuine bounded face mark exp[-2ρs²(1−Re Y_i)] tends to f_i=exp(−ρ|y_i|²) for ρ>0. All statements below use that mark and the original normalized singlet oscillator trace.

## 2. The thermal angle has a non-Gaussian 1/r width

Integrate one SO(3) twist R of angle θ∈[0,π] to project into simultaneous singlets. The vector oscillator twist factor apart from its ground scalar is det(I−exp(−τω_k)R)⁻¹, from the bosonic symmetric-power character sum. The original normalized angle distribution is exactly proportional to
```
sin²(θ/2) ∏_(k=1)^r [1+sin²(θ/2)/sinh²(τω_k/2)]^(-1).
```
For Z=rθ/(πτ), the normalized law tends with **all fixed moments** to `p(z)∝ z³/sinh(πz)` on z>0. At each fixed k the ratio sin²/sinh² tends to z²/k². It is bounded by Cτ z²/k² uniformly by the sine lower bound for ω_k, proving log-product convergence at fixed z. For polynomial-moment domination use arbitrarily many fixed initial factors: each contributes a uniform (1+c_τ z²/k²)⁻¹ because θ≤π and ω_k≤πk/(r+1). The rescaled Haar density prefactor is bounded by C z². The remaining factors are at most one. Euler's [hyperbolic sine product](https://dlmf.nist.gov/4.36.E1) puts the limiting product in the displayed form. No Gaussian Laplace approximation of a fixed preferred width is used.

## 3. Only the lowest shifted temporal frequency carries the far signal

At a fixed twist the real Gaussian position law splits along its fixed axis and a real transverse plane, represented by one complex coordinate. On transverse coordinates the Matsubara frequencies are ν_n=(2πn+θ)/τ, n∈Z, up to reversing the rotation convention. On the axis θ is zero. The time-lag cross covariance matrix in **face indices** is
```
(1/τ) Σ_n e^(iν_n t) D_r(D_r+ν_n² I)^(-1).
```
Indeed the inverse covariance of a normal mode is (−∂_t²+ω_k²)/ω_k² with twisted periodic closure; a Fourier basis with those frequencies diagonalizes it. The constant unit term in D_r(D_r+ν² I)⁻¹ vanishes between distinct sites. Thus between i≠j the nth frequency is `−e^(iν_n t) ν_n² (D_r+ν_n²I)^(-1)_(ij)/τ`.

Let d=|i−j|. Write D_r+ν²=(2+ν²)I−J_r, J_r the nearest-neighbour adjacency. Its powers have zero ij entry below degree d and row sum ≤2^l in degree l. The geometric series shows
```
ν² |(D_r+ν²I)^(-1)_(ij)| ≤ [2/(2+ν²)]^d    (ν≠0).
```
For n≠0 the frequencies have a fixed lower modulus ≥π/τ; reserving one ratio power to sum over n gives Oτ(e^(−cτ d)), uniformly in θ, r and t. The axial n=0 term is site-diagonal and does not contribute. The transverse n=0 term has a single complex phase exp(iθt/τ); its modulus depends only on the spatial resolvent. This use of the original cross covariance is not a truncation to a smaller physical energy shell. A Matsubara label is not a physical Bohr energy.

For radial bounded marks at i,j the conditional Gaussian determinant depends only on the squared modulus of the transverse cross scalar and the square of the axial cross scalar, since each site's self-covariance is axial/transverse diagonal with equal variances in the two transverse directions. All variances and cross covariances are uniformly bounded for fixed τ: single-mode marginal transverse variances are no larger than the untwisted capped variances `(ω/2)coth(τω/2)` for 0≤ω≤2. With ρ fixed, the normalized block determinant is uniformly separated from zero. For example any standardized cross block `2ρ A_i^(-1/2) K A_j^(-1/2)`, A_i=I+2ρ S_i, has norm at most 2ρM/(1+2ρM)<1 by Gaussian covariance positivity and the uniform marginal bound M. Consequently the conditional covariance changes by Oρ,τ(e^(−cτ d)) between any two lags in [0,τ]; conditional means depend only on the twist and stay fixed. **The full normalized projected covariance has the same exponential lag-difference bound.** This statement is for the oscillator limit of the actual compact laws, not a truncation of the compact Wilson state or a uniform bound on it.

## 4. A nonzero inverse-square spatial leading term is still present

Take i/(r+1)→α and j/(r+1)→β with 0<α<β<1. Put
```
G_ab(z)=Σ_(k≥1) sin(π a k) sin(π b k) z²/(k²+z²).
vτ=(1/π)∫_0^π [ω(x)/2 coth(τω(x)/2)] dx,   ω(x)=2sin(x/2),
A=1+2ρ vτ.
```
In particular G_αβ is the Dirichlet interval resolvent kernel multiplied by the positive mass factor, so it is nonnegative (strictly positive for z>0 and interior a,b). More directly its closed form for a≤b is `(πz/2) sinh(πaz)sinh(π(1−b)z)/sinh(πz)`, by solving the second-order Dirichlet Green equation and normalizing the sine eigenfunctions.

For μ=θ/τ=πz/r, the exact sine sum gives
```
r μ²(D_r+μ²I)^(-1)_(ij) → 2G_αβ(z).
```
Indeed rφ_k(i)φ_k(j)→2sin(παk)sin(πβk), μ²/(ω_k²+μ²)→z²/(k²+z²), and their absolute product is bounded by C min(1,z²/k²), summable at fixed z. The same holds on diagonal, and the sums are O(z²) uniformly r. At θ=0 the equal-time diagonal of each thermal covariance tends to vτ by the nonoscillatory Riemann sum of the sine weights: the oscillatory cosine term vanishes by summation by parts, since both i and r+1−i diverge proportionally to r. One can also approximate the continuous spectral function uniformly by polynomials: for fixed polynomial degree the interior diagonal equals its infinite-line value. Both methods keep the boundary distant.

The change of the transverse equal-time site variance from θ=0 is `−μ²(D_r+μ²I)^(-1)_(ii)/τ+Oτ(θ²)`. To justify the remainder uniformly, pair n with −n for n≠0; the diagonal of D_r(D_r+ν² I)⁻¹ and its first two derivatives are Oτ(n⁻²) on |θ|≤π by the functional calculus, so their even sum has no linear term. The axial self-variance remains untwisted. Therefore `r(E_R f_i−E_I f_i)→4ρ G_αα(z)/(τ A^(5/2))`, with polynomial domination in z by the resolvent bound and Taylor difference. The cross block has two transverse real directions with scaled magnitude tending to `2G_αβ(z)/τ`, while the axial part is exponentially small. Expand the exact conditional Gaussian determinant, or use dominated convergence and its uniform bound above; polynomial domination plus the all-moment angle tails pay the error. The result is
```
lim r² Cov_phys(f_i(0),f_j(t)) =
16ρ²/(τ² A^5) · [ E G_αβ(Z)^2 + Cov(G_αα(Z),G_ββ(Z)) ] .
```
The expectation and covariance use the normalized non-Gaussian Z law. The first term is the mean of the conditional covariance; the second is the covariance of the retained conditional means. Both are strictly positive: the off-diagonal resolvent is positive, and both diagonal sine-square series are strictly increasing on z>0 (some sine-square coefficient is positive), so the independent-copy covariance identity is strictly positive for this nondegenerate law. The coefficient is the same for every lag, consistently with the exponential difference result. Keeping only conditional fluctuations would give the wrong coefficient. Removing the lag-independent part in this benchmark does not prove a spectral threshold or characterize the full signed native source.

## Verification and scope

Separate internal referee checked the group constraint, non-Gaussian angle posterior, Matsubara kernel, positivity, off-diagonal resolvent bound and both normalized coefficients. The [fixture](verify-wilson-adjacent-path-retained-twist.mjs) compares direct mode images with a separate spatial resolvent calculation and checks the two coefficient limits with the original twist weight at r through 4096 (52 checks). At τ=1.5, ρ=0.8, α=1/3 and β=2/3, limiting contributions are approximately 0.00191747 conditional and 0.01622994 retained-mean, versus 0.00192103 and 0.01625087 at r=4096. Numerical integration is corroboration, not proof of compact joint uniformity.

No universal spatial edge is needed for this retained contribution, but all paths meet at two common vertices and the faces can have large perimeter. R is an actual original-period twist in the ordered limit, not the full hypercubic exterior. The exponential statement concerns subtracting two **time lags** at fixed thermal width, not exponential decay of the full connected function or a continuum 4D mass gap. The fixed-width hypothesis is essential: c_τ from the nonzero Matsubara modes deteriorates as τ grows, so do not replace this by a vacuum comparison uniform in r and τ. Maxwell and hidden spectral weight controls remain applicable. Highest-value next test: jointly grow τ and face distance, at which point small nonzero frequencies may compete with the static twist, using real source weights rather than transferring the fixed-period exponent.

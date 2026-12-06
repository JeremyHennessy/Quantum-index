# A retained thermal twist contributes to the leading local covariance in a many-face Wilson fan

December 6, 2026 UTC · Track A C/D1 · base `93cfab326f269f995c083370b21eb668b995cd35`. An actual shared-link family now admits an **increasing number of faces**. After the established compact clock limit at each finite face count, the many-face asymptotic isolates the true global gauge twist from the conditional fluctuations. For two distinct face marks it gives an r⁻² original-period covariance at every fixed interior time lag, but an r⁻¹ covariance in a shrinking time layer. The surviving twist contribution is of the same interior order as direct propagation. This is an ordered anisotropic benchmark, not the 4D native stress trace.

## 1. Compact starting point and order

Use r+1 equal-length, internally disjoint paths between common vertices, with r magnetic Wilson faces U_i=P₀⁻¹P_i sharing one path. There are no other faces in the spatial graph. Keep all r faces magnetic at every time slice and all original temporal Wilson couplings. At fixed r, take the [theta-graph diffusion clock](2026-12-06-wilson-growing-theta-odd-singlet-clock.md), same b_s=h s², b_t=g s²/h, all path lengths g, Nh→τ∈(0,∞); for example g=N, b_s=log(N+1) and h=τ/N. Put f_i=exp[-2ρs²(1−Re U_i)], ρ>0. It is bounded by one; it is not the full native stress source. Its limit is exp(−ρ|u_i|²).

At each fixed r the preceding compact proof applies with the following explicit changes. The exclusive central convolutions act independently on r copies of SU(2); the common one simultaneously translates all r, with a single simultaneous adjoint projector. The common infinitesimal generator is the sum of the r component fields, so the diffusivity matrix is I+11ᵀ; β_s restores `Σ_i |u_i|²/2`. Positivity gives the same kinetic domination by each exclusive factor, yielding compactness on the r-fold logarithm chart. Taylor, dual liminf and core upper comparison use fixed dimension 3r and the common rotation action. For thermal tails the product exclusive diagonal is O_r(s^(3r)), while the magnetic integral is O_r(s^(−3r)). This is finite-r control only. In the oscillator there are r−1 relative modes of frequency 1 and one common mode Ω=√(r+1). Their rotations are still simultaneous even after orthogonally diagonalizing face indices. First take the compact clock limit, then let r→∞ at fixed τ. A diagonal compact sequence realizing any finite list of the displayed asymptotics exists by choosing the finite-r compact approximation error o(r⁻²); there is no estimate for a prescribed joint refinement.

## 2. Original trace as a positive rotation-twisted Gaussian mixture

The exact singlet projection is integration of one simultaneous SO(3) rotation R. It is not an independent projection or an independent Haar rotation for each mode. A vector oscillator with frequency ω has twisted trace `e^(−3τω/2)/det(I−e^(−τω)R)`, by the occupation-number sum in the symmetric Fock powers of the vector representation. The three eigenvalues of R are 1 and exp(±iθ), so this factor is positive. Equivalently, the positive Mehler path integral closes the position history with the corresponding rotation. Its centered real Gaussian twisted covariance, using one choice of the orientation of the identification, is
```
C_(ω,R)(t) = (ω/2) Σ_(k∈Z) exp(−ω|t+kτ|) R^k.
```
To check the image formula, periodize the real-line Green kernel for −∂_t²+ω² with its equivariant rotation: the image series solves the homogeneous equation off t=0 on the fundamental interval, has the correct derivative jump there and satisfies the twisted boundary condition. Positivity of the oscillator operator (ω>0) gives uniqueness. The diffusion coefficient ω² supplies the factor ω/2. Reversing the convention replaces R by its transpose and does not change the scalar calculations. The one-time transverse and axial variances are
```
v_ω = (ω/2) coth(ωτ/2),  d_ω=e^(−ωτ)/(1−e^(−ωτ))²,
v_(ω,transverse)(θ)=v_ω/[1+2d_ω(1−cosθ)],   v_(ω,axial)=v_ω.
```

Let `r` denote the face count, `d=d_1`, `v=v_1`. After cancelling θ-independent partition factors, the rotation **angle posterior** is exactly proportional to
```
sin²(θ/2) [1+2d(1−cosθ)]^(-(r−1))
         [1+2d_Ω(1−cosθ)]^(-1),     0≤θ≤π.
```
The axis is Haar uniform conditional on angle and is immaterial to scalar face marks. This density already includes the positive normalization of every retained mode at the original period. If `Y=√r θ`, the normalized law tends, with every fixed polynomial moment, to the density proportional to `y² exp(−d y²)` on y≥0. For a dominated proof, on the bounded angle interval the logarithm of the first denominator is at least c_τ θ²; the sine factor after multiplication by r is at most y²/4. The common factor converges to 1 uniformly. Thus `Var(Y²)→3/(2d²)`.

For distinct faces i≠j, orthogonal projection onto the common mode gives the same one-site matrix S for both marks and the cross matrix K at lag t:
```
S=(1−1/r) C_(1,R)(0) + C_(Ω,R)(0)/r,
K=[C_(Ω,R)(t)−C_(1,R)(t)]/r .
```
These are conditional on the single retained twist. With A=I+2ρS, `μ(R)=det(A)^(-1/2)`, covariance of the two bounded marks given R is
```
μ(R)² {det[I−4ρ² A^(−1/2) Kᵀ A⁻¹ K A^(−1/2)]^(-1/2)−1}.
```
This is the Gaussian square-source integral by the block determinant. Since A≥I, for ||K|| small the expression is `2ρ² μ² Tr(A⁻¹ Kᵀ A⁻¹ K)+Oρ(||K||⁴)` uniformly. The ambient connected covariance is the average of this expression **plus** `Var_R μ`; the latter is exactly lag independent since the one-site marginal is stationary under the twisted law.

## 3. Interior asymptotics, contact layer, and negative control

Set `A₀=1+2ρv` and `c_t=C_(1,I)(t)` in a single coordinate, i.e. `(e^(-t)+e^(-(τ−t)))/(2(1−e^(-τ)))`. Uniformly on t in compact subintervals of (0,τ), the common time kernel is O(Ω e^(−Ω min(t,τ−t))), while S→vI in posterior probability. Thus rK→−c_t I in posterior probability, with uniform bound. The conditional determinant expansion yields
```
r² E_R Cov_R(f_i(0),f_j(t)) → 6ρ² c_t² / A₀^5 .
```
For the second contribution expand the one-site source:
```
μ(θ)=μ(0)+B_r θ²+Oρ,τ(θ⁴),    B_r → 2ρ v d A₀^(−5/2).
```
Indeed the two transverse variances fall by v d θ² each; the axial one is fixed. The common variance term in S is O(r⁻¹ᐟ²), but its angle derivatives are O(Ω d_Ω/r) and make no limiting contribution. The smooth denominator is at least 1; all required derivatives of the transverse rational functions are uniformly bounded for fixed τ. Use the fourth and eighth angle moment bounds to pass the variance to the Y² limit. Hence
```
r² Var_R μ → 6ρ² v² / A₀^5,
r² Cov_phys(f_i(0),f_j(t)) → 6ρ² (c_t²+v²) / A₀^5 .
```
Dividing out the unprojected thermal law would miss the second term. Merely controlling the conditional fluctuations would likewise miss it, even at leading order. Subtracting the covariance at t=τ/2 cancels this particular twist contribution exactly, and leaves positive limiting scaled difference `6ρ²(c_t²−c_(τ/2)²)/A₀^5` for each fixed interior t≠τ/2. This comparison does **not** identify all zero Bohr contributions or claim positivity of the full cross-source spectral measure.

There is no uniform O(r⁻²) bound down to zero time lag. At t=y/Ω with y≥0 fixed, uniformly in R the image terms of the common mode other than the zero image are exponentially small, and √r K→(e^(−y)/2)I. The same determinant expansion now gives
```
r Cov_phys(f_i(0),f_j(y/Ω)) → [3ρ²/(2 A₀^5)] exp(−2y).
```
Here twist variance is lower order. The limit includes equal-time y=0 for the two distinct bounded marks. The fast common mode thus remains visible in the shrinking temporal layer even while its interior propagation term is exponentially small. A compact calculation uniform in r and mesh would have to preserve the normalization across this layer and distinguish it from the slower relative modes.

## Verification and scope

Separate internal referee checked the exact posterior, cross kernel and both coefficients, including the lag cancellation and equal-time estimate. The [direct numerical quadrature](verify-wilson-growing-fan-ambient-twist-covariance.mjs) uses explicit rotation images and the full determinant at r through 32,768, with 24 verification checks, including the y=1 layer. At τ=1.5 and ρ=0.8 the two interior limits at t=0.38 are 0.027557 (conditional) and 0.040403 (twist); at r=32768 the scaled values are 0.027292 and 0.040018. A finite-r negative control is preserved: in that same fixture the lag difference at r=32 is negative although its scaled large-r limit is positive. Do not claim the asymptotic sign at all r or use the floating-point checks in place of the proof.

This is an original-period, source-weighted distinction inside the **specified fan**: the retained variable is one global thermal twist, not an estimator for the full exterior of a spatial hypercube. The graph has a branch touching every face and a highly anisotropic clock; the scaling powers here count faces, not physical spatial distance. This neither controls coherent nonflat hypercubic curvature nor replaces the Maxwell, hidden-state or rare relative normalization controls. The first inverse stress moment and the mass gap remain open. Next pursue parallel support with no universal shared edge, or return to the actual full signed source; another single-bundle coefficient is not a physical-scale closure.

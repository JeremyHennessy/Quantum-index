# A physically normalized massless benchmark for the Schur baseline

30 November 2026. The [projected Wilson action estimate](WILSON-PROJECTED-ACTION-TYPICAL-REMAINDER-20261130.md) controls a bare observable in β, not its continuum-normalized connected signal. This note computes an explicit physically normalized signal *only in the quadratic baseline*: three independent copies of noncompact lattice Maxwell curvature. It is not a claim that the interacting SU(2) Wilson field approaches that baseline at fixed physical distances.

## Exact lattice expression
At unit lattice spacing let one Gaussian curvature field F have covariance the orthogonal projection onto the closure of the range of the lattice coboundary D from edges to plaquettes. This is the Gaussian law with density proportional to exp(−||F||²/2) on finite-volume exact curvatures, continued through its Fourier covariance on the infinite lattice; gradients and flat modes do not enter F. For the spatial (1,2) plaquette at different times and spatial shift x∈Z³, its diagonal Fourier covariance multiplier is (λ_1+λ_2)/(λ_0+s), where λ_j=4 sin²(k_j/2) and s=λ_1+λ_2+λ_3. Indeed the exterior-product symbol k↦(e^(ik_j)−1)_j∧ kills the longitudinal component; after composing with its adjoint, the row norm squared for the (1,2) entry is λ_1+λ_2. At the single zero momentum the multiplier can be defined arbitrarily.

Applying the elementary one-dimensional Green function for s+2−2 cos k_0 yields, for n≥1,
```
C(n,x) = ∫_[−π,π]^3 exp(i k·x) (λ_1+λ_2) exp(−n ω(k))
                         / sqrt(s(s+4))  d³k/(2π)^3,
ω(k)=2 asinh(sqrt(s)/2).
```
One way to check the Green function is the recurrence (s+2)g_n−g_(n+1)−g_(n−1)=1_(n=0); its decaying solution is exp(−|n|ω)/(2 sinh ω), with 2 sinh ω=sqrt(s(s+4)).

For T>0, n(a)a→T and a x(a)→r, dominated convergence after k=a q gives
```
lim a^−4 C(n(a),x(a)) = K(T,r)
   = ∫_(R³) exp(i q·r) [(q_1²+q_2²)/(2|q|)] exp(−T|q|) d³q/(2π)^3 .
```
For domination use s comparable to |k|² on the cube, ω≥c|k| there, and (λ_1+λ_2)/sqrt(s(s+4))≤C |k|, so the scaled integrand for n(a)a≥T/2 is bounded by C|q| exp(−cT|q|/2). The limit is uniform for r in a compact set if lattice locations are rounded with uniformly bounded rounding errors; bound phase variation by |q| times the physical rounding error. The same argument applies to bounded spatial smearings with compact support and Riemann-convergent weights. In particular K(T,0)=1/(π²T⁴), by angular averaging q_1²+q_2² over the sphere and ∫_0^∞ u³e^(−u)du=6.

## Centered action, including the two-time difference
Take three independent colors, and center E(n,x)=(1/2)Σ_c F_c(n,x)² by its expectation. Wick's rule gives Cov(E(0,0),E(n,x))=(3/2) C(n,x)². Consequently scaling both insertions by a^−4 yields a nonzero continuum covariance (3/2)K(T,r)²; on the temporal axis this is 3/(2π⁴T⁸). If using unrescaled tangent variables in action β||F||²/2, the scaling for that energy is β a^−4 instead, since each Gaussian curvature is smaller by β^−1/2.

Fix any Δ>0 and consider the difference of the two centered covariances at T and T+Δ. For r=0 the result is exactly
```
(3/(2π⁴)) [T^−8−(T+Δ)^−8]  ∼  (12Δ/π⁴) T^−9 .
```
This is strictly positive and has no exponential decay with any positive rate. The same leading large-T terms hold if both insertions are smeared with bounded compactly supported Riemann-integrable spatial weights of integral one. Indeed K(T,r)=T^−4 K(1,r/T) and by evenness and the integrable second Fourier moment K(1,r/T)=π^−2+O(|r|²/T²); integrate the squared kernel on the bounded spatial separation set. The T^−10 error in each covariance is smaller than the leading two-time difference. For the Gaussian baseline a positive separated difference is therefore wholly consistent with spectral weight arbitrarily near zero. Exact first-step elimination cannot manufacture a positive rate absent from the original correlations.

Independent midpoint check of the one-dimensional-time / three-dimensional-momentum reduction used scaled momenta on the positive octant 0≤q_j≤40. With n=16,32,64,128,256, the estimates for n⁴ C(n,0) on a 144-point grid per axis were 0.10336973, 0.10182053, 0.10144561, 0.10135261, 0.10132941; the analytic limit is 0.10132118. The 96-to-144 change was <2×10^−6, not a certified integration error. The limiting result comes from the Fourier integral and dominated convergence, not the quadrature.

**Use as a falsifier:** any alleged transfer from the quadratic Schur term alone to a positive continuum-gap estimate is wrong. The local remainder from the preceding actual-Wilson analysis is O(β^−5/2) at the level of bare connected covariance; after canonical rescaling it offers no useful bound on the difference from this massless benchmark, let alone a *sign and rate* for the interacting correction. Next pick the actual pinned source packet, and examine a source identity that distinguishes the true interacting measure from the quadratic test without losing a physical inverse power. This is not original Maxwell physics or a mass-gap result.

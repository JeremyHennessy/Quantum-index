# Localization removes the extra soft powers on an actual compact Wilson patch

December 6, 2026 UTC · Track A D1 · base `ec7e5c0289ea027baa5d09f503295a9b3c3d36ce`. The [uniform signed-source periodic estimate](2026-12-06-wilson-planar-original-period-signed-soft-weight.md) gave a b^−8 positive soft weight on the growing compact b×b plaquette patch. The [continuum Maxwell comparator](2026-12-05-maxwell-polarized-local-matched-source-obstruction.md) warned that localization need not inherit uniform-source cancellation. Here we verify the loss in the actual same-period compact planar control: a smooth, nonzero, nonnegative interior bump makes the signed soft weight **of order b^−4**, not b^−8. Its projected thermal occupations and high common energies are kept. This is not a computation of the complete native stress trace.

## Exact weighted sources and geometry

Use the fully active equal-coupling planar Wilson box, same original even time period N with N/b→P∈(0,∞), and b≤(log β)^(1/3). Let f be a nonnegative smooth function supported in a small neighborhood of the center of the normalized square (0,1)², not identically zero. Weight each magnetic deficit by f evaluated at its spatial face center and each raw temporal deficit by f at the midpoint of its spatial link. This is a fixed smooth profile in the normalized mesoscopic domain; no scaling of f with the microscopic clock. Define F_f and D_f by weighting the exact two bare marks, A the original transfer with top Λ, and
```text
Q_f = [D_f−(F_f A+A F_f)/2]/(bΛ).
```
The balanced positive-frequency two-step packet uses weights (r_i^{(N-2)/2} r_j^{(N-2)/2}|(Q_f)_{ij}|²/\operatorname{Tr}(T^N)), (T=A/\Lambda), at the test g(b log(r_i/r_j)). Use (g\in C_c^\infty(0,\infty)), extended by zero, so exact degeneracies and plateau are excluded. As before this counts N−2 ordinary plus two marked steps, not N+2.

In the linearized control B is the face-by-link oriented curl, C=BBᵀ, and ψ_m an orthonormal Dirichlet eigenbasis of C with eigenvalues κ_m. The original conditional Gaussian temporal edge mean is Bᵀ C^−1 (y−x), since the full raw increment is conditioned on Bξ=y−x. With W the diagonal edge-midpoint weights and F_diag the diagonal face weights, define
```text
Jhat_mn = <Bᵀψ_m, W Bᵀψ_n> / sqrt(κ_m κ_n),
S_mn    = <ψ_m, F_diag ψ_n>.
```
The conditional temporal mark has quadratic coefficient C^−1 B W Bᵀ C^−1, with a constant from its conditional residual covariance. That constant is scalar times the transfer and gives no positive Bohr piece. Both |Jhat_mn| and |S_mn| are bounded by ||f||∞, the first using normalized link gradients. Spatial overlap and weighted link-gradient overlap are **not** interchangeable after localization.

## A genuine nonzero localized soft signal

For a mode m let ω_m=arcosh(1+κ_m/2), r_m=exp(−ω_m), and v_m=√[κ_m/(κ_m+4)]. The coefficient of one color's two-quantum raise in Q_f, before the ladder factor and the full initial transfer eigenvalue, is exactly
```text
v_m/(2b) [ r_m Jhat_mm − (1+r_m²) S_mm/2 ].
```
Indeed the temporal quadratic contributes v_m(1−r_m)^2 Jhat_mm/(2bκ_m) and the subtracted endpoint quadratic contributes −v_m(1+r_m²)S_mm/(4b). Their ratio simplifies using (1−r_m)^2/κ_m=r_m. The scalar sum over colors creates a normalized invariant vector with squared ladder coefficient 6 from the vacuum. No other quadratic term creates that same occupation shift.

For m=(1,1) put α=2π² and `ψ(x,y)=2 sin(πx) sin(πy)`. By the exact sine eigenvectors and their first differences,
```text
Jhat_mm → α^−1 ∫ f |∇ψ|² ,    S_mm → ∫ f ψ² .
```
To see the weight matching, the discrete Bᵀψ_m on each interior edge is the oriented difference of adjacent face values; the sampled normalized sine mode has a factor (b+1)^−1. The edge differences divided by the mesh tend to the corresponding continuum rotated gradient. Squaring and summing each edge direction gives the Riemann sum with the weight at that edge's midpoint. Boundary edges do not contribute for this support. Since ∇ψ=0 and ψ=2 at the center, choose the support in a neighborhood where `α^−1|∇ψ|²−ψ²<0`. The limiting bracket in the coefficient is then strictly negative. We have v_m∼√α/(2b), so the squared source matrix element has order b^−4. The vacuum-to-this-state term in the **actual Gaussian projected** balanced packet includes a factor r_m^(N−2)→exp(−P√α). Its denominator is bounded between 1 and the unprojected oscillator partition, which is uniformly finite for this clock. Thus any nonnegative g with g(2√α)>0 gives a lower bound c_f,g,P b^−4. There is no claim of an upper bound on other true low-frequency states from this one witness; the upper bound below handles them separately.

## All-common-energy upper bound in the same localization

Diagonalize the Gaussian transfer in oscillator occupations before taking the trace. Multiplication by a color coordinate changes its occupation by ±1; the [Hermite basis](https://dlmf.nist.gov/18.18.E28) has standard ladder factors. Any quadratic transition changes at most two quanta: pair creation, pair annihilation, or exchange. An exchange of exactly equal energies or a diagonal transition gives zero under g. Pair annihilation has negative frequency and also drops out. For two changes of signs s,t∈{−1,+1} on modes m,n, put (h_m=r_m^s), (h_n=r_n^t). Relative to the initial transfer eigenvalue, the raw temporal quadratic has factor
```text
1+h_m h_n−h_m−h_n = (1−h_m)(1−h_n).
```
This follows by marking both same-endpoint squares and the two cross-time products. After dividing by √κ_m κ_n in the normalized link-gradient coefficient, the individual magnitude ratios are √r_m for raising and 1/√r_m for lowering. The mode r_m are bounded below uniformly, since κ_m≤8. Endpoint magnetic coefficients and temporal coefficients are therefore bounded in modulus by `C sqrt(v_m v_n)/b` times the full initial transfer eigenvalue and the explicit ladder factors, including when m=n. Discrete ordered duplicates contribute only fixed multiplicities; distinct occupation shifts are orthogonal. Expanding first on a number basis manages exact total-energy coincidences without assuming separated levels.

For nonnegative g the selected spectral trace on the singlet subspace is bounded above by the unprojected spectral numerator: color projection commutes with the energy and with each source operator, and each squared selected block is nonnegative. The unprojected partition Π_m(1−u_m)^−3 is bounded uniformly for N/b bounded away from zero; here u_m=r_m^N≤exp(−cP√(p²+q²)). Unprojected ladder moments are uniformly bounded when divided by partition weights, apart from the explicit requirement of one initial quantum for a lowered oscillator. For pair creation the balanced time exponents give a factor O(√(u_m u_n)). For exchange they initially give O(√(u_m/u_n)), but the lowered mode must have an initial quantum, whose geometric occupation weight supplies u_n. The resulting factor is again O(√(u_m u_n)). The shift from N to N−2 only changes bounded r factors and is fully accounted for by the initial eigenvalue squared from the two step marks. For a repeated mode use its second factorial moment and obtain the same bound with m=n. This pays high common energies without replacing the state by the vacuum. Since v_m≤C√(p²+q²)/b, the absolute upper sum is bounded by
```text
(C/b²) Σ_(m,n) v_m v_n sqrt(u_m u_n) = O(b^−4).
```
The sum is over all oscillator modes, not just a fixed set put in by hand.

Finally transport both inequalities to the original compact patch. The weighted marks are still raw finite sums with bounded weights. In the [matched chart](2026-12-05-wilson-planar-matched-quadratic-soft-source.md), multiplication by these weights leaves all endpoint polynomial envelopes and pointwise rate bounds unchanged up to ||f||∞. The temporal conditional quadratic and its constant are exactly the weighted Gaussian kernel marks derived above. The [original-period normalized HS and Fourier comparison](2026-12-06-wilson-planar-original-period-signed-soft-weight.md) therefore applies to Q_f, with error o(b^−4) in the same joint regime and original time period. We obtain
```text
c_f,g,P b^−4 ≤ W_(Q_f)(g) ≤ C_f,g,P b^−4 .
```
The upper bound holds for all such nonnegative g; the lower bound uses the indicated band. In contrast f=1 gives Jhat=S=I and retains the four additional powers on the corresponding band.

This disproves the automatic export of the spatially uniform matched suppression to a fixed, smooth local profile even on the actual compact planar model in its verified joint regime. It does not disprove a Wilson-specific estimate for the independently normalized native trace, or a precisely justified zero-momentum projection with its own limit order. It does not pay the missing physical inverse moment. The same underlying localized obstruction appears in the Maxwell comparator.

Separate internal review examined weighted conditioning, the exact two-step period, continuum Dirichlet differences, all-energy exchange weights and the transfer back to the original compact law. [Exact clock checks](verify-wilson-localized-signed-positive-soft-obstruction.mjs) cover 1,156 raising/lowering factorizations and 3,468 occupation power identities.

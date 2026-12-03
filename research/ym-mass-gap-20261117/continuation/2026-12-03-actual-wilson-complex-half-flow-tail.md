# Complex-flow half-kernel bound for the actual Wilson coordinate source

December 3, 2026 • Track A / D1,C. This independently checks and improves the order-growth estimate proposed in the [all-order candidate](2026-12-03-dense-coordinate-flow-logarithmic-gibbs-tail-CANDIDATE.md). The input is the actual interacting periodic Wilson half-kernel, not the analytic square root of a complexified marginal. The result is only for the stated coordinate-flow commutator. No identification with the full native stress trace or new physical gap.

Take the same complete even period N=2L, L≥2, finite nonaliasing lattice, β≥1, and vacuum-normalized positive Wilson transfer A. The source flow on x rotates the selected slice links by exp(t w_e V_e/√β) where coefficients depend only on unchanged slice links; it preserves Haar and the gauge-invariant subspace for real t. Put W=Σ_e w_e²>0; W=0 is trivial. The complex extension is of the **parameter** only: complexify each quaternion exponential and scalar part linearly, and implement link inversion via (exp(zQ)U)⁻¹=U⁻¹exp(−zQ). Using the complex-conjugate real-part map would not be holomorphic. All other links and the temporal gauge integrals remain real. Every compact-parameter bounded holomorphic integrand bound is uniform in integration variables on each fixed page, making the normalized kernel an entire Hilbert–Schmidt-valued function.

## Direct control on the actual positive half path
Write K_z for the original A^L path kernel with x replaced through this flow. In its exponent S_half the x-slice spatial faces have half weight, while the first slab temporal faces touching x are retained fully; the factor for vacuum normalization is a fixed positive scalar as z varies. The product rule bounds each derivative of order j≥2 by
```
|∂_t^j S_half(t)| ≤ 8^j W^(j/2) β^(1−j/2)
```
for real t, pointwise for each half-path configuration. Each face uses no more than four active factors; each selected edge meets no more than six faces; Σ |w|^j ≤ W^(j/2). With all Taylor derivatives real and z=i v, odd terms have zero real part. Therefore
```
|Re(S_half(i v)−S_half(0))| ≤ β[cosh(8|v|√(W/β))−1].
```
There is no need to pay the first derivative or control zeros of a complexified marginal. By pointwise domination under the positive real half-path integral, |K_(i v)(x,y)|≤e^bound K_0(x,y). For z=t+i v, the real shift composes with imaginary flow because the coefficients are frozen, so Haar invariance makes ||K_z||_HS=||K_(i v)||_HS. Positivity and the true symmetric period give ||K_0||_HS²=Z_N; the normalization has not changed.

Cauchy's integral formula on the circle of radius r=√(β/W) arcosh(1+p/β)/8 bounds the norm by e^p√Z_N there. It yields, for every integer p≥1,
```
||D^p A^L||_HS²/Z_N ≤ (p!)²(e/r)^(2p).
```
The pointwise kernel extension and the compact Hilbert–Schmidt domination justify Bochner Cauchy and identification of these derivatives with the real-flow generator acting on the left. At positive transfer eigenvalues, eigenvectors are smooth and in every generator-power domain; blank steps exclude zero modes.

## Improvement for the high-common-energy divided weight
Let π be the actual normalized original-period Gibbs weight of absolute energies at least R. For the original coordinate-flow insertion B=[D,A]/a with balanced blanks, the divided measure is the sum of (λ_iλ_j)^L |D_ij|²/Z_N over unequal positive spectral values as in the [preceding candidate](2026-12-03-dense-haar-coordinate-flow-bohr-bound-CANDIDATE.md). Symmetry and arithmetic–geometric mean bound its both-high contribution by Σ_(j high) p_j||Dψ_j||². Hölder against Gibbs weights followed by spectral Jensen for the self-adjoint iD and the displayed Hilbert–Schmidt Cauchy bound gives
```
ν_both-high ≤ [64 e² W p²/(β acosh(1+p/β)²)] π^(1−1/p).
```
Take a zero right side for π=0 and p=max(2,ceil(log(1/π))) otherwise. For p≤β, the denominator is at least 4p/3. Uniformly for β≥1 it is at least log²(1+p). Indeed acosh(1+x)/√x equals the integral of [v(2+xv)]^(−1/2) from 0 to 1, decreasing in x, and is at least 2/√3 for x≤1. Thus the previous order p³ loss improves to p on pages where the optimizing p is at most β, and to p²/log²(1+p) in general, without assuming Gibbs tightness. Ordinary low-frequency undivided weight for 0<|E_i−E_j|≤δ multiplies this by at most δ² exp(aδ(1+|g−h|/2)) for the original nonbalanced gaps; this is the same conversion as for the real-flow candidate.

## Verification and decisive remaining issue
Separate adversarial internal review checked the unchanged endpoint split and gauge integrals, the correct holomorphic inverse and real-flow composition, the norm identity and generator domains, and the two denominator regimes. [Fixtures](verify-complex-half-wilson-flow-tail.mjs) checked 192 radius identities, 292 denominator comparisons and 4800 imaginary-shift toy half-path inequalities. These fixtures do not numerically validate an interacting Wilson law. Classical complex Cauchy, Haar and spectral inequalities are used; no priority claim is made. The interacting Wilson gain concerns a genuine but deliberately chosen coordinate source where the commutator is proved. The actual normalized signed stress trace is not shown to have any such decomposition; off-diagonal division alone would not establish one. The Gibbs weight can still be large for distant spectator excitations. The Markov and XX countermodels to a generic moment upgrade are unaffected. A promising next test is a proved native coefficient subcomponent or a localized source-weighted replacement for the global thermal tail, not further improvement of this auxiliary prefactor.

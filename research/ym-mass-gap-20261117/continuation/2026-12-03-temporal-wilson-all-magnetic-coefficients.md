# All fixed magnetic orders in the temporal Wilson heat trace

December 3, 2026. This closes an avenue for incremental work: in the gauge-exact temporal reference, every fixed Taylor coefficient of the vacuum-normalized log heat trace already vanishes in the stated physical refinement. The proof controls a shrinking complex disk, not isotropic coupling. The [local Hessian](2026-12-03-temporal-wilson-local-vacuum-hessian.md) remains sharper at second order because it uses local source norms.

For the gauge-projected temporal K on the stated cubic torus, the normalized vacuum is simple at one and the remainder lies in [0,1−δ] with δ=1−r_1⁴. Let F be a bounded real spatial multiplication operator, including arbitrary weighted plaquette sums. Adding a real scalar to F multiplies the full transfer and vacuum by the same scalar factor, so center F by the midpoint of its essential bounds and put M=||F||=osc F/2. If M=0 the normalized trace is constant. Otherwise define T_z=K^(1/2)exp(zF)K^(1/2) in the disk |z|≤δ/(64M).

The perturbation is bounded by exp(δ/64)−1≤δ/32. By Neumann resolvent inversion relative to K, the simple eigenvalue has an analytic continuation Λ(z), |Λ(z)−1|≤δ/32. The complement Q_z is the Riesz projection enclosed by |w|=1−δ/2. The resolvent there has norm ≤(δ/2−δ/32)^−1, giving
```
||Q_z T_z^k|| ≤ (3/δ)(1−δ/2)^k .
```
The other spectral subset stays inside the contour by the same perturbation argument. The simple eigenprojection need not be orthogonal at complex z. Still, since T_z is trace class and the vacuum spectral subspace has dimension one, Tr T_z^N−Λ(z)^N=Tr(Q_z T_z^N).

For N≥2 put m=floor(N/2) and k=N−m. Schatten Hölder gives
```
||T_z^m||₁ ≤ ||T_z||_m^m
           ≤ exp(m |z| M) Tr K^m.
```
Using k≥N/2, m≤N/2 and |Λ(z)|^−N≤exp(Nδ/31), the ratio after vacuum subtraction obeys
```
| Tr(T_z^N)/Λ(z)^N − 1 |
 ≤ (3/δ) Tr K^m exp(−Nδ/5),
```
because 1/4−1/31−1/128>1/5. This estimate uses the actual vacuum-normalized trace of the temporal reference, not the ordinary Haar-volume count.

At fixed positive physical period N~τ/a, V=O(a^−3), β=O(log(1/a)), the [gauge-projected temporal estimate](2026-12-03-gauge-projected-temporal-wilson-heat-trace.md) gives bounded Tr K^m and δ≥c/(β+1). The error is below one half for all sufficiently fine meshes. The log D_N(z)=log(Tr(T_z^N)/Λ(z)^N) that is real at z=0 then exists on the disk and has modulus at most twice the error. Cauchy yields
```
|D_N^(j)(0)|/j! ≤ (6/δ) Tr K^m exp(−Nδ/5) (64M/δ)^j.
```
Thus every fixed order tends to zero even for M=O(V). This also handles varying j for which j log max(1,64M/δ)≤Nδ/10. For real z in the disk the continued Λ is the largest eigenvalue by spectral separation.

The estimate is an operator-norm contour bound, not a linked-cluster argument uniform at nonzero magnetic background. For a dense plaquette sum its disk radius is only of order 1/(Vβ), far from the isotropic coupling of order β. [Billò et al.](https://arxiv.org/abs/hep-lat/9609027) already develop temporal-exact order-by-order spatial expansions of the Polyakov effective action; neither general analytic perturbation nor that expansion program is claimed new here. Do not seek more individual temporal-reference coefficients. A genuine extension would have to control the vacuum subtraction at an interacting background, or use the full native stress source to bypass the heat ratio. No isotropic trace bound or stress inverse moment follows.

Independent internal review checked the Riesz rank and contours, nonnormal trace split, oscillation shift, and zero-free condition. This is not external peer review.

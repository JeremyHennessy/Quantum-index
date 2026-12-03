# Fixed-relative-gauge affinity in the positive latent Wilson cut

December 3, 2026. The [positive discrete latent transfer](2026-12-03-actual-wilson-positive-discrete-latent-transfer.md) permits a direct estimate of a genuine Wilson feature overlap before integrating the relative gauge. It shows which quantitative normalization is missing from a fixed-gauge contraction argument. It does not control the full ambient neutral channel.

## Actual conditional magnetic log partition and a volume-independent curvature lower

On the full transverse slice use the genuine spatial Wilson price S_sp, with the original magnetic factors. Write the field partition
```
Z(h)=∫ exp[−β S_sp(U)+Σ_e h_e·U_e] dU ,   h_e∈R⁴.
```
The normalized measure is positive and retains the full spatial interactions. For fields |h_e|≤2Rβ, its Hessian in any direction ξ is Var_h(Σ_e ξ_e·U_e). Color the edge conflict graph (edges conflict when in the same spatial plaquette) with a fixed number of colors. Pick a color carrying at least a fixed fraction of Σ_e |ξ_e|². Conditional on other link variables its active links are independent, each with a genuine S³ vMF bath with field norm at most (4+2R)β. This is conditional independence only. The minimum eigenvalue of the covariance of such a bath is at least c_R β^(−2), uniformly over exterior configurations. For the radial direction and concentration b≥1, rescale y=b(1−U_parallel): its density is proportional to exp(−y) sqrt(y(2−y/b)) on [0,2b]. Two disjoint fixed separated subintervals inside (0,1) have a uniform positive mass, giving Var(U_parallel)≥c/b². The transverse variance is (1/3)E(1−U_parallel²)≥c/b on the same intervals. For b≤1 compare bounded densities with Haar. Total variance then gives
```
D² log Z(h)[ξ,ξ] ≥ (c_R/β²) Σ_e |ξ_e|² .
```
In the original positive latent step write z,w for the angular/radial quaternions at its two ends (each |z_e|,|w_e|≤R√β). Fix the relative site gauge g, with action (g w)_(xy)=g_x w_(xy) g_y^(-1). Ignoring scalar feature weights that cancel in the affinity, the untruncated Gaussian overlap at this gauge is Z(√β(z+g w)). Its endpoint comparison is Z(2√βz) and Z(2√βw); their values are gauge invariant. Integrating the Hessian along the straight field segment and using Z(g h)=Z(h) gives
```
Z(√β(z+g w))/sqrt[ Z(2√βz) Z(2√βw) ]
     ≤ exp[−(c_R/β) Σ_e |z_e−(g w)_e|²].
```
This is a fixed-relative-gauge affinity bound for the interacting Wilson spatial slice, not a product estimate for the ambient gauge ensemble. For example, on disjoint short loops where all node radii are ≥c√β, distinct real holonomies enforce a gauge-independent lower bound cβ times the sum of their squared differences in the field distance. This follows from |z/|z|−w/|w||≤2|z−w|/min(|z|,|w|), telescoping unit quaternions along each loop, and Cauchy–Schwarz with loop-length constants.

## The actual diagonal normalization is not the fixed-gauge one

The matrix BB* averages over relative gauges. Its gauge-averaged diagonal requires
```
η_z = ∫ Z(√β(z+g z)) dg / Z(2√βz) ≤1 .
```
The fixed-gauge estimate therefore only implies the true Gaussian-feature normalized affinity bound
```
K(z,w)/sqrt[K(z,z)K(w,w)]
 ≤ (η_z η_w)^(-1/2) ∫ exp[−(c_R/β) Σ_e |z_e−(g w)_e|²] dg ,
```
with the trivial additional upper bound one by Cauchy–Schwarz. In particular taking an infimum over gauges does not remove the two diagonal factors.

One can lower bound η without assuming a mixing gauge distribution, but the bound is too expensive. Restrict independent site gauges to distance ≤c/√β from the identity and use their principal square roots s. Gauge invariance rewrites Z(√β(z+g z)) as Z(√β(s^(-1) z+s z)). Taylor expansion of the adjoint endpoint actions cancels the term linear in the site angles. Each field differs from 2√βz by at most C_R under this restriction, since |z_e|≤R√β and the remaining angular factor is O(1/β). The gradient of log Z in each field is E U_e of norm at most one. Thus this gauge region costs at most exp(−C_R|E|) in each diagonal relative integrand. Haar measure of the region is at least (c β^(-3/2))^|V|; the resulting prefactor in the normalized upper can be exp(C_R |V| log(2+β)). The exponent for a positive density of even order-one loop mismatches in the fixed-gauge numerator is only proportional to |V|. This method cannot produce a nontrivial normalized physical-cut upper from these uniform estimates. This does not prove the true diagonal has that loss, or that sharper bounds on the actual quotient kernel are impossible.

For the discrete finite construction each truncated feature at the retained nodes lies between (1−e^(−Lβ)) and one times its Gaussian value for every configuration, before and after positive Haar averaging. Hence ratios on the full slice satisfy the same comparison up to exp(C|E| e^(−Lβ)), paid on the same fixed physical page if L is chosen for that mesh power. This step does not assume the nodes form a gauge orbit. Also two latent field configurations on the same gauge orbit have identical gauge-averaged feature functions (up to their normalizations); fixed but inappropriate relative gauges can assign a large artificial raw distance even though their true affinity is exactly one.

The new positive finite representation reduces the issue to a genuine quotient-normalized relative-angle comparison, not independent microscopic likelihoods or Perron positivity alone. The outstanding source-weighted gain must pay the diagonal normalizations or directly estimate the common-gauge conductance; no decay of the complete trace, inverse spectral moment or physical mass threshold is established. Internal independent review checked the conditional variance argument, geometric gauge cancellation and denominator direction.

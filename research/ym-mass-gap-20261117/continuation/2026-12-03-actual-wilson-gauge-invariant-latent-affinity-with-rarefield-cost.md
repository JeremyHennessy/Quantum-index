# Gauge-invariant latent loop separation, with its actual rare-field cost

December 3, 2026. The [fixed-relative-gauge bound](2026-12-03-actual-wilson-latent-cut-affinity-gauge-normalization.md) lost its gain on the diagonal gauge normalizations. A different method gives a genuine **normalized gauge-invariant** overlap upper bound for prescribed strongly marked latent fields. It needs neither a gauge choice for the observable nor that global diagonal estimate. The regime it proves is itself rare on true source-weighted Wilson pages, so it does not establish typical neutral mixing.

## The actual diagonal distributions

Use the Gaussian latent features q_z(U) of the positive kinetic split, with each |z_e|≤R√β for fixed R. Let f_z=Πq_z on the physical slice, and p_z(dU)=M(U)² f_z(U)² dU/||M f_z||². The desired positive matrix affinity K(z,w)/sqrt(K(z,z)K(w,w)) is precisely the Hellinger affinity ∫sqrt(dp_z dp_w); scalar feature weights cancel. For a gauge-invariant event on U, expand the two Haar averages in f_z², transform U by the first gauge, and leave the relative gauge g. The exact positive joint law representing this event is proportional to
```
exp[−β S_sp(U)+√β Σ_e (z_e+(g·z)_e)·U_e] dU dg .
```
No pointwise algebra or probability is assigned to signed source windows.

Choose m elementary transverse plaquettes whose halos are separated so their four U-links and four g-vertices have no cross-interaction after all other variables are frozen. Require the four latent radii of each marked plaquette ≥B√β, and the radii on its remaining incident links ≤R₀√β, with B large depending on R₀ and a fixed tolerance η in (0,1/4). Let h_z be the real part of the ordered loop of unit directions z_e/|z_e|, with correct orientations.

Given the frozen exterior of a marked plaquette, all variable spatial action terms and external gauge field terms have oscillation ≤C(R₀+1)β. The largest possible internal contribution of the two fields is 2√β Σ_(e in p)|z_e|. On the event |Re U_p−h_z|>η, at least one U_e differs from its unit target by a fixed multiple of η by product triangle; its first field incurs a loss ≥c B β η² by the exact dot-to-chord identity. The second field cannot exceed its own maximum. In the normalization, restrict each of the four U_e to a radius c/√β cap about its target and each of the four local g vertices to such a cap about identity. Those eight three-dimensional caps cost at most the reciprocal of c β^(-12). The internal loss there is at most C R since the two field losses are quadratic in chord distance. Therefore for B large enough and sufficiently large β (fixed R≥B),
```
Pr_(p_z extended)(|Re U_p−h_z|>η | exterior) ≤ e^(−cβ).
```
The bound is uniform in the actual exterior values after conditioning. The stated separation permits conditional product across the marked plaquettes; no statistical independence of the frozen exterior is assumed.

## Quotient-normalized affinity at large loop contrast

Suppose the two prescribed latents z,w both obey that dominance geometry and |h_z−h_w|>3η on every selected plaquette. Test whether at least half the U loops are within η of h_z. Under p_z its complement costs ≤2^m e^(−cβm/2); under p_w the test itself costs the same, since each success is a w-error. The test uses only gauge-invariant loop traces. Splitting the Hellinger integral over the test and its complement and using Cauchy–Schwarz gives
```
K(z,w)/sqrt[K(z,z)K(w,w)] ≤ 2 e^(−c'βm).
```
No factor of exp(C|V|logβ) is spent. For discrete positive nodes the truncated feature differs uniformly from the continuous Gaussian feature by exp(±C k_slice e^(−Lβ)), with k_slice the number of spatial links, and positivity transfers this comparison through Gauss averaging and in each normalization. Thus the bound retains its meaning in the finite latent representation on the ordered fixed-physical pages.

## The dominating fields are actually rare on the signed Wilson page

Before integrating gauges, the genuine Gaussian latent between two actual endpoint links has law N(√β(U+V),I₄) conditional on the fixed endpoints and temporal gauge frame. Its mean norm is ≤2√β. At a specified collection of k links the joint conditional probability of radii ≥B√β, B>2, is at most exp(−c_B β k) for sufficiently large β, by independent Gaussian half-steps followed by averaging. On the discrete representation this can be proved without assuming quadrature tail accuracy: choose radial cubature separately on the low and the high intervals cut at B√β, tagging each node by its interval, and retain the same exact integrated kernel. The marked high-event Gram now integrates the truncated squared features exactly on that high interval, and is bounded pointwise by the true continuous high-event Gram. This merely doubles the radial node bound. The genuine original blank-step kernel therefore pays exp(−c_B β k) relative to T (and the even normalized S_N bound follows by the cyclic positive comparison). Complete signed source windows can keep their original budgets and allocate this one genuine marked step separately. At least four high radii per designated mark were required here.

Thus local concentration can circumvent the relative gauge normalization in this explicitly restricted regime, but the proof does not apply to ordinary thermal latent radii or source-weighted typical contrasts. The quantitative rare-field cost shows why this result does not advance the surviving typical neutral dynamics or the missing inverse spectral moment. A viable next mechanism needs concentration or interference control at ordinary radii, not an increase of the artificial local field. Internal independent review checked the gauge-invariant change of variables, conditional cap normalization and Hellinger split. No mass gap or novelty claim.

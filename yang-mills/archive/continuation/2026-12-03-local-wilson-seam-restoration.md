# Volume-independent weak seam restoration in the compact Wilson transfer

December 3, 2026. This replaces the previous global-oscillation requirement with a genuinely local restoration window. It proves a physical-period vacuum-normalized heat bound for the **actual restored compact transfer** in that window, not just an analogue in the Gaussian model. It still does not reach full-strength seams.

## Statement and scope

Use the [growing-box spatial partition](2026-12-03-wilson-vanishing-density-magnetic-seams.md) with box widths b through 2b−1, all original temporal faces, and the full compact Wilson spatial weight at coupling β inside each box. Let J be the maximum number of restored plaquettes incident to any factor: either an internal-link box, or a single crossing link. Thus J≤C b², since an internal edge in a restored plaquette is on a box boundary layer; single crossing links have bounded incidence. Each restored plaquette touches at most four factors. Write g for their largest absolute spatial coupling (for Wilson restoration, strengths in [0,g]). There are B spatial factors. Use the verified fixed-box spectral estimates for β≥β_b, increasing β_b if needed. There are absolute constants such that the following holds, taking time lengths in transfer steps:
```
m = ceil(C b³ (1+β)²),     g J m ≤ c,
Z_phys(2r) ≤ exp(C B² m exp[C β b³ − r/m])  for r sufficiently large,
```
where the threshold on r just makes the displayed error small; odd periods follow by PSD monotonicity. The proof pays the actual restored Perron normalization, not the product vacuum energy subtracted from a changed transfer. The sufficient strength g is of order 1/[b⁵(1+β)²], or relative strength g/β of order 1/[β b⁵(1+β)²], **without the earlier inverse-volume factor**. The order is a sufficient lower guarantee on the proven range, not an estimate of the best possible compact threshold.

## Baseline mixing in one factor, uniformly over its endpoint values

Work before Gauss projection. Its inclusion later is exact. Denote a reference normalized box or free-link transfer by A_i, its real positive unit Perron vector by ψ_i, and let δ≥c₀/(1+β) be the common reference spectral separation in normalized ratio. This is the preceding compact block result: fixed-shape invariant gap combined with the charged-vertex orbit estimate. Within one box the supremum-to-infimum ratio of its original kernel is at most exp(C β b³) because each actual Wilson temporal or spatial face has bounded plaquette action. Probability Haar and `Λ_i ψ_i(x)=∫T_i(x,y)ψ_i(y)dy` give a pointwise ψ_i ratio at most the same kernel ratio, with a positive lower bound after L² normalization. Thus the norm of A_i(x,·)/ψ_i(x) is at most exp(C β b³). Inserting two endpoint steps around the (R-2) complementary steps yields
```
sup_(x,y) | A_i^R(x,y)/(ψ_i(x)ψ_i(y)) − 1 |
 ≤ exp(C β b³) (1−δ)^(R−2).
```
This is small uniformly, say ε, once R≥C₁ b³(1+β)² with a sufficiently large constant. The bound involves only a box, never a positive lower bound on the full spatial Perron density.

In a reference one-factor bridge update of ℓ steps of free variables, change only its left external endpoint. If ℓ≥R, the suffix from the Rth variable onward has likelihood change proportional to the ratio of the two R-step kernels arriving at that variable; their common Perron factor cancels at normalization by the preceding estimate. Thus the suffix can be coupled except with probability Cε. The first R variables cost at most R discrepancies. A changed right endpoint is symmetric, and a shorter interval costs at most R directly. In the actual cylinder, the conditional update is the reference bridge tilted by its incident seam weights on the interval. Their total log oscillation is ≤2gJℓ, so maximal coupling changes the total variation by ≤C gJm for ℓ≤m in the stated regime. By the triangle inequality, differing one temporal endpoint costs at most R+C mε+C gJm² expected discrepancies. This uses fixed arbitrary exterior values throughout; it does not assert that typical Wilson fields are uniformly small.

## Block comparison in full restored spacetime

Fix a finite time cylinder with arbitrary complete spatial slices at its left and right endpoints. Its exact path law is the product of reference tile temporal kernels times exp(−Σ seam coupling × plaquette price) on each interior slice. Magnetic half factors at the fixed boundary do not affect this conditional law. It is also the true bridge law of the restored transfer T_s=M_s T_0 M_s. This holds entirely before vertex projection.

Run the auxiliary heat-bath update that resamples a single spatial factor on each length-m time interval, at rate one per interval start. Intersect each shifted interval with free times in its connected free interval, retaining multiplicity by original start. Every free time is covered by exactly m starts in its own factor, and is the external adjacent endpoint of at most two starts. This convention still works if some chosen factors are held fixed at an interior time: split that factor's free times at its pins and use all starts in each component.

For two configurations differing at only one free coordinate (j,t), use the weighted Hamming cost w_t=exp(−|t−r|/m) at a target time r. The m updates including that coordinate and in its own factor erase the difference exactly. At most two updates in that same factor instead see it only at a temporal endpoint; their expected births were bounded above. For any distinct factor i, only intervals containing t can see this discrepancy, and only in k_ij seam terms at time t. The conditional total variation is at most C g k_ij, by the oscillation of those terms alone. There are at most m such intervals, each risking at most m discrepancies, and Σ_i k_ij≤3J. All new discrepancies are within m time steps of the original, so their weights cost at most a fixed multiplier. Thus the total positive drift from competitors is at most
```
C [ R + m ε + gJm² ] w_t.
```
Choose m a sufficiently large fixed multiple of R, choose the uniform ε sufficiently small in the reference smoothing bound, and impose gJm≤c. This makes the total drift no more than −(m/2)w_t after erasure. Telescoping via a path changing one free coordinate at a time and gluing the update couplings gives the same drift inequality for any pair with identical pinned values. This is the one-discrepancy [path-coupling](https://doi.org/10.1109/SFCS.1997.646111) argument; maximal couplings are available from the positive finite-cylinder densities. No reversible evolution in this auxiliary update time is identified with the physical Hamiltonian.

Now change the two outer boundary slices. This adds forcing from at most 2 B m update starts, each capable of creating cost at most m exp(−(r−m)/m) near those boundaries when the cylinder endpoints are 0 and 2r. There is no additional forcing from a common interior pin. Run the paired heat-bath dynamics with each correct finite-cylinder law as its stationary marginal. The contracting drift plus this forcing bounds the coupled weighted disagreement at large auxiliary time by C B m exp(−r/m). This follows by integrating the differential inequality; no convergence of an arbitrary initial law or selection of a limiting coupling is needed. The estimate applies uniformly under **any common subset of pinned midpoint factor coordinates**, with arbitrarily specified pin values, since all finite-cylinder densities are positive and continuous. In particular it bounds the chance of disagreement of any collection of coordinates lying at times r,r±1 up to a constant weight factor.

## Relative midpoint bridge densities pay the vacuum-normalized heat trace

The single-coordinate conditional density of a free (i,r) given all other variables is normalized against probability Haar. It is the product of the neighboring time factors T_i(xprev,z), T_i(z,xnext) and incident seam weights at this time. It depends only on neighbors at r,r±1. Its density lies in [e^(−Cβ b³),e^(Cβ b³)] uniformly in z, by the single-factor kernel ratio and gJm≤c. Comparing the expectations of this conditional density under the preceding two bridge couplings gives pointwise absolute error at most C exp(Cβ b³) B m exp(−r/m); when the neighbors agree the density is identical. Dividing by the uniform lower bound, changing constants, and using the logarithm on a small interval gives relative log error of the same form. This applies even after conditioning on any already exposed midpoint factor values, by common pinning. Multiplying the B conditional densities in a fixed order gives
```
| log [ρ_(xy)(z)/ρ_(x'y')(z)] | ≤ ε_r,
ε_r=C B² m exp(C β b³ − r/m).
```
Here ρ is the density of the **whole** midpoint spatial slice of a restored time bridge with endpoints x,y. This step uses the one-factor minimum density, not a minimum density on the whole slice; the price for multiplying factors is polynomial in B.

Let A_s=T_s/Λ_s with its real positive normalized Perron function ψ_s on the full spatial link space. The restored stationary ground-state Markov law is the Doob transform with one-step transition A_s(x,y)ψ_s(y)/ψ_s(x) against Haar and stationary density ψ_s². Its conditional path law given endpoints is precisely the restored Wilson bridge. The midpoint marginal ψ_s² is thus a mixture of ρ_(xy), so all ρ_(xy) compare to it within exp(±ε_r). For coincident endpoints x,x, symmetry gives ρ_(xx)(z)=A_s^r(x,z)²/A_s^(2r)(x,x). The lower bound exp(−ε_r) ψ_s(z)², square root and integration against ψ_s give
```
ψ_s(x) ≥ exp(−ε_r/2) sqrt(A_s^(2r)(x,x)),
Tr A_s^(2r) ≤ exp(ε_r).
```
The trace identity can equally be obtained by integrating the squared Hilbert–Schmidt kernel of A_s^r. This proves the actual normalized trace after weak restoration. It also implies a normalized nonvacuum eigenvalue upper bound e^(−1/(2m)) by taking r→∞ at each fixed regulator. Strict positive gauge-covariant transfer gives the same top after the true global Gauss projection and only decreases its heat trace. No local charged-sector conclusion is substituted for neutral propagation.

## Physical scale and limits

With β logarithmic, B≤C V and fixed physical r a>0, for fixed b the trace error tends to zero superpolynomially. A sufficiently slow diagonal b(a)→∞ again works, requiring β≥β_b and a m [β b³+log(B+m)+1]→0; for each fixed b these conditions hold on the fine tail. Thus the restored model, with a nonzero local seam strength across the entire spatial lattice, has vanishing excited heat weight at each fixed physical period. Its ground-relative physical excitation lower bound diverges when a m→0. This is stronger than the global minimum/maximum comparison but still a weak-seam **modified** action. The hypothesis gJm≤c is not remotely verified at g=β. The two-scale strong-coupling assembly, the missing stress-trace moment and the full neutral Wilson propagation at isotropic coupling are not established.

Two independent internal checks covered the one-coordinate/truncation drift and the separate conditional-density-to-trace argument. The [33,635 interval, pinning and finite midpoint checks](verify-local-wilson-seam-restoration.mjs) exercise those bookkeeping layers; they are not numerical evidence about the interacting continuum.

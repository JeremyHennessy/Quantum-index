# Many coherent Wilson orbit innovations cost only the true low-band energy

2026-12-02 UTC. This sharpens the [actual dense two-slice physical-band bound](2026-12-02-actual-low-band-dense-coherent-innovation.md). Its exponential cap-size loss is removed. The estimate simultaneously controls arbitrary dependence on many coherently rotated groups, without multiplying the physical-energy term by the group count. It concerns the original finite-regulator stationary physical band and the specified path disintegration, not the full surviving trace.

## A uniform fixed-angle cap comparison for arbitrary L² functions

Use the actual two-rotor law on its good exterior, with Φ=S·x+B·y+xᵀAy, |S|,|B|≥4m, ||A||≤m. Its unique global maximizer and exact quadratic chord loss were proved in the preceding note. Center fixed Euclidean tangent balls of radius r=1/10 at the two maximizers, with the positive chart x=(sqrt(1−|z|²),z) (and the analogous y chart). Their failure probability is ≤C exp(−cβm) uniformly in the exterior. The domains are fixed when one variable is held at a value in its cap.

For any y in that cap the longitudinal coefficient of the x field is at least (3−2r)m; the same holds for y at fixed x. Consequently the diagonal blocks of the negative log-density Hessian on the product balls are each at least c_d βm with c_d>5/2 at sufficiently large βm, after the O(1) Haar log-Jacobian. The two-group mixed block norm is at most βm/(1−r²), so the whole Hessian is ≥c βm. The restricted x conditional and the joint law thus both have Poincaré constants C/(βm) by [Brascamp–Lieb](https://doi.org/10.1016/0022-1236(76)90004-5) on these convex Euclidean domains.

For an arbitrary L² function f(x) on the cap, put g(y)=E_cap[f(x)|y]. Differentiating in a unit y-coordinate direction w gives its covariance with the x-dependent score β xᵀA (D y)w. The score as a function of x has Lipschitz norm ≤Cβm. Its conditional variance is therefore ≤Cβm by the conditional Poincaré inequality. Cauchy–Schwarz and taking the supremum over unit w give
```
|∇g(y)|² ≤ C βm Var_cap(f|y).
```
This extends from smooth bounded f by density; at each regulator the positive conditional densities on compact balls justify differentiation there. Apply the **joint** Poincaré inequality to the function of y alone:
```
Var_cap(g) ≤ C E_cap Var_cap(f|y).
```
Total variance gives Var_cap(f) ≤ (1+C) E_cap Var_cap(f|y) with a fixed constant. Equivalently the capped channel from mean-zero functions of x to functions of y has L² norm at most ρ<1, uniformly at weak coupling. Unlike a small-cap log cross-ratio, this bound does not spend a power of the physical cutoff or require a Lipschitz bound on the state.

## Actual simultaneous groups and true low-band norm

Partition the chosen live spatial links into k groups with sizes m_j≥m, the same grouping at both central slices. Require the **entire** active edge family to be spaced so no spatial face contains two (not just independence within each group). Freeze the same inactive/raw temporal data, both outside endpoint slices, and the relative records of each group. Then each temporal shared face is within one group's two rotors; the conditional true Wilson law is an exact product of k pairs. The good exterior event requires both strong unary fields in every group. On it, intersecting all fixed caps still gives a product of the above capped pairs. The conditional expectation of any function of the k x coordinates to their k y coordinates has norm at most ρ on mean-zero functions: decompose the tensor product into constant and mean-zero factors and use at least one nonconstant factor in each nonconstant summand. Thus the variance comparison constant does not grow with k, even for nonproduct wavefunctions.

Use the actual stationary Wilson ground transform and the original band Π_u as in the preceding note. Restore the full path by the same two-copy variance method. On the good exterior, the union of cap failures has conditional probability ≤C Σ_j exp(−cβm_j); the weight f(U_0)² is moved once to the H-measurable first endpoint with error O(u). The union of bad exteriors is dominated by the union of the actual forced-action events in the three-step slab. Its positive kernel operator norm is at most C Σ_j exp(−cβm_j) by the true short-slab bound. Apply the mixed endpoint weight inequality to this **one union** and then move to U_0. The energy costs are O(u), not k u. Combining gives the sharpened original statement
```
|| f(U_0)−E[f(U_0)|H] ||²_(path)
 ≤ C [u+ Σ_j exp(−cβm_j)] ||ψ||²,     ψ∈Π_u.
```
Every geometry and true conditional measure in the statement belongs to the original isotropic Wilson law. No unweighted-to-weighted rare claim was used without endpoint transfer payment.

At u=a E_phys this is O(a E_phys) in squared norm plus the explicit rare budget. For instance on a fixed physical 3D cut one can group order a^(-3) spaced live slots into groups of size order log(1/a), so k is polynomial and the rare sum is smaller than any power at the logarithmic β clock. The same duality as before bounds the true low-band physical weight of any paid L² source centered on this H. It does not make the original full stress trace a centered innovation, compare stationary and all-thermal source weights, or bound the distribution of the retained relative and exterior means. A massless model can also exhibit stiff conditional modes with cheap local innovations. No missing inverse moment or gap has been proved.

Independent internal review verified both the fixed-cap Poincaré comparison and exact tensorization of one true conditional law. [49,125 finite checks](2026-12-02-verify-many-orbit-energy-comparison.mjs) are finite estimates, not a physical decay simulation.

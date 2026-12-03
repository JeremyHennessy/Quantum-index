# Wilson center parity doubles the connected plaquette expansion range

Track A. The [connected factorial expansion](2026-12-03-connected-wilson-gevrey-and-bare-source.md) knows more than generic connectedness: for distinct anchor faces p,q, every Taylor coefficient of the transported grade-four band starts at spatial magnetic degree at least 2d∞(p,q)+2. In the existing small spatial ℓ¹ domain this gives a true exponential offdiagonal bound with the same exponent. It does not give an estimate at uniform nonzero coupling in growing volume.

## Exact symmetry and cross-section count

Work on the same cubic periods at least five, bare fundamental face vectors v_p, and true vacuum-normalized grade-four band in the joint radial Kato basis. Assign arbitrary independent center flips η_e∈{±1} to spatial links. The associated real unitary commutes with Gauss and the temporal Wilson convolution, and conjugates the spatial multiplier by s_j→χ_η(j)s_j, where χ_η(j)=∏_(e∈∂j)η_e. It sends v_p to χ_η(p)v_p. Vacuum normalization and the entire radial Kato transport are equivariant by their spectral/ODE definitions. For the coefficient with spatial multi-index α between p and q, varying each independent η_e therefore forces
```
∂[p + q + Σ_(j:α_j odd) j] = 0  (mod 2)
```
if the coefficient is nonzero. This is an exact selection rule for the effective transfer, not a positivity claim about signed expressions. It remains true after taking temporal Taylor coefficients.

The support is also link-connected after including both anchors by the preceding result. In one coordinate direction, let d be the minimum circular lattice distance between the two projected anchor vertex sets. A link-overlap path joining them has a connected projected union, so it crosses at least d unit slabs not traversed by an anchor face (choose a simple segment between the two anchor projections; a longer wrap only costs more). In each such slab some spatial coupling face spans it. Among spanning faces with odd multiplicity the mod-two boundary condition at each normal link implies an even-degree transverse edge set on the cut. If this set is nonempty it contains at least four faces, since there are no smaller cycles on the transverse torus. If it is empty, at least one spanning face has even positive multiplicity and hence at least two. Distinct slabs count disjoint spatial magnetic degrees. If any counted slab has an odd span, the total is at least 2d+2. Otherwise there are at least two odd marks elsewhere: zero or one odd mark would leave a nonempty mod-two cycle on at most three distinct faces after adding distinct p,q. That is impossible since each other face shares at most one of a specified face's four edges. Taking the maximum d over coordinate directions proves the bound (also valid for d=0 when p≠q).

## Actual resummation only in the small total-coupling domain

Put G=H_eff/ρ as in the previous note. For a fixed profile with |b| and Σ|s_j| within their uniform analytic domains, shrink both enough that G(τb,τs) is bounded on a disk |τ|≤R with R>1. The offdiagonal entry vanishes to order m=2d∞+2 at τ=0. Factoring τ^m and using the maximum modulus and Cauchy inequalities gives
```
|G(b,s)_(pq)| ≤ C R^(−m),
|∂_τ G(τb,τs)_(pq)|_(τ=1) ≤ C [m+(R−1)^−1] R^(−m).
```
These are genuine volume-independent decay bounds on the transported finite-regulator band and its radial derivative for the stated total-coupling restriction. The compressed actual radial bare-action derivative, modulo the diagonal spectral normalization terms, is ρ times this derivative by horizontality. Along the formal uniform isotropic ray differentiation lowers the first permitted power by one after extracting ρ. None of these statements identify the local physical scalar or control a nonzero uniform spatial coupling as volume grows: there Σ|s_j| grows with volume, so the certified R does not remain above one.

## Why even this geometry does not imply convergence

A connected-chain countermodel can pass the exact parity rule. Put one formal offdiagonal term between two distinct anchor faces with a linked ribbon of d interior bridging faces: use the monomial s_p s_q ∏_(bridge j) s_j² and coefficient (2d+2)!/2^d. Odd support is exactly p,q, so the boundary rule holds, and the chain has the distance-minimal degree. Its absolute value is bounded by (Σ|s_j|)^(2d+2) because its coefficient is precisely a multinomial coefficient. Choose at most a bounded number of symmetric chain connections per row and degree, truncate at finite volume, and the matrix is uniformly bounded and analytic in a small ℓ¹ ball by the row/column bounds. Yet the associated isotropic coefficient can be factorial up to exponential constants even at the maximal permitted separation for that degree. This refutes only the inference from joint analyticity, connectedness and parity; it is not Wilson series divergence.

Independent internal review checked the parity equivariance, periodic projection geometry and private-edge count. Next useful target is an exponential coefficient bound from actual amplitude/resolvent cancellations, or a distinct source-weighted argument at full coupling; no D1 inverse moment or common mass-gap conclusion.

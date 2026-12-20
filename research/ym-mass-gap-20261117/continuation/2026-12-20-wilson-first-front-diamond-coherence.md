# Two weak Wilson front routes can carry one coherent tangent current

Track A C/D1 · base `49e92dbc9a3eae328367fe5c9fed739795b6f75a`. The [previous weak-angle estimate](2026-12-20-wilson-weak-angle-first-front.md) damps a single axial Hessian chain, but does not justify treating different paths as independent contributions. For the first nonunique two-route front, the actual Wilson ground-state law forces the two transfers to be **close to each other** at weak coupling, rather than supplying a local sign cancellation. A local swap formula quantifies this even when the routes share arbitrarily long stems. No spectral conclusion follows.

## 1. Exact two-route geometry and comparison of mixed Hessians

Use the ordered-time Hamiltonian H=−aΣΔ+κΣ_p W_p, W_p=1−Re(q_p), unit quaternions, on a periodic cubic lattice large enough to exclude wrapping of the compared shortest routes. This is the usual [Hamiltonian lattice formulation](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) in the current convention. In one xy layer look at z-links based at (x,y,0). A horizontal nearest-neighbor step between those links uses their opposite edges in the corresponding vertical plaquette. For (0,0,0) to (i,j,0), i,j≥0, the shortest routes consist precisely of monotone steps in x and y. For actual source supports take the xz plaquette extending one x-step behind the initial z-link and the xz plaquette extending one x-step ahead of the final z-link. The height h(e)=min_{sites of e}(x+y) increases by at most one along a plaquette adjacency in the nonwrapping lift. An admissible shortest route must advance at every step. Its starting source link is the first z-link, the only source link at height zero. From a z-link an advancing step cannot enter an x/y edge: its shared vertical plaquette's horizontal edges have height no larger than the departing z-link. Thus only opposite z-links at height plus one occur, ending on the designated last z-link. At (i,j)=(1,1) there are exactly two paths. Their derivative terms have the same prefactor in the [signed shortest force formula](2026-12-20-wilson-signed-shortest-force-front.md).

Let bottom horizontal link a₀ carry the frame from the next vertex to the current vertex, top link b₀, and the two z-links u,v. Write q=a₀ v b₀⁻¹u⁻¹=s+z, and W(q)=1−s. Remove the common minus sign from the mixed Hessian (all shortest paths have the same length). The earlier formula becomes

    −T = (sI+[z]×) Ad_(q⁻¹ a₀) = (sI−[z]×) Ad_(a₀).

The second equality follows by acting on the axis z, and on its perpendicular plane where Ad_(q⁻¹) is rotation by −2 arg(q). At central q it holds by continuity. Denote the sign-removed map by B_e. It has norm≤1 and

    ||B_e−Ad_(a₀)||² ≤ 2 W(q),   |B_e x|² ≥ |x|²(1−2W(q)).

The first formula follows from the exact normal matrix on the axis and its perpendicular plane. The second follows from the deficit |z·Ad_(a₀)x|²≤2W(q)|x|². None of these steps requires a chosen gauge.

## 2. A swap estimate on the original five plaquettes

Let P and Q be the two length-two transfer products around an elementary xy diamond, based on four actual vertical faces. Substituting the bottom adjoint links in their products costs at most Σ_{vertical faces} √(2W_p) in operator norm, by telescoping through contractions. The resulting two transports differ by the adjoint of the bottom xy plaquette, conjugated by an orthogonal matrix. The difference has norm at most 2√(2 W_bottom) (either use the exact adjoint rotation angle or telescope quaternion conjugation). Thus

    ||P−Q||² ≤ 16 Σ_{five faces} W_p.

This is a local finite identity plus a norm inequality, not a surface area or flux independence assumption. For shared incoming/outgoing chains L,R and a possibly field-dependent common endpoint tangent v, retain the weights:

    |L P R v−L Q R v|² ≤16 ||L||² |Rv|² Σ_{five faces} W_p.      (1)

In particular a long shared stem does not multiply the **absolute** error debit by its length. For any common conditioning Π (conditional expectation in the same tangent coordinates), Jensen bounds the L² square of the difference of conditioned route vectors by the same right side averaged in the law. In either unconditional or conditional comparison the real cross term is one half of the sum of the two squared norms minus one half of the squared contrast. Neither individual conditioned norm may be replaced by an unconditioned norm; the bound is not a lower bound on the full original reflected exterior-mean Gram.

## 3. Rigorous weak-coupling rate in the actual finite-torus vacuum

Along a=1/(2κ), κ≥1, the true vacuum satisfies EΩ W_p ≤ C/κ uniformly on such tori. Proof: take a smooth normalized one-link wavefunction supported in a geodesic ball of radius r=1/(4√κ) about identity, and its product over links. The one-link Dirichlet cost is O(r⁻²) by a fixed rescaled bump in the SU(2) geodesic chart; the compact Haar Jacobian and metric are comparable uniformly in these charts. Thus each kinetic contribution in energy is O(a/r²)=O(1). Within the trial support the plaquette angle is at most 4r by the bi-invariant triangle inequality, so each magnetic contribution κ W_p is O(κr²)=O(1). The total energy is O(number of sites). This trial need not be gauge invariant: the unconstrained ground is unique and strictly positive by elliptic compact Feynman–Kac, so it is invariant under gauge transformations and translations and is the physical vacuum. Its positive kinetic and magnetic terms imply Σ_p EΩ W_p ≤ C(number of sites)/κ. For each orientation there are exactly that many translates and defects are nonnegative, yielding the claimed individual bound without requiring rotation symmetry of the box.

It follows that in the actual vacuum, for general |v|≤M and shared stems, (1) costs at most CM²/κ in absolute L² squared norm; the source-weighted version (1) remains available when this precision is insufficient. For the first two-step front with no stems and any |v|=1, the norm-loss identity gives |Pv|²≥1−2Σ_{p in route P} W_p, and likewise for Q. Consequently

    EΩ[(Pv)·(Qv)] ≥ 1 − 9 EΩ[Σ_{five faces} W_p] = 1−O(κ⁻¹).
    EΩ|Pv+Qv|² ≥ 4−20 EΩ[Σ_{five faces} W_p].

For the second bound use 2(|Pv|²+|Qv|²)−|(P−Q)v|² directly. An example of a unit tangent diagnostic that transforms covariantly is the unit vector along the final endpoint plaquette gradient wherever nonzero (the zero set is Haar-null). It is not the original stress normalization. For unaltered smooth endpoint gradients, apply the pointwise (1) with those gradients and, if contracting against the other endpoint, include that endpoint's gradient as well. There is **no lower relative rate** if the route norms or their projections are themselves as small as the error. In particular this is not an assertion about the sign of the actual two-ended stress coefficient. No two routes may nevertheless be assumed statistically independent to remove the cross term.

## Status and decisive pivot

For the first nonunique front, a local weak angular mechanism does not produce an additional cancellation: the cross term of the unit tangent diagnostic approaches one, comparable to each diagonal, under the actual interacting law. A flat curvature-free linearization also makes the two transports equal, so this coherence is compatible with transverse Maxwell and cannot establish mass generation. A fixed local swap controls an absolute contrast, not physical stochastic normalization; a typical macroscopic pair can enclose a growing surface, and hidden neutral spectral weight is untouched. The unchanged signed spectral sum, inverse-5/2, common gap and existence remain open. Stop treating generic path multiplicity or local angular noise as sufficient. Next Track A test a connected original source estimate coupling signed magnetic/electric contributions in positive frequency rather than refining fixed-jet geometry alone.

[Replay](verify-wilson-first-front-diamond-coherence-2026-12-20.mjs): 129,072 internal quaternion and link-graph checks, with noncommuting, near-flat and exactly flat controls. Numerical checks test algebra/finite geometry, not vacuum sampling. The uniform vacuum inequality is analytic.

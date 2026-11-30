# Exact one-link feasibility, including a no-action-increase test

November 30, 2026. This extends [the certified noncentral local repair](CERTIFIED-NONCENTRAL-LOCAL-REPAIR-20261130.md). It distinguishes true one-link obstructions from a merely conservative sufficient test. Same Wilson six inverse staples q_i on the quaternion unit sphere, input u, and target radius 0<r<π/2.

For points a_i in R^4, let v be the unique closest point to the origin in their convex hull. If v≠0 then
```
max_(||h||=1) min_i <h,a_i> = ||v||.
```
The upper bound follows by expressing v as a convex combination and applying Cauchy–Schwarz. For the reverse inequality, the directional derivative of squared distance from v toward each a_i is nonnegative, so <v,a_i>≥||v||² for every i. Choose h=v/||v||. If v=0, no h has strictly positive inner products with all the a_i, since a convex combination of those inner products would be zero. These facts prove the following tests without a chart or a numerical tolerance assumption for the exact mathematical claims.

* **Angle constraint alone.** There is a replacement that brings every incident plaquette to angle at most r exactly when dist(0,conv{q_i})≥cos r. The optimizer gives the smallest possible maximum angle when this distance is positive. For r<π/2 the case v=0 is an automatic rejection.
* **Angle constraint and no action increase together.** Put w=(1/6)Σ q_i and t=<u,w>. For t≤0 any angle-feasible replacement automatically lowers action (its pairing with w is at least cos r>0). For t>0, include the extra point w/t in the list {q_i/cos r}. Both requirements are feasible exactly when the distance from the origin to this augmented convex hull is at least 1. Normalize its closest point to obtain a witness. This construction is gauge covariant because endpoint gauge transformations act as the same orthogonal map on every a_i, preserving inner products and convex projection.

The pairwise diameter ≤r condition remains a cheap sufficient test but fails to be necessary. The statement about a pair of staples more than 2r apart is a genuine obstruction, yet shorter pairwise distances alone should not be used in lieu of the feasibility test.

**Nontrivial fixtures at r=0.3 radians.** Take staples in one great circle, five at +r and one at −r. The pairwise diameter is 2r, so the old sufficient test rejects. The angularly feasible replacement is exactly the circle midpoint I, by equality in the angle triangle inequality, and its average staple pairing is cos r. From input −0.2 radians this strictly lowers action, so the augmented test accepts. From input +0.2 radians the midpoint strictly raises action, so the augmented test rejects, even though the angle-only test accepts. These comparisons follow from the exact pairings (5 cos(θ−r)+cos(θ+r))/6; checked numerically as a redundant sign test. This is arithmetic evidence for the local staple geometry, not a Wilson sample or a claim of prevalence.

Run the augmented feasibility criterion only on the same rare triggers and same noninteracting class to inherit the proven sparse sensitivity upper bound. The earlier high-probability lower count persists: its sufficient-case optimizer was feasible for both constraints, which this exact criterion never rejects. This strengthens coverage without proving that genuinely incompatible boundaries are rare compared with all rough sites. No continuum, effective-action, or mass-gap claim.

## A realizable obstruction missed by pairwise necessary tests

Take four regular tetrahedron unit vectors n_i in R^3, with n_i·n_j=−1/3 when i≠j and sum n_i=0. Let q_i=(cos a,sin a n_i) in quaternion coordinates, with a=0.33 and r=0.30 radians; repeat any two targets to get six staples. Their angular diameter is arccos(1−(4/3)sin²a), approximately 0.536 radians, strictly below 2r. Nevertheless the nearest point in the convex hull is (cos a,0), because every point lies in that affine hyperplane and the centroid attains its distance. Thus the optimum maximum incident plaquette angle is exactly a>r: each pair is individually compatible, but all six are not.

This local staple geometry occurs on an actual four-dimensional lattice, not just an unconstrained point cloud. For the target link at the origin along direction μ, each of the six adjacent plaquettes includes one opposing parallel μ-link at a distinct base point ±e_ν, ν≠μ. Set all transverse links to I and choose those six parallel link values (or their inverses, depending on oriented convention) to implement the desired targets. This requires no shared edge assignments. Thus the warning about inconsistent boundaries applies even at modest angles and cannot be eliminated by testing only the largest pair distance. It gives no incidence estimate under Wilson and no obstruction to a multi-link repair.

## Sharp action floor of angle-incompatible exteriors

Let d_*=dist(0,conv{q_i})<1. Express the nearest point v using nonnegative weights λ_i summing to one. Every positively weighted q_i lies in the supporting hyperplane: if d_*>0, then <v,q_i>=d_*² because all pairings are ≥d_*² and their weighted mean is exactly d_*². After subtracting v, the vectors with positive weight all have equal nonzero length sqrt(1−d_*²) and weighted sum zero. This is also true when v=0. The triangle inequality on the balancing sum gives λ_i≤1/2 for every i. Therefore for every proposed link h,
```
sum_i (1−<h,q_i>) ≥ 2 sum_i λ_i (1−<h,q_i>)
                   = 2(1−<h,v>) ≥ 2(1−d_*).
```
This improves the one-witness action floor without assuming independent plaquettes. In particular an angle-incompatible boundary at target r forces local action strictly greater than 2(1−cos r), no matter which link is used. The coefficient 2 is sharp: take two opposite offsets ±a on a great circle about I and the four other targets equal to I, for 0<a<π/2. The nearest hull point is cos(a) I, attained by the midpoint of the extremes and minimal by the separating plane. With h=I the action equals 2(1−cos a). Taking a down to r proves sharpness among incompatible boundaries. The bound does not by itself give a sharp Wilson rarity rate: it is a local action floor, not an equality between local energy and unconditional probability.

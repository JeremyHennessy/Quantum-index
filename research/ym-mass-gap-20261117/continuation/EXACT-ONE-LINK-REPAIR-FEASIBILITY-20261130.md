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

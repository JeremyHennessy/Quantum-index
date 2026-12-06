# One Plücker pencil does not improve the leading-opening volume, but finite cancellations are substantial

December 6, 2026 UTC · Track B · base `f5b8df9ed5386424a8a7c9f90a09589fe786cfb5`. The [exact individual-product volume](MIXED-LEADING-EXACT-VOLUME-2026-12-06.md) gave the full 25-cut survivor ceiling 101/128 at the inclusive quarter cutoff. This batch tests the first natural nonmonomial addition: two high bracket powers linked by one Plücker relation, with an arbitrary common bracket factor. Its entire leading-opening family contributes at most O(n²) openings beyond the old certificate, so it **cannot improve that leading volume**. Independently, exact finite counts show that genuine rank contributions from linear combinations are much larger than an isolated correction at those tested grades. The obstruction is to this particular pencil, not to improving the true rank bound.

## 1. Complete leading openings of one two-power pencil

For a<b<c<d write
```text
G=[ad][bc],  H=[ab][cd],  G′=[ac][bd]=G+H.
```
Let K=floor(n/4), k=ceil(n−K/2), and choose ℓ≥0 with d₀=k+ℓ≤n. Both G and G′ have degree one at each of the four vertices. The space
```text
G^k Sym^ℓ(G,H) + (G′)^k Sym^ℓ(G,H)
```
can be multiplied by any one bracket monomial W with degrees n−d₀ at the four vertices and n at the two others. Each summand is in a tested pair soft space: the first has at least k copies of [ad], the second at least k copies of [ac]. Internal brackets on that pair leave at most 2n−2k≤K crossing degrees. In either summand using the other reserved pair of G or G′ gives the same conclusion.

The monomials (G^{d_0-j}H^j) have distinct leading openings: G opens at a,b, H at a,c, and increasing j decreases the earlier X_b exponent. Dehomogenize by G, so the ordered leading term is the first nonzero t^j for t=H/G, and the pencil becomes A(t)+(1+t)^k B(t), deg A,deg B≤ℓ. Its evaluation on the first 2ℓ+2 Taylor coefficients at zero is injective. If those coefficients vanish, taking ℓ+1 derivatives kills A and leaves (1+t)^(k−ℓ−1) C(t) with deg C≤ℓ. Since the factor at zero is one, C has a zero of order at least ℓ+1 and is zero. Therefore (1+t)^k B has degree at most ℓ; as k>ℓ this makes B=0 and then A=0. Dimension gives bijectivity of the jet map. Hence the pencil has exactly the leading openings with 0≤j≤2ℓ+1, after multiplication by the chosen W. This uses the [classical bracket and Plücker geometry](https://arxiv.org/abs/math/0505096), not a new straightening identity. The claim does not allow cancellation **between different choices of W or quadruple**; those are next mechanisms, not covered by this obstruction.

## 2. Exact projection to the opening grid

Use the old rational scale n=8 in opening coordinates o=(8,x,16−x−z−w,z,w,0). With normalized pencil degree D and Taylor index J the shifts of o before testing W are D at a, D−J at b, and J at c. For W use degree 8−D on the quartet and 8 elsewhere. Form residual opening O by subtracting these shifts, residual demand C=degree−O, and all usual forward prefix slack. Require O≥0, C≥0 and the prefix inequalities. At limiting scale add 7≤D≤8 and 0≤J≤2(D−7). These are linear inequalities in x,z,w,D,J. For every one of the 15 ordered quadruples eliminate J and then D by exact Fourier–Motzkin: every lower bound must be ≤ every upper bound, and zero-coefficient constraints are retained. This describes the *real* projection, which is an upper certificate for integer possibilities and hence valid on the side needed here.

The [rational fixture](verify-one-plucker-pencil-opening.mjs) intersects each limiting projection with the ambient opening polytope. Each is full-dimensional, with individual volume one of {1, 13/12, 7/6, 4/3} in the scale-8 coordinates. Partition the complement of the old single-product union by its exact pair/triple tests, as in the earlier volume certificate. Intersect each of the 15 projections with those complementary cells. All 15 additional volumes are exactly zero. The old certified union is closed (finite union of closed polyhedra); since each projection is full-dimensional and convex, zero volume outside the old union implies containment. A point outside that closed union would have a relative neighborhood that includes a positive-volume portion of the projection.

The actual scaled pencil permits the last index 2ℓ+1, adding at most 8/n to the relaxed last inequality; k≥7n/8 imposes no looser lower bound on D. This bounded RHS perturbation adds at most O(n²) previously uncertified openings. Explicitly, put the ambient bounds into the extended linear system, which is compact in x,z,w,D,J. There are finitely many potential vertex bases, each with vertices affine in the slack parameter 8/n; any basis feasible arbitrarily close to zero has its limiting vertex in the zero-slack polytope. For sufficiently small slack all feasible vertices, and hence all their convex combinations, are within O(1/n) of the old extended polytope. Projection preserves this distance bound. Points outside the old closed union but within that distance lie within O(1/n) of one of its finitely many boundary planes. At the scale n/8 there are O(n²) opening lattice points in those fixed-thickness boundary neighborhoods. At n not divisible by 8 the old cutoff differs from the scale-8 quarter equations by O(1/n); instead compare to the actual old union directly: the real unscaled optimum crossing cost at integer openings is integral by the prior transportation proof, so a crossing bound ≤n/4 is exactly equivalent to a feasible cost ≤floor(n/4). The same integrality applies to pair cuts. Thus the boundary conclusion applies across grades.

## 3. Exact finite evidence that richer cancellation matters

Use the prior dual affine tests to count *all* individually certified openings, with exact integer inclusive K and pair reservation k (not the relaxed continuous quarter thresholds). The independent full ranks below come from the [prior characteristic-zero certifications](ODD-NEARBY-EXACT-MIXED-CUT-RANKS-2026-12-05.md) and the [n=11 exact rank](CRITICAL-N11-EXACT-MIXED-RANK-2026-12-05.md). The individually soft monomials span each tested cut (use the noncrossing basis in the order with that cut as a prefix, then restore the original ordering). Thus the difference between the exact rank and the number of distinct individual openings is the number of additional initial directions that must be obtained through cancellation in their span.

| n | Individually certified openings | Exact full rank | Additional leading directions in the span |
|---:|---:|---:|---:|
| 7 | 65 | 130 | 65 |
| 9 | 226 | 400 | 174 |
| 10 | 272 | 515 | 243 |
| 11 | 290 | 520 | 230 |
| 13 | 402 | 800 | 398 |
| 14 | 400 | 760 | 360 |
| 15 | 466 | 920 | 454 |

These finite data do not establish an asymptotic size for the gap. They give a concrete reason to investigate cancellations across **different common factors, quartets or triple-cut bases** rather than optimizing the single pencil or rerunning a finer grid. The 101/128 upper bound, the frozen manuscript and readiness B are unchanged. Neither exact finite rank nor any leading-opening result says that the surviving states have low physical energy. Separate internal review checked the jet argument, containment implication, and boundary count given the rational computation; it did not rerun the full exact clipping independently.

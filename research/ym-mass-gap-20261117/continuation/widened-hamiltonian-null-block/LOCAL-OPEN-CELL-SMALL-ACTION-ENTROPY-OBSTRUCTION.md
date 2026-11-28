# The whole-cell small-action sector is rare at logarithmic bare coupling

The [optimal nonlinear active trace estimate](LOCAL-OPEN-CELL-ACTIVE-SMALL-ACTION-TRACE.md) assumes the total included action S≤b^(-3) on an open four-dimensional side-b cell. At an exactly flat active boundary this event is in fact highly unlikely in the conditional Wilson measure when β grows only logarithmically. More precisely, for any fixed B>0 there are b_0(B) and an absolute c>0 such that
```text
μ_(β,flat)(S≤b^(-3)) ≤ exp(−c b^4 log b)
```
for b≥b_0(B) and 1/8≤β≤B log b. Flat active boundary means gauge-equivalent to trivial active boundary links in the finite included complex; inactive links are immaterial. This rules out using **typical small total action** in that conditional measure as the missing estimate, not small local or weighted fields, a different renormalized blocking scheme, or the continuum theory.

## A partition lower bound without a logarithmic free-link-count loss

With N free included links, use the [uniform minimizing-chart estimate](LOCAL-OPEN-CELL-UNIFORM-ACTION-TAIL.md) `S≤m(h)+12 N r²` on a product of geodesic balls of radius r about a minimum at fixed arbitrary boundary h. Its Haar mass is at least `[8 r³/(3π³)]^N` for r≤1. Choose r=(8β)^(-1/2) instead of demanding a total energy overhead of a single inverse-temperature unit; allowing overhead (3/2)N/β trades an exponential-in-N factor for removal of the N^(3N/2) factor. For β≥1/8,
```text
Z_(β,h) ≥ exp(−β m(h)) [K β^(−3/2)]^N,
K = [8/(3π³)] 8^(−3/2) exp(−3/2).
```
This also strengthens the fixed-cell upper tail for arbitrary h to `min{1,(β^(3/2)/K)^N exp(−βu)}` at height m(h)+u. It is not by itself a volume-uniform fluctuation estimate.

## Entropy upper bound for small whole-cell action

At a flat active boundary the minimum m(h) is zero by the clamp criterion. Put m=b−1 for the core vertex count per side. In each (1,2)-plane of the core (x_3,x_4 fixed) choose all unit faces with lower x_1 and x_2 in 1,3,5,…≤m−1. There are L=floor(m/2)^2 m² such faces. They have pairwise disjoint link sets, and every link they use is a free variable. Their plaquette holonomies under the **unweighted product Haar measure** are independent Haar elements: each face product is Haar by bi-invariance of one of its link factors, and no link is shared. No independence assumption for the Gibbs measure is used.

A Haar SU(2) element with angle θ has cost s=1−cos θ. Its geodesic distance from identity is θ and its chordal distance is sqrt(2s), so θ≤π sqrt(s/2). The radial Haar law (2/π)sin²θ dθ and sin θ≤θ give
```text
Haar(s≤u) ≤ [π²/(3 sqrt(2))] u^(3/2).
```
All included plaquette costs are nonnegative. If their sum S is at most b^(-3), so is every one of the L selected costs. The unnormalized Gibbs mass of this event is at most its Haar mass since exp(−βS)≤1, hence at most `[C b^(−9/2)]^L`, C=π²/(3 sqrt(2)). Dividing by the improved partition lower bound gives
```text
log μ_(β,flat)( S≤b^(-3) )
 ≤ N [ (3/2) log β − log K ] + L [ log C − (9/2) log b ].
```
As b grows, N≤4b^4 and L≥b^4/144, whereas log β≤log(B log b). Thus the second term is negative of order b^4 log b and dominates the first, which is at most order b^4 log log b. This proves the stated estimate. The event concerns the **total** unrenormalized action, not a statement about a typical single plaquette or a conditional covariance response under all boundary data.

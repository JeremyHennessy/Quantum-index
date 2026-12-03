# Exceptional plaquettes persist in growing Wilson cells at logarithmic coupling

On the open side-b four-dimensional Wilson cell with pure-boundary plaquettes omitted, condition on **any** prescribed tangential boundary data. Write s_p=1−Re Tr(U_p)/2 for an included plaquette cost. For every B>0, there are constants c_B, δ_B>0 so that for b≥4 and 0≤β≤B log b,
```text
μ_(β,h) (max_(p included) s_p < δ_B) ≤ exp(−c_B b³).
```
In particular a gauge cannot make **all** visible link chordal distances arbitrarily small with high probability along this logarithmic trajectory. This is stronger in a different sense than [the rare-total-action estimate](LOCAL-OPEN-CELL-SMALL-ACTION-ENTROPY-OBSTRUCTION.md), which did not imply persistent fixed local curvature. No lower bound on average curvature, correlated cluster size, or continuum mass gap is asserted.

## A single-link bound, uniform over the staples

Hold all but one free link U fixed. At most six included Wilson plaquettes meet it. By cyclicity of trace and inversion of the SU(2) trace when needed, their conditional Boltzmann factor is proportional to exp(β Re Tr(U A)/2), with A a sum of at most six unit quaternions. Equivalently the factor is exp(β s cos d_geo(U,U_0)) for s∈[0,6] and some center U_0; if s=0 any center works. This uses no lower bound on the staple length. The normalizing integral is at most exp(βs).

Any one incident plaquette is flat at a fixed target link U_* determined by the other links. Because inversion and left/right multiplication are isometries, its angle from identity is exactly d_geo(U,U_*). For 0<r≤1/2 find a geodesic ball of radius r inside the region d_geo(U,U_*)≥r and d_geo(U,U_0)≤4r. If the center is at distance at least 2r from the target, the radius-r ball about U_0 works. Otherwise follow the geodesic from the target through U_0 an additional 3r, choosing an arbitrary ray when they coincide. This is a minimizing arc of total length less than 5r<π, and the radius-r ball about the new center works by the triangle inequality.

On that ball the cost of the tagged plaquette is at least 1−cos r≥2r²/π². Its Haar mass is at least 8r³/(3π³). Divide its Boltzmann lower bound by the upper normalization and use s≤6 and 1−cos(4r)≤8r² to obtain
```text
P(s_tagged ≥ 2r²/π² | other links) ≥ [8/(3π³)] r³ exp(−48β r²).
```
This bound holds even when the other plaquettes prefer a competing link orientation.

## Conditional independence at separated links and the gauge implication

Choose positive axis-1 free links whose starting coordinates each run through 1,4,7,…≤b−2. Each is in the core and has an included (1,2)-plaquette anchored at its starting point. Distinct chosen links cannot lie in a common elementary plaquette, since their anchors differ by at least three in one coordinate. Their number M is at least (b−2)^4/81≥b^4/1296. Condition on every other link. The Wilson energy separates as a sum of single chosen-link energies plus a constant, so the selected Haar link variables are conditionally independent under the Gibbs law. For each tagged plaquette the target in the previous estimate is fixed by that conditioning. Thus the probability all tagged plaquette costs are below 2r²/π² is at most
```text
exp(−M [8/(3π³)] r³ exp(−48β r²)).
```
The bound is uniform in the complement, and hence survives removing that conditioning. Choose r=min{1/2,(48 B)^(-1/2)} and assume β≤B log b. Then exp(−48βr²)≥1/b, proving the claim with δ_B=2r²/π² and c_B=[8/(3π³)]r³/1296.

If all visible links in some gauge had chordal distances everywhere <r/(2π), every included four-link plaquette (whose links are visible) would have chordal holonomy distance <2r/π, by bi-invariance and the triangle inequality. Its cost would then be <δ_B. Thus the maximum-link gauge smallness event at that fixed scale is just as rare. This obstructs a uniform small-field chart over a whole growing cell; it does not obstruct an analysis that localizes and separately treats exceptional plaquettes.

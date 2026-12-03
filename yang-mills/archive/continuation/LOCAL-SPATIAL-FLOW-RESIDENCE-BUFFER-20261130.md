# Local residence estimate with an uncontrolled exterior and a finite-time buffer

30 November 2026. This tests exactly what can be retained of the [fixed full-slice chart result](WILSON-SPATIAL-FLOW-FIXED-CHART-RESIDENCE-20261130.md) when only a region around the one-edge stationary center defect stays in the chart. The full spatial Wilson flow still runs on every link; no exterior links are frozen after time zero.

Let S be the edges of the four negative plaquettes in the reference center field, and B_R its radius-R ball in the edge graph (adjacency means sharing a spatial face). Put C_R(T) for the event that the spatial links on B_R stay within geodesic distance δ of the reference links throughout [0,T]. There are constants δ,B,C,v,R_0 independent of L such that
```
R ≥ R_0 + vT  implies  P_Wilson(C_R(T)) ≤ min(1, C exp(Bβ−3T)).
```
No condition on links outside B_R is imposed. The estimate is in a prescribed link chart around a fixed representative. If B_R is the entire torus, the earlier full-chart result applies without the buffer condition.

## Finite propagation of differences from the initially varied links

Embed each unit quaternion in R^4. The spatial Wilson negative gradient is a smooth polynomial in each compact local stencil (differentiate the trace polynomial and project onto each tangent sphere). Along two actual solutions the vector of ambient differences d=(U_e−V_e)_e obeys a time-dependent linear equation d'=J(s)d whose blocks vanish beyond one edge-graph step and whose entries are uniformly bounded. This follows by integrating the polynomial Jacobian on straight ambient segments within products of unit balls. For any fixed link set S_0 and weight w_e=exp(dist(e,S_0)), neighboring weight ratios are between e^−1 and e. Thus the weighted operator has a uniform row/column sum bound and Gronwall gives
```
||w d(s)||₂ ≤ exp(C_2 s)||w d(0)||₂ .
```
If only initially varied links in S_0 differ, the weighted norm on the right equals the unweighted norm at time zero. Along any common coordinate chart of fixed small radius, both the conversion to logarithms and its inverse are uniformly Lipschitz, including for pairs of states in the product chart.

## Comparing the interior trajectories to the expanding spectral cone

Use the same compactly supported unstable slicing direction w_* as in the previous note, supported in the fixed ball B_r. Consider two initial configurations that differ only by a line parameter times w_* in those log coordinates; all other links initially agree. Assume both trajectories are in the prescribed chart on B_R for [0,T]. On B_R let z be their difference in log coordinates, extended by zero elsewhere. In the interior rows of B_R all stencil coordinates are in the same chart. Therefore the straight segment in those convex coordinates gives
```
z' = (A+E(s)) z + f(s),    A = −H,
||E(s)|| ≤ C_0 δ,          ||f(s)||₂ ≤ C exp(C_2 s−(R−r−2)) ||z(0)||₂ .
```
To verify the second inequality, retain E(s) only on rows whose entire stencil is in B_R, and set it to zero on all other rows. Interior rows satisfy the equation with f=0. The omitted boundary rows of z' are differences of uniformly smooth local vector fields in a logarithm output chart; the actual input outside B_R can be handled in ambient coordinates. Their ℓ² norm is bounded by a constant times the ℓ² norm of ambient differences in the two-layer boundary stencil, using bounded degree. The same estimate holds for the boundary contribution of A z, including immediately exterior rows where z'=0 but A z may be nonzero. All these ambient differences are at distance at least R−r−2 from the initial support. The weighted Gronwall estimate gives the displayed bound. Uniform row/column bounds for E(s) hold even though its exterior rows are set to zero.

Let y solve the homogeneous (A+E(s)) equation with y(0)=z(0). The spectral cone proof in the previous note applies to y even for this time-dependent E(s), so ||P_+ y(T)||₂≥(3/4)e^(3T)||z(0)||₂. Duhamel gives ||y(T)−z(T)||₂ ≤ C exp(C_3 T−(R−r−2))||z(0)||₂, where the factor T in the integral can be absorbed by increasing C_3 and C. Fix v sufficiently large and R_0 sufficiently big so that this is ≤(1/4)e^(3T)||z(0)||₂ for the claimed buffer. The earlier ℓ¹ localization of the finite-rank P_+ gives ||P_+ z(T)||₂≤Cδ since each coordinate difference on B_R is bounded by 2δ and it vanishes off B_R. It follows that ||z(0)||₂≤C δ e^(−3T). This bounds the diameter of the same one-dimensional fibers inside the fixed initial-variable set, without integrating or conditioning on an exterior trajectory. Uniform conditional Wilson density and Haar-coordinate Fubini on that fixed finite set give the probability claim, exactly as in the full-chart proof.

## The bottleneck is now explicit

The analytic range is T≤(R−R_0)/v. For R fixed in lattice units this does **not** give a useful long-residence bound. Even a radius O(1/a) held fixed in physical units yields only O(1/a) flow time, below the needed τ/a². The bound grows from a finite-velocity difference estimate, not a demonstrated diffusive scale. It also requires a fixed chart on the buffer; a plaquette-only event or a moving gauge is not covered.

Thus the test with a genuinely unrestricted exterior works for finite time, but a second residence variant has not removed the physical scaling obstruction. Do not enlarge the stencil again without a new mechanism. Pivot to the independently matched stress-trace slab representation and look for a connected block estimate that does not need differentiated spatial flow. No claim of an interacting continuum gap.

# A long-residence upper bound near a fixed stationary center defect

30 November 2026. In [the one-edge center configuration](LOCALIZED-STATIONARY-CENTER-FLOW-MODE-20261130.md) the linearized spatial flow has a localized unstable mode. A static roughness test did not control persistence. We now bound a precise trajectory event under the actual Wilson law: in a prescribed link chart the full spatial slice stays uniformly close to that specified stationary center field. This is not the gauge-invariant event that just the local four-face core stays rough.

**Claim.** There are universal fixed δ>0, B,C,c>0 such that on every spatial slice of the periodic four-dimensional Wilson torus L≥8, the probability that its spatial flow stays within geodesic link distance δ of the prescribed one-edge center field for all 0≤s≤T is at most
```
min(1, C exp(B β − c T)).
```
No power of L is needed. Constants use the full-trace flow and the normalized-half-trace Wilson probability convention of the previous notes. The event fixes a representative, not a gauge orbit. The same bound holds for any individually prescribed gauge translate by gauge covariance.

## A volume-independent unstable cone

In exponential coordinates relative to the stationary center field, the vector field has derivative A=−H at zero, where H=2D*D−4D*P D is the prior three-color Hessian and P selects the four negative faces. The positive eigenvalues of A have total multiplicity at most 12: the non-positive base −2D*D is changed by a positive perturbation of rank at most four per color. At least one eigenvalue is ≥8. Pick α in [3,7] with distance at least d=1/10 from the spectrum; removing at most twelve open intervals of radius d leaves a point of this interval. Let P_+ be the spectral projection for eigenvalues above α and P_− its complement. Then on P_+ the spectrum is ≥α+d, and on P_− it is ≤α−d.

On the product of coordinate balls of radius δ the exact coordinate derivative differs from A in ℓ² operator norm by ≤C_0 δ, uniformly in L. Each vector field component depends on a bounded stencil, the local coordinate expressions and derivatives are smooth with bounded constants on a fixed small product chart, and the sum of differences per row and per column is bounded by C_0δ. Choose δ so η=C_0δ<d/4. If u(s),w(s) are two trajectories in the chart for the indicated time, their difference z solves z'=(A+E_s)z with ||E_s||≤η by taking the straight segment in the convex coordinate box. For p=||P_+z||, q=||P_−z|| the norm derivative inequalities are
```
p' ≥ (α+d)p−η(p+q),       q' ≤ (α−d)q+η(p+q).
```
Use the upper Dini version at q=0; nonzero p is maintained once in the cone. At p=q>0 the cone p≥q points strictly inward since 2d−4η>0. Within the cone p'≥3p, so p(T)≥e^(3T)p(0).

## Localizing the slicing direction and the final projection

For an orthonormal eigenvector v in P_+ with eigenvalue λ≥3, the preceding resolvent expansion now gives
```
||1_(dist≥r) v||₂ ≤ (64/3)(32/35)^r .
```
Here the distance is from the finite set of edges of the four negative faces and the bound applies in all three colors. Balls in the edge graph have cardinality ≤C(1+r)^3, also on the torus (lift shortest walks to the infinite periodic cover). Thus each such v has a volume-independent ℓ¹ bound by summing the distance-shell ℓ² bounds with their square-root cardinalities. Since the projection has rank ≤12, ||P_+ z||₂≤C_1 ||z||_∞ using the edgewise Euclidean norm for the latter. In particular p(T)≤2C_1δ for two surviving trajectories, even in a very large slice.

Take one unit eigenvector with λ≥8 and truncate it to a fixed distance R from the four negative faces, then normalize it to w_*. Choose R once using the exponential tail so that ||P_+ w_*||≥3/4 and ||P_− w_*||≤1/4, uniformly in L. The direction w_* varies only a bounded number of link coordinates. On a line in these coordinates parallel to w_*, any two initial configurations for which both trajectories survive have initial difference in the cone. Therefore their line-parameter difference is at most (8 C_1 δ/3)e^(−3T). This bounds the one-dimensional measure of any surviving fiber by its diameter, without assuming that the set on the fiber is an interval.

## Apply the actual conditional Wilson density

Condition on all initial links except the bounded set of spatial links supporting w_* (including conditioning on any time links). Its conditional density relative to product Haar is ≤ exp(12 β times the number of links in that set): at most six four-dimensional faces touch each link, their normalized actions lie in [0,2], and the conditional normalization is at least the reciprocal of this bound. On the chart-product subset at time zero, the Haar density in Euclidean coordinates is uniformly bounded with a constant depending only on the number of varied links. Projecting that bounded coordinate set onto the hyperplane perpendicular to w_* has uniformly bounded Lebesgue measure. Fubini and the fiber length give the claimed probability with c=3 after averaging over the exterior. All constants are independent of L.

**Relevance and limit.** At T=τ/a² and β comparable to log(1/a), this bound pays any fixed inverse power of a for bounded differences supported on this prescribed residence event. It need not pay the full exponential multiplier of a derivative. Crucially it does not bound persistence in only a local four-plaquette neighborhood while distant links are typical, or in a neighborhood of an arbitrary gauge orbit, or negative-Hessian occupation intermittently along a trajectory. The proof compares two trajectories only while *all* spatial links are in one coordinate box; a gauge-invariant local comparison would have to replace that input rather than claim it follows. Next test a cutoff around one fixed core or use the exact temporal trace identity to avoid such derivatives. No mass-gap implication.

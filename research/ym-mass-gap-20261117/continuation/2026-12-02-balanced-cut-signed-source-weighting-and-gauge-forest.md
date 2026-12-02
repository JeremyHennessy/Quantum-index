# Balanced physical cut norms pay signed replica weights without a coincident product norm

2026-12-02 UTC. This supplies an exact way to weight two-source differences by an activation event using legitimate separated Wilson norms. It also identifies which gauge-dependent events factor exactly and why ordinary rare-event probability alone is insufficient for the physical cut.

At the actual equal antipodal [balanced planar cuts](2026-12-02-balanced-planar-collar-norm-and-unequal-slab-control.md), write C=(a,b) for the cut variables, K for the vacuum slab kernel and N_F for the inserted kernel of a real, signed physically normalized F in one half. The projected source f=N_F/K has ordinary squared norm equal to the known separated reflected pairing. For any bounded nonnegative cut function w there is the stronger exact identity
$$
 \mathbb E_{\rm cut}[w f^2]=
 \frac1{\mathcal Z}\int w|N_F|^2\,dH(a)dH(b)
 =\mathbb E_{\rm bare}[w F\Theta F].
$$
For complex sources use the conjugate in the reflection. The last random product need not be pointwise positive, but its projection onto the cut is nonnegative by the formula. No inverse gas or extra normalization geometry is introduced. Normalize by the total mass, when positive, to obtain the genuine source-weighted cut probability. It differs from the bare cut law, so a rare bare event need not have small weight in it.

## Actual two-replica weighting avoids the source product norm

In the real common-stop two-posterior law averaged over the actual stopped V, each arm has the true bare marginal. Use a common balanced planar geometry in each, let f=P_cut F and g=P_cut G, and let 0≤W≤1 be any weight on the augmented pair, including activation events. Set W_i(c)=E[W|C_i=c], using the cut variables in arm i. By expanding |(f_1−f_2)(g_1−g_2)| into the four absolute products and applying Cauchy in the positive W-weighted measure,
$$
 E[W|\Delta f\Delta g|]\le
 \left(\sum_i\sqrt{R_F(W_i)}\right)
 \left(\sum_j\sqrt{R_G(W_j)}\right),
 \quad R_F(w)=E_{\rm bare}[w F\Theta F],
$$
with the analogous reflection from G's own half. This uses the exact forward marginal and conditional tower, not independence between histories or cut planes. In the symmetric paired law with symmetric W, this is 4 sqrt(R_F(W_1) R_G(W_1)). Neither ||FG||₂ nor coincident raw fine source norms appear. Boundedness for W=1 follows from the qualified balanced projected norms. For a useful small bound, the relevant W_i must be small under the positive **source-weighted** cut measures, not merely under the ordinary cut law. The argument by itself gives no such smallness. In the complementary half-slab projection that preserves full F,G covariance, both projections use the same complete planes, so their support connectivity cannot be treated as a rare event just by taking W to be the naive shared-support activation indicator.

## The pure gauge part of a cut weight factors exactly

There is a class of rare tests with no source reweighting cost. Each K and N_F is invariant under arbitrary independent site gauge choices at the two complete cut slices. Extend these choices into the slab and change the Haar interior variables: both the action and the gauge-invariant F are preserved. Hence a cut weight can be replaced by its gauge-orbit average in R_F, R_G or the ordinary cut expectation, without relative losses.

For w depending only on raw edges of any fixed forest in the two cuts, fix a gauge root in each tree and average independent Haar gauges at the other vertices. Expose children from the roots. The transformed oriented edge at each child is a Haar translate or inverse of its fresh site gauge, even conditional on all earlier edges and the original physical configuration. Thus the complete forest edge tuple is product Haar on every physical orbit. In particular
$$
 R_F(w)=\left(\int w\,dH^{\otimes\mathrm{forest}}\right) R_F(1).
$$
The same works after multiplication by any gauge-invariant cut descriptor: gauge averaging first factors the forest variable. This removes raw gauge orientation events, not physical gauge-invariant loops, holonomy, or the hard same-raw-output conditioning of a different replica construction.

## Physical rare cut concentration cannot be deduced from bounded reflection

Use the [positive transfer path countercontrol](2026-12-02-balanced-planar-collar-norm-and-unequal-slab-control.md), now with equal widths R and a signed even translated source. Scale its central rank-two insertion B by sqrt(n+1) on the n+1 path states. For every fixed physical total period P, the partition obeys (n+1) exp(−4P)≤Tr K_P≤n+1 because the graph Laplacian spectrum is in [0,4]. The separated Hilbert–Schmidt bounds divided by this partition remain uniform (and the balanced norm is bounded below on this sequence). But on the cut event E={(0,n),(n,0)}, the ordinary probability 2K_R(0,n)^2/Z_P tends to zero superfactorially. The signed numerator entry N(0,n) before scaling stays above a fixed positive constant by the endpoint log-convexity argument. Therefore R_F(1_E) is bounded below by a positive constant, despite the vanishing ordinary probability. Signed translation centering and positive clearance do not fix this inference. The model is an abstract positive Markov transfer, not the SU(2) Wilson law or the pinned local stress insertion. It falsifies a uniform-integrability claim from reflection bounds plus positivity alone.

The exact next burden is a Wilson-specific source-weighted bound on gauge-invariant cut events or a signed alternative not requiring their absolute weights. No improvement in the true spatial response moment or mass gap, and no exclusion of neutral, Maxwell or hidden soft components. Independent internal proof check and 2,048 exact finite-quaternion subgroup forest configurations plus eight previous path-entry checks. No formal certification or priority claim.

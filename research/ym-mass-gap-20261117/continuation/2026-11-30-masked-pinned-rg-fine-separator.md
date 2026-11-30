# A fine separator survives a masked observation of the pinned multiscale Wilson history

**2026-11-30. Exact finite-period, finite-cutoff reduction. The buffer in physical units is uniform in the fine cutoff at fixed retained level. No bound on transmission through the separator.**

The [one-step erasure bound](2026-11-30-pinned-rg-local-erasure-variance.md) applies after conditioning on coarse output, but does not say when the conditional fine covariance is localized. This note handles a specific masked observation exactly, with the original fine Wilson law, original random block history, and the actual normalized fine trace. It does not claim an exact representation of the *fully observed* two-mark remainder by the masked one.

## The observation cones

At transition \(j+1\to j\), sample one frame tag per output site from its input patch, then one predictor tag per output bond using the tags at its two endpoints and the connector, then one independent output noise draw per bond. This is exactly the normalized likelihood and Haar noise in [Block.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L36-L72), [kernel mass](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L146-L176). This representation keeps a shared frame tag shared even when only some output bonds are retained. It does not replace branch choices by deterministic minimizers on the fallback region.

Measure torus distances in physical sup norm, and use the starting site to locate each bond. The dependence of an output bond on previous-level fine bonds fits within distance \((J(j+1)+5)a_j\) of that starting site. Indeed the endpoint patches have radius \((J(j+1)+3)L_j\) in fine sites by [Patch.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L49-L104); coordinate-ordered routes stay in their box, the second patch is translated by \(L_j\), and the connector traverses \(L_j\) straight from a point in the first patch. One further coarse unit is allowed for edge endpoint accounting. Translation and torus wrapping preserve the upper bound. The shared random tags and independent randomizers at that transition fit the same physical tube. The bounds use all branches, not just the flat one. The prior [reverse-read footprint](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Extra/MULTISOURCE_TRAJECTORIES/KernelReads.lean) already tracks those routes; the point here is a conditional separation consequence for the actual joint observation law.

Unrolling toward fine cutoff N gives a cone radius bounded by the sum of the one-step radii, by the triangle inequality at every intermediate level. Under the actual calendar's \(L_j\ge3\) and \(J(j+1)\le J(j)+1\) ([History.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/History.lean#L65-L114)), for the same fixed coarse level m and physical torus:
\[
 \rho_m \ =\ a_m\left[\tfrac32(J(m)+6)+\tfrac34\right]
 \ \ge\ \sum_{j=m}^{N-1}(J(j+1)+5)a_j .
\]
Use \(a_{m+r}\le a_m3^{-r}\) and the geometric sums. No power or regularity of the frame map is required. In particular an observation more than this distance from a physical dividing strip reads no inputs or auxiliary randomizers across it, at *any* finer level. Taking a larger bound if needed on a small torus may remove all retained observations, in which case the masking identity reduces to the ordinary fine Markov property.

## Exact conditional reduction

Partition fine bonds into interiors \(D_A,D_B\) and separator \(S\), such that no Wilson plaquette uses both interiors. For a periodic time cut use **two** collars so the second arc of the torus cannot reconnect the interiors across an unchecked seam. Choose the split by physical location and make \(S\) wide enough to cover plaquette crossing. Let \(Y_A,Y_B\) be the observed level-m output bonds in the two interiors, keeping only anchors whose entire radius-\(\rho_m\) regions stay on their respective side, or use the more selective exact backward footprint. All other coarse output bonds are unobserved. Each group may contain many output bonds, and sharing of frame tags inside each group is required.

The two sets of intermediate randomizers are then disjoint. Conditional on the full fine config \(U_N\), the two masked marginal likelihoods factor and read only the respective fine interiors. One proof samples the Markov kernels with independent auxiliary seeds per site and bond in the order above; all unobserved outputs outside the backward cones can be discarded without altering the joint law. Alternatively sums over unused predictor tags and Haar integrals over unused output bonds give one first, then unused frame tags sum to one, proceeding backwards. Do not condition on the removed outputs: that would insert the extra likelihood factors.

Given the actual fine separator \(U_S\), the Wilson Gibbs law of the two interiors factors by plaquette locality. Multiplication by the two observation likelihoods preserves this factorization, at every cutoff. For any fine marks \(A,B\) supported in the respective interiors (also allowing dependence on \(U_S\)), put \(Y=(Y_A,Y_B)\). Then
\[
 \operatorname{Cov}(A,B\mid Y)
 =\operatorname{Cov}\!\left(
    \mathbb E[A\mid U_S,Y_A],\mathbb E[B\mid U_S,Y_B]\ \middle|\ Y
                         \right).
\]
This applies to the matched trace labels and separated packets whenever their bare stencil supports fit; all cutoff-dependent coefficients, centering, and physical normalizations are unchanged. An original fine covariance also retains the separate covariance of the two means projected onto Y, by total covariance. The display reduces the masked residual to a **shared fine-separator posterior**, not to covariance in the unconditioned separator marginal. Neither the width of the removed coarse collar nor independence of local randomizers controls this posterior's spatial transmission or compensates for the physical source normalization.

## Checks and failure mode

The geometric bound was verified in integer arithmetic through 21 steps for \(4\le J(m)\le20\) with the fastest allowed increase in J and the smallest allowed ratio 3. For an exact algebra fixture take three spins \((l,c,r)\) with bond weight 3 for equality and 1 otherwise between adjacent spins. Retain two observation likelihoods 3 for a positive spin and 1 for a negative one, reading l and r separately. Conditional covariance of l and r given c and the two observations is exactly zero for either c. Inserting a crossing observation with likelihood 3 when \(l=r\) and 1 otherwise changes those covariances to \(1/2\) for \(c=-1\) and \(9/242\) for \(c=+1\). This checks that conditioning on the removed output would be a different problem. The fixture is not a Wilson simulation.

To use this reduction for decay, the next estimate must bound transmission between the two trace-conditioned means through the separator under its actual tilted law, or compare it to the signed periodic corridor without paying the entire separator's area. The geometric reduction does not justify treating the trace as a local function of retained coarse bonds or give a continuum rate.

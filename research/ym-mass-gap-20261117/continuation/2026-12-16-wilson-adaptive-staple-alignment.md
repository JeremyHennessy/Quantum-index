# Actual Wilson conditional coupling by aligning staples

December 16 UTC · Track A C/D1 · original finite-regulator periodic compact SU(2), including anisotropic plaquette couplings. Base fd29780ee40c558fd6beff9ce43cb5e10900f19d. Extends [deterministic corner control](2026-12-16-wilson-gauge-corner-entropy.md) to legitimated field-dependent rotations on controlled blocks. This is a local law-level estimate, not an assumption that independently sampled exteriors are close.

## 1. Exact matched-law cost for two actual exteriors on a separated block

Choose a set of free links \(F\) with no common plaquette between any pair. Conditional on the complement \(Y\), each plaquette either contains no free link or is linear in exactly one free unit quaternion. Thus on the **actual conditional Gibbs law** the block is a product of densities \(e^{c_e(Y)\cdot x}/Z(|c_e(Y)|)\) relative to Haar on \(S^3\) (the [standard SU(2) heatbath conditional](https://doi.org/10.1016/0370-2693(85)91632-6)). No unconditional independence and no claim about a block that contains a whole free plaquette.

Given two actual exterior values \(Y,Y'\), use a measurable left rotation on each free link taking the orientation of \(c_e(Y')\) to that of \(c_e(Y)\), unless one vanishes (then orientation is immaterial). These rotations depend only on the complements, not on the free quaternions. Among orthogonal alignments they **maximize the conditional Hellinger affinity**: for vectors \(v,w\) the affinity of the two Haar densities is \(Z(|v+w|/2)/\sqrt{Z(|v|)Z(|w|)}\) and \(Z\) is nondecreasing on the positive axis. For the aligned product, with \(\kappa_e=|c_e(Y)|,\ \kappa'_e=|c_e(Y')|\), the exact affinity is
\[
 \prod_{e\in F}\frac{Z((\kappa_e+\kappa'_e)/2)}
             {\sqrt{Z(\kappa_e)Z(\kappa'_e)}} .
\]
The paired exteriors may correlate arbitrarily. Conditional maximal coupling after alignment leaves disagreement probability at most the conditional Hellinger distance (with \(H^2=2-2\) affinity). This compares genuine normalized conditional kernels for each pair of exterior fields, not whole randomly reoriented lattice laws.

The explicit scalar budget is radial and relative. For \(u\) the first quaternion coordinate, \((\log Z)''(\kappa)=\operatorname{Var}_\kappa(u)\le C/(1+\kappa)^2\). Indeed \(z=1-u\) in \([0,2]\) has weight \(e^{-\kappa z}\sqrt{z(2-z)}\). For \(\kappa\ge1\), the denominator is bounded below by \(c(1+\kappa)^{-3/2}\) by integrating to \(1/(1+\kappa)\), and the unnormalized second moment by \(C\kappa^{-7/2}\) by integrating \(z^{5/2}e^{-\kappa z}\) to infinity. For smaller \(\kappa\), boundedness suffices. The midpoint convexity debit for \(\log Z\) and \(1-e^{-x}\le x\) give
\[
 H^2_{\rm aligned}\le C\sum_{e\in F}
             \frac{(\kappa_e-\kappa'_e)^2}{(1+\min(\kappa_e,\kappa'_e))^2}.
\]
In particular **exactly equal staple lengths couple identically** after alignment, even for opposing preferred directions. This is a bound on transplanted conditional coordinates. If the source also uses fixed exterior links, or if rotation changes its interpretation, the original source still needs its own transformation debit; equality of these kernels is not equality of the original marked expectation. The remaining radial dependence has not been removed.

## 2. Supported field-dependent maps on the full Wilson measure

A separate admissible construction is a block rotation \(\Phi_F:(x,Y)\mapsto(O_e(Y)x_e,Y)\) with \(O_e\) actual left/right SU(2) isometries. It is invertible, Haar-preserving by conditional integration, and leaves the complement marginal unchanged. Conditional forward and reverse relative entropies are equal and integrate exactly to
\[
   \mathbb E_Y\sum_e \kappa_e(\log Z)'(\kappa_e)
       [1-\hat c_e\cdot O_e(Y)\hat c_e],
\]
with zero contribution where \(\kappa_e=0\). The conditional affinity formula also applies to this case with the same \(\kappa_e\) on each side and the actual angle between the two centers. Stabilizer rotations around \(\hat c_e\) have zero entropy cost. They can refresh tangential direction by Haar rotations conditional on the radial coordinate, but that coordinate is invariant, so such refreshes alone leave its conditional transmission intact. A map which chooses its rotation from the same moved link can collapse all configurations to identity and fail both invertibility and Haar preservation. No such step is used.

One can concatenate these maps for color classes: the graph joining links sharing a face has degree at most 18 on an ordinary four-dimensional cubic lattice (six faces per link, at most three neighbors per face), hence a greedy coloring uses at most 19 classes. For a composition in the written order, Hellinger invariance under its already-applied bijective prefix and the triangle inequality give a bound by the sum of single-block Hellinger distances from the original \(P\). This evaluates each single-block error under the original law, not an unproved small error under every intermediate law; the squared bound costs at most 19 times the sum of squared block Hellinger distances. This controls the pushforward of an explicit allowed map, **not** the probability that such a map aligns two samples of an entire Wilson exterior.

For an untouched mark, the common-marginal prediction argument of the [exterior comparison](2026-12-16-wilson-exterior-rotation-entropy.md) also works with this Hellinger bound: the conditional Hellinger square integrates against the geometric-mean marginal in the exact Hellinger disintegration identity, and the common minimum marginal is no larger. The same fourth-moment payment retains rare-field sensitivity; no unweighted closeness is promoted into relative precision.

## 3. Boundary of the advance

This buys an actual, adaptive local coupling and a quantitative price for the **staple-strength mismatch**. The unanswered step is a source-weighted upper estimate on these mismatches for two real remote exteriors, across all relevant scales, and a bound on the changed marks after alignment. Zero-cost tangent refresh is not control of radial means. Coherent curvature, surviving neutral transmission, hidden low-energy states, Maxwell and logarithmically improved gapless controls still matter. No claim about the missing inverse-\(5/2\) moment or continuum/common threshold.

[Independent fixture](verify-wilson-adaptive-staple-alignment-2026-12-16.mjs): 6544 checks of one-link partition curvature and affine alignment, entropy/Hellinger comparison and the complement-dependent versus self-dependent Haar control. Partition checks are numerical; the Gibbs calculations above are analytic. No external referee.

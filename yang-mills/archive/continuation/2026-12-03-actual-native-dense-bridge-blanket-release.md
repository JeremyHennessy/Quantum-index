# Dense local ultraviolet innovations of two native bridge sources

December 3, 2026. This extends the [one-link native antipodal bridge estimate](2026-12-03-actual-native-antipodal-bridge-release.md) to a positive-density family of simultaneously active links. It pays an exact decrement in the covariance of two opposed predictors using only their actual reflected source norms, with a specified local interaction boundary retained. It neither aligns the [microscopically separated adjacent slices](2026-12-03-actual-adjacent-cut-gauge-distance-obstruction.md) nor proves that their common exterior information is small.

## Two original directions and the actual local blanket

In the true periodic Wilson law let W and Q be complete antipodal site cuts in the propagation axis, with unmarked arc W=U_0,…,U_H=Q, H one-half the original period. Put the complete real signed native packets F,G in the complementary open arc, with fixed physical clearance from W,Q. The endpoints may be ordinary spatial cuts in a scalar trace investigation. Define two projections in the *unmodified* law
```
f_j = E[F | W,U_j],       g_j = E[G | Q,U_j],        0≤j≤H .
```
They use opposite exact bridge orders: from W through Q toward F, and from Q through W toward G. Thus f_(j−1)=E[f_j|W,U_(j−1)], while g_(j+1)=E[g_j|Q,U_(j+1)]. Their terminal norms q_F=||f_H||₂ and q_G=||g_0||₂ are exact balanced reflected source norms, with no raw coincident moment. The support qualification is the same as before; no joint multipoint density regularity is assumed.

At each licensed launch j choose the same set I of transverse edge positions on the three slices j−1,j,j+1. It can have positive density but no spatial plaquette on a slice contains two active links. All three live slices are away from W,Q. Define H_j to retain W,Q, all **inactive** transverse links of those three slices, and all inactive links in any ordinary Wilson plaquette touching a live link. These are a local interaction boundary plus the data required to read the predictors. H_j need not include either entire outer neighbor slice j±2; only the actual touching fields. No gauge-fixing is used. A temporal face touching two live links couples the same position on adjacent slices; its crossing links are retained, so the coupling is a fixed quaternion isometry between their variables. Every other affected plaquette contributes at most one live variable. Hence the conditional full active distribution given H_j is a genuine product over I of three-spin rotor chains with unary weights and adjacent Wilson couplings. This follows by factoring the true Gibbs density into active-dependent factors and a wholly inactive factor: adding the rest of the raw inactive variables does not change this conditional law, since every active factor's inactive arguments already lie in H_j. Arbitrary outside source geometry is not integrated into a fictitious independent prior.

## Dimension-free cost of releasing all the declared live links

In any cell integrate the third spin to test either adjacent pair. Its only connection to the pair is at one endpoint of the chain, so integration contributes a true unary factor there. The remaining pair has arbitrary positive unary weights times exp(β x·R y) with fixed orthogonal transport R. Its log cross ratio is at most 4β, and the full untruncated centered maximal correlation bound tanh β follows as in the one-link proof. Tensorization over genuinely independent cells preserves this same centered bound: decompose the product L² spaces into the mutually orthogonal constants/centered tensor blocks, and on each nonconstant block at least one factor pays the centered bound. No factor counts how many live cells are used.

Given H_j, f_j and g_j are functions only of the current live vector, whereas f_(j−1) and g_(j+1) are functions of the respective previous and next live vectors after the same H_j is fixed. Apply the conditional variance-predictor inequality from maximal correlation in each direction, then average:
```
||f_j−E[f_j|H_j]||² ≤ cosh²β E|f_j−f_(j−1)|²,
||g_j−E[g_j|H_j]||² ≤ cosh²β E|g_j−g_(j+1)|² .
```
A common H_j was used for the two **opposed** predictions, not two incompatible conditionings added after the covariance. For deterministic launch weights |w_j|≤C/M in a window of M eligible steps, the two bridge telescopes and weighted Cauchy–Schwarz give
```
Σ_j |w_j| · |Cov(f_j,g_j)−Cov(E[f_j|H_j], E[g_j|H_j])|
 ≤ C (cosh²β/M) q_F q_G .
```
The identity in each summand is the covariance of the two orthogonal conditional residuals; adding all active slots in U_j to H_j determines f_j,g_j. The result is finite-period with the original source support and partition. For physical window M≍1/a and pinned running β/log(1/a)→s=11/(3π²)<1/2 it is O(a^(1−2s+o(1))) times paid reflected norms, even for order a⁻³ live links per launch. Real source envelopes are only the reflected norms already qualified, not an inverse coincidence variance.

This isolates dense short-scale innovations **relative to the retained local interaction boundary**. It does not identify Cov(f_j,g_j) with the full physical Cov(F,G), estimate the covariance of the two retained H_j-means, or allow discarding the specified blanket from the conditioning. Taking a union of all observations in a window does not give a new global release law. Coherent fields, neutral information in the blanket, and continuous long-wavelength source weight remain. A massless comparator can pass the same local contraction; no D1 or common mass threshold follows. The next step must bound what that local and global retained data still communicate, rather than declaring the bridge fluctuation estimate itself a spatial decay rate.

Independent internal review checked Gibbs factorization, two opposed bridge orders, tensorization and no added full guard slice. [15,359 finite checks](2026-12-03-verify-dense-bridge-blanket.mjs) exercise product-channel and covariance arithmetic, not a Wilson simulation.

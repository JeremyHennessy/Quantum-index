# The actual coherent-rotor conditional mean depends only on a normal collar up to a tiny error

2026-12-02 UTC. This advances the [coherent magnetic rotor fluctuation bound](2026-12-02-actual-coherent-magnetic-rotor-slab-contraction.md) from an averaged cap comparison to uniform locality of its **actual exterior-conditioned mean** along the propagation direction. It does not bound ambient correlations of the collar data.

## Stable cap tail under all temporal weakening interpolations

Use the exact Wilson conditional chain in that note, with the same retained data W, spatial coefficients S_t and temporal matrices A_t. On its exterior-measurable event H, |S_t|≥(4−η)m, q_t=S_t/|S_t|, ||A_t||≤m, and q_tᵀA_t q_(t+1)≥(1−δ)m, with δ=η+sqrt(2η). Choose the initial fixed η sufficiently small. Allow deterministic parameters θ_t∈[0,1] multiplying each A_t while leaving S_t fixed. For the full, untruncated conditional law at x_t, the exact vMF field (before multiplying by β) is h=S_t+θ_t A_t x_(t+1)+θ_(t−1) A_(t−1)ᵀ x_(t−1). Set w=θ_t+θ_(t−1)≤2 and h₀ the same field at the two q-neighbors. Then
```
|h|≥(4−η−w)m,
h₀·q_t≥(4−η+(1−δ)w)m,
|(h₀)_⊥|≤sqrt(2δ) w m.
```
For nonzero h,h₀, the identity expanding ||h−h₀||² gives ||ĥ−ĥ₀||≤||h−h₀||/sqrt(|h||h₀|). Hence the conditional center obeys
```
|ĥ−q_t|≤ 0.65 max_(s=t±1)|x_s−q_s| + C sqrt δ
```
uniformly on H and throughout the interpolation (in the limiting constants the gain is at most 2/sqrt(12)<0.58). Pick η small enough for the remainder to be less than one tenth of the fixed chart radius r=1/10. If some site exits its positive tangent-coordinate cap, the maximum chord deviation is at least r. At a maximizing site that deviation forces |x_t−ĥ|≥c r. Given its neighbors this site's exact concentration is at least β(2−η)m, so the vMF cap tail and a union over possible maximizing sites give
```
Pr_θ(cap failure | W) ≤ C N exp(−c βm),   uniformly for W∈H.
```
This proves the tail even for the deformed conditional law; no statement about a deformed ambient Wilson phase is used.

Inside the caps the local field has longitudinal component at least (4−η)m (all retained temporal projections are nonnegative there by the alignment hypothesis). The same Euclidean chart and conditional Poincaré argument gives a Hessian ≥3.8βm and neighbor W1 influence at most θ_neighbor/[3.8(1−r²)], for sufficiently large βm. The row sum is <2/3. Thus the conditional connected estimate of the preceding note holds uniformly along all these interpolations, with lag factor (2/3)^d and uniform cap failure above.

## Cut the two actual boundary interactions

Let F be a signed native source with rotor dependence inside a normal window I, with cut boundaries chosen d steps outside its complete support on both sides. Vary only the two intervening θ_b from 1 to 0; no other field record or coefficient changes. The derivative of E_θ[F|W] is exactly
```
Cov_θ(F, β x_bᵀ A_b x_(b+1) | W)
```
per varied bond, since its source is remote and its own dependence is untouched. The score has sup and the two relevant chart Lipschitz constants at most Cβm. The uniform conditional bound then integrates to
```
|E_actual[F|W] − E_cut[F|W_collar]|
 ≤ C βm ||F||∞ [ (2/3)^d + N exp(−cβm) ],     W∈H.
```
The cut conditional expectation uses just the active and retained coordinates in the surviving window. Indeed zero interaction at both ends factors the exact conditional ring into two chains and cancels the outside normalization. The source must be local in this enlarged normal collar as a function of W as well, not merely local in the x variables. This holds for a genuine local bare slice stencil whose full normal support is inside the window, since the rooting uses only the current slice. Transverse dependence of the retained data and trees need not be local.

In the true original law Hᶜ has the earlier actual bound C N exp(−c_η βm). Thus a bounded extension of the cut mean gives the same L¹ locality estimate plus that exceptional probability times C||F||∞; pairing with a polynomially bounded signed partner pays the physical normalization. At fixed physical normal clearance d~a^−1 and m growing on the fixed transverse page, both pieces can be smaller than any mesh power. The modification here computes an observable of W, not a proposal to replace the original gauge law by a physical sequence of cut transfers.

## Limit of the advance

The full mean no longer needs records at arbitrarily distant normal slices for this chosen rotor disintegration. The ambient covariance of the two collar observables remains unbounded; they still retain all local relative curvature and arbitrary transverse correlations. A tendency for each mean to become local does not imply the retained-field law mixes. Thus neither this nor the fluctuation contraction settles the surviving physical singlets, C or the D1 moment. A new mechanism that controls the correlated distribution of the retained data is needed. Transverse Maxwell, logarithmic gaplessness and the full-volume precision control are compatible with these conditional estimates.

Independent internal checks verified the interpolation tail, true bond response and localization. [1,809 finite checks](2026-12-02-verify-coherent-rotor-collar.mjs) support the cap constants, not interacting covariance or a gap.

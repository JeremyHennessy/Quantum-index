# The retained relative center bits cannot be controlled by odd thermal weight alone

December 3, 2026. After the [source-tilted localization of lift differences](2026-12-03-actual-source-tilted-center-lift-localization.md), one residual question was whether small nontrivial center-flux partition weight makes the three relative twists irrelevant to the normalized cut response. It does **not** follow, even with an intact bounded separated four-source budget and true unmarked buffers. Here is an exact Wilson reduction and a positive-transfer counterexample to that inference. The comparator is not the Wilson law.

## The exact weighted group projection at a Wilson cut

Let G=(Z₂)^3 flip a spatial winding seam on **one** of the two equal antipodal cuts. Let K(x,y) be the actual nonnegative vacuum half-kernel, N(x,y) the same kernel with the complete signed native source inside; h=N/K has cut marginal K²dH/Z. Both K,N are invariant under the same twist on both cuts, but the one-sided relative action is in general nontrivial. Site gauge and center symmetries make the underlying Haar reference invariant. Use an overbar for averaging functions over G acting on x only. The conditional projection onto one-sided twist-invariant data is therefore pointwise
```
E[h | invariant data] = overline(K N)/overline(K²).
```
This is not overline(N)/overline(K), nor the uniform average of h. The L² error squared is the physical reflected conditional covariance lost in this projection. Choosing the invariant predictor overline(N)/overline(K) instead of the minimizing conditional mean gives the convenient upper
```
||h−E[h|invariant]||_(L²(μ_cut))
 ≤ [ ||N−overline N||_(HS)
     + (∫ |overline N|² |(K−overline K)/overline K|² dH)^(1/2) ] / √Z.
```
The first term is a signed-source norm in the nontrivial center sectors (not a pointwise source bound). The unweighted kernel identity ||K−overline K||²/Z=Tr[(1−Π₀)T^(2ℓ)]/Z holds by the actual center-commuting half-transfer, ℓ steps per half and Π₀ the trivial character projection; the same statement uses the unitarily transported midpoint operator if that is the cut convention. It does not control the second term. Although |(K−overline K)/overline K|≤|G|−1, it can stay large on cut pairs negligible under the vacuum kernel and still important to overline(N). The first term vanishes for the original stationary vacuum source **projected into the even character**, not for an arbitrary physical periodic thermal trace. The following example makes it vanish identically anyway.

## An exact counterexample with a compact four-source budget and real buffers

For fixed integer half-length m≥6 take the finite cut space (i,s), i=0,…,m, s=±, and the symmetry flip of s. Use counting measure. Let δ>0 be small, x=δ², y=x^(m+1), and choose c∈(0,1) fixed. Define two symmetric transfer blocks on i as follows:
- T_+ has diagonal entries 1 at endpoints and δ elsewhere, off-diagonal x for neighbors on the path, y for more distant unequal i.
- T_− has every diagonal δ/2, off-diagonal c x for neighbors, zero for other entries.

For small δ both blocks are strictly PSD (indeed positive definite) by diagonal dominance. The position transfer T((i,s),(j,t))=(T_+(i,j)+st T_−(i,j))/2 is strictly positive and commutes with the center flip. Let K=T^m, Z=Tr T^(2m)→2. Then Tr T_−^(2m)/Z→0. Yet at endpoints 0,m, K's representative even and odd entries are
```
k=(T_+^m)_(0,m)=x^m+O_m(y),     l=(T_−^m)_(0,m)=(c x)^m.
```
With m nearest-neighbor slots the only path covering distance m uses m successive forward edges, so every other contribution in the even block uses at least one far entry y. In the odd block no far entry exists. This keeps l/k→c^m at the rare endpoint pairs even though the integrated odd trace vanishes.

Choose a real signed source kernel B with even block |0><m|+|m><0| and odd block zero. Strict position positivity realizes this as a finite, symmetry-invariant one-step endpoint insertion F=B/T entrywise. Its raw amplitude need not stay bounded as δ→0, as is also not assumed for the actual native source. Put a genuine unmarked step on both sides of B to give the compact 3-step window B₃=TBT; arrange additional blank buffers so N=T^u B T^v with u,v≥2 and u+v+1=m. These windows have disjoint source supports when repeated with their clearances. The actual compact four-source bound is Tr[(B₃B₃*)² T^(2m−12)]/Z; it tends to one because the even endpoint eigenvalues tend to one and B swaps them, while all interior and odd modes vanish. Thus it is bounded, and ||N_odd||=0. Its even endpoint element b→1.

On the **full ordered orbit** (i,j)=(0,m) there are two sign pairs for each value of st. Their values are K=(k±l)/2, N=b/2. Applying the exact weighted group projection, this orbit contributes
```
(b²/Z) · l²/(k²+l²) → c^(2m) / [2(1+c^(2m))] > 0
```
to the squared loss of cut covariance. All other orbit contributions are nonnegative. Thus neither vanishing odd partition weight, vanishing odd signed-source norm, nor a bounded compact off-contact four-source moment suffices for discarding relative bits. The problem is disjoint weighting of vacuum and source kernels, not a missing factor in the thermal normalization. The example is finite positive transfer, not compact Wilson dynamics, an estimate about individual localized sign repairs, or a mass-gap result.

**Decision.** To remove one-sided bits in the actual finite-period scalar response, prove a Wilson-specific bound on the second, source-weighted ratio term above, or an interacting bound on the complete retained mean that leaves the bits in place. Vacuum evenness, raw winding attenuation, separate partition ratios and small center-sign cluster sizes do not establish it. The collective effect of many small repairs and the continuous low-action sector remain open. [765 matrix checks](2026-12-03-verify-center-twist-denominator.mjs) supports the limit and normalization; the counterexample and weighted conditional identity were independently checked.

# The axial fallback has a stable tag denominator under its constructive factor

2026-12-02 UTC. This strengthens the native nonempty-fallback witness to a positive fraction of admissible roots, and gives a diffuse paired comparison on shared fallback tags. The numeric factor must be verified for the chosen kernel before applying it.

## Average the native slab estimate instead of minimizing one slice

Use the actual [per-root total_slab inequality](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Branch/Pick.lean#L45-L76). Let H be the side in sites of a coordinate slab, let d be the number of active axes in a fixed traversal order, and let F be the sum of chords of its internal unit faces. For each root in the slice with last coordinate z, that inequality bounds the axial-gauged edge cost on the full slab by H times the cost in the z-slice plus \(4HF\). Average over uniform roots, which first choose z uniformly and then choose a uniform point in that slice. In one dimension the unique axial transport gauges every link to identity; the cost is zero. If the lower-dimensional average is at most \(4(d-2)H F_z\) on each z-slice, then
\[
  E_{\rm root}\operatorname{axialCost}_d
  \le 4(d-2)H\sum_z F_z+4HF
  \le 4(d-1)HF.
\]
The second inequality uses the sum over parallel disjoint slices, so no face is counted twice in \(\sum_z F_z\). The native existence proof chooses a minimizing slice; the stronger averaged assertion uses its pointwise per-root inequality instead.

At d=4 the mean is at most \(12HF\) separately for every order. Thus if the measured axial cutoff factor is \(c_{\rm ax}>12\), the fraction of roots satisfying the [actual eligibility inequality](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean) is at least \(\gamma=1-12/c_{\rm ax}>0\), by Markov; if \(F=0\) every cost is zero and every root is eligible. The same bound holds over all root/order tags. At the [constructive factor 16](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Branch/Pick.lean#L135-L144) at least one quarter of tags are eligible, and at least one seventh obey the stronger slack threshold \(14HF\). A mere downstream existential branch witness does not expose the selected numerical factor; apply these numerical fractions only after verifying the factor or using the explicit constructive one.

## Common-tag coupling restores diffuse transport on the fallback branch

Take two specified fine inputs U,V on an embedded target footprint in a common fine gauge. For each involved vertex assume the actual frame mode is fallback in both inputs and the preceding fraction certificate applies. Write \(E_x,E'_x\) for the eligible root/order sets in the two fields, and T for the complete tag set. The two tag laws are uniform on their eligible sets. Their total variation is
\[
 1-\frac{|E_x\cap E'_x|}{\max(|E_x|,|E'_x|)}
       \le |E_x\triangle E'_x|/(\gamma |T|).
\]
In a maximal coupling each shared tag in the intersection has common mass \(1/\max(|E_x|,|E'_x|)\), at most \(\gamma^{-1}\) times its uniform mass on T. This removes a potential rare normalization factor in pricing shared tags; no symmetric-difference rate is proved.

When comparing a shared tag, remove the center normalization of its axial frame by a coarse vertex gauge. In each arm the native frame \(\mathrm{axial}(\mathrm{center})^{-1}\mathrm{axial}(z)\) becomes raw root-to-offset transport. This is an ordinary gauge of the coarse connector and does not alter a coarse plaquette trace or the conditional laws of the subsequent central noises. The resulting path from shared root to offset uses deterministic ordered coordinate legs. Under uniform root and the actual product roll law w for the offset, crossing a fixed edge fixes three transverse endpoint coordinates, with masses bounded by \(C/(L\sqrt J)\) each. Thus its crossing probability is at most \(C/(L^3J^{3/2})\), as in the [weighted route bound](2026-12-02-nonlinear-quiet-weighted-edge-influence.md). Restoring the tag-law density costs at most \(\gamma^{-1}\). Unlike comparison of center-rooted paths in a fixed axial chart, the root is genuinely diffuse in the conditional shared-tag measure.

Let \(D_1=\sum_e|U_e-V_e|\) in the padded common gauge. Telescoping the two root transports and the straight connector shows that the conditional expected sum of weighted raw connector discrepancies **on shared site tags** is at most \(C_\gamma D_1/(L^3J^{3/2})\), using the actual straight connector's smaller individual crossing weight. At a frame mismatch charge at most a bounded scalar error. On shared site tags couple or integrate the exact independent bond laws; the [conditional bond comparison](2026-12-02-bond-selector-conditional-moment-jump.md) adds a cutoff-sized jump for a bond that switches. Consequently, for a simple target plaquette and a fixed interior bond cutoff \(0<c<1\), the absolute difference of the two **conditional expected** normalized traces is bounded by
\[
 C_{\gamma,c}\sum_x |E_x\triangle E'_x|/|T|
 + C_{\gamma,c}\,D_1/(L^3J^{3/2})
 + C c\sum_b\Pr(\text{bond switch at }b,\text{ shared site tags}).
\]
The finite sums are over the target's involved vertices and bonds. Fixed subsequent central noise multiplies the conditional mean by its fourth character scalar and does not increase this bound.

This is a genuine conditional compact comparison on fallback fields without uniform quietness. The branch conditions, numerical axial factor, eligibility symmetric difference and bond switch probabilities still need control under the actual paired prior. No arbitrary-depth weighted source estimate, interacting spatial upper or mass gap follows. Independent internal review checked the slab average and the conditional-law comparison.

The [embedded root fixture](2026-12-02-axial-root-average-coupling-fixture.mjs) checked 120 averaged axial costs and eligible fractions in an Abelian subgroup, in dimensions one through four. It does not establish the selected numeric factor or actual branch probabilities.

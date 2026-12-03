# Genuine compact blocking strictly reduces the guarded high-pass part in physical units

2026-12-02 UTC. This changes the stability test from summability of all raw quiet radii to a distinction between coarse cell means and fluctuations. It controls a relative nonlinear step on common quiet charts; it does not prove the required sustained mixing of the actual source.

## Separate direct coherent transport from frame contributions

Use the [weighted-frame physical step](2026-12-02-weighted-frame-physical-link-stability.md) with its actual minimizing branches. For two fine inputs in the same quiet gauge write the quaternion **vector** difference \(\Delta_e=U_e-V_e\), not just its length. Choose radius \(\delta\) for every endpoint route and direct connector, including the partial straight prefixes and suffixes used when telescoping. The actual padded patches contain these partial paths. The two weighted-centered endpoint frames and all such transports are \(1+O(\delta)\). In the raw connector difference, the direct path contribution is a sum of \(\Delta_e\) conjugated or multiplied on opposite sides by those near-identity factors. It differs from the **linear straight incidence sum** \(A\Delta\) by at most \(C\delta A|\Delta|\) pointwise, by bi-invariant product bounds. The weighted-centered frame difference terms are at most \(C\delta C_{\rm route}|\Delta|\) as in the physical-step proof. Normalization of the two bond means costs \(1+C\delta\). Thus it suffices to sharpen the Schur bound for A when its fine input has negligible cell means, rather than asking for \(\sum\delta J<\infty\) before seeing any contraction.

## Exact mean-zero cells and residue cancellation

Partition the embedded fine lattice into aligned \(L^4\) cells, using a separate copy of the same partition for each positive edge direction (edge indexed by its tail). Let P be the orthogonal projection onto constant vectors on each cell and direction. The direct incidence kernel for one orientation is the product of \(s=a*b_L\) in its longitudinal direction and three copies of \(a=u_L^{*J}\) transversely. Here \(b_L\) is the L-point indicator. All these scalar sequences are symmetric unimodal up to a translation; this is preserved by convolution with an interval (the discrete difference at a site is the entering endpoint value minus the leaving one). Consequently
\[
 \operatorname{TV}(a)=2\|a\|_\infty\le C/(L\sqrt J),
 \qquad \operatorname{TV}(s)\le C/\sqrt J
\]
by the actual roll bound. Their total masses are 1 and L and their stride-L residue masses are \(1/L\) and 1 respectively. These residue identities are exact because \(a\) has a uniform radix digit and \(b_L\) runs through each longitudinal residue. Use either an unwrapped embedded box or a compatible periodic grid with no alias of the relevant support.

For any one of these one-dimensional kernels k, let \(\bar k\) be its block-constant average on the aligned L-cells. Summing \( |k-\bar k| \) within each cell is bounded by L times its total variation there. Summing over a fixed residue, there is only one selected point per cell, whose deviation from its cell average is bounded by the cell variation. Thus
\[
 \|k-\bar k\|_{\ell^1}\le L\,\operatorname{TV}(k),\qquad
 \sum_{x\equiv r\bmod L}|k(x)-\bar k(x)|\le\operatorname{TV}(k).
\]
The averages have the same ordinary masses, and the same residue masses in these cases. The product cell average of a product kernel is the product of these cell averages. Telescope this difference in the four factors. The absolute row sum of \(A-AP\) is at most \(C L/\sqrt J\) by the ordinary variation bound and the other factors' masses. Its column sum is at most \(C/(L^3\sqrt J)\) by the stride variation bound and the other factors' residue masses: coarse centers differ by stride L, so a fixed fine edge samples one such residue. Consequently \(\|A-AP\|_{\ell^2\to\ell^2}\le C/(L\sqrt J)\), whereas \(\|AP\|\le1/L\).

For a local set of requested coarse links these bounds hold by enlarging to the aligned padded fine cell domain and then restricting the output. Let \(\|\cdot\|_{\rm phys}=a\|\cdot\|_{\ell^2}\) be the link one-form norm in four dimensions. The nonlinear remainder of direct transport and the two frames contribute \(C\delta(J+5)\|\Delta\|_{\rm phys}\), using the [route Schur bound](2026-12-02-weighted-frame-physical-link-stability.md). Hence the actual guarded one-step comparison has
\[
 \|\Delta'\|_{\rm phys}
 \le (1+C\delta)\|P\Delta\|_{\rm phys}
     +C(J^{-1/2}+\delta(J+5))\|\Delta\|_{\rm phys}.
\]
Common fresh full-strength output noises drawn in the chosen aligned output gauges preserve this **norm inequality**; it is not a claim that they preserve the projection. If \(P\Delta=0\), or is sufficiently small, this is a strict physical contraction at deep stages with \(\delta J\to0\), despite the impossibility of summing all raw guard radii. Coherent cell means retain leading scale one, as in the Abelian-holonomy test.

This is a deterministic nonlinear high-pass comparison, not a Taylor coefficient. Cellwise vector cancellation is gauge-specific and is not known to persist under the actual next blocking, even with a valid current chart. Likewise no actual source weighting establishes that the inherited fine differences have sufficiently small coherent means at every scale. The open quantitative requirements are leakage into coherent modes, chart changes, the actual rare response, and physically normalized stress (including signed forced terms). Massless comparators can exhibit this same smoothing of fast fluctuations; it does not generate mass or exclude a surviving low/neutral channel. Independent internal review checked the partial-path guard, both variation estimates, residue factors and physical scaling.

The [exact integer fixture](2026-12-02-high-pass-residue-variation-fixture.mjs) checks 768 shifted cell-average and residue variation identities across actual roll geometries. No actual quiet-chart frequency is inferred.

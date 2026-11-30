# The actual fallback posterior admits a disjoint-cell product lower comparison

**2026-11-30. Fixed retained scale in the same pinned Wilson history. Conditional lower bound on increasing fallback events, not an asserted percolating cluster or a correlation rate.**

The [prescribed-path upper bound](2026-11-30-pinned-posterior-fallback-path-bound.md) is compatible with large connected components. The [rough-face converse](2026-11-30-pinned-fallback-rough-face-witness.md) gives a useful comparison in the opposite direction on the actual finer posterior, without assuming finite-range dependence of its sites.

For block ratio L of the step \(m+1\to m\), assign every coarse site x the disjoint fine cell \(\operatorname{embed}(x)+\{0,\dots,L-1\}^4\) modulo the period. It lies within its frame patch. In the cell take the \((0,1)\)-plane squares with both in-plane base coordinates even and at most \(L-2\), and any transverse coordinates in the cell. This gives \(k=\lfloor L/2\rfloor^2 L^2\) pairwise vertex-disjoint test faces. At this scale the [pinned frame formation](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L47-L110) guarantees that a tested face whose chord exceeds \(r=\sqrt{4t^2-t^4}\) forces fallback, provided the actual frame threshold is \(t<\sqrt2\). The alternative central-face version below requires only \(t<2\). The actual numerical t is not read out or chosen here.

Let \(H_x\) be the event at least one face passes this witness test, and let \(A_x\) consist of one pivot bond per face. Hold the exterior of \(A_x\) fixed and condition on **all** observed \(V_m\). Under product Haar on the pivots the probability of no witness is exactly \(h^k\), \(h\) the Haar chord-cap mass at r, by separate Haar multiplication/inversion in every face. The pointwise posterior likelihood ratio on this variable set is at most \(e^{\Lambda_x}\), where
\[
 \Lambda_x=d_{m+1}k+2c_m|D(A_x)| .
\]
Here \(D(A_x)\) is the union of affected output reads and the prior per-link bound \(d_{m+1}\) can use the actual \(2\beta_{m+2}\,\mathrm{penalty}\) or its fixed-level pinned bound. The source of this comparison is the actual shared-tag/product-noise kernel as used in the [local Bayes result](2026-11-30-pinned-posterior-fallback-path-bound.md), not bare Wilson independence. The estimate requires \(N\ge m+2\). Integrating conditional mass separately on the two events shows
\[
 \Pr(H_x\mid U_{A_x^c},V_m)\ge
 \frac{1-h^k}{1-h^k+e^{\Lambda_x}h^k}.
\]
In particular the union likelihood charge does not have to be paid for each face separately. A single-pivot alternative is to apply the same odds comparison one face at a time: if \(\Lambda_1\) bounds the log ratio for one pivot, the no-witness probability is at most \(\big(e^{\Lambda_1}h/(1-h+e^{\Lambda_1}h)\big)^k\). The better of these valid bounds can be used. A single central hinged face is contained in the cell and can instead use \(k=1,r=t\) when \(t<2\).

Events \(H_y\) at other coarse sites are measurable off \(A_x\). Thus the displayed lower bound also holds given \(V_m\) and previously exposed witness statuses. Use independent uniforms in a sequential sampling of these statuses, with \(p_*\) a common lower bound. The same uniforms then realize an independent Bernoulli(\(p_*\)) field below the witnesses and therefore below the actual fallback field (the hidden U can be sampled conditional on the witness statuses thereafter). Every increasing crossing probability for the actual posterior is at least the corresponding independent-site probability. This does not establish a crossing without sufficient \(p_*\).

For an explicit parameter diagnostic, all pivots are in a cell of coarse physical radius one, and the [single-step input footprint](2026-11-30-masked-pinned-rg-fine-separator.md) puts affected anchors within coarse radius \(J(m+1)+6\). Thus \(|D(A_x)|\le 4(2J(m+1)+13)^4\), independent of L with J fixed. The upper bound for the log odds of no witness is
\[
 k(\log h+d_{m+1}) + 2c_m|D(A_x)|-\log(1-h^k).
\]
The sign and size require the *actual* parameters. Sending L to infinity while all other constants remain fixed is not a step on the pinned trajectory and cannot justify a typical large cluster there.

Independent integer checks gave 9, 100 and 441 disjoint faces at L=3,5,7. In a finite odds-extremizer with Haar no-witness probability \(1/64\) and likelihood ratio range factor 5, the lower witness probability is exactly \(63/68\), not \(63/(5\cdot64)\). These are checks of the geometry and comparison, not Wilson ensemble data.

This shows why finding breaks on each prescribed path is not equivalent to proving small clusters. No numerical comparison threshold, transmission through active edges, or feedback from the fluctuating input to the physical trace has been established. Do not infer percolation, nonpercolation or a mass gap from the symbolic comparison.

# Small fresh-seam coupling gives a uniform local effective Wilson interaction

**2026-11-30. Exact conditional expansion with numerical constants, valid only near the disconnected seam.**

Use the [quaternion incidence graph and fourth-order calculation](2026-11-30-embedded-seam-first-quartic-wilson-response.md). Condition on all noncross links, arbitrary on both sides, and integrate the independent SU(2) cross links q. Set
\[
 Z(\lambda;U,V)=\int e^{\lambda\sum_{e} h_e(q;U,V)}\,dH(q),\qquad
 L(\lambda;U,V)=\log Z(\lambda;U,V)
\]
on the branch at zero. U denotes the old-cube noncross data and V the exterior data. The graph of seams has degree **exactly six**: at a vertex \((x,s)\), if x lies on k outward sides, the three tangential dimensions give \(6-(k-1)\) within-side moves, and there are k−1 corner moves. This count and the uniform \(|h_e|\le1\) do not depend on either box.

Let \(D=6\), \(r=\log(1+1/(4 e^2 D^2))\). For \(|\lambda|\le r\), expand each bond factor as \(1+(e^{\lambda h_e}-1)\). Edge subsets decompose into vertex-disjoint connected edge polymers C, with activity z(C) bounded by \(q^{|C|}\), \(q=e^r-1\), and \(|C|\) counting edges. Independence gives the hard-core polymer gas exactly, even for complex λ. At a graph vertex there are at most \(D^{2j}\) connected j-edge subsets containing it: each admits a deterministic Euler traversal after doubling all edges, giving an injective assignment to walks of length 2j starting there. A polymer has at most \(|C|+1\) vertices. Thus
\[
 \sum_{C\ni v} |z(C)|e^{|C|}e^{|V(C)|}
 \le e\sum_{j\ge1}(D^2 q e^2)^j=e/3<1 .
\]
Apply the [Kotecký–Preiss expansion](https://www.math.ucla.edu/~biskup/290k.1.24w/PDFs/Kotecky-Preiss.pdf) to activities with absolute weights \(e^{|C|}\), using size function \(|V(C)|\). The incompatibility bound follows by summing over a polymer's vertices. A zero-activity dummy polymer on v gives the per-vertex absolute sum bound one for the connected log-clusters touching v, **with** the weight \(e^{\sum_C |C|}\) including repetitions. The positive margin also gives the analytic branch on a neighborhood of the closed r disk. There is no bound claimed here on the unrooted total log independent of volume.

## Interactions of changes on the old side

Take two arbitrary old-cube environments U,U′ differing on some internal links, leaving V fixed. Let S be the endpoints of the seam graph edges whose h can change. Each changed internal link affects at most three seam faces, hence \(|S|\le6\) per edited link, because only outward sides normal to one of the other three coordinate axes can use it. A change on an old wrap link away from every h affects no term. The affected polymer log terms must touch S. The branch comparison satisfies \(|L(\lambda;U',V)-L(\lambda;U,V)|\le2|S|\) throughout the r disk. The [Haar cancellation](2026-11-30-embedded-seam-first-quartic-wilson-response.md) shows the Taylor coefficients through degree three of Z are independent of U for each V, so the same is true for L. Cauchy then yields the sharper bound
\[
 |L(\lambda;U',V)-L(\lambda;U,V)|
 \le 4 |S| (|\lambda|/r)^4,\qquad |\lambda|\le r/2 .
\]
The absolute Cauchy coefficient bound is geometric in degree and the prefactor volume-independent for any fixed edit.

For two disjoint sets of old-link edits, define the mixed difference using all four choices (neither, either, both). Let S₁,S₂ be the corresponding seam-vertex sets, and d their graph distance. Only connected clusters visiting both sets survive the mixed subtraction. Their union contains a path between the sets, so the weighted rooted bound gives a prefactor \(4\min(|S_1|,|S_2|)e^{-d}\) throughout the r disk. The same Taylor cancellation gives
\[
 |\Delta_1\Delta_2 L|
 \le 8\min(|S_1|,|S_2|)\,e^{-d}(|\lambda|/r)^4,\qquad |\lambda|\le r/2.
\]
If no incidence-graph path exists the mixed difference is zero. This is an actual conditional locality estimate for the effective Wilson seam action at small coupling, uniform in box and in noncross background. It is not a statement that averaging over U and V preserves the same connected response bound; those fields have their own Wilson correlations. The metric is in seam links, not a proven physical correlation length. Finally the full-strength join has \(\lambda=\beta_2\), outside this disk in the UV. Neither analyticity nor the smallness of this effective interaction may be continued to that endpoint without new work.

# Gauss-projected Wilson cut with arbitrary spatial action

December 4, 2026 UTC · Track A / C–D1 · reviewed base `229e76277ae651d515790f9fc61ce4aaca04e854`. The [strong-coupling neutral-cut proof](2026-12-04-wilson-strong-coupling-neutral-time-cut.md) required both couplings small. Exact Gauss averaging on **one time cut** retains a spatially local, fourth-order inter-slice interaction estimate with *no smallness of the spatial action*. The temporal expansion still requires a small temporal coupling \(b\); this is not the isotropic weak-lattice-coupling limit.

## Real cut and complex temporal expansion

Use a finite cubic spatial torus of side lengths at least six, with fixed arbitrary boundary slice link configurations \(x,y\). For Haar site variables \(g_v\), a spatial edge \(e=(v,w)\) has temporal plaquette \(x_e g_w y_e^{-1}g_v^{-1}\). With \(Z_1(b)=\int e^{b\operatorname{Re}U}\,dU\), the exact Gauss-projected normalized kinetic kernel is
\[
 G_b(x,y)=\int\prod_e
 \frac{\exp[b\operatorname{Re}(x_eg_w y_e^{-1}g_v^{-1})]}{Z_1(b)}\, \prod_v dg_v .
\]
The actual transfer \(T=M G_b M\) has spatial half-action \(M\); no comparison of phase marginals or independent-field assumption is made.

Expand the product as \(1+W_e\), with \(\|W_e\|_\infty\le8|b|\) on a fixed small complex disk and exactly zero Haar mean in either endpoint variable. Polymers are connected edge subsets of the spatial graph, linked by shared vertices. A polymer with any degree-one vertex vanishes **before** taking absolute values. Each surviving nonempty support therefore has at least four edges. On a disk \(|b|\le b_*\) with \(b_*>0\) universal, the [Kotecký–Preiss estimate](https://doi.org/10.1007/BF01211762) gives a uniformly convergent log expansion and a bounded sum rooted at any vertex or edge. For example take \(b_*=(20000e^2)^{-1}\). Set \(a(P)=\#\) vertices of \(P\le2\#P\); an edge has at most ten edge-neighbors, and each vertex is incident to at most six edges. The rooted majorant \(6\sum_{n\ge1}10^{2(n-1)}(8b_*e^2)^n\) is smaller than \(1/2\), giving strict slack. This applies uniformly to all \(x,y\), no matter how rough. Use the analytic branch of \(\log G\) that is zero at \(b=0\). All log terms vanish to order at least four. The rooted estimate plus the maximum modulus principle gives \(|\log G_b(x,y)|\le C |V|(|b|/b_*)^4\), where \(|V|\) is the number of spatial sites.

## The exact leading interaction and its spatial localization

At fourth order a surviving polymer must be a square. For a simple oriented loop of length \(\ell\), normalized character expansion and Haar matrix-coefficient orthogonality give
\[
 w_{\rm loop}=\sum_{j\ge1}r_j(b)^\ell\chi_j(x_{\rm loop})\chi_j(y_{\rm loop}),
 \qquad r_j=I_{j+1}(b)/I_1(b).
\]
At the degree-two gauge vertices the representation labels must match and each integral pays one reciprocal representation dimension, cancelling the dimension in the edge coefficient. Inverses under reversing the orientation do not change the real SU(2) characters. Since \(r_1=b/4+O(b^3)\) and \(r_j=O(b^j)\) for fixed \(j\), the leading coefficient is
\[
 \log G_b(x,y)=\frac{b^4}{256}\sum_{p\ {\rm spatial}}\chi_1(x_p)\chi_1(y_p)
        +O\!\left(|V|(|b|/b_*)^6\right).
\]
The five-edge order is absent: there is no 5-cycle on the stated torus, and a four-cycle plus a fifth edge has either a degree-one vertex or a forbidden chord making a triangle. The square's order-five term vanishes by the exact parity of its character expression. Clusters containing two nonzero activities start at order eight. Uniform log bounds and Schwarz on the disk give the displayed remainder without truncating the spatial action.

If \(x\) changes only on edge set \(X\) and \(y\) only on \(Y\), use the four-term **mixed difference** of \(\log G\) between the original and edited configurations. It kills every connected log cluster avoiding either set. If \(D\) is the minimum distance between the sets in the spatial edge-sharing graph, such a connected union contains at least \(D+1\) distinct edges, and a nonzero term always contains at least four. Rooting on the smaller set, using the same absolute bound, and applying the analytic zero-order estimate yields
\[
 |\Delta_X^x\Delta_Y^y\log G_b|
 \le C\min(|X|,|Y|)(|b|/b_*)^{\max(4,D+1)} .
\]
Empty sets give zero. This is an actual conditional interaction estimate, not a bound on the later covariance after averaging \(x,y\) under the spatial law. \(M(x)M(y)\) cancels exactly in this mixed log difference, permitting arbitrary strong spatial coupling.

## What can be paid for the complete transfer

At real \(0<b<b_*\), let \(\delta=C|V|(b/b_*)^4\). The pointwise bounds \(e^{-\delta}\le G_b\le e^\delta\) give \(\operatorname{Tr}T^2\le e^{2\delta}(\int M^2)^2\) and \(\Lambda\ge e^{-\delta}\int M^2\) by the trial vector \(M\). For the vacuum-normalized positive transfer \(A=T/\Lambda\) the true heat trace therefore satisfies
\[
 Z_N=\operatorname{Tr}A^N\le Z_2\le e^{4\delta},\qquad N\ge2 .
\]
The ground-state-transformed kernel is a reversible Markov kernel. Its density relative to normalized \(M(y)\psi_0(y)\,dy\) is at least \(e^{-2\delta}\) by the same pointwise comparison and the exact normalization in each row. Thus the common minorization gives nonvacuum ratios \(\lambda_j/\Lambda\le1-e^{-2\delta}\) (apply oscillation contraction to the ground-state-divided eigenfunction; at each finite regulator the positive continuous vacuum is bounded away from zero). These useful bounds **pay the whole slice size**. They do not control the infinite-volume heat gap when \(|V|b^4\) grows. Neither the local mixed difference nor a global one-step minorization alone proves decay of the normalized native trace in the isotropic physical regime. The next challenge is actual source-weighted cancellation of the extensive and collective parts, not further optimization of \(b_*\).

Separate internal review checked the factor \(1/256\), square parity, connected-rooted mixed differences, arbitrary spatial action, and vacuum normalization. [Exact quaternion fixture](verify-wilson-gauss-cut-arbitrary-spatial-action.mjs) passed 259 Haar-square/majorant checks, including 141 nonzero square witnesses using degree-two Haar contractions. No external review, novelty claim, physical-scale spectral bound, or mass gap.

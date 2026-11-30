# The fresh links at the Wilson seam do not transmit the mark before fourth order

**2026-11-30. Exact fundamental SU(2) Wilson Taylor coefficient at a disconnected seam. Does not control full-strength gluing.**

In the [embedded-cube comparison](2026-11-30-embedded-cube-wilson-period-comparison.md), hold the interior coupling and the old wrap-bank coupling fixed at any nonnegative values. Hold the unmarked exterior fixed in law, independent of the old cube when the new seam is inactive. Turn on only the mixed-vertex destination faces A, with coefficient λ (do not tie λ to the old-bank thinning yet). For any integrable bounded mark Y on the old cube, including the fixed raw projective trace product difference, the first three derivatives of the **normalized** expectation in λ vanish at zero. The first potentially nonzero term is an explicit boundary-plaquette response.

## Graph of active face incidences

Let \(\mathcal E_\times\) be the oriented links between I and its exterior, choosing the orientation from inside to outside. Each face in A contains exactly two distinct cross links. It either has two adjacent inside vertices, joined by an internal link, or one inside corner vertex. Label a cross link by its inside vertex x and its outward normal side s.
- A face with two inside vertices couples \((x,s)\) and \((y,s)\) at nearest neighbors on one side. Call this a horizontal edge.
- A one-inside-vertex face couples \((x,s)\) and \((x,s')\) for two distinct outward coordinate directions at x. Call this a vertical edge.

Each unordered cross-link pair occurs in at most one A face. These claims hold even for destination width n+1 with n≥3. At λ=0 condition on every noncross link. The cross link variables are independent unit quaternions uniform on S³. For an oriented graph edge i→j the normalized plaquette trace has the form
\[
 h_{ij}=\langle q_j,A_{ij}^{-1}q_i B_{ij}\rangle_{\mathbb R^4}.
\]
Here A_{ij} is the directed internal path (one link for a horizontal edge, identity for a vertical edge) and B_{ij} the directed exterior path (one link or a two-link corner path). The transpose gives the same real plaquette trace on reversing the edge.

A Taylor monomial with an odd degree in any q vanishes by the sign symmetry q↦−q. Repeating one face twice gives 1/4, independent of noncross data, since \(\mathbb E qq^T=I/4\). At degree three the only surviving graph is a triangle. Horizontal edges change x but preserve s; vertical edges change s but preserve x. A triangle cannot combine the two types (one change of only one coordinate cannot close), and no triangle is all horizontal on the bipartite side grid. Thus each surviving triangle is all vertical and its coefficient depends only on exterior links. At each order ≤3 the conditional Taylor coefficients of the crossed seam weight are independent of the old-cube links. Independence with Y in the λ=0 law and normalization cancel them from \(\langle Y\rangle_\lambda\), despite the actual seam having nonzero third-order exterior terms.

## Quartic coefficient

At degree four, repeated-face terms are constants: four copies of one face give 1/8 by the fourth moment of one S³ coordinate, and two doubled distinct faces give 1/16, conditioning on the shared link if they share one. All odd-degree graph terms vanish. The remaining terms are simple four-cycles. Integration around a k-cycle traces the product of the corresponding real four-dimensional orthogonal maps, with a factor \(4^{-k}\). The real trace of \(q\mapsto a q b\) is \(4\,\mathrm{tr}_{\rm norm}(a)\mathrm{tr}_{\rm norm}(b)\), as follows by expanding in the quaternion basis and noting that all non-scalar bilinear terms have trace zero. Hence for k=4 the conditional coefficient is \(4^{-3}\) times the product of the internal and external cycle traces. Four distinct faces have 24 permutations, canceling the Taylor factorial.
- A completely vertical cycle remains at one x and has trivial internal path.
- A mixed cycle has two horizontal edges at two side labels that move between the same two x's in opposite directions. Its internal path retraces one link and is trivial.
- A completely horizontal cycle lies on one fixed side; its four steps encircle an elementary transverse square. Its two traces are the old interior boundary plaquette and the parallel exterior plaquette one cell across the same side. The latter lies entirely outside I.

The first two cases again cancel from the normalized Y moment. Consequently at each fixed cutoff and geometry
\[
 \langle Y\rangle_\lambda
 =\langle Y\rangle_0+
 \frac{\lambda^4}{64}
 \sum_{\text{transverse elementary squares on the eight sides}}
   \operatorname{Cov}_{I,0}(Y,\mathrm{tr}_{\rm norm}U_{\rm in})\,
   \mathbb E_{E,0}\mathrm{tr}_{\rm norm}U_{\rm out}
 +O_{N,p,p',Y}(\lambda^5).
\]
This is a finite Taylor expansion, not a statement that the displayed coefficient must be nonzero. The count in the sum is \(24n(n-1)^2\); each side has three tangential coordinate pairs and the remaining tangential coordinate has n choices. Distinct outward sides remain distinct terms even when their exterior layers refer to the same coordinates. Any fixed finite old-bank coupling is allowed, so the fresh part of a jointly varied path still starts at fourth order when compared to the same old-bank setting with no crossed faces.

Exact incidence enumeration at n=3 and 4 verified the graph has respectively 648 and 1536 face edges. The triangular cycle counts are 96 and 128, all vertical. Horizontal four-cycle counts are 288 and 864. Mixed four-cycles number 288 and 576; there are 48 all-vertical four-cycles in each. The expansion does not control the response from thinning W, the bulk β retune, or the fresh bank at the needed λ=β₂, which actually grows as the mesh is refined. A next test is whether bounded face-incidence and the zero-through-cubic cancellation yield a constructive uniform *small seam strength* effective interaction expansion, prior to any extension to full strength.

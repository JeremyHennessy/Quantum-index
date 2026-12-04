# Dimension-free precision for simultaneous coupled Wilson pairs

December 4, 2026 UTC. Track A, C/D1. This builds on the [exact single-pair quadrature](2026-12-04-wilson-two-link-exact-scalar-quadrature.md). It answers whether one may apply that rule simultaneously to a number of *internally coupled* pairs growing with volume without paying that count in precision. For total fixed degree the answer is yes. This is not a mixing statement or an iteration through overlapping layers.

## Geometry and theorem

Choose a collection of two-link blocks on the original finite periodic Wilson lattice. Each pair consists of opposite parallel edges sharing exactly one plaquette, and no original plaquette contains variables from two different blocks. Condition on the full complement K. The original product Haar action then factors over blocks, with the shared plaquette retained inside each two-link law. Let \(E_j\) denote its exact normalized conditional integration and \(Q_j\) the positive angularly integrated quadrature. In each block the link changes of coordinates are exterior-dependent quaternion isometries and preserve real polynomial degree.

Let \(P\) be a real polynomial of total degree at most D in the chosen link coordinates, with arbitrary exterior coefficients; use its sup norm on the product of block spheres at each K. Let \(d_D\) be the dimension of the real polynomials of total degree at most D restricted to \((S^3)^2\), at most \(\binom{D+8}{8}\). Give each block its uniform error certificate \(|Q_jp-E_jp|\le\epsilon\|p\|_\infty\), and take \(\delta=d_D e^{22\beta}\epsilon\le1\). Then
\[
 \left|(\bigotimes_j Q_j)P-E_W[P\mid K]\right|
    \le D\arcsin(\delta)\|P\|_\infty .
\]
For D=0 the error is exactly zero. The number of blocks does not enter. Setting a prescribed mesh-power \(\delta\) needs only \(O(1+\beta+D+\log(d_D/\delta))\) θ nodes per pair in the preceding analytic rule. This counts nodes per pair, **not** a statement that the global tensor algorithm has that runtime. A local term uses only the blocks it hits, with the other factors cancelled by normalization.

A concrete extensive induced matching uses one orientation μ and three transverse base coordinates i,j,k. Take i mod 4 in {0,1} and j+k even, on a torus with these compatible even lengths and nonaliasing geometry. Selected μ-links at fixed longitudinal base meet along paired i neighbours only. Other transverse neighbours violate parity, and the period-four gaps exclude another i neighbour. Each pair lies in one μ–i Wilson face, and distinct blocks share no incident face. The selection includes exactly one quarter of all μ-links (one sixteenth of all links in the isotropic four-direction count). Restricting to complete pairs in a smaller probe region is allowed; no condition on the exterior marginal follows from the matching.

## Proof

Fix K. For a nonnegative block polynomial p, let K_D be the reproducing kernel of the restricted degree-D space in \(L^2\) of product probability Haar. The space and measure are invariant under the transitive \(O(4)\times O(4)\) action. Thus \(K_D(x,x)=d_D\) by integrating the diagonal, and \(|K_D(x,y)|\le d_D\) by Cauchy–Schwarz. Reproduction gives \(\|p\|_\infty\le d_D\int p\,dH\). Moreover the raw block exponent lies between −11β and +11β, even at rough exteriors, so the normalized block density relative to H is at least \(e^{-22\beta}\). Hence
\[
 |Q_j p-E_j p|\le\delta E_j p\qquad(p\ge0).
\]
When δ=0 the conclusion is immediate. Otherwise the linear maps
\[
 S_j(t)=E_j+(t/\delta)(Q_j-E_j),\qquad -1\le t\le1,
\]
are positive on the block polynomial cone and send the constant 1 to 1. In particular they are sup contractions on real polynomial sections by applying positivity to \(M\pm p\). No assumption of total-variation proximity is needed: the quadrature measure can be singular to Haar. Apply the maps to polynomial sections sequentially in *disjoint* variables with the same fixed K. Positivity is preserved pointwise, and integration does not raise remaining degrees. Thus \(f(t)=(\bigotimes_j S_j(t))P\) stays bounded by \(\|P\|_\infty\) on [-1,1]. A monomial hits at most D blocks, and every unhit factor contributes exactly one, so f has scalar degree ≤D. The classical [Bernstein derivative inequality](https://ems.press/content/serial-article-files/32170#page=2) gives \(|f'(t)|\le D\|P\|_\infty/\sqrt{1-t^2}\). Integrate from 0 to δ. In particular the error is at most \((\pi/2)D\delta\|P\|_\infty\).

The argument concerns total degree, not bounded degree per block. Even in a two-state product model with exact moment \(1-\eta\) and approximate moment 1 per independent block, the product of all M test factors has gap \(1-(1-\eta)^M\). Uniformly increasing source degree can lose control. Conversely a weighted average of bounded-degree local polynomials, even with growing support, still has bounded total degree; its coefficient envelope belongs in the sup norm, not in a block count.

## Scope, verification and next use

If a bounded or integrable remote F is K-measurable, the original pairing error is at most \(D\arcsin(\delta)\|F\|_{L^1(W)}\sup_K\|P\|_\infty\). A reflected budget can instead be used when the whole affected probe, its exterior dependencies and F obey the actual disjoint reflection-half hypotheses. A fixed degree and a polynomial mesh envelope can therefore pay a single dense disjoint block layer at physical normalization, without approximate product-independence or accumulated per-link error. This does not bound propagation of the retained exterior function, make it polynomial for another overlapping layer, or identify the full pinned Ψ. No spectral or mass-gap result follows.

Independent internal referee checked the normalized density floor, polynomial cone, block degree mechanism and matching geometry; the symmetric interpolation uses both sides of the same checked cone inequality. [Fixture](verify-dimension-free-wilson-pair-layer.mjs) checks exact finite-state tensors and interpolation in 60 cases and the explicit matching at 1,448 selected torus sites. It is not a continuous Wilson simulation. The concurrent [growing-forest swap-bond calculation](2026-12-04-wilson-growing-forest-swap-bond-screening.md) concerns a distinct original-law endpoint screening mechanism and its retained exterior, not this fixed-degree certification. Its analytic review is a separate task.

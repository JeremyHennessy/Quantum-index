# A site-singlet seam is prior art; its probability does not give whole-band deletion

December 7, 2026 UTC · Track B · base `9cd51d66c5ab99df03181379fd385f0f83fe4231`. Additive audit. The frozen Theorem 2 and Readiness B are unchanged.

## Correct comparison with the closest precedent

[Draper–Gupta arXiv:2610.23681v1](https://arxiv.org/html/2610.23681v1#S3.SS3), §3.2 Eq. (48), §3.3 Eqs. (49)–(54), already supplies the finite-period transfer construction for both an individual link irrep and a **chosen invariant intertwiner** at a vertex, with the same fixed incident labels. It does **not** merely insert the full gauge-singlet projector. Equation (53d) carries the selected Clebsch–Gordan labels Γ and (54) divides by the original unseamed partition. A complete cut-adapted Γ basis can resolve the diagonal proper-subset total representation; summing its selected probabilities then gives the single-cut soft projection probability. This follows by the ordinary resolution of the projector into its rank-one basis projections, rather than inventing a new seam. Section 3.4 Eqs. (55)–(61) and the numerical part concern an anisotropic Hamiltonian extrapolation; that is not an assumption needed for the finite-period algebra itself. [Zache–González-Cuadra–Zoller](https://arxiv.org/html/2304.02527v2), model and truncation, Fig. 1 and App. A, already identifies partial diagonal color with an internal recoupling edge. [Baez](https://arxiv.org/abs/gr-qc/9411007) supplies the fixed-graph invariant-space realization. The manuscript should explicitly credit all three, not distinguish itself by the existence of an observable for a chosen intertwiner or of a partial-color projector.

The theorem's candidate distinction is the Wilson-specific estimate on a physical low spectral subspace and its independently priced same-period signed insertion statement. Here are precise non-implications separating those layers. Neither comparator is a Wilson transfer.

## Complete diagonal data in one basis can miss a crossing cut

Use six equal SU(2) labels n, a unit vector v given by the three bivalent singlets (12),(34),(56), and let P be a crossing pair (13) soft projection with inclusive highest-weight cutoff K<n, q=⌊K/2⌋. Spins 1 and 3 each have reduced density I/(n+1), by Schur on the two distinct singlets, and their combined reduced density is the product. Decomposing the coupled pair gives
```
p = <v,Pv> = Σ_(j=0)^q (2j+1)/(n+1)^2 = (q+1)^2/(n+1)^2.
w = (Pv−pv)/sqrt(p(1−p)).
```
The span of v,w is invariant under P: its restriction is the rank-one matrix with diagonal p,1−p and off-diagonal √(p(1−p)); this follows from P²=P. In **any** orthonormal intertwiner basis containing v, the states ψ±=(v±w)/√2 have identical probabilities for every basis vector, as w is perpendicular to v. Their chosen crossing-cut probabilities are 1/2±√(p(1−p)). At K/n→1/4 the difference tends to √63/32. Fixed-link occupations, full Gauss-singlet labels and the entire chosen basis's diagonals agree. This is not a barrier to measuring the crossing observable directly in its own recoupled basis; it is a barrier to inferring it from the wrong set of diagonals.

## Even the right soft projection's thermal probabilities at every period do not pay the low-band angle

Fix r≥2 and a single projection P equal to the first coordinate projector on C^r⊕C^r. On the first r eigenvectors prescribe projected Gram block G; use the two orthogonal columns of blocks
```
U(G) = [[sqrt(G), −sqrt(I−G)],[sqrt(I−G), sqrt(G)]].
```
Orthogonality follows by functional calculus because the roots commute. Take G_1=I/r and G_2=J/r where J is the all-ones matrix. Both have declared diagonal 1/r, and both complement blocks have diagonal 1−1/r. Take identical strictly positive simple eigenvalues λ_j, with top r in the original band and remaining r strictly below. Define A_i=U(G_i) diag(λ) U(G_i)*. The two positive operators have the same full spectrum, original partition Tr A_i^N and exact soft trace Tr(P A_i^N)/Tr A_i^N at **every** period N. Their squared top-band angles differ:
```
||P Π_U(A_1)||² = 1/r,    ||P Π_U(A_2)||² = 1.
```
This uses the maximal eigenvalue of the respective Gram block. The right side persists despite soft probability of order 1/r: choose λ_1=1, top r simple and ≥1/2, and all remaining λ positive and ≤r^(-2). Then for every integer N≥1 the loss is bounded by 1/r+r·r^(−2N)≤2/r with the original partition ≥1. In the second operator an exact top-band linear combination is annihilated by the retained projector I−P. There need not be any degenerate eigenvalues. This blocks the inference even if each individual band's eigenvector expectation is known exactly. The universal trace argument only yields ||PΠ_U||²≤e^(NU)Tr(A^N)·p_N, where U is the upper band energy in the original normalized step; the absolute trace is not controlled by a per-source probability. Here Π_U denotes the top band, not the block-unitary U(G).

This finite-dimensional construction embeds inside one fixed-label genuine cubic gauge-invariant sector by the three disjoint loops of frozen Theorem 1. A two-leg spin-zero projector there has rank n+1 (couple the remaining four), and its orthogonal complement grows cubically, so for n sufficiently large both contain at least r dimensions. Extend both operators identically on the remaining components, with total spectator partition ≤1/r for every N≥1 if desired (choose positive eigenvalues with summable trace ≤1/r). The added tail can remain below the band. All joint link-label weights then agree, along with the declared single soft trace, and gauge invariance is retained. This is not a pair of actual positive position-kernel Wilson transfers. It therefore does not show failure of the manuscript's estimate; it shows precisely which magnetic/proper-subset information a generic diagonal measurement cannot supply.

## Attribution decision

**Prior art/direct consequence:** link and fixed-intertwiner seam geometry, cut-adapted probability extraction, invariant decomposition, and abstract Ritz/angle comparison (see [earlier relative bound audit](RELATIVE-WILSON-DELETION-PRIORITY-2026-12-04.md)). **Nontrivial extension with priority unresolved:** establishing the actual isotropic source-specific proper-subset angle uniformly on the entire declared band, and pricing the full signed same-period trace with the manuscript's support assumptions. The predecessor's finite-period seam identity and all-period soft probabilities do not imply that band certificate. Neither counterexample implies exhaustive originality. The check ran 42,010 arithmetic diagnostics, including all-period trace identities at sampled periods; the exact block proof covers every period. Suggested manuscript wording is to claim the **estimate**, not the seam, and retain the frozen baseline. No mass-gap or originality certification.

# The Wilson hexagon signal reaches the lower kinetic band at second order

December 8 UTC · C/D1. The [six-edge physical transfer calculation](2026-12-08-wilson-exterior-hexagon-kinetic-transfer.md) excluded first-order mixing of the signed spatial corner into the four-edge band. This protection stops at the next order for a fully activated compact Wilson transfer on fixed even spatial pages. The two complementary ways of spanning the exterior hexagon have different signed source overlaps: the source-side triple cancels, but the opposite triple does not. This is not a statement about the native physically normalized stress trace.

## Exact compact magnetic moment

Let O=−2 det(Im A,Im B,Im C) be the previous literal spatial ordered corner. Put M_s=exp(sF/2) with F the sum of all spatial elementary half-traces, and let μ_s be spatial product Haar tilted by exp(sF), normalized by Z(s). On the single cube underlying the exterior hexagon, the three faces at the source corner and the three at its opposite corner each span exactly that hexagon over Z₂. Pick p from the latter triple and let χ_p be its fundamental character, with W_p=χ_p/2. Then
```
Cov_(μ_s)(χ_p,O) = (3/128) s² + O(s³).
```
Moreover if p is instead one of the three source-side faces the coefficient of s² is zero.

To check the order: center parity of O is the six-edge polygon, so Haar expectation of O or O with one plaquette vanishes. No two plaquettes fill this polygon either: two adjacent squares would contribute an uninterrupted three-edge side of a square, whereas three consecutive edges of the hexagon always use three directions. The means and the partition normalizer therefore do not affect the s² term. In (1/2) E(O χ_p F²) the only unordered pair q,r with compatible parity is the other two faces of the given corner's triple. A different such pair would produce a closed mod-2 chain of at most four distinct faces by taking the difference. Each of the four edges of one face would need a distinct other face, since distinct faces share at most one edge on the nonaliasing torus. This is impossible. Repeated faces cannot supply the six-edge boundary. The two orders of q,r cancel the 1/2.

For the opposite triple, condition on the six external polygon links. Under product Haar the internal edges at the two opposite vertices are disjoint and independent. The proven source-side integration gives E(O | polygon)=(3/4)Re H_ext. The product of opposite face half traces averages to (1/16) Re H_ext: write the three rooted faces as V₃ x V₁^{-1},V₁ y V₂^{-1},V₂ z V₃^{-1} (the opposite orientation may reverse the whole loop). Integrating two Haar variables uses E_R Re(Ru)Re(vR^{-1})=Re(uv)/4 twice. Re H_ext is unchanged by reversal. Since the exterior hexagon is a simple Haar word, E(Re H_ext)²=1/4. The marked χ_p contributes the factor two. This yields 2·(3/4)·(1/16)·(1/4)=3/128. For the same-side triple, the three half traces are exactly Re A,Re B,Re C. In the full Haar law A,B,C are independent uniform quaternions, as in the previous calculation. Each color coordinate has zero mixed moment with the real coordinate; the determinant pairing vanishes. These are signed contractions, not an area count.

## Continuation into the genuine compact transfer

Use the actual [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349) T_{s,b}=M_s K_b M_s on the gauge-invariant Hilbert space of a fixed even spatial torus with side at least six. Temporal parameter b>0 and spatial parameter s>0 are separate. Normalize the trivial kinetic eigenvalue to one, let r=k₁(b), q_b=r⁴, let P₀ be the constant kinetic projection and P₄ the complete four-edge kinetic band. As b↓0,
```
K_b=P₀+q_b P₄+O(b⁶)  in operator norm.
```
Indeed at least two nontrivial irreps are required at every active vertex (no dangling support), so the smallest total highest-weight grade is four, with equality only at one simple four-face-edge cycle, all links fundamental. The torus is bipartite. The odd-labeled link support has even degree at each vertex by center gauge invariance and hence even cardinality; the total highest-weight grade is therefore even. All other grades are at least six, controlled by the uniform factorial coefficient bound at small b from the [previous kinetic analysis](2026-12-08-wilson-exterior-hexagon-kinetic-transfer.md). In particular q_b is of exact order b⁴. Even tori avoid short winding cycles and a possible odd finite-volume sector.

Here is a uniform analytic comparison near s=0, needed because the nonvacuum spectrum collapses when b↓0. Define T_*(s)=M_s P₀ M_s and V_s=M_sP₄M_s. Then T_{s,b}=T_*+q_b V_s+O(b⁶) uniformly in a sufficiently small complex disk in s at this fixed volume. The rank-one T_* has top eigenvalue Z(s)=∫ e^{sF}, uniformly separated from zero; P_*(s)=T_*/Z(s). The actual top projection P_b(s) satisfies P_b=P_*+O(q_b) by its separated resolvent contour. Write Q_b=I−P_b and Q_*=I−P_*. Since Q_b T_* Q_b=Z(s)(Q_b P_*)(P_* Q_b)=O(q_b²), the remaining scaled operator obeys
```
q_b^{-1} Q_b T_{s,b} Q_b = Q_* V_s Q_* + O(b²)
```
uniformly on a smaller disk. At s=0 the limit is the finite-rank projection P₄. Shrink the fixed disk to keep an isolating contour around 1 for this cluster; the Riesz projection P_{4,b}(s) converges in operator norm to its limiting P_{4,*}(s) with O(b²) uniform error there. The cluster is the actual grade-4 band for positive b, by continuation from s=0, not an arbitrary subset of physical states. At real s the limiting range is exactly Q_* M_s ran(P₄) (finite-rank AB with B=A* on the projected space, whose nonzero singular values are near one). This fact does not claim that the compressed operator is equal to P₄ for s≠0.

Choose the real-s test vector g_s=Q_* M_s χ_p, bounded uniformly near s=0. Its analytic continuation is the same formula. Use Ω_b(s)=P_b(s)1 divided by its analytic bilinear norm, chosen positive at s=0; for real s this is the normalized actual vacuum. It tends uniformly on the disk to Ω_*(s)=M_s1/√Z(s). For the analytic matrix coefficient use the complexification of the real bilinear Hilbert pairing, agreeing with the actual real-s scalar. Since g_s belongs to the limiting band for real s, the coefficient
```
f_b(s)=⟨g_s,P_{4,b}(s) O Ω_b(s)⟩
```
converges uniformly and analytically up to O(b²) to √Z(s) Cov_(μ_s)(χ_p,O). The limit formula uses Q_* explicitly, subtracting the tilted mean of χ_p. Cauchy's formula now transfers its second Taylor coefficient with O(b²) error, rather than merely interchanging a pointwise b limit and differentiation. The exact parity selection in the previous report gives f_b(0)=f_b′(0)=0 for every sufficiently small b.

For every sufficiently small fixed positive b, the opposite-face second coefficient remains nonzero. Therefore for all sufficiently small positive s,
```
|| P_{4,b}(s) O Ω_b(s) ||² = Θ_b(s⁴)
```
at this fixed volume: the upper uses the earlier first-order zero, and the lower follows from the nonzero coefficient and the bounded test vector. It is a statement about the full positive spatial interaction and actual vacuum projection, with no frozen trial state or plane restriction. There is no bound claimed on uniform asymptotic constants as the spatial volume varies, nor on the excited near-degenerate thermal pairs, directional/time components, isotropic large-b physics, or the missing stress inverse moment. The kinetic perturbation route has now located a real opposite-side channel; simply optimizing local parity order would not establish the main proof.

Verification: 30,720 inside/opposite Haar nodes, 120 exterior integrations of the 3/128 coefficient, 64 dense Haar-quadrature nodes for the same-side zero with nonzero node values, and exact cube filling checks. Transfer cluster limit and exchange of derivatives are analytic. Separate mathematical referee review pending.

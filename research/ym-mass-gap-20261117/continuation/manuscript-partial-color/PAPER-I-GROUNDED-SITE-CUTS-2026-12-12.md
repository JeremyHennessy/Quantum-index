# Paper I: neighboring Wilson site cuts are paid by a grounded plaquette graph

December 12, 2026 UTC · Track B / Paper I · base d48a5a3641c0ac6981c4d259e34ba2d5f4508b37 · additive research only.

**Result.** The split-site Wilson cutoff bound no longer requires a separate singly exposed square for every active partial-color rotation. A square on which **two** rotations survive compares their radial sizes. One-root/relative comparisons combine through a grounded ordinary graph Laplacian. With a uniformly positive grounded eigenvalue the original rank/coupling power survives at every hit, even for an extensive pattern of adjacent cuts that act on the same link. Conversely, without an anchor, the opposite-end cuts of a single link can be **the same projector**: charging two independent powers is false in the actual Wilson Gibbs law, not merely in an engineered transfer. This extends the previous [site-seam theorem](PAPER-I-SITE-SEAM-SCALE-2026-12-12.md) on its qualified pages and does not modify the frozen manuscript or certify priority.

## 1. Actual site split and the witness graph

Assume the identical finite, periodic, nonaliasing isotropic Wilson framework of the [site-seam theorem, §1](PAPER-I-SITE-SEAM-SCALE-2026-12-12.md#1-exactly-which-experiment-is-being-bounded), including its compatible tile/pressure conditions, fixed compact connected matrix group \(G\) of dimension \(d\), fixed faithful unitary representation, and full site Gauss projection \(\Pi\). Let \(h(U)=1-\Re\mathrm{tr}_\rho U\), with normalized trace, and \(\ell(U)=\sqrt{2h(U)}\) the bi-invariant chord to identity. Keep \(M=e^{-\beta V/2}\) for the positive spatial half-weight with \(V=\sum h_p\), and \(K\) for the original positive temporal convolution. Take \(R=K^{1/2}M,\ T=R^*R,\ Z_N=\operatorname{Tr}_{\mathrm{ph}}T^N\). No positivity of the kinetic half-root's position kernel is used.

At one specified site time let \(\Gamma\) be the set of marked vertices, at most one cut per vertex. A cut uses a nonempty proper subset of the incident edges, and for that subset the left/right convention acts on each selected link end as a local gauge rotation \(g_i\). These representations commute at different vertices, including two actions on the left and right of one common link. Each central cutoff and central hard submask commutes with the full Gauss action (full gauge rotations conjugate its group variable at that vertex). At each corner of an oriented square the \(g_i^{-1},g_i\) cancel if both of its incident edges are selected and are both absent if neither is selected. Otherwise exactly one factor \(g_i^{\pm1}\) survives. This classification is at the corner, not by the number of selected links on the whole square; the two opposite-end actions do not break the local cancellation. A square may contain marked vertices at which no factor survives.

Choose **distinct actual spatial squares** such that exactly one or exactly two cuts survive in the square. A one-hit square at \(i\) adds an edge from \(i\) to ground; a two-hit square at \(i,j\) adds an edge \(\{i,j\}\). Multiple distinct squares may give the same graph edge. Set the grounded quadratic form
\[
  x^{\mathsf T}L_\Gamma x
     =\sum_{\text{one-hit }i}x_i^2+
            \sum_{\text{two-hit }i,j}(x_i-x_j)^2 .
\]
In a finite list it is positive definite precisely when every graph component contains an anchor. For uniform bounds assume \(L_\Gamma\succeq\lambda I\) with \(0<\lambda\le1\) a lower bound common to the lists used; the result is explicit in \(\lambda\). All graph sites refer to **one site time**. This is not a graph of transfer energies or physical excitations.

## 2. Deterministic non-Abelian estimate and exact saturation pruning

Put \(x_i=\ell(g_i)\). Let \(X,Y\) be the two genuine oriented plaquette products on the lower and upper halves of the split seam, rooted at the same corner and expressed in the same split-link coordinates. At a one-hit square, root at the hit: \(\ell(YX^{-1})=x_i\). At a two-hit square, root at \(i\), so (after a cyclic rotation to put the first \(g_i^{\pm1}\) first)
\[
  X=UV,\qquad Y=g_i^{\pm1}U g_j^{\pm1}V,\qquad
  YX^{-1}=g_i^{\pm1}(U g_j^{\pm1}U^{-1}).
\]
The products \(U,V\) contain the actual original links. The bi-invariant chord and its triangle inequality give
\[
 |x_i-x_j|\le\ell(YX^{-1})\le\ell(X)+\ell(Y).
\]
The inverse, order, real traces and root changes are exact. No alignability or concentration of the other link variables is assumed. The analogous bound for a one-hit square has \(x_i\) on the left. Since \((\ell(X)+\ell(Y))^2\le4(h(X)+h(Y))\), the real spatial half-actions satisfy
\[
 \boxed{\quad \frac12\sum_{p\ {\rm chosen}}\big(h(X_p)+h(Y_p)\big)
  \ \ge\ \frac18 x^{\mathsf T}L_\Gamma x
  \ \ge\ \frac{\lambda}{8}\sum_{i\in\Gamma}\ell(g_i)^2.\quad}       \tag{1}
\]
Grounded linear algebra is elementary. Its use here extracts a penalty in the *literal split Wilson half-actions*, independent of all comparison fields, even when neither individual vertex can be priced by its selected two-hit square alone.

For a subset \(J\subseteq\Gamma\) of active cuts, set all other rotations to identity. A two-hit square with one remaining endpoint becomes exactly a one-hit square for that endpoint; squares with no endpoints may be discarded. The new quadratic form is exactly the principal submatrix \(L_\Gamma[J,J]\), not the ungrounded induced graph on \(J\). Its lower bound remains \(\lambda I\) by zero extension, even if the old anchor was the cut deleted. Since a marked vertex sees at most twelve distinct spatial squares, the number of retained weakened faces per slice is at most \(12|J|\). Counting old discarded faces would give an erroneous volume-sized price for saturated cuts.

## 3. Same-period pressure, hard submasks and genuine low band

Write \(D_i=D(R_i)=\sum_{\sqrt{c_\pi}\le R_i}(\dim\pi)^2\) and
\[
     w_i(\lambda)=\min(1,D_i(\lambda\beta)^{-d/2}).
\]
In the positive path with prescribed rotations use (1) to lower both spatial half-action prices of the chosen squares by a sufficiently small \(\epsilon\), extracting
\(\exp[-\epsilon\beta\lambda\sum_{t,i}\ell(g_{ti})^2/8]\).
For clarity first repeat one list at every site time. With \(M_\epsilon\) the weakened spatial half-action, \(B_\epsilon=K^{1/2}M_\epsilon\), the weakened twisted partition on the actual original integer period is
\[
 \operatorname{Tr}_{\rm ph}\prod_{t=1}^N
       B_\epsilon\,(\Pi U(\mathbf g_t)\Pi)|_{\rm ph}\,B_\epsilon^* .
\]
The middle factor is a contraction, whether or not the original boundary representatives retain the physical subspace. The same-period Schatten bound of the [site proof, §2](PAPER-I-SITE-SEAM-SCALE-2026-12-12.md#2-upper-the-two-split-site-half-actions-already-pay-the-twist) is \(Z_\epsilon(\boldsymbol e)=\|B_\epsilon\|_{2N}^{2N}\) without twists. The untouched native pressure bound is \(Z_\epsilon(\boldsymbol e)/Z_N\le e^{C N\#\text{faces}}\); here \(\#\text{faces}\) means **retained selected squares per slice**, not all plaquettes or old saturated marks. This use of pressure is exactly the existing admissible-volume/tile estimate, not independence, another trial action, or an assumption of mass generation. No weakening remains in the claimed ratio.

Integrate each convolution kernel bounded by \(D_i\) in absolute value, paying \(C D_i(\lambda\beta)^{-d/2}\) because faithful \(\rho\) has no other zero of \(\ell\), Haar balls have dimension \(d\), and small \(\lambda\beta\) only makes this upper larger. When \(D_i(\lambda\beta)^{-d/2}\ge1\), omit that cut only from the **positive homogeneous** estimate \(RE R^*\le RE_J R^*\); \(E\) is the prescribed commuting hard product, \(E_J\) retains just its unsaturated factors. Ordered eigenvalues compare; no operator monotonicity of an integer power is needed. Section 2 proves that the pruned graph and pressure bounds remain valid. When all are saturated the positive transfer itself supplies the ceiling. Over arbitrary actual unequal placements \(E_t\), the homogeneous Schatten bounds and trace Hölder then give
\[
 \boxed{\quad
 \left| Z_N^{-1}\operatorname{Tr}_{\rm ph}\prod_{t=1}^N(E_tT)\right|
   \le C^m \prod_{t,i} w_i(\lambda) .\quad}                        \tag{2}
\]
No unsigned positivity or monotone deletion is used inside the arbitrary cyclic word. Constants are independent of volume, period, placements and ranks within the original pressure assumptions; \(m\) counts cut occurrences.

For a fixed homogeneous list the same true-transfer low-band inequality follows by taking compatible \(N\to\infty\): with \(\Lambda=\|T\|\) and \(\Pi_u=1_{[e^{-u},1]}(T/\Lambda)\),
\[
 \|P\Pi_u\|^2\le e^u\,\|PTP\|/\Lambda
       \le e^u C^{|\Gamma|}\prod_{i\in\Gamma} w_i(\lambda).
\]
The original [positive site cap lower, §3](PAPER-I-SITE-SEAM-SCALE-2026-12-12.md#3-lower-exactly-where-the-site-source-and-the-two-coordinates-differ) already works for overlapping active stars: cancellation at each corner makes a fixed variable appear at most once per spatial face, and at any one split temporal face it occurs at most once per original site hit. Bounded incidence permits the original independent-inversion/Jensen comparison at fixed rotations, with the actual fields still correlated. It uses no need for an isolated witness. Thus for fixed \(\lambda>0\) the powers in (2) are sharp in the previous unweighted single, equal-list equally spaced or positive reflected cases, and in the stated average over hard submasks for arbitrary schedules. Constants per cut may differ. No fixed arbitrary cyclic lower has been added.

## 4. Genuine adjacent mixed-color example and exact obstruction to doubling

On a nonaliasing cubic spatial slice put \(i=0,\ j=e_1\). Use the partial set \(\{-e_1,+e_1\}\) at \(i\) and \(\{-e_1\}\) at \(j\). The \((-e_1,+e_2)\) square at \(i\) is a one-hit anchor. The \((+e_1,+e_2)\) square at \(i\) is a two-hit square with both ends of the shared link active. Any spatial plaquette hit by the \(j\) rotation uses this same shared link. Its other \(i\) edge is transverse and unselected, so \(i\) also hits it. Hence **no** singly exposed square exists for \(j\). Nevertheless
\[
  L_\Gamma=\begin{pmatrix}2&-1\\-1&1\end{pmatrix},\qquad
  \lambda_{\min}=(3-\sqrt 5)/2>3/8 .
\]
The configuration can be repeated every four sites in all spatial directions, keeping these chosen witnesses disjoint and the same component eigenvalue. This gives a population of true adjacent non-isolated cuts at positive density. It is not just the separated-star theorem with translated notation.

If both \(i\) and \(j\) select only the shared link \(e\), every affected spatial plaquette sees both rotations; the two-hit comparisons do not anchor the component. More decisively, left and right Casimir windows of **one oriented link** are exactly the same spectral projector on \(L^2(G)\): Peter–Weyl has a carrier and its dual in every summand \(V_\pi\otimes V_\pi^*\), and both Casimirs have the same eigenvalue in that summand. Thus the product of the two same-window endpoint projections is \(P_e(R)^2=P_e(R)\), already before physical Gauss restriction. At one actual site time the normalized Wilson trace for the two named cuts equals the single-cut trace exactly. Use the established single-cut lower for any fixed nonempty cutoff on qualified pages at growing \(\beta\): the trace is at least \(cD(R)\beta^{-d/2}\) in the unsaturated regime. A uniform \(C^2(D(R)\beta^{-d/2})^2\) upper for these two adjacent labels would contradict that lower. At the level of raw group variables on the actual shared link \(U\), \(g_j=U^{-1}g_iU\) makes \(g_iUg_j^{-1}=U\), so the non-Abelian failure is not cured by noncommutativity. This counterexample does not classify every unanchored graph; it proves that counting names as independent costs is not a valid general theorem.

## 5. Primary comparison, verification, and manuscript scope

| Ingredient | Closest primary or current verified precedent | Verdict for this note |
|---|---|---|
| Literal site split | [Draper–Gupta §3.2 (47c), §3.3 (53c–d)](https://arxiv.org/html/2610.23681v1#S3.SS2) already place lower/upper links in their distinct spatial half-actions; their site-singlet fusion kernel is explicit. Their \(\S5.1\) studies anisotropic SU(3), not a graph-controlled bound for prescribed interacting joint isotropic windows at one original period. | Split and measurements are established. Equation (2) needs an additional uniform twist estimate, and this note does not cover their anisotropic limit. |
| Same link, opposite-end costs | [Kogut–Susskind, Hamiltonian formulation](https://doi.org/10.1103/PhysRevD.11.395) is the canonical original link electric-field framework. The exact projector equality above follows directly from Peter–Weyl and equality of dual Casimirs, independently of continuum or transfer dynamics. | Not new representation theory. Combining it with the true Wilson lower produces the exact obstruction to a proposed two-cost inequality. |
| Periodic pressure/trace steps | [Biskup–Chayes–Starr, Thm. 2.4, (2.23)–(2.24)](https://arxiv.org/pdf/math-ph/0509017#page=9) give classical/quantum chessboard inequalities under the appropriate positivity and tile hypotheses. The earlier exact site paper uses these and elementary Schatten/min–max. | No novelty claimed for the Laplacian, the chessboard inequality, or the trace steps. The new dependency is the two-hit field-uniform split half-action estimate and principal-submatrix saturation for concrete non-isolated geometry. |
| Precise contribution | The previous site theorem requires a distinct one-hit witness for each active cut. The explicit paired pattern violates that requirement, yet has one uniform physical pressure/cutoff bound. The duplicate-link example falsifies the unrestricted extension. | Nontrivial scoped extension. Scientific priority still unresolved; frozen manuscript/readiness B unchanged. |

[Exact internal checks](verify-paper-i-grounded-site-cuts.mjs) independently evaluate the two-hit Chord inequality on 331,776 noncommutative group/link arrays in the 24 Hurwitz units, including 236,160 nonzero unequal radii and all 331,776 exact coherent shared-link cancellations. Tests reconstruct 10,752 literal oriented lower/upper Wilson plaquettes with genuine link-end actions; enumerate 43,008 spatial squares and 224 actual witness pairs over four periodic lattices; and check 2,244 pruning/grounding cases. These finite controls support the analytic reconstruction; they are not a Wilson Monte Carlo, a search of all literature, or external peer review. No new signed-source lower, site/midpoint equality, geometric claim about three-hit squares, physical dispersion or mass gap. The allowed proof strategy is to count genuinely independent charges before seeking any full scalar source estimate.

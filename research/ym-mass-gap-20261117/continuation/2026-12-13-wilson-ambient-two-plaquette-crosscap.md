# Two ordinary spatial plaquettes with negative connected response on a full Wilson four-torus

December 13, 2026 UTC · Track A C/D1 · exact base 8c0b91b79764e24508567caa891c238e6acd84d5 · research only.

**Result.** On a standard periodic four-dimensional hypercubic SU(2) lattice with strictly positive Wilson coefficients on **every** plaquette, two elementary *same-orientation spatial plaquettes* at arbitrarily large time separation can have strictly negative connected covariance. The construction uses a certified cubical projective plane, an arbitrarily thin positive interaction interface in coupling space, and arbitrary positive spectator coefficients. A uniform explicit negative bound keeps the true full-volume normalization. It falsifies a coefficient-independent ferromagnetic sign premise for the ordinary two-marker magnetic response; it does **not** establish negative covariance or decay in the homogeneous Wilson model, nor a physical stress spectral statement.

## 1. Fixed geometry, ordinary marks, and what is borrowed

The 16 spatial squares at time zero are the \(L=2\) Möbius band from Definition 3.1 of [Eriksson, December 9 preprint v1](https://airr.science/papers/ARR-2026-1F8QB3DZFZ8HEVF9/versions/v1/). Its advertised ambient theorem concerns one long loop and one plaquette; its two-plaquette sign calculation is on an abstract closed surface (Theorem 1.1(b)). Use its explicit band, but not its minimal-surface classification or its large-volume cluster theorem. The cap here is a separate explicit cubical construction. The older two-dimensional character-integration method is described in [Witten, §2](https://projecteuclid.org/journals/communications-in-mathematical-physics/volume-141/issue-1/On-quantum-gauge-theories-in-two-dimensions/cmp/1104248198.pdf); no original priority is claimed for it or for the Frobenius–Schur mechanism.

Use a separate fourth coordinate \(w\). Starting at the band's 32-link simple boundary, extrude the loop by one time layer as a plaquette cylinder and, at the new layer, perform the next face move from the [cubical certificate](verify-wilson-ambient-two-plaquette-crosscap.mjs). At a move, a nonempty proper (one-, two- or three-edge) connected arc along the face is replaced by its complementary arc on that **same elementary face**. Each move is verified to meet the remaining loop only at the two endpoints; the new loop stays simple. Repeat the 25 moves; extrude once more and cap the final unit square by that ordinary plaquette. There are no non-Wilson faces, duplicated faces, identifications not inherited from the ambient lattice, or projected/intersecting plaquettes standing in for the cap. Adding \(k\ge0\) extra cylindrical layers before the first move inserts a true annulus and changes the area by \(32k\). The independently checked base cubical complex has 463 vertices, 924 edges, 462 faces; each edge has exactly two incident faces, each vertex link is one simple circle, and the connected face-orientation test fails. Thus it is a closed connected nonorientable surface of Euler characteristic one, hence \(\mathbb{RP}^2\); inserting annuli preserves this conclusion. The certificate checks actual signed incidences and vertex links, not just a mod-two boundary.

Take \(p\) at \((0,0,0,0)\) parallel to axes 0 and 1, and \(q\) at \((2,1,2,k+24)\) parallel to the same two axes (move 24). These are distinct ordinary spatial magnetic plaquettes at temporal displacement \(k+24\). Throughout choose the enclosing periodic torus large enough to embed the entire sheet without aliasing and with fourth period \(B_{\rm cells}\ge 2(k+26)+3\) so this also is the shortest temporal displacement. Enlarging the surrounding lattice introduces no new condition on the marks.

## 2. Exact sign with a uniform character tail

For the isolated surface \(S\) with \(A=462+32k\) faces, use independent Wilson face parameters \(\beta_i>0\). Write \(u_p=\tfrac12\operatorname{ReTr}U_p\) and \(c_n(\beta)=2 I_{n+1}(\beta)/\beta\), \(r_n=c_n/c_0\), with \(n\ge0\) the SU(2) highest weight. Normalized Haar gives the exact surface partition
\[
 Z_S=\left(\prod_{i\in S}c_0(\beta_i)\right)Q,\qquad
 Q=1+\sum_{n\ge1}(-1)^n(n+1)\prod_{i\in S}r_n(\beta_i).
\]
Indeed the \(\chi_n\) expansion coefficient of \(\exp(\beta u)\) is \((n+1)c_n\). Every intervening edge has two incident faces, and Schur orthogonality forces equal labels (duals are equivalent in SU(2)); dual spanning-tree merges extract one factor \((n+1)^{-1}\) per merge. Tree gauge leaves the projective-plane word \(g^2\); its character integrates to \((-1)^n\). This gives the displayed coefficient and its sign without assuming positivity of the character terms. The bounded face potential and factorial Bessel series justify differentiation term by term in a neighborhood of each finite positive coupling.

For the derivative hold the face parameters independent, then evaluate at all \(\beta_i=\beta\). For distinct \(p,q\),
\[
 \operatorname{Cov}_S(u_p,u_q)=Q_{pq}/Q-Q_p^2/Q^2,\qquad
 Q_{pq}=\sum_{n\ge1}(-1)^n(n+1)r_n^A d_n^2 ,\quad
 d_n=\partial_\beta\log r_n.
\]
Equality of \(Q_p,Q_q\) at the evaluation point follows from the product formula, not a lattice automorphism. Put \(0<\beta\le1/4\). The series
\[
 c_n=(\beta/2)^n S_n/(n+1)!,\quad
 S_n=\sum_{l\ge0}\frac{(\beta^2/4)^l (n+1)!}{l!(n+1+l)!}
\]
has \(1\le S_n\le e^{\beta^2/(4(n+2))}\), \(S_{n+1}\le S_n\), and \(S'_n=(\beta/(2(n+2)))S_{n+1}\). It follows that \(r_1\ge\beta/5\), \(r_n\le(\beta/2)^n/(n+1)!\) and \(n/(2\beta)\le d_n\le2n/\beta\) for \(n\ge1\). For \(n\ge2\) the resulting ratio satisfies \(r_n/r_1\le (1/16)32^{-(n-2)}\): the first bound uses \(5\beta/24\le5/96<1/16\), and successive ratios of these scalar majorants are at most \(1/32\). For \(A\ge2\) the absolute remainder of \(Q_{pq}\), divided by \(2r_1^A d_1^2\), is at most
\[
 \frac{8}{256}\sum_{\ell\ge0}(\ell+3)(\ell+2)^2 1024^{-\ell}
 \le \frac{8\cdot12}{256(1-3/1024)}<\frac12.
\]
The polynomial coefficients have adjacent ratio at most three. Also \(0<Q\le(1-1/64)^{-2}<2\), by the same bounds and positivity of the actual partition. Consequently
\[
 \operatorname{Cov}_S(u_p,u_q)\ \le\ -\frac{r_1(\beta)^A}{8\beta^2}\, .       \tag{1}
\]
This bound is uniform in the delay parameter \(k\) with its explicit exponentially small area-dependent magnitude; it is not an estimate from floating-point cancellation of alternating terms.

## 3. Restore every ambient Wilson coupling, with a genuinely bounded debit

In the full torus retain coefficient \(\beta\) on \(S\). Let \(I(S)\) consist of every **off-sheet** face containing at least one sheet edge. Assign arbitrary strictly positive coefficients to all other faces (they may be strong); assign strictly positive \(\epsilon_i\) on \(I(S)\) with
\[
 e_S:=\sum_{i\in I(S)}\epsilon_i \le \frac{(\beta/5)^A}{192\beta^2}.
\]
This is attainable in every embedding, for example with equal positive coefficients on the finite interface. The number of these faces is at most six times the number of sheet edges and does not grow with the ambient spectator volume. With the interface set to zero **only in the comparison**, the sheet and spectators have disjoint coordinate links, so their full original compact Haar action factorizes exactly. No independent-endpoint or Gauss-sector approximation is used. Turning on the specified interface changes the true joint probability density relative to that comparison by a factor in \([e^{-2e_S},e^{2e_S}]\) after **its actual** partition renormalization; \(|u_i|\le1\). The absolute error of each expectation of \(u_p,u_q,u_pu_q\) is at most \(e^{2e_S}-1\); each mean remains in \([-1,1]\). Thus the covariance changes by at most \(3(e^{2e_S}-1)\le12e_S\), since \(e_S\le1/4\). From (1),
\[
     \operatorname{Cov}_{\text{full Wilson}}(1-u_p,1-u_q)
         \le -\frac{r_1(\beta)^A}{16\beta^2}<0 .                          \tag{2}
\]
The sign can be enforced independently of ambient volume and of the spectator coefficients, but the required interface strength decays with the chosen separation. Both markers, their Wilson faces, and all background links are genuine in the fully coupled model.

This is a connected statement in the full Wilson measure. If two disjoint marker neighborhoods are cut out and one conditions on everything separating them, the interiors factor and this negative contribution sits entirely in the actual covariance of the two conditional means. It need not be positive merely because both measured observables are nonnegative plaquette prices and all Boltzmann coefficients are positive. A matching reflected operator with symmetric coefficients is a **different** construction: reflection positivity there is not contradicted. A signed bound from cancellation or an absolute-value domination also remains possible; (2) only rules out universal nonnegativity of these coherent magnetic connected responses with arbitrary positive profiles.

## 4. Research consequence

This is a broader magnetic falsification control than a sign cycle in a raw spin basis: the sign survives taking the full connected physical-link integral with ordinary same-orientation local probes, and persists at arbitrary lattice delay within the original period. It is not a positivity counterexample for equal homogeneous coefficients, nor at logarithmically running \(\beta\), at fixed normalized physical separation, or for the complete native stress. The weak interface is essential to the provable comparison and cannot be passed off as relative control of a physical source. It supplies no mass gap, inverse-\(5/2\) moment, or null exclusion, and does not infer nonzero overlap with hidden states. Abelian/Maxwell and gapped thermal comparators remain controls on any future estimate; this odd-crosscap sign input is specifically quaternionic, not a generic consequence of those models. Test next a homogeneous, source-weighted estimate that can retain signed contributions without assuming ferromagnetic coefficientwise monotonicity. No external review or scientific priority determination.

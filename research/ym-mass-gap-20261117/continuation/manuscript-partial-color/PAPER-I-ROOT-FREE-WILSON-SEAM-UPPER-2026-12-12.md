# Paper I: original-period compact Wilson seam upper bound without a positive half-step density

2026-12-12 UTC · Track B with Track A scope check · exact base f829dca83a74c06d2ae88c0520bb61ea493f4c62 · additive, internal, frozen manuscript unchanged.

**Result.** An isolated exposed crossing cube charges a noncentral partial-star twist using the six **actual whole-step** plaquette weights. A symmetric weakening of those faces and an exact physical trace comparison then give the matching upper cutoff scale for a connected compact matrix group, for compatible **unweighted** single and repeated reflected seams. In this geometry the SU(2) probability-convolution root and its endpoint bridge are not needed. A separate reading of Draper–Gupta locates an important distinction: their finite-spacing projector is inserted at the site-transfer slice, not this kinetic midpoint. No normalized stress, physical gap, unrestricted geometry or priority claim follows.

## 1. Statement and geometric scope

Let \(G\) be connected compact, of dimension \(d\ge1\), with a fixed faithful unitary representation \(\rho\), metric and probability Haar. In four dimensions use the genuine finite periodic Wilson weight \(e^{-\beta\sum_p h(U_p)}\), \(\beta\ge1\), where \(h(g)=1-\Re\operatorname{tr}\rho(g)\), with normalized trace. Fix a compatible cubical reflection tiling, e.g. blocks of side 4 lattice units with all four torus sides multiples of 8; take \(\log(2+\beta)/N\le K_0\) for temporal length \(N\). Use the full physical Gauss-invariant Haar space. Write \(K\) for the **unnormalized** central kinetic convolution over the spatial link product, \(M\) for multiplication by the positive spatial half weight, \(T=MKM\), \(R=K^{1/2}M\), \(A=RR^*\). Vacuum normalization is optional and cancels in all ratios.

A mark is a partial-star rotation (proper nonempty link subset at a vertex), cut on \(\sqrt{\mathrm{Casimir}}\le R_i\). Within one seam marked vertices are distinct. Use only lists admitting **one witness cube per mark**, with the following exact separation: the 2D spatial square lifted through this seam has precisely one of its four temporal faces changed by that mark, at exactly one end of its spatial link, and none of the six faces is twisted by any other mark of that seam. Spatial faces always use original link values. The witness cubes on one seam are face-disjoint. Adjacent independently marked seams may have a common spatial face at their shared slice (at most two counts on that face, one from each seam); their temporal faces are on distinct steps. These are assumptions on the mark geometry, not statistical independence. They hold, for example, for sufficiently separated stars with a crossing square meeting the marked subset only once. Arbitrarily overlapping cuts are not asserted.

Write \(P_a\) for the product on list \(a\), \(D(R)=\sum_{\sqrt{c_\pi}\le R}(\dim\pi)^2\) and \(w_i=\min(1,D(R_i)\beta^{-d/2})\). If \(m\) marks occur in one list, or in both lists in one motif, respectively, there is \(C\) independent of volume, \(\beta,N\), the cutoffs and the motif repeat count such that
\[
 \frac{\operatorname{Tr}(P A^N)}{\operatorname{Tr}A^N}
       \le C^m \prod_i w_i
\]
at a single seam, and at \(N=2rk\)
\[
 \frac{\|P_1 A^r P_2\|_{2k}^{2k}}{\operatorname{Tr} A^{2rk}}
       \le C^{km}\prod_i w_i^k.
\]
The same one-seam upper holds for the true midpoint vacuum at fixed finite spatial regulator and fixed \(\beta\), by compatible \(N\to\infty\). With the existing [compact-group lower](COMPACT-GROUP-REFLECTED-WILSON-DELETION-FLOOR-2026-12-11.md) and [reflected repeated lower](REPEATED-REFLECTION-WILSON-RETENTION-2026-12-11.md) this gives two-sided finite-regulator scaling on their common hypotheses. No bound on the earlier auxiliary half-step probability kernel or more general \(P A^h\) Schatten budgets is claimed. In particular the bound need not replace every use of the prior SU(2) half-step method.

## 2. Pointwise whole-step cube charge

Put \(\ell(g)=\|I-\rho(g)\|_{\rm HS}/\sqrt{\dim\rho}\). It is conjugation and inversion invariant, \(2h=\ell^2\), and \(\ell(uv)\le\ell(u)+\ell(v)\) by unitary invariance. Since \(\rho\) is faithful it is comparable to \(\mathrm{dist}(e,g)\) on the compact group, by injectivity of the derivative near \(e\) and compactness away from \(e\).

Take the four bottom directed edges \(a_i\), the top edges \(b_i\), and time links \(v_i\) from bottom vertex \(i\) to the corresponding top (indices modulo four). Set \(c_i=v_i b_i v_{i+1}^{-1}\). The bottom and top plaquettes have chord costs \(\ell(\prod_i a_i)\) and \(\ell(\prod_i c_i)=\ell(\prod_i b_i)\); the temporal faces are \(a_i c_i^{-1}\). At the singly exposed link one \(c_j\) is replaced by \(c'_j\), with \(\ell(c_j'c_j^{-1})=\ell(g)\) for the prescribed partial-star rotation \(g\); otherwise \(c'_i=c_i\). No temporal gauge choice is required. Thus replacing factors one at a time and applying the triangle twice gives
\[
 \ell(g)=d_\ell\!\left(\prod c'_i,\prod c_i\right)
 \le \ell\!\left(\prod c_i\right)+\ell\!\left(\prod a_i\right)
                      +\sum_i\ell(a_i(c'_i)^{-1}).
\]
Here \(d_\ell(u,v)=\ell(uv^{-1})\). This is the local Bianchi cancellation in direct edge coordinates (compare [Batrouni, §III Eq. (III.3), §IV Eq. (IV.2)](https://escholarship.org/content/qt1wg7n33v/qt1wg7n33v.pdf)). Squaring costs only six, so the six actual modified action values sum to at least \(\ell(g)^2/12\). Noncommuting face order has not been replaced by an Abelian identity.

Let \(Z(\mathbf g)\) be the original partition with the specified mark rotations in the whole-step temporal weights, no other changes. For a small constant \(\epsilon>0\), subtract \(\epsilon\beta h\) from the coefficient-weighted action for each occurrence of each witness-cube face, with the same twists kept there. Call that positive path integral \(Z_\epsilon(\mathbf g)\); all couplings are still positive since the multiplicity is at most two. The pointwise result and positivity give
\[
 0\le Z(\mathbf g)
    \le e^{-\epsilon\beta\sum_i\ell(g_i)^2/12}Z_\epsilon(\mathbf g).
\]
This includes every field, without assuming that the original exterior is near flat. It is not an expectation in a differently normalized physical theory: \(Z_\epsilon\) is an intermediate positive comparison and will be charged relative to the unchanged \(Z(\mathbf e)\).

## 3. The weakened twisted page cannot exceed its weakened untwisted one

Work first on full spatial Haar space and compress to the full Gauss projection \(\Pi\). For each seam type \(a\) let \(K_a\) be the native temporal convolution weakened only on the four temporal side plaquettes of each marked cube; in temporal strip coordinates these are its four spatial-link increments. It is positive trace class by the nonnegative character expansion at each **actual** new positive coupling; no normalization is inserted. Let \(D_a\) multiply by \(e^{\epsilon\beta\sum_{\rm squares\ in\ list\ a} h}\) on each of the two adjoining slices. Then a twisted weakened step has the exact kernel of
\[
  R_a^* C_a(\mathbf g) R_a,\qquad
  R_a=K_a^{1/2} D_a M,\quad C_a(\mathbf g)=\Pi U_a(\mathbf g)\Pi|_{\Pi{\cal H}},
\]
where \(U_a\) is the product of the genuine rotations at that occurrence of the seam. Indeed the left/right endpoint actions commute with the product of central convolutions \(K_a\); the Gauss average supplies the time links in the usual strip and the multiplication factors leave the physical subspace invariant. The rotation acts on the temporal argument only, not on a spatial factor. Individual \(U_a(\mathbf g)\) need not preserve \(\Pi{\cal H}\). Its compression is a contraction and the whole kernel is nonnegative in the Haar path representation because \(K_a\) is the full Wilson strip. The split \(K_a^{1/2}\) appears only as a Hilbert-space square root; no statement about its position-kernel sign is made or used. If \(r=1\), two adjacent weakenings multiply \(D_1D_2\) on the shared slice and each intended spatial occurrence is counted once.

For one seam the cyclic trace becomes \(\operatorname{Tr}(C_a X)\) with \(X=R_a T^{N-1}R_a^*\ge0\). Its absolute value is at most \(\operatorname{Tr}X=Z_\epsilon(\mathbf e)\). For \(N=2rk\) put \(B=R_1T^{r-1}R_2^*\) on the physical space. The cyclic trace is the product in occurrence order of \(C_{1,j}B C_{2,j}B^*\), \(j=1,\ldots,k\). The \(2k\) Schatten exponents are each \(2k\); the compressions cost at most one. Thus
\[
 |Z_\epsilon(\mathbf g)|\le \|B\|_{2k}^{2k}
       =\operatorname{Tr}(BB^*)^k=Z_\epsilon(\mathbf e).
\]
A separate independent integration rotation is allowed at each occurrence. Crucially the undeformed comparison on the right is the **same weakened original period**, not a shortened heat trace, and no cyclic trace of three arbitrary nonmatching hard projectors was presumed positive.

## 4. Restore normalization; pay the compact Casimir scale and saturation

Spell out the local action budget for the true **untwisted** isotropic Wilson comparison. If spatial volume is \(S\) and \(V=SN\) is total four-volume, normalized Haar maximal-tree fixing leaves \(3V+1\) independent links. On the event that all those links stay in a radius \(c/\sqrt\beta\) ball, all plaquette actions are \(O(1/\beta)\), yielding \(Z(\beta)\ge e^{-C_0 V}\beta^{-d(3V+1)/2}\); the tree gauge fixing has no extra Jacobian because Haar is invariant and the action is gauge invariant. Conversely, at \(\beta/2\) drop all but open-time increments on the \(3S\) spatial links: choose the open temporal forest to be identity and then integrate increments successively along each chain. There are exactly \(3S(N-1)\) retained factors \(\int e^{-\beta h/2}\le C_1\beta^{-d/2}\). Dropping factors is a valid upper since all factors are in \((0,1]\); the wrap/other link integrations cost at most one. Hence \(\log[Z(\beta/2)/Z(\beta)]/V\le C_2[1+\log(2+\beta)/N]\).

Bound the expectation of the product of the local cube factors \(e^{\epsilon\beta\sum_{\rm faces}h}\) by partitioning cubes into finitely many classes of spatial/temporal offsets modulo **twice** the fixed tile side and the three cube orientations. This also fixes the tile parity in every direction, so a common reflected block test has exactly the requested orientation and location at every selected block in one class. For each class use the ordinary Hölder splitting across classes; then put each cube strictly inside one block for one translated tiling (different anchors in this class use distinct blocks). The untwisted Wilson measure is reflection positive for the link planes used here: the cut transfer has nonnegative character coefficients, or use the same Wilson kinetic construction with that coordinate as time. A cube factor lives on links strictly inside its tile. The ordinary [chessboard bound, Biskup–Chayes–Starr Theorem 2.4, (2.23)–(2.24)](https://arxiv.org/pdf/math-ph/0509017#page=9) disseminates that one within-block factor. These fully disseminated faces are disjoint across tiles; inversion under reflections preserves \(h\). Choose \(\epsilon\) so the fixed Hölder power costs at most half the coupling in a disseminated tile. Each root in the chessboard estimate is then at most \([Z(\beta/2)/Z(\beta)]^{1/\#\mathrm{tiles}}\). Restoring the class Hölder powers gives \(Z_\epsilon(\mathbf e)/Z(\mathbf e)\le C_3^{m}\) for one seam and \(C_3^{km}\) for the repeated geometry. Both shared spatial appearances and overlapping assignments across different classes were counted in this product, not silently deleted.

Finally \(P_i=\int_G k_{R_i}(g)U_i(g)\,dg\) with \(k_R=\sum_{\sqrt{c_\pi}\le R}\dim\pi\,\overline{\chi_\pi}\) by central Peter–Weyl. This signed kernel satisfies \(|k_R|\le D(R)\). Insert it on the **original** page by joining the ordinary kinetic halves across each commuting partial rotation, then integrate the bound above with \(\int e^{-c\beta \ell(g)^2}\,dg\le C_4\beta^{-d/2}\). In the repeated case the left is the true positive reflected norm, so this gives the unsaturated bound per occurrence. To cap, omit each window with \(D(R_i)\beta^{-d/2}\ge1\) before the estimate: the one-seam products are nested commuting projectors, and for repeated reflection the Schatten ideal inequality applies to the projections onto the smaller original endpoints. Isolation is inherited by deletion. Cooling the one-seam ratio uses the simple top of the compact positivity-improving Wilson transfer at fixed spatial regulator and coupling. No positivity of a convolution root or control of the full vacuum-relative heat trace in a volume limit was used.

## 5. A direct physical countercheck of the site/midpoint identification

Draper–Gupta's split spatial-slice projector is not just a different coordinate name. On a fixed sufficiently large finite isotropic SU(2) spatial torus, let \(P\) be the trivial-irrep projector on one link, and let \(Q=1-P\). At strong coupling \(\beta\downarrow0\) normalize each temporal convolution by its trivial multiplier and put \(V=\sum_{p\ {\rm spatial}}\chi_1(U_p)/2\), \(M=e^{\beta V/2}\). This is only a comparison of the two operators, not the regime of the upper-bound theorem. The positive site transfer has
\[
 T=M|1\rangle\langle1|M+O_L(\beta^4)
\]
in operator norm on the physical space. Indeed every nonzero label pattern has no leaf by Gauss invariance, hence contains a cycle of length at least four; the original Wilson link multiplier with label \(n\) is \(I_{n+1}(\beta)/I_1(\beta)=O((\beta/2)^n/(n+1)!)\) uniformly for bounded small \(\beta\), by the [Bessel series](https://dlmf.nist.gov/10.25.E2). Its first nontrivial multiplier is \(\beta/4+O(\beta^3)\). The top isolated site vector is therefore \(v=M1/\|M1\|+O_L(\beta^4)\) by its fixed order-one spectral separation. Distinct elementary plaquette characters are orthogonal Haar unit vectors (integrate a link occurring only in one); exactly four pass \(Q\), so \(\|QV1\|^2=1\). This gives
\[
 \|Qv\|^2=\beta^2/4+O_L(\beta^3).
\]
The actual midpoint vacuum is \(u=K^{1/2}Mv/\sqrt{\lambda_0(T)}\). Here \(Mv=1+\beta V1+O_L(\beta^2)\), \(\lambda_0(T)=1+O_L(\beta^2)\), \(Q\) commutes with \(K^{1/2}\), and \(\|QK^{1/2}\|=O_L(\beta^2)\) on the physical space. Each incident plaquette amplitude sees four fundamental link multipliers in \(K^{1/2}\), giving \((I_2/I_1)^2\). Hence
\[
 \|Qu\|^2=\beta^6/256+O_L(\beta^7).
\]
Thus even a genuine single-link physical projector gives different original site and midpoint probabilities. Their spectra are equivalent under transport of the operator, not under reusing the identical bare link projector. This is an explicit comparison; the earlier large-\(\beta\) estimates do not need this expansion.

## 6. Theorem-level comparison and adversarial limits

| Closest inspected primary result | Exact inherited content | Difference or scope correction |
|---|---|---|
| [Draper–Gupta, Eqs. (38)–(48) and (49)–(54)](https://arxiv.org/html/2610.23681v1#S3.SS2), with §5.1 | Character link projector and site-singlet seam probabilities on their site transfer, with original denominator and fixed-regulator cooling. | Their (47c) contains two kinetic neighbors and **two split magnetic weights**, so it is \(\operatorname{Tr}(P T^N)\) for the site \(T=MKM\). Here the halves that join are kinetic, giving \(\operatorname{Tr}(P A^N)\). Polar equivalence of \(T\) and \(A\) compares the same physical vectors only with a transported insertion: for \(R=V T^{1/2}\), the native midpoint \(P\) corresponds to \(V^*PV\) on site space, not generally the literal same \(P\). Eq. (54) is important prior geometry, not a general matching cutoff estimate on this midpoint. |
| [Batrouni, (III.3)/(IV.2)](https://escholarship.org/content/qt1wg7n33v/qt1wg7n33v.pdf) and [Kanazawa, §2 Eqs. (2)–(5), Theorem 1, and §3 Theorem 3](https://arxiv.org/pdf/0805.2742) | Nonabelian ordered cube identity; coclosed **center** twists and relationships between vortex partitions on different lattices. | The Wilson defect here is a single partial-rotation face of a witness cube. The pointwise charge and the adjoint-Schatten comparison use that individual noncentral variable and the unchanged period. A flat coclosed twist is not charged by the single-face argument. Conversely this estimate says nothing about a coclosed vortex free energy. |
| [Biskup–Chayes–Starr, Theorem 2.4](https://arxiv.org/pdf/math-ph/0509017#page=9) and [Faria da Veiga–O'Carroll, Theorem 4 Eq. (83)](https://arxiv.org/pdf/2205.07376#page=31) | Reflected dissemination and compact Wilson local marked-field bounds under their own supports. | These techniques pay the local positive distortion. They do not turn \(K^{1/2}\) into a positive position density or imply the normalized original-clock cutoff bound without the cube and diamagnetic trace steps. |

The earlier [SU(6) convolution-root obstruction](PAPER-I-WILSON-SQUARE-ROOT-OBSTRUCTION-2026-12-11.md) remains true: the present argument never asks for such a positive density. Conversely two twists on the same cube can cancel the charge (e.g. a full upper-vertex gauge rotation on both incident edges plus its compensating time link; a full star is identity on the physical Gauss space). This invalidates deleting the single-face assumption without a replacement argument. The method also works for \(U(1)\), so it cannot itself distinguish the desired mass-generating mechanism; it does not control coherent ambient neutral fields, normalized signed stress, null weight, inverse moments, hidden states or the mass gap. At most, a reflected nonnegative spatial source may inherit the cube/trace portion if its own unchanged-source tilted budget is separately verified; that budget is not proved here. No all-time cyclic sign claim or earlier SU(2) low-band preservation conclusion has been extended. Classification: nontrivial extension, scientific priority unresolved; readiness B pending an independent mathematical review of the new geometry and transfer allocation. 

[Exact internal fixture](verify-root-free-wilson-seam-upper.mjs) exercises 98,328 finite-group face inequalities (including pure single twists of flat input), five exact charge cancellations with two twists, 3,996 integer gauge-compressed trace comparisons (one and repeated pair), and three adjoining-slice allocation checks. These are distinct from the analytic positivity and volume arguments; not simulations or an external review. For Track A the next target is still an estimate for the actual normalized Wilson annular concentration, not enlargement of finite-seam geometry.

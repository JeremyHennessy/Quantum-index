# A thermal floor for the complete retained native scalar: the single-resolvent route cannot buy the source scale

December 12, 2026 UTC · Track A C/D1 · exact base 0ffac2151f9ac35acd3236d11e9ead0f2dfd9f5e · research only.

**Result.** In the original compact four-dimensional SU(2) Wilson law, the complete fixed calibrated scalar stencil, after any face-disjoint layer, has retained local variance of exact order \(\beta^{-2}\) and retained configuration Dirichlet energy at most \(C\beta^{-2}\). This survives adding bounded smooth local contact terms \(A V_\beta\). The proof uses a two-sided Haar-preserving transport in a finite tree gauge, not a frozen exterior, Gaussian replacement, or a lower estimate for an isolated electric piece. Consequently even an exact evaluation of the retained single-resolvent envelope pays only one power of auxiliary time at the thermal source scale; this gives a lower bound on that **envelope**, not on physical low-energy weight or on the true late norm. It rules out obtaining the required four powers by finding a smaller current for the unchanged local mark.

## 1. Fixed compact setup and the coherent jet

Use the actual finite native periodic Gibbs law with unit quaternion metric, action \(S=\sum_p h_p\) where \(h_p=1-\Re U_p\), and \(A=-\beta^{-1}\Delta+\nabla S\cdot\nabla\). Keep the finite-regulator, nonaliasing geometry and uniform [marked action moment hypotheses](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md), in particular the native period clock. Let \(\Psi\) be the [one fixed signed-invariant scalar section](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md); \(\Theta=\alpha+a^{-4}b_{a,p}\Psi\) is the actual finite source. Only a single fixed unsmeared local section is considered here. We allow
\[
 F_\beta=\Psi+A V_\beta
\]
with a real gauge-invariant \(V_\beta\) on a fixed local stencil, uniformly bounded in \(C^{12}\); the case \(V_\beta=0\) is the unchanged source. A guard containing the support of \(d V_\beta\) in its interior makes \(A V_\beta=A_{\rm guard}V_\beta\) an exact conditional contact term. Fiber integration by parts annihilates it, and the positive blank-guard argument of the [original physical transfer bridge](2026-12-12-wilson-guarded-diffusion-transfer.md) then shows unchanged supported physical entries. If such a common guard is not available, the variance theorem still holds as a configuration statement but no equality of physical entries is asserted.

For a plaquette-disjoint active set I, let \(P\) average the exact original product conditional over I and retain H. Only a fixed enlargement of the source/primitive stencil and the six staples of touched active links can influence \(P F_\beta\), irrespective of the global number of eliminated links. The round all-angle conditional kernel estimates in the [retained coherent response](2026-12-12-wilson-retained-coherent-response.md) imply on a fixed neighborhood of identity
\[
 PF_\beta=\Psi(M)+D_\beta(M)+R_\beta,\qquad
 D_\beta=\nabla S\cdot\nabla V_\beta,\qquad
 \|R_\beta\|_{C^2}\le C/\beta .
\]
Here M completes the retained fields by actual conditional mode links. The \(O(\beta^{-1})\) also includes the averaged \(-\beta^{-1}\Delta V_\beta\). All terms are invariant under global conjugation and have zero first derivative at identity. Thus for retained logs \(Z\) on this stencil,
\[
 PF_\beta(e^Z)-PF_\beta(1)
   =q_{I,\beta}(Z)+O(|Z|^3+\beta^{-1}|Z|^2) ,                       \tag{1}
\]
where the quadratic form is the homogeneous order-two term of \((\Psi+D_\beta)\circ M\), with bounds uniform across the finitely many local I patterns.

Choose an adjoint constant two-form \(B\) with the native coherent coefficient \(Q(B)\ne0\). On a fixed containing cube take affine link tangents for a radial connection having linear curl B. Subtract their tree gradient so their tree components are zero; write \(L\) for this full tangent and \(L_H\) for its retained restriction. This is a **local** tangent, not an assumed constant-curvature eigenfield of the finite periodic operator. On every relevant active star the paired oriented face curls are \(\pm B_{\mu\nu}\) when based on the active link. Hence the derivative of the normalized average staple at identity fills in the *original* \(L_e\), as each opposite pair cancels the linear correction to that link. Thus \(dM(1)L_H=L\) on every needed link. The same opposite-pair cancellation gives the first derivative of \(d_e S\) along L equal to zero at every link e in the fixed support of \(dV_\beta\). Both \(dS(1)\) and \(dV_\beta(1)\) vanish; therefore the quadratic term of \(D_\beta\) on L vanishes. In particular
\[
                              q_{I,\beta}(L_H)=Q(B)\ne0.            \tag{2}
\]
The construction does not require all components of B to commute; products of different colors affect only higher orders in this tangent calculation. Nor does it assert that \(\Psi\) equals an ordinary plaquette sum on thermal fields.

## 2. Actual nonflat Gibbs averaging, not a prescribed exterior

Take a fixed padded nonwrapping lattice cube that contains the needed variables and all faces touching moved links, including faces used for the following tree gauge. Fix a rooted spanning tree within it, using standard [maximal-tree gauge fixing](https://arxiv.org/abs/1903.09829) only as a finite local coordinate choice. For each other link in the inner cube, its finite tree loop can be filled with finitely many elementary faces in the cube. In the tree gauge the link equals a product of conjugates of these face holonomies, so its chord to 1 is bounded by \(C(\sum_{p\in\mathcal P} h_p)^{1/2}\), with a fixed finite face list \(\mathcal P\). This also bounds the angle when small. Add any adjacent affected faces to \(\mathcal P\). The marked action moment gives
\[
 E=\{\beta\sum_{p\in\mathcal P}h_p\le K\},\qquad \mu(E)\ge1/2
\]
for one fixed K sufficiently large uniformly in \(\beta\), volume and I. The moment is on the original Gibbs law, with no external conditioning.

Write \(\widehat U_{xy}=G_x U_{xy}G_y^{-1}\) with \(G\) obtained from the fixed tree links. For each possibly nonzero \(L_{H,e}\), left multiply the **retained non-tree** link in this gauge by \(\exp(\pm L_{H,e}/\sqrt\beta)\), then undo the gauge, defining \(T_\pm\) on the full original configuration space. Tree links do not move. Holding the tree fixed, each change is simply left Haar translation on its own link, and its inverse is the opposite shift. Thus the **full product Haar Jacobian is exactly one**, even though \(G\) is random. Nothing is done to the actually integrated link variables. On E all affected face prices are \(O(1/\beta)\) before and after the shift: the chord difference of any affected ordered face product is \(O(1/\sqrt\beta)\). Since there are only a fixed number of changes,
\[
 \sup_{U\in E}\beta |S(T_\pm U)-S(U)|\le C.
\]
Consequently for any nonnegative integrable \(R\),
\[
 \int_E R(T_\pm U)\,d\mu(U)\ \le\ e^C\int R(U)\,d\mu(U).             \tag{3}
\]
The exact change of variables transports the unchanged full Gibbs measure; the restriction to E only enters this bounded density ratio. It never removes the exceptional fields from the desired variance. No probability of a deterministic template, contraction across distinct regions, or pure-Haar comparison of the whole volume is used.

Every needed retained link on E has log \(Y_e/\sqrt\beta\) with \(|Y|\le C\sqrt K\). Under \(T_\pm\) its log is \((Y_e\pm L_{H,e})/\sqrt\beta+O(1/\beta)\), uniformly by the local product expansion, including noncommuting directions. Apply (1) and polarize the **full** \(q_{I,\beta}\). One obtains on E
\[
 PF_\beta(T_+U)+PF_\beta(T_-U)-2 PF_\beta(U)
   =\frac{2Q(B)}{\beta}+O(\beta^{-3/2}).                            \tag{4}
\]
Linear cross-terms in Y cancel exactly in the quadratic form, even for prescribed signed weights or high-pass components. For \(f=PF_\beta-\mu F_\beta\), square (4), use Cauchy–Schwarz on the coefficients \(1,1,-2\), integrate E, and apply (3) separately for both transports. This gives
\[
                         \operatorname{Var}_\mu(PF_\beta)\ge c\beta^{-2}. \tag{5}
\]
This removes the small probability of trying to sample two simultaneous coordinate balls. The state comparison respects the overall Gibbs weight instead.

The matching upper and configuration energy estimate use a different split. On a fixed small-action event \(\sum_{\mathcal P}h_p\le\delta\), the same tree gauge is in the regular neighborhood and the uniform \(C^2\) bounds give \(|PF_\beta(U)-PF_\beta(1)|\le C\sum h_p\) and \(\sum_{j\in H}|\nabla_j PF_\beta(U)|^2\le C\sum h_p\). Gauge transformations for computing gradient norms can be held fixed at each U, as they are linkwise isometries on the function. On its complement the source is bounded, and its finite collection of retained derivatives is globally at most \(C(1+\beta)\) by the actual conditional score identity, including zero staples. The original marked action moments give first and second moments of the finite face sum \(O(\beta^{-1})\), \(O(\beta^{-2})\) and complementary probability \(O(e^{-c\beta})\). Thus
\[
       c\beta^{-2}\le\|f\|_2^2\le C\beta^{-2},
       \qquad \bar{\cal E}_1(f)\le C\beta^{-2}.                    \tag{6}
\]
This is an actual local statement for the complete projected scalar, not the [older tube's single-/four-face lower](2026-12-04-actual-wilson-retained-score-variance-floor.md) or the [separate checkerboard electric floor](2026-12-12-wilson-checkerboard-staple-incidence.md). No extensive all-translate lower and no lower for a separately chosen physical smear follow.

## 3. What this falsifies

For the [weighted retained resolvent](2026-12-12-wilson-weighted-retained-resolvent.md), \(0<w_j\le1\). Taking f as a variational trial in the identical exact marginal, for either \(\bar A_w\) or usual-mobility \(\bar A_1\),
\[
 z\langle f,(\bar A_w+z)^{-1}f\rangle
 \ge \frac{z\,\|f\|^4}{\bar{\cal E}_w(f)+z\|f\|^2}
 \ge c\,\frac{z}{1+z}\beta^{-2}.                                    \tag{7}
\]
The same floor holds for the full original configuration resolvent of the full centered mark, by testing only retained functions. It therefore cannot be removed by better rarity accounting, an exactly known marginal resolvent, or allowing bounded local contact changes. Also every retained current \(K\) representing f by pairing with \(\nabla h\) must satisfy \(E\sum|K_j|^2/w_j\ge c\beta^{-3}\): take \(h=f\), use (6) and dual Cauchy–Schwarz. This is a lower bound for a current of any support. No optimal-current existence assumption is needed to state the obstruction.

At \(t\asymp a^{-2}/\log(1/a)\), \(z=1/(2t)\), the normalized square of the retained contribution to the single-resolvent **upper envelope** is consequently at least
\[
               c\, |b_{a,p}|^2 a^{-6}\log(1/a)\,\beta^{-2}.
\]
Thus in thermal units the actual fixed retained source cannot buy additional time powers merely by a better estimate of this current. The formula keeps the exact b factor; no missing lower bound on b is assumed, and no unconditional physical divergence is inferred. A resolvent includes contributions that a true late semigroup norm or a physical energy band can remove; the inequality in the previous direction cannot be reversed. This also does not test arbitrary scale-dependent contact primitives, a physically smeared source with cancellations, inverse-5/2 summability, or a mass gap. In particular the separate β-growing [Haar contact primitive](2026-12-12-wilson-diffusive-covariance.md) is outside the bounded-contact assertion.

**Pivot.** Stop trying to pay the complete fixed-stencil source's physical clock with one more optimization of the positive first resolvent or by lowering its exact current cost. The decisive next step is a genuine sign-sensitive or band-pass bound in the original physical transfer, with a real mechanism for the retained near-null weight, or a justified filtered-source estimate not dominated by this one-power envelope. The transverse Maxwell, logarithmically soft, hidden-state, coherent-neutral, extensive gapped, rare-relative/perimeter and magnetic sign-cycle controls remain mandatory. None of these local floors says whether neutral modes are light.

[Reproduction](verify-wilson-retained-scalar-transport-floor.mjs) independently checks the tree-gauge Haar shift and true compact Wilson densities, noncommuting compact mode fills, exact conditional plaquette marks and bounded contact drift along the coherent tangent. The fixture passed 96 noncommuting compact transports and inverse-map controls, 96 gauge-action controls and 32 coherent bounded-contact drift checks. Its scalar conditional mean uses one-dimensional Haar quadrature, and the proof uses the exact integral. It uses a bounded example stencil, not a claim that a computed fixture substitutes for the pinned native scalar proof or an external referee.

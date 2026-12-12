# A random-sign winding orbit leaves the original signed correlations almost entirely in the retained data

December 12, 2026 UTC · Track A C/D1 · exact base 7e2f41300b8ae0de135de018e7151d61280efb59 · research only.

**Result.** On the original isotropic SU(2) Wilson pages where the joint bare plaquette-energy moment is established, independently choosing the signs of a same-angle wrapping-seam rotation gives an angular resultant of order \(\beta M\) except with probability \(e^{-cM}\), where \(M\) is the number of crossing faces. For the actual signed sum of any fixed local gauge-invariant polynomial stencils, the original-law angular conditional variance is at most \(C\|w\|_2^2/M\) in thermal units, including the exceptional fields. Thus this added conditioning leaves essentially the **original** local source covariance in the retained means. With a physically blank slab the exact same-law projection can even have mesh-power error for the prescribed genuinely normalized four-dimensional smears. This is an interacting, refinement-uniform separation of the fluctuation and retained pieces, not ambient decay. The signs are auxiliary; the Wilson action, sample law, source coefficients and period are unchanged. In particular the result does not suppress the genuine common-sign coherent direction.

## 1. Native geometry and a true resultant lower tail

Use the [actual winding orbit disintegration](2026-12-12-wilson-winding-orbit-angular-budget.md) on a compatible regular four-dimensional periodic lattice. Choose one or more distinct parallel spatial cut levels in the **same** normal direction. Forget the cut links only when selecting a maximal tree in each component of the remaining graph; for several complete cuts the graph does disconnect, so use the separate forest gauges and retain every joining link in the actual path integral. Let \(E\) be all positive links crossing the selected levels and \(I\) all the distinct affected plaquettes. The incidence graph is a disjoint union of transverse slice graphs, with one edge \(p=(x,y)\) for the two active links of each crossing plaquette; \(|I|=M=3|E|\) and degree at most six on nonaliasing periodic cubic pages. Each affected plaquette has both normal edges at the same longitudinal cut. No plaquette is counted twice. Keep the original full Wilson law and the [previous joint energy bound](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) on its native pages: \(\mathbb E\exp(\eta\beta\sum_{p\in J}h_p)\le C_\eta^{|J|}\) for any distinct native faces \(J\) at some fixed \(\eta>0\). We use its actual stated period/coupling regime; no extension of that input to arbitrary small tori is needed below. Constants are uniform on those pages at sufficiently large \(\beta\).

In addition to an independent rooted uniform imaginary unit \(Q\) for each forest component (one root suffices for a single cut), choose independent \(\epsilon_x\in\{\pm1\}\) with equal probabilities, independent of the original field. Rotate each active link by the left multiplier \(e^{t\epsilon_x Q}\) using the axis of its initial forest component and **one** angular variable \(t\) common to all selected levels. Both forward-oriented normal links of any affected plaquette have the same initial forest component, so share its axis. Residual root gauge covariance is preserved by conjugating each corresponding uniform auxiliary axis. At fixed labels this is a Haar-preserving free circle action on the product of active link variables; one reference link separates its angle and all residual variables exactly as before, with its chosen sign included. The retained sigma-field \(\mathcal I\) includes \(Q,\epsilon\), the orbit-relative data, and the unchanged edges. These auxiliary variables have no effect on marginal physical observables. Neither \(\epsilon\) nor the events below select a new Wilson field.

For a crossing plaquette oriented along wrap edge \(x\) and back along \(y\), its real trace on the orbit is
\[
 \Re(e^{t\epsilon_x Q}A_p e^{-t\epsilon_y Q}B_p^{-1}),
\]
where \(A_p,B_p\) are the actual edge products in the rooted gauge. At the sampled field take \(t=0\); put \(w_p^0=\Re(A_pB_p^{-1})=1-h_p\) (not a source coefficient) and \(d_p=-\Re(Q A_p Q B_p^{-1})\in[-1,1]\). Expanding the two unit quaternions, the real trace is a constant plus the \(2t\) harmonic. Its cosine coefficient is \(\frac12(w_p^0-\epsilon_x\epsilon_y d_p)\); the sine coefficient is \(\frac12[\epsilon_x\Re(QA_p B_p^{-1})-\epsilon_y\Re(A_p Q B_p^{-1})]\). Define \(C\) as the sum of these two-dimensional coefficients over \(I\), multiplied by the actual \(\beta\), and \(\rho=|C|\). The length is invariant under a change of angle origin, hence measurable in \(\mathcal I\). Relative to the angular maximum the conditional angle \(\theta=2t-\arg C\) again has density \(e^{\rho\cos\theta}/I_0(\rho)\) with respect to probability Haar. Nonwrapping local gauge-invariant marks are center-even: on a fixed contractible stencil the sign at \(t+\pi\) is a gauge center transformation in its containing box. Their two lifted angular sheets can therefore be identified without losing a source term.

At each fixed field and \(Q\), \(S=\sum_{(x,y)\in I}\epsilon_x\epsilon_y d_p\) has zero mean. Flipping one sign changes \(S\) by at most twice the degree of that vertex. The [bounded-differences inequality](https://doi.org/10.1017/CBO9781107359949.008) (or its elementary sign martingale proof) gives
\[
 \Pr_\epsilon\{S>M/4\mid U,Q\}\le e^{-cM}.
\]
No independence between Wilson plaquettes is asserted. On \(\sum h_p\le M/4\) and \(S\le M/4\), the cosine component evaluated from the sampled field is at least \(\beta M/4\). The original joint face moment bounds the first exceptional probability by \(C_\eta^M e^{-\eta\beta M/4}\le e^{-cM}\) for \(\beta\ge\beta_0\). Since length dominates that component, the orbit-invariant bad event therefore obeys
\[
       \Pr_{\mu,Q,\epsilon}\{\rho<\beta M/4\}\le C e^{-cM}.           \tag{1}
\]
This is a distributional statement for genuine Wilson fields and random-sign one-angle patterns. It does not apply to the common-sign choice. For instance at a flat reference every \(d_p=w_p^0=1\); common signs give zero resultant, whereas alternating signs on a bipartite seam give \(\rho=\beta M\). From the preceding exact angular variational cost \(I_0(\rho)^{-2}\), (1) also pays the **annealed scalar periodic derivative residual** by \(C e^{-c'M}\) using \(I_0(\rho)\gtrsim e^\rho/\sqrt{1+\rho}\). This is not a statement about a legitimate physical Hamiltonian commutator.

## 2. Complete fixed-stencil budget, not a plaquette substitution

Let \(P_x\) be translates of a fixed real gauge-invariant polynomial stencil in a nonwrapping fixed-size padded box, or a uniformly bounded finite family of such stencils with bounded incidence multiplicity. Think of the literal scalar polynomial, not a replacement by trace squares. Put \(F=\beta\sum_x w_x(P_x(U)-P_x(1))\) with deterministic signed \(w_x\). Terms whose stencil meets no active link are \(\mathcal I\)-measurable and hence do not enter the conditional fluctuation. In the estimates write \(A\) for the set of active stencil anchors, and norms of \(w\) restricted to \(A\). There are at most \(C M\) such anchors. All shifts and links can be evaluated before the cut; no source angle is filtered out.

In a local tree gauge on the fixed box, the distance of the link tuple from identity is bounded by \(C(\sum_{p\in B_x}h_p)^{1/2}\), by finite plaquette strips and the chord triangle. As in the original bare local-section argument, the first derivative of \(P_x\) at identity vanishes: simultaneous conjugation acts as an adjoint rotation on each tangent, allowing no invariant linear functional. The Hessian in that compact fixed box is bounded by a constant fixed by the stencil. Taylor therefore gives BOTH
\[
 |P_x(U)-P_x(1)|\le C\sum_{p\in B_x}h_p,\qquad
 |D_{e,Q}P_x(U)|\le C\big(\sum_{p\in B_x}h_p\big)^{1/2}              \tag{2}
\]
for any unit one-link derivative. To use the second estimate, compute a local gauge transform at the sampled field and hold that transform fixed while taking the directional derivative. It preserves the link metric; no derivative of a later random gauge selection is needed. Fixed stencils wrapping the chosen coordinate origin can be lifted to contractible padded boxes on these nonaliasing pages. The constants do not control arbitrary growing stencils.

For the derivative at the actual sampled angle (one half of the t derivative), linearity gives
\[
 F'_{\rm sample}=\frac{\beta}{2}\sum_{e\in E}\epsilon_e
                   \sum_{x:\,e\in\mathrm{supp}P_x}w_xD_{e,Q}P_x(U).
\]
The signs are still independent **at the sampled field**, not after conditioning on \(\mathcal I\); average their square first to kill the distinct-link cross terms. Each link occurs in only boundedly many translated stencils. Using (2) and \(\mathbb E h_p\le C/\beta\) for each distinct original face gives
\[
 \mathbb E|F'_{\rm sample}|^2\le C\beta\|w\|_{2,A}^2,\qquad
 \sup_\theta|F''(\theta)|\le C\beta\|w\|_{1,A}.                       \tag{3}
\]
The latter follows directly by differentiating the finite polynomial along a unit-speed angle at each used link, uniformly over all fields, signs and choices of rooted frames. Formula (3) is not a statistical independence assumption about the stencil observations.

## 3. Conditional projection error and all exceptional source weight

Let \(G_0=\{\rho\ge\beta M/4\}\). This event is retained by \(\mathcal I\); its definition does not use the sign of the cosine coefficient at the sampled field. On \(G_0\) the orbit conditional moments obey
\(E_\mathcal I|\theta|^{2j}\le C_j(\beta M)^{-j}\) for principal angles from the mode, by the exact circle density and quadratic cosine bounds. The derivative at the modal angle is controlled by (3) and the displacement between mode and sampled angle:
\[
 \mathbb E[1_{G_0}|F'_{\rm mode}|^2]
 \le 2\mathbb E|F'_{\rm sample}|^2
       +C\beta^2\|w\|_{1,A}^2\,\mathbb E[1_{G_0}|\theta|^2]
 \le C\beta\big(\|w\|_{2,A}^2+\|w\|_{1,A}^2/M\big).
\]
Apply the same conditional Taylor variance inequality as for the exact winding angle (constant term evaluated at the true modal angle, followed by a squared-error estimate). Integrating on \(G_0\) gives at most \(C(\|w\|_{2,A}^2/M+\|w\|_{1,A}^2/M^2)\).

On the bad event do **not** charge the deterministic sup bound \(O(\beta\|w\|_1)\). Using the original local-face exponential moment and the first inequality in (2), Minkowski gives \(\|F_A\|_4\le C\|w\|_{1,A}\) for the active part \(F_A\), with its original flat constant subtracted. Because the event is retained, \(E[1_{G_0^c}\operatorname{Var}(F\mid\mathcal I)]\le E[1_{G_0^c}|F_A|^2]\). Cauchy–Schwarz and (1) give \(C\|w\|_{1,A}^2 e^{-c'M}\). Since \(\|w\|_{1,A}^2\le C M\|w\|_{2,A}^2\), the final estimate is
\[
 \boxed{\quad
 \|F-E[F\mid\mathcal I]\|_2^2= \mathbb E\operatorname{Var}(F\mid\mathcal I)
       \le \frac{C}{M}\|w\|_{2,A}^2 .
 \quad}                                                            \tag{4}
\]
It includes exceptional coherent phases under the genuine thermal measure and uses no relative-error claim for a small physically normalized band. For a second signed source \(G\) with coefficients \(v\) and the **same** orbit conditioning,
\[
 \left|\operatorname{Cov}(F,G)
       -\operatorname{Cov}(E[F\mid\mathcal I],E[G\mid\mathcal I])\right|
 \le C\,\|w\|_{2,A}\|v\|_{2,A'}/M ,
 \tag{5}
\]
by total covariance and conditional/ordinary Cauchy–Schwarz. There is no new spatial-independence premise. Equation (5) is a controlled transfer of the original correlation to retained means rather than a bound on that correlation.

## 4. Physical normalization and where this mechanism stops

For the [literal fixed native scalar](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) of the form \(\Theta_x=\alpha_a+a^{-4}b_a P_x\), a full four-dimensional fixed smooth test \(\sum_x a^4 j(ax)\Theta_x\) has exactly \(w_x=b_a j(ax)/\beta\) in (4), up to an irrelevant constant. Its random-sign angular conditional variance debit is therefore \(C|b_a|^2\|j\|_\infty^2/\beta^2\). This statement uses the actual supplied prefactor and no assertion that \(b_a\) is bounded or small. It shows what would be sufficient for this particular projection error in the prescribed limit, not a replacement for the more demanding physical scale of a point source or an every-frequency bound. Every centered physical contribution already in the conditional means survives (5) up to the displayed error.

There is a genuine mesh-power specialization even with only the known \(|b_a|\le a^{-o(1)}\) envelope along its qualified ordered tails. For a fixed physically sized compatible box and test support leaving an open longitudinal blank slab of fixed physical width, use a fixed number of cuts intersecting that source and at least \(c/a\) additional parallel cuts in the blank slab, away from all padded raw stencil supports. These auxiliary cuts change **no source link** there. Now \(M\) is the transverse size times the total number of cuts, while the active stencil count on the source side is at most a constant times the transverse size of just the fixed marked cuts. Thus, instead of estimating the active count by \(CM\), (4) gives an absolute physical conditional variance debit
\[
       C a\,|b_a|^2\|j\|_\infty^2/\beta^2=O(a^{1-o(1)}).             \tag{6}
\]
For two such signed smears with a common blank slab, (5) gives the corresponding covariance difference with the product of their documented prefactors; there is still no bound on the retained covariance. This is an exact same-law projection with a macroscopically supported conditioning variable, **not a local mixing construction**. The blank region is used to condition a single collective orbit more accurately, not to factor or replace it. A relative-error improvement at an arbitrarily small spectral weight, a larger test family without blank support, and observations intended to be resolved in physical Bohr frequency are not covered.

This analysis explains why an apparently powerful angular concentration is not yet close to a mass-gap argument. It contracts an auxiliary, spatially sign-varying orbit and leaves the common coherent mode and all retained mean correlations unpaid. The [actual common-sign four-face control](2026-12-12-wilson-winding-orbit-angular-budget.md#3-exact-residual-of-a-periodic-coordinate-change-and-a-native-obstruction) has exact total cancellation and nonzero separated conditional covariance; (1) makes no claim for that pattern. Likewise Maxwell and hidden neutral infrared spectra are not excluded by (4), and the gapless low-frequency threshold can be entirely in the retained means. The temperature and correlation limits are the same original limits; no spectral cutoff, oscillatory Hamiltonian comparison, exchange of dyadic sum, or inverse-5/2 moment has been proved. Another angular conditioning with artificially stiff sign patterns cannot by itself pay D1.

[Independent checks](verify-wilson-random-sign-orbit-debit.mjs) reconstruct 16,800 exact quaternion harmonic cases and 2,400 flatness-sensitive derivatives; enumerate 256 sign quadratics and 2,048 flips; verify 64 exact sign second-moment sums and 84 independent conditional quadratures with nonlinear polynomial sources, and 89,424 exact-geometry forest-face checks over fifteen multi-plane controls. The finite checks are not ambient Wilson sampling, an external referee review or a mass-gap result.

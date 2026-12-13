# Paper I: an original-period absolute bound for signed marks that cross a Wilson cut

December 13, 2026 UTC · Track B B1 · exact base 9552b96377a68c705cb8a8f44e6e68510d3af788 · additive manuscript proof and scope review. Frozen text unchanged.

**Result.** A bounded signed path measurement may use temporal variables on the very step being edited, with no blank guard or artificial endpoint factorization, in a precise **original-partition absolute** low-color theorem. The proof does not order an edited signed transfer or posit a positive position kernel for the kinetic square root. It applies to a prescribed gauge-invariant measurement of the physical path or to its explicitly specified bounded lift in the twist variables. There is an extra quantitative gain for actual vanishing of the lift in those variables. Saturating high windows at one is false for unrestricted twist-dependent marks: a one-cut compact Wilson example grows as \(\log R\) or larger. The marked-denominator and physical stress estimates remain separate.

## 1. Finite-regulator theorem and what is being measured

Use the exact connected compact matrix group \(G\), fixed faithful unitary Wilson representation \(\rho\), invariant metric, probability Haar, and homogeneous isotropic \(\beta\ge1\) of the [compact whole-step theorem](PAPER-I-ROOT-FREE-UNEQUAL-COMPACT-SEAMS-2026-12-12.md). The four-dimensional nonaliasing torus has the compatible translated side-four tiles, original integer period \(N\), spacetime volume \(V\), and \(H=1+\log(2+\beta)/V\). Keep \(M\) for the original spatial half-action, \(K\) for the original temporal convolution on the full Gauss-invariant space, \(T=MKM\), and \(Z=\operatorname{Tr}_{\rm phys}T^N\); there is no other period. At a time step \(t\) choose a literal proper-cut list \(P_t\), each with its own single-exposed witness cube as in that theorem. No two of a seam's cubes share a face or have another mark in any of their measured faces. Different steps can share one original spatial face across adjacent ends (at most two charges), not a temporal face. Lists, spacings and radii may vary.

Use the elementary partial-rotation representation of each actual hit. Write \(L(h)=\|1-\rho(h)\|_{\rm HS}/\sqrt{\dim\rho}\), \(v=L^2/2\), and \(k_j(h)\) for a central Peter–Weyl character projector kernel in the declared window \(R_j\) (any central submask is allowed). Its pointwise magnitude is at most \(D(R_j)=\sum_{\sqrt{c_\pi}\le R_j}(\dim\pi)^2\). Let \(W(U;h)\ge0\) be the exact full Wilson path weight with those partial rotations in the temporal action and original unchanged spatial weights, including actual temporal connectors and the outer wrap. Here \(h\) denotes one group element per actual hit, and \(U\) the original path coordinates. For a measurable prescribed mark \(F(U;h)\), define
\[
 {\cal I}_J(F)=Z^{-1}\int dU\int\prod_{j\in J}\big[k_j(h_j)\,dh_j\big]\,
                                           W(U;h)\,F(U;h).         \tag{1}
\]
If \(F\) depends only on the original gauge fields one simply evaluates it on those fields in both experiments; a particular alternative of evaluating a twisted seam mark must be specified as the corresponding explicit \(F(U;h)\). The formula includes the true untwisted normalized path observable at \(J=\varnothing\). For \(F=1\) it is the original unmarked kinetic-cut word. Temporal-spanning, non-factorized, signed, complex or multi-time marks are allowed as *path* observables. No claim identifies an arbitrary marked expression with a bounded site multiplier, a charged-sector truncation, or an operator trace composed by inserting a non-factorized mark on a particular side of a kinetic root. If gauge invariance of a measured observable is wanted, keep exactly its gauge-invariant original or lifted definition; the estimate does not require changing that definition.

Suppose for all \(U,h\), \(|F(U;h)|\le B\prod_{j\in J}L(h_j)^{\alpha_j}\), with \(\alpha_j\ge0\), including zero and \(B=\|F\|_\infty\). Then
\[
 \left|{\cal I}_J(F)\right|
 \le B\,C^{|J|}\prod_{j\in J}
 \left[C_{\alpha_j}\,D(R_j)(H/\beta)^{(d+\alpha_j)/2}\right],
 \qquad d=\dim G.                                                 \tag{2}
\]
Choose \(C_0=1\) by absorbing a fixed constant in \(C\). In particular for all small windows \(D(R_j)(H/\beta)^{d/2}\le1\) this has the same per-hit power as the unmarked absolute result, at the same period and with no source guard. For any large window the **unsaturated** factor still applies. Do not replace it by one in this theorem.

## 2. Complete same-period proof for independently placed lists

Choose \(\epsilon=\epsilon_0/H\), where \(\epsilon_0>0\) is the small constant of the [periodic pressure amplitude lemma](PAPER-I-PERIODIC-PRESSURE-REMOVAL-2026-12-12.md#2-use-fractional-weakening-not-a-fixed-pressure-budget). For clarity, the input is a positive action estimate on the given geometry: for a fixed list with \(m\) witness cubes repeated at each of the \(N\) steps, its total of six actual unrotated actions per occurrence (times \(\beta\)) is \(X\); the exact partition normalization ratio \(\mathbb E e^{(\epsilon_0/H)X}\le C^{Nm}\). Compatible tile dissemination proves \(\log\mathbb E e^{\epsilon_0 X}\le C Nm H\) using the true periodic tree quotient, and scalar Hölder lowers the exponent to \(\epsilon_0/H\). This lemma applies separately to each list in (1) **replicated hypothetically at that same original period**, not to a new observable or temperature.

For each mark the ordered six-face chord triangle gives \(\sum_{p\in{\rm cube}}v(U_p;h)\ge L(h_j)^2/12\). The proof compares the transported upper **unrotated** square and its one-end-edited square; their products have exactly chord distance \(L(h_j)\), while the lower square and the four connecting faces give the triangle. Consequently
\[
 W(U;h)\le W_\epsilon(U;h)
                \exp[-(\epsilon\beta/12)\sum_j L(h_j)^2].
\]
The common spatial face of two adjacent occurrences is charged twice in \(W_\epsilon\), exactly as in the pointwise subtraction. All remaining couplings are positive. Take absolute values of the actual mark and of the character kernels at this step. This avoids any use of factorization of the mark and also any operator inequality for its signed kernel.

For the weakened twisted partition \(Z_\epsilon(h)=\int W_\epsilon(U;h)\,dU\), the original step of list \(t\) is
\[
 V_t(h)=R_{\epsilon,t}^*\,C_t(h)\,R_{\epsilon,t},\quad
 R_{\epsilon,t}=K_{\epsilon,t}^{1/2}J_t M,\quad
 C_t(h)=\Pi U_t(h)\Pi .
\]
Here \(J_t=e^{\epsilon\beta\sum_{\square\ {\rm chosen\ at}\ t}v(U_\square)}\) is the positive spatial multiplier at each end of the **same** step, \(K_{\epsilon,t}\) is the central whole-step kinetic factor with exactly those four temporal faces weakened per cube, \(U_t\) is a unitary product of partial rotations, and \(\Pi\) is the full Gauss projection. Downstream and upstream multipliers at a shared slice multiply, giving the announced double count. Unsigned path equality for a fixed twist follows from the gauge averaging and central convolution, before the mark is discarded by the preceding pointwise inequality. The \(K_{\epsilon,t}^{1/2}\) is an operator only. Compression \(C_t(h)\) has norm at most one even if a specified rotation does not preserve the physical subspace. Thus
\[
 \|V_t(h)\|_{S_N}\le
 \|R_{\epsilon,t}\|_{S_{2N}}^2
 =\left(\operatorname{Tr}_{\rm phys}(R_{\epsilon,t}^*R_{\epsilon,t})^N\right)^{1/N}
 \le C^{m_t} Z^{1/N}.
\]
The last line is precisely the replicated-list action lemma; it is not derived from a one-hit marginal or from a homogeneous model at a different period. At empty steps equality holds for the unmarked norm. Schatten Hölder on the heterogeneous original \(N\)-factor word gives \(0\le Z_\epsilon(h)\le C^{\sum_t m_t}Z\) for every choice of the twists. There is no monotone comparison of heterogeneous normalized partition products, no implied independence, and no invocation of the spatial reflection lemma on an arbitrary signed source.

Substitute this estimate after the pointwise extraction. Each \(G\) integral is now bounded by
\[
 D(R_j)\int L(h)^{\alpha_j}e^{-(\epsilon\beta/12)L(h)^2}\,dh
 \le C_{\alpha_j} D(R_j)(H/\beta)^{(d+\alpha_j)/2}.
\]
Near identity the faithful chord is comparable to invariant distance and Haar has ball size of order \(r^d\). Away from that neighborhood the chord has a strictly positive minimum. These facts prove the bound for \(\epsilon\beta\ge1\) by splitting the integral; for \(\epsilon\beta<1\) its right side bounds the finite unweighted integral after enlarging the constant. This proves (2). As a concrete marked example, for one selected temporal plaquette actually containing the relevant end rotation, take the centered inversion-even difference \((\Re\operatorname{tr}U_p(h)+\Re\operatorname{tr}U_p(h^{-1}))/2-\Re\operatorname{tr}U_p(e)\), holding the other fields fixed. It is a matrix coefficient of \((\rho(h)+\rho(h)^*)/2-I\), whose norm is at most a fixed constant times \(L(h)^2\), by \((I-\rho(h))^*(I-\rho(h))/2\). This supplies a true extra factor \(H/\beta\) before any integration, even when \(W(U;h)\ne W(U;h^{-1})\). It is a specified mark, not a statement that the unchanged physical stress has such a zero.

For all-low lists of deletion steps there is also an exact bound for the explicitly defined inclusion–exclusion comparison on the same path mark. If \(\widetilde{\cal I}(F)=\sum_{J\subseteq{\cal T}}(-1)^{|J|}{\cal I}_{\mathrm{hits}(J)}(F|_J)\), where a step outside \(J\) has \(h=e\), put \(b_t=C^{m_t}\prod_{j\in t}D(R_j)(H/\beta)^{d/2}\). The triangle inequality gives
\[
 |\widetilde{\cal I}(F)-{\cal I}_\varnothing(F)|\le
 B\,[\prod_{t\in{\cal T}}(1+b_t)-1] .
\]
This covers the literal signed path variation without assigning positivity to the edited word. It is \(O(B\sum_t b_t)\) when \(\sum_t b_t\) is bounded. It does not replace the sharper operator telescoping already available for its factorized/guarded sources, or determine division by the edited partition if that is small.

## 3. Hostile tests: exact saturation counterexample and normalized obstruction

Take an actual finite compatible compact \(U(1)\) Wilson torus, fixed \(\beta>0\), one permitted single-edge cut with its cube, and the literal interval kernel \(k_R(e^{i\theta})=\sum_{n=-R}^R e^{in\theta}\). For the bounded conjugation-invariant lifted mark \(F_R(h)=\operatorname{sgn} k_R(h)\),
\[
 {\cal I}_{\{j\}}(F_R)\ge e^{-C\beta}\int|k_R(h)|\,dh .
\]
Indeed twisting finitely many temporal faces changes each unscaled \(v\) by at most two; hence \(Z(h)\ge e^{-C\beta}Z\) uniformly in \(h\) on the same original torus. The kernel obeys \(|k_R(e^{i\theta})|=|\sin((R+1/2)\theta)|/|\sin(\theta/2)|\). Restrict the positive \(\theta\)-integral to the middle third of successive half waves with \(1\le j\le cR\) and \(\theta\le1\): the numerator is bounded below by a constant and the denominator above by \(Cj/R\), so the harmonic sum gives \(\int |k_R|\ge c\log(2+R)\). A bounded smooth version \(k_R/\sqrt{1+k_R^2}\) loses at most one from the same \(L^1\) integral before the fixed positive factor. This disproves any saturated high-window constant for **all bounded twist-dependent lifts**. It does not claim every fixed h-independent local physical mark fails. The unmarked positive proof saturates high windows by min–max in a positive repeated moment; that mechanism has no counterpart for this full mark class.

The previously verified [positive source conditioned on a rare event](PAPER-I-REFLECTED-MARKED-UPPER-DEPENDENCY-2026-12-12.md) remains a separate counterexample to dividing by the marked partition and expecting the same small upper. The present denominator is only \(Z\). The compact \(U(1)\) and existing Maxwell/log-soft/hidden-state controls likewise forbid inferring non-Abelian mass generation from the paid cutoff scale. Coherent configurations were retained in the original path proof; there was no independent-noise assumption or replacement of a rare relative error by an absolute one.

## 4. Consolidated manuscript scope and closest primary claims

| State this in the paper | Do not silently promote it |
|---|---|
| Whole-step compact original-period absolute **unmarked** cutoff, all window sizes, on single-exposed face-disjoint witnesses; explicit \(\beta/H\) pressure scale. Repeated positive moment plus min–max pays saturation. | No arbitrary witness overlap, no site/midpoint equality, no marked saturation by the same min–max. |
| One hard seam, identical repeat and the specified alternating reflected hard family have their separately proved lower bounds. Arbitrary placements have the lower **in the mean over selected explicit masks**. | No fixed arbitrary hard-word or signed lower. |
| Under these witnesses, one low-color absolute bound permits the entire bounded signed path mark including a modified step and supports explicitly specified vanishing lifts. Site multiplier/guarded operator comparison and true low-band clocks retain [their different operator statement](PAPER-I-COMPACT-SITE-DYNAMICS-2026-12-13.md). | No universal marked-denominator estimate, sandwich identity for arbitrary operator placements, uniform relative stress estimate, complement-gap or physical mass-gap result. |

Closest primary constructions: [Lüscher, original positive Wilson transfer, §II (17)–(23)](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf#page=7) supplies the physical closure. [Draper–Gupta, §3.2 (42)–(48) and §3.3 (49)–(54)](https://arxiv.org/html/2610.23681v1#S3.SS2) measure split-site probabilities of the irrep/singlet projectors, not an arbitrary lifted signed path measurement of the kinetic cut or a same-period whole-step small absolute bound. [Biskup–Chayes–Starr, §2.3, Theorem 2.4](https://arxiv.org/pdf/math-ph/0509017#page=9) supplies the unweighted reflection dissemination, not control of a signed marked denominator. The action witness, pressure bound, and multilinear clock comparison are all credited to the named internal dependencies. After those inputs, this signed absolute scope is a **direct nontrivial consequence of the existing witness method**, not a separate priority assertion. The explicit failure of the tempting saturated extension marks a genuine theorem boundary. Overall Paper I originality and independent full referee remain open; readiness B unchanged.

[Independent arithmetic and geometry reproduction](verify-paper-i-crossing-signed-cut.mjs) checks twisted four-edge noncommutative geometry, shared spatial-face multiplicity, heterogeneous physical-word norm arithmetic, the inversion-even mark factor and the circle saturation counterexample. Fixtures do not prove the underlying Wilson reflection/pressure lemma or claim external review.

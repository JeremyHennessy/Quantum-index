# Paper I: a common compact Wilson input pays ordered levels, real time and signed periods

December 13, 2026 UTC · Track B B1 · exact base 218a1d8ae41665f388631a7911985e364dc25fc9 · additive theorem and priority packet. Frozen manuscript remains unchanged. This is a finite-regulator result, not a continuum or physical mass-gap claim.

**Result.** The already proved whole-step rare partial-color estimate, with its explicit finite-period pressure factor, pays more than the unmarked partition words proved there. On the original compact **site** space it pays (i) a positive operator-norm defect for deleting specified low proper-subset colors, (ii) ordered vacuum-relative levels and real-time evolution on the full unedited low band without a spectral isolation assumption, and (iii) bounded signed comparisons at the original period. Site sources may sit immediately beside edited temporal steps, without allocating extra guards to those sources; a temporally extended source uses its own separately paid original-period guard. No positive position kernel for the kinetic square root, or positive edited Wilson path weight, is required.

## 1. The exact compact-group input and its consequences

Use precisely the homogeneous isotropic finite compact Wilson regulator and compatible tiling of the [whole-step proof](PAPER-I-ROOT-FREE-UNEQUAL-COMPACT-SEAMS-2026-12-12.md) and [finite-period pressure amendment](PAPER-I-PERIODIC-PRESSURE-REMOVAL-2026-12-12.md). The group is connected compact of dimension \(d\), with a fixed faithful Wilson representation and bi-invariant metric. On the full physical Gauss space take \(R=K^{1/2}M\), \(T=R^*R\), \(\Lambda=\|T\|>0\), \(S=R/\sqrt\Lambda\), \(T_0=S^*S\), \(A=SS^*\). Here \(T_0\) is the true normalized **site** transfer, whose path kernel is nonnegative. The midpoint \(A\) is a positive operator, not assumed to have a nonnegative kernel. Use only lists with one nonempty proper subset per vertex and isolated face-disjoint, singly exposed witness cubes exactly as required in the compact-group proof. At an allowed list \(P\), define \(B_P=S^*P S\), \(T_P=T_0-B_P=S^*(I-P)S\), and
\[
 b_N(P)=C^{m}\!\!\prod_{\text{marks }j}\min\{1,D(R_j)(H_N/\beta)^{d/2}\},\quad
 H_N=1+\frac{\log(2+\beta)}{V},\quad Z_N=\operatorname{Tr} T_0^N .
\]
Space is fixed while taking an operator norm below; \(V\) is the actual spacetime volume for the finite period. The genuine homogeneous repeated-seam theorem is exactly
\[
 0\le B_P\le T_0,\qquad
       \|B_P\|_{S_N}\le b_N(P)Z_N^{1/N}.                       \tag{1}
\]
This is stronger than a single-insertion normalized probability because it includes all powers of the positive defect. No cooling claim is used in the finite-period application. For operator norm, let \(N\to\infty\) along compatible multiples with the **same fixed** \(S,T_0,P\) and fixed \(\beta\). The exact compact site operators are trace class (or already have a finite compatible Schatten moment); spectral sums imply convergence of their \(S_N\) norms to their respective top eigenvalues. Thus
\[
   \|B_P\|\le b,\qquad
   b=C^m\prod_j\min\{1,D(R_j)\beta^{-d/2}\}.                   \tag{2}
\]
The constant is independent of the spatial regulator in the stated geometry. The argument is legitimate because no physical volume or coupling is varied during this operation. In the midpoint low band \(\Pi_u^A=\mathbf1_{[e^{-u},1]}(A)\), \(\|P\Pi_u^A\|\le e^{u/2}\sqrt b\), since \(\|P A^{1/2}\|^2=\|B_P\|\). This bound is uniform on every coherent superposition in that band.

For ordered site eigenvalues \(\lambda_j\) of \(T_0\) and \(\mu_j\) of \(T_P\), min–max gives \(\lambda_j-b\le\mu_j\le\lambda_j\) and \(\mu_0\ge1-b\); the nonzero edited eigenvalues are also those of the compression \((I-P)A(I-P)\). Let \(a>0\) be the physical length assigned to an original time step and use each operator's own top eigenvalue for the vacuum energy origin. If \(b<e^{-u}\), every \(\lambda_j\ge e^{-u}\) therefore satisfies
\[
       \log(1-b)
       \le a(\widetilde E_j-E_j)
       \le -\log(1-b e^u).                                   \tag{3}
\]
Indeed \(a(\widetilde E_j-E_j)=\log\mu_0+\log(\lambda_j/\mu_j)\) is the sum of one nonpositive and one nonnegative term, so the sharper one-sided interval holds without adding their magnitudes. Preserve multiplicities and ordering; no closeness of individual degenerate eigenvectors is asserted.

## 2. True real-time comparison without an isolation gap

Let \(\Pi_u=\mathbf1_{[e^{-u},1]}(T_0)\) on the site space. Set \(c=e^{-u}/2\); use \(b\le1/2\), \(b<e^{-u}\). Write \(E=\mathbf1_{[0,c)}(T_P)\). Restricted to the two endpoint spectral spaces,
\[
 T_P|_E\,X-X\,T_0|_{\Pi_u}=E(T_P-T_0)\Pi_u,\qquad X=E\Pi_u.
\]
The two spectral sets are separated by \(c\) even if there is no gap whatsoever near the **original** window boundary. Integrating \(e^{sT_P|_E}(E(T_P-T_0)\Pi_u)e^{-sT_0|_{\Pi_u}}\) over \(s\ge0\) gives \(X\) up to its overall sign, hence \(\|E\Pi_u\|\le b/c\). This is the usual elementary separated Sylvester inequality, not a Wilson novelty.

To compare the actual logarithms with no small denominator outside the band, fix a smooth real \(g(y)\) equal to \(\log y\) for \(y\ge1\), constant for \(y\le1/2\), and smooth in between. Because \(g'\) and \(g''\) are in \(L^2(\mathbb R)\), Fourier Cauchy–Schwarz gives \(\widehat{g'}\in L^1\). Then
\[
 \|g(U)-g(V)\|\le C_g\|U-V\|
\]
for bounded self-adjoint \(U,V\): integrate the scalar Fourier representation of \(g'\), subtract the two spectral-calculus integrals, and use the elementary Duhamel estimate for \((e^{i\xi U}-e^{i\xi V})/(i\xi)\). The difference integral is absolutely convergent; a harmless reference value of \(g\) cancels. Set \(g_c(x)=\log c+g(x/c)\). It equals \(\log x\) on \([c,\infty)\) and has the norm difference bound \(C_g b/c\) on \(T_P,T_0\).

Let \(U_P(t)=\exp[it(\log T_P-\log\mu_0)/a]\) on the positive support, extended by any unit-modulus constant on the kernel for this common-space estimate. Let \(U_0(t)=\exp[it\log T_0/a]\) with the analogous convention if needed. The true \(T_P\) clock differs from its \(g_c\) clock only on \(E\); its application to \(\Pi_u\) changes by at most \(2b/c\). The original clock equals its \(g_c\) clock on \(\Pi_u\). Bounded-generator Duhamel and \(|\log\mu_0|\le2b\) now give
\[
 \|(U_P(t)-U_0(t))\Pi_u\|
 \le 2b/c+\frac{|t|}{a}\big(C_g b/c+2b\big).                  \tag{4}
\]
There is no replacement of a projected real-time trajectory by an integer transfer power: (4) treats the actual site logarithm and prices the edited positive support. This bound is informative when \(e^u b(1+|t|/a)\) is small. It does not assert that such a scaling holds automatically in any physical sequence. Repeated bounded readouts between two low-band inputs can use this norm comparison only where their insertions do not export an uncontrolled state outside the qualified band.

## 3. A compact signed original-period packet

Work now at the **given** integer period \(N\), with its own \(b_N\) in (1). At every edited whole temporal step use \(T_P\), with a possibly different allowed list at each step. Each has \(S_N\) norm at most \(Z_N^{1/N}\) by positive form order **before** taking the word. Each difference is the genuine \(B_P\). Bounded signed site multipliers \(F\) may act on any unaltered site slice, even on a slice incident to an edited step: charge \(\|F\|_\infty\) as an operator norm with reciprocal Schatten exponent zero. No commutation, reflection parity or normalization of an individual signed mark is required, and no new terminal half-step is borrowed. For a one-step endpoint mark \(\sum_\alpha F_\alpha(x)G_\alpha(y)\) the same argument acts termwise on both ends of the site step, at cost \(\sum_\alpha\|F_\alpha\|_\infty\|G_\alpha\|_\infty\). It does **not** claim this cost equals the supremum of an arbitrary two-slice mark.

If a signed insertion is a genuinely time-extended body \(X\) occupying \(d_0\) steps, use an intact window \(T_0^sXT_0^t\) of \(\ell=s+d_0+t\le N/2\) untouched by edits; its exact site path obeys \(|X|\le B T_0^{d_0}\) for a bounded full mark. With \(p=N/\ell\), require \(q_+d_0\le N\) when \(p\) is not even, where \(q_+\) is the next even exponent. The [original-period interpolation proof](GUARDED-FRACTIONAL-SIGNED-PERIOD-2026-12-10.md) applies to this **positive site kernel** for all the admitted compact groups, despite possible lack of a positive \(K^{1/2}\) density. At either adjacent even \(q\), the residual clock is the nonnegative integer \(N-qd_0\). Positive cyclic even expansion and Araki–Lieb–Thirring give the two end-padded \(S_q\) bounds; interpolate the exact blank splits and orders to reach \(p\). This gives \(B Z_N^{\ell/N}\) without taking the trace at a second temperature. All needed signed-source input was proved here at the site clock or is precisely this named guard; no unconstrained fractional pointwise-domination inference is used.

Telescope the cyclic word step by step and apply ordinary Schatten Hölder with exponents \(N\) for single steps, \(N/\ell\) for intact windows and infinity for bounded site marks. The relative absolute error of the complete signed word is at most
\[
   \frac{|\operatorname{Tr} W_{\rm edited}-\operatorname{Tr}W|}{Z_N}
      \le \left(\prod_{\rm sources}\text{their stated bounds}\right)
                \sum_{\rm edited\ steps} b_N(P).               \tag{5}
\]
For a signed insertion \(J=PJP\) **at the allowed kinetic seam itself**, its site factor satisfies \(\|S^*J S\|_{S_N}\le\|J\|\|P S\|_{S_{2N}}^2\), hence pays the same \(b_N(P)\). This is a supported operator insertion, not an arbitrary mark crossing the altered temporal face. For different projectors, products of positive operators are not presumed pointwise positive or positive as operators; the proof never orders the full product. Formula (5) estimates the original normalized thermal comparison including all common energies, not a lower bound, physical spectral null exclusion, or a bound relative to a potentially vanishing signed signal.

## 4. Precise attribution and what was widened

| Primary work or existing module | Established scope and comparison |
|---|---|
| [Draper–Gupta, v1 §§3.1–3.4, Eqs. (39), (42), (47c)–(48), (51)–(53)](https://arxiv.org/html/2610.23681v1#S3) | The split **site** single-link and fixed-intertwiner seam measures and the ground-state reading are established. In an adapted basis a low proper color can already be read at that site. Their result is not the whole-step \(S_N\) smallness on a different geometric kinetic insertion. Even cooling a single-copy seam only reads its vacuum expectation; it does not give (2), (4) or (5). No separation claim rests merely on SU(2) versus SU(3) or on use of simulations. |
| [Tong et al., Theorems 5–6 and 12, Eq. (24)](https://quantum-journal.org/papers/q-2022-09-22-816/) | Real-time leakage and high-number truncation, and the high tail of an isolated Hamiltonian eigenstate under stated growth/moment/gap hypotheses, are prior. These are not low recoupled proper-color deletion in a native isotropic Wilson transfer. |
| [Liang–Qian v3, Theorem 1 Eqs. (8)–(9), §5.1](https://arxiv.org/html/2611.14188v3#S2) and [Fang–Tong v1, Theorems 1–2, Eqs. (14)–(16)](https://arxiv.org/html/2611.26720v1#S3) | The *whole spectral band without a boundary isolation gap*, dynamical comparison and high-flux hard walls are already substantial results for compact Abelian Hamiltonians. Their energy-cost, Sylvester and semiclassical localization inputs do not imply a low non-Abelian diagonal-cut defect in the unchanged isotropic compact Wilson page. Conversely our bound does not reproduce their high-flux digitization scales or simulation/resource guarantees. |
| [Frozen SU(2) Theorem 2](MANUSCRIPT.md#2-compact-wilson-soft-proper-subset-deletion), [quadratic midpoint buffer](BUFFERED-MIDPOINT-QUADRATIC-DELETION-2026-12-03.md), [guarded interpolation](GUARDED-FRACTIONAL-SIGNED-PERIOD-2026-12-10.md) | Credit their exact preserved hypotheses and the existing SU(2) finite-period and spectral consequences. The positive-operator estimate from the tested compact whole-step witness now supports both tracks without needing midpoint root positivity. The site-multiplier and genuine logarithmic evolution scopes are made explicit here; the cooling, resolvent, functional calculus and Hölder deductions are elementary methods, not asserted original as operator inequalities. |

**Classification.** The compact site consequences are a nontrivial extension of scope of the frozen Wilson theorem, with their main quantitative content inherited from the actual whole-step witness plus its original-period pressure control. This packet consolidates which claim is distinct from the reviewed publications, and which pieces are direct consequences or classical. It does not certify worldwide priority, close a separate full-paper referee or alter readiness B. No lower marked estimate, universal non-overlap geometry, scientific execution permission or physical mass-gap claim follows.

[Internal arithmetic fixture](verify-paper-i-compact-site-dynamics.mjs): positive defect, separated band leakage, ordering/normalization and actual same-clock trace checks on noncommuting finite matrices, plus five guarded clock budgets. The original compact Wilson input is justified by the cited proof, not by these model matrices. The nonvanishing leakage control is why (4) explicitly treats the edited low end instead of identifying the two spectral projectors.

# Paper I dependency review: literal thermal-action marks at original Wilson seams

December 13, 2026 UTC · Track B1 · exact checked base 7d0bd5dd77eac7fbb563f742831f64361f622d59. Additive dependency proof and internal reconstruction, not external review or a priority claim.

## Precise enlargement

The [consolidated original-period packet](PAPER-I-ORIGINAL-PERIOD-CONSOLIDATED-2026-12-13.md) applies to a bounded mark on the unchanged path, and its arbitrary twist-lift counterexample is real. The middle case treated here is a literal action insertion: **measure the very plaquette holonomy used by the twisted Wilson density**, not the plaquette obtained by putting the twist equal to the identity. Its thermal normalization cannot be bounded by a beta-independent supremum.

Keep all hypotheses of Paper I, including the actual connected compact matrix group, the unchanged spatial action, full Gauss space, original period N, unmarked partition Z, H=1+log(2+beta)/V and one distinct single-exposed witness cube per marked hit within its step. Let S be an arbitrary specified set of distinct original plaquette occurrences, spatial or temporal. Use p(U;h) for the actual holonomy in W(U;h); spatial plaquettes are not evaluated on edited coordinates. Let
\[
 a_p(U,h)=\beta v(p(U;h))/H,\qquad
 M(U,h)=\prod_{p\in S}P_p(a_p(U,h)).
\]
Each polynomial has degree at most a fixed q and coefficient absolute sum at most a fixed A, uniformly in all parameters; it may be signed or complex. Fixed finite changes in the coefficients, for example bounded thermal centering constants, are permitted. For bounded F(U) independent of h, apply each declared Casimir low-window kernel, central submask or high-tail kernel exactly as in the original theorem. Define \(b_j=\min\{1,D(r_j)\beta^{-d/2}\}\) for a finite window, and \(b_j=(r_j/\sqrt{\beta})^{d-2k}\) for a high tail with \(r_j\ge\sqrt{\beta}\), integer \(k>d/2\). Then
\[
 \left|Z^{-1}\int F(U)\int M(U,h)W(U;h)\prod_{j\in J} k_j(h_j)\,dh\,dU\right|
 \le \|F\|_\infty\, C_{k,q,A}^{|S|+|J|}H^{d|J|/2}\prod_{j\in J} b_j .
\]
A zero-hit bound is the actual original-law thermal moment bound. For beta v rather than beta v/H multiply by H per unit of degree (or expand polynomials by degree). In particular at bounded H the literal sign-changing thermal plaquette polynomials and their regulated products have the original absolute saturation and explicit tail. No new temperature or period appears in the conclusion. Fourier inclusion–exclusion compares identity to large heads with the same mark prescription: multiply \(\|F\|_\infty C^{|S|}\) by \(\prod_j(1+C H^{d/2}(r_j/\sqrt{\beta})^{d-2k})-1\). This is **absolute** control, not relative to the marked expectation or connected source.

## 1. Independent derivative reconstruction at a fixed exterior

All plaquette words use a bounded number of group factors and differentiated cut variables. In fixed invariant frames every positive-order derivative of any fixed order of a single chord action is uniformly bounded. Since \(v(p)=\|1-\rho(p)\|_{\rm HS}^2/(2\dim\rho)\), one derivative has the stronger bound \(|X_j v(p)|\le C v(p)^{1/2}\) by the Hilbert–Schmidt product rule and the bounded derivative of the word. This uses the **same** plaquette as in W. Thus \(|X_j a_p|\le C\beta^{1/2}(1+a_p)^{1/2}\), and every ordered derivative of order \(r\ge2\) is bounded by \(C_r\beta^{r/2}\) since \(H,\beta\ge1\). Even at nonidentity or frustrated holonomy these are deterministic inequalities.

Put \(Q=\prod_{p\in S}(1+a_p)^q\). The ordered product rule bounds any nonzero term involving derivatives on M by \(C_{k,q,A}^{|S|+u}\beta^{u/2}Q\), where u is the number of slots spent on M. To see this without a global factorial in the number of marks: write every monomial as a product of at most q copies per face; each fixed variable occurs in a bounded number of marked faces (on one real strip, up to the incidence constant), and hence every slot has only a bounded number of choices of a copy. Every single face can receive only boundedly many slots, since it has bounded incidence and each variable appears at most 2k times. For the remaining slots falling on W, use the ordinary ordered exponential chain rule. The nonzero blocks of size at least two must lie on a common face; count all nonzero partitions by bounded local per-slot companion sets. The argument never combines noncommuting derivative letters in a different order.

For the singleton blocks from W let \(f_U\) be its action at unit coupling, \(\nu_U=W\,dh/w_U\), \(w_U=\int W\,dh\). The graph-color argument can be rederived as follows: for each color condition on all the other variables of the action graph, where the group variables genuinely factor; integrate \(\operatorname{div}(|\nabla v|^{2l-2}\nabla v\,e^{\beta v})\) for the relevant single-fiber exponent v, and iterate the Hessian-bound recursion. Apply Hölder across the fixed number of colors only *after* that conditional bound. For the extra insertion Q use Cauchy–Schwarz first, so apply that same graph-color bound at **twice** the singleton powers. For b action blocks and s singleton slots the total power is no greater than \(\beta^{u/2+b-s/2}\le\beta^{k|L|}\) for the \(2k|L|\) slots of \(\prod_{j\in L}\Delta_j^k\). The last inequality follows because every nonsingleton action block uses at least two slots. This gives
\[
 \int |\textstyle\prod_{j\in L}\Delta_j^k(MW)|\,dh
 \le C_{k,q,A}^{|S|+|L|}\beta^{k|L|}w_U\left(E_{\nu_U}Q^2\right)^{1/2}.
\]
It includes \(L=\varnothing\). In particular we did not need a bounded, uniform-in-U conditional action moment.

## 2. Pay the actual thermal moment and witness debit together

Cauchy–Schwarz in \(w_U\,dU\) bounds the remaining integral by \((\int W)^{1/2}(\int WQ^2)^{1/2}\). For fixed q and small \(\epsilon_0>0\), the scalar polynomial envelope gives
\[
 Q^2\le C^{|S|}\exp\left[(\epsilon_0/H)\beta\sum_{p\in S}v(p(U;h))\right].
\]
This is actual weakened Wilson face weight, not a pointwise bound on relative fluctuations or a hypothesis about exceptional exteriors. At the same time use the six-face triangle on each original witness, in the actual path with rotations; remove a further \(\epsilon_0\beta/H\) on each face copy and keep the resulting factor \(\exp[-(\epsilon_0\beta/(12H))\sum_j L(h_j)^2]\). Temporal witness faces do not alias between strips. Spatial faces may have two witness charges and one extra source charge. Choose the fixed \(\epsilon_0\) small, including the fixed dissemination and multiplicity margins below. No local coefficient is driven below beta/2 in the modified weight.

**Audit of adjacent ends and source faces.** Assign an extra temporal weakening to its own strip. Split an extra spatial weakening into half charges at the two ends meeting that physical slice; leave both full witness end charges in place. At fixed h the unmarked-after-envelope step now has the exact factorization
\[
 (R_t^-)^*(\Pi U_t(h)\Pi)R_t^+,\qquad
 R_t^\pm=(K_t^{\rm weak})^{1/2}J_t^\pm M_{\rm spatial}.
\]
Here \(J_t^\pm\) are the two real *possibly different* endpoint multipliers. Their product with the neighboring strip accounts for every source charge exactly once. Central positive-coefficient kinetics commutes with the left/right rotations; the middle is a contraction on the full Gauss space. No positivity of a kernel for its square root, uniform gauge for h, or marked path/operator identity is used. Each \(2N\)-Schatten endpoint norm is paid by repeating just the positive untwisted comparison \((R_t^\pm)^*R_t^\pm\) for N steps. This repeat uses the actual \(K_t^{\rm weak}\) faces and the corresponding end multiplier twice, not the opposite end. Its charge multiplicities remain bounded by a geometry constant. This handles asymmetric neighboring source lists without a false identification of the target with its doubled repeated comparison.

The repeated-list relative partition price is \(C^{N(m_t+s_t')}\). Here \(m_t\) counts witnesses and \(s_t'\) counts actual source-face incidences at that strip; \(\sum_t s_t'\le 2|S|\). For precision, the periodic pressure lemma applies to this augmented face list because every face or witness cube fits in a translated side-four interior, can be classified by a fixed finite number of residue/type choices, and each class has a bounded charge per tile. Within a class apply reflection dissemination to positive real exponential insertions in the **untwisted original** Wilson law; the fully disseminated coupling stays at least beta/2 by the choice of epsilon. Fixed Hölder across classes and the original tree quotient give a log debit \(C H\) per occurrence at a fixed small pressure, then scalar Hölder at \(1/H\) pays \(C\) per occurrence. This uses no independence of the source and witness or of overlapping neighboring plaquettes. All regulator factors are at the same original volume and period. Take square roots for the endpoint norms and apply heterogeneous Schatten Hölder with \(2N\) for each of the two endpoints of each step. The total product is bounded by \(Z C^{|S|+|J|}\) uniformly in h. Integrating the retained Gaussian Haar caps proves
\[
 Z^{-1}\int WQ^2\,dU\,dh
 \le C^{|S|+|J|}(H/\beta)^{d|J|/2}.
\]
With Q omitted the same bound holds with |S| zero. These two estimates justify the preceding Cauchy–Schwarz step without conditioning away rare fields.

Finally use only variables with \(c_\pi>\beta\) for Casimir integration by parts in the fixed-exterior coefficient, then sum absolute character coefficients exactly as in Paper I. The extra \(\dim\pi_j\) from the projector gives the compact Weyl count, and \(k>d/2\) closes each tail. Smoothness and independent conjugation averaging justify evaluating identity at omitted slots. Mark prescriptions on subsets are consistent because omitted h's are literally identity.

## 3. Attempted falsification and priority

- **Fixed-exterior thermal moment is false.** On the compact circle two positive face terms \(1-\cos h\) and \(1+\cos h\) on a frustrated fiber give total constant 2. Then \(E[\beta(1-\cos h)]=\beta\) and its second moment is \(3\beta^2/2\). Conditional integration by parts remains correct, but cannot pay the new mark by itself. This is why the actual unconditioned pressure of the marked faces is necessary.
- **Two variables on one honest face.** The companion fixture independently compares direct Haar quadrature to the Bessel convolution for the signed complex Fourier coefficients of \(e^{-b(2-\cos x-\cos y)-c(1-\cos(x-y-\phi))}[c(1-\cos(x-y-\phi))]^p\), p=0,1,2, with nonzero exterior phase. It also verifies the first mark by direct coupling differentiation of the original partition, not by a normalized change of measure. The Fourier coefficients and derivatives are numerical checks, not a proof of the uniform constants. The remaining checks are six flat-fiber controls, 13,878 chord-power checks and 144 exact integer asymmetric endpoint factorization/Schatten cycles. The last fixture checks the operator algebra but not the reflection hypothesis.
- **What was already known.** [Lüscher §II (17)–(23), Prop. 1](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf#page=7) supplies the positive physical transfer. [Biskup–Chayes–Starr Thm. 2.4](https://arxiv.org/pdf/math-ph/0509017#page=9) supplies source-support reflection dissemination, not the divided-weight high-Casimir estimate. [Chatterjee Thm. 2.1](https://arxiv.org/pdf/1602.01222#page=3) supplies weak-coupling free energy for \(U(N)\) boxes, not marked periodic simultaneous seam tails. [Draper–Gupta §§3.2–3.3 and (42), (47c)–(48), (50)–(54)](https://arxiv.org/html/2610.23681v1#S3.SS2) compute anisotropic representation probabilities from site/seam insertions; not the joint isotropic original-period Wilson-action-mark estimate above. Conversely this bound does not give their probability ratios or numerical scaling functions. The calculus and operator inequalities themselves are standard. The derivative and pressure combination is a nontrivial extension in this comparison; originality and full distinct referee remain unresolved.
- **Other controls unchanged.** Arbitrary measurable h-lifts still fail saturation; perimeters and rare relative errors preclude turning this absolute bound into a normalized marked ratio. Positive long-distance decay, exclusion of gapless Maxwell and log-soft/hidden states, and surviving magnetic neutral propagation are not supplied. \(\beta v/H\) is a local thermal action mark, not the spacetime-renormalized complete scalar stress. In particular the inverse-5/2 spectral moment is not paid. Do not use further absolute seam variants to avoid the primary physical objective.

[Reproducible control fixture](verify-paper-i-thermal-marked-original-period.mjs). The scoped independent reconstruction is internal; leave the frozen manuscript and readiness B unchanged.

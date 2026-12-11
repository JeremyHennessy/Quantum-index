# Same-period frequency preservation for a translation-invariant Wilson color compression

December 11, 2026 UTC · Track B additive theorem comparison, with Track A C/D1 use · base 931fdd87980905818057a0f4618d8583c916c20c. Frozen manuscript unchanged; no scientific-priority claim.

**Result.** A thermally rare **noncommuting orthogonal projector** can be eliminated from the actual compact Wilson transfer while changing a guarded, signed, original-period frequency test by an explicitly small amount. This is a complete finite comparison, not only an ordered eigenvalue estimate or an infinitesimal tangent. The hard-compressed law need not have a nonnegative position kernel. Averaging translates of the already qualified rare color projector and then applying a positive spectral threshold gives a translation-invariant compression: it retains exact momentum and simultaneously limits every translated forbidden direction on the retained space. The threshold is essential; exact simultaneous deletion can erase a light state although every individual forbidden direction is rare. The method does not show decay inside the compressed sector.

## 1. The exact thermal cost of an arbitrary noncommuting penalty

Use a compact positive, injective transfer \(A\) on its physical support with \(Z_0=\operatorname{Tr}A^N<\infty\), where \(N\) is the unchanged integer period. For the application \(A\) is the genuine Wilson kinetic-midpoint transfer with any fixed scalar normalization. Let \(P\) be an orthogonal gauge-invariant projector, \(Q=I-P\), with no requirement \([P,A]=0\). Define
\[
 A_s=e^{-sP/2}A e^{-sP/2},\quad s\ge0,\quad Z_s=\operatorname{Tr} A_s^N,\quad
 p=\operatorname{Tr}(P A^N)/Z_0,\quad \rho_s=\operatorname{Tr}(P A_s^N)/Z_s .
\]
This is an operator congruence, not a multiplication cutoff or a probabilistic visitation count. Let \(D=A^{1/2}P A^{1/2}\), \(t=1-e^{-s}\). The nonzero eigenvalues of \(A_s\) are those of \(C_t=A-tD\) by the two polar products. The function \(f(t)=\operatorname{Tr}C_t^N\) on \([0,1]\) is convex (the Nth power of a Schatten norm on positive operators) and
\[
 -f'(t)=N\operatorname{Tr}(D C_t^{N-1}),\qquad
 -\partial_s Z_s=N\operatorname{Tr}(P A_s^N)= -e^{-s} f'(t).
\]
The last equality is also immediate by the actual product derivative and cyclicity. All factors are finite by the trace ideal condition and \(0\le D\le A\); the derivative at \(t=1\) may be taken from the left. Thus
\[
 Z_s\ge Z_0[1-N(1-e^{-s})p],\qquad
 \operatorname{Tr}(P A_s^N)\le e^{-s} Z_0p.               \tag{1}
\]
In particular if \(u=1-Np>0\), then \(\rho_s\le (p/u)e^{-s}\). This exponential estimate uses convexity in the **affine polar transfer** \(C_t\), not an invalid Löwner comparison of \(C_t^{N-1}\) with \(A^{N-1}\). Powers larger than one are generally not operator monotone. No assumption of a vacuum gap or lower bound on the least eigenvalue appears.

For any \(i,j\ge0\), \(i+j=g\le N/2\), use [Araki's trace inequality](https://doi.org/10.1007/BF01045887) on \(A_s^i P\), and separately on \(P A_s^j\), and then \(P^2=P\) and Hölder. This gives
\[
 \|A_s^i P A_s^j\|_{S_{N/g}}\le Z_s^{g/N}\rho_s^{g/N}.  \tag{2}
\]
For zero individual exponent use the bounded projection factor. For instance \(\|A_s^i P\|_{S_{N/i}}^{N/i}=\operatorname{Tr}[(P A_s^{2i}P)^{N/(2i)}]\le\operatorname{Tr}(P A_s^N)\). This is precisely where an orthogonal projector, rather than an arbitrary bounded near-projection, gives the simple strong expression (1)–(2).

## 2. Carry the same physical mark through the finite frequency comparison

Take \(N\) even, a complete untouched signed source block \(B\) of length \(c>0\), and positive left and right blank integers \(\ell,r>0\) with \(\ell+c+r=N/2\). Assume
\[
 S=Z_0^{-c/N}\|B\|_{S_{N/c}}<\infty.
\]
In the Wilson application \(c=N/4\) is one natural choice, using actual positive blank padding inside the unchanged original core and the existing **separated four-source norm**, so long as enough true guard remains on **both** sides. Other allocations require their own proven original source budget. The physical stress amplitude, time stencil and any source normalization are included in \(B\); \(B\) is not redefined or independently reset to a compressed theory's local insertion. Its \(\theta\)-dependent derivative, if one instead recalibrates it, would be an additional cost.

Set \(z_s=A_s^\ell B A_s^r/\sqrt{Z_s}\), with \(M=S u^{-c/N}\). Let \(R_{\xi,\delta}(q)=(q-\xi-i\delta)^{-1}\), \(\phi_{\xi,\delta}=\delta\operatorname{Im}R_{\xi,\delta}\). Use the [original relative clock](../2026-12-11-native-wilson-magnetic-clock-derivative.md) \(C_s^{\rm rel}=(L_{A_s^h}-R_{A_s^h})/(L_{A_s^h}+R_{A_s^h})\) on Hilbert–Schmidt packets, with genuine physical clock interval \(a h\) (equal to one in the inverse-moment comparison). Hence \(\phi_{\xi,\delta}(C_s^{\rm rel})\) is the same positive Lorentzian frequency test as in the [rare multiplication comparison](../2026-12-11-native-finite-magnetic-rare-matching.md), but on a possibly noncommuting deformation. Write \(H_s=\langle z_s,\phi_{\xi,\delta}(C_s^{\rm rel})z_s\rangle\). For a momentum-dependent center use a fixed physical Fourier channel **only when** all \(A_s\) commute with the actual translation group. A non-equivariant bare color cutoff makes this an energy-difference statement, not an invariant-mass comparison.

Two consequences follow from (2):

1. Hölder gives \(\|z_s\|_2\le M\). The exact derivatives of the blank powers consist of \(-\sum_{j=0}^{\ell}{}'A_s^j P A_s^{\ell-j}\) and the analogous r sum, with half endpoints. Allocate **the entire length of that blank** to (2) in each row. Together with the derivative of \(Z_s^{-1/2}\), this proves
\[
 \|z_s'\|_2\le M\left(\ell\rho_s^{\ell/N}+r\rho_s^{r/N}+\frac N2\rho_s\right),\qquad
 \int_0^\infty\|z'_s\|_2\,ds
 \le MN\left[\Big(\frac p u\Big)^{\ell/N}+\Big(\frac p u\Big)^{r/N}+\frac p {2u}\right]. \tag{3}
\]
No deformed path-correlation or even positivity of its position kernel was assumed. This is a change in the actual current signed vector, not a resolvent inserted against a vector from another law.

2. Choose \(0<\gamma\le\min(2\ell,2r,N/2)\), \(\kappa=\gamma/N\), and \(q=N/(N/2-\gamma/2)\). In each resolvent clock derivative row, the two rotated source vectors keep \(S_q\) budgets from Hölder on their shorter **actual** blanks with the fixed \(B\in S_{N/c}\). Move \(\gamma/2\) from each to the middle \(A_s^{\gamma/2}P A_s^{\gamma/2}\) and price it by (2). Both left and right commutator terms have this factorization by cyclicity. The [bounded-variation spectral multiplier argument](../2026-12-11-native-finite-magnetic-rare-matching.md#1-actual-finite-variation-of-a-normalized-frequency-test) costs at most \([2(1+\sqrt2\pi)]^{2\kappa}/\delta\) per rotated vector, using the joint heat-eigenvalue ratio and the classical [triangular projection](https://www.impan.pl/en/publishing-house/journals-and-series/studia-mathematica/all/34/1/97410/the-main-triangle-projection-in-matrix-spaces-and-its-applications) on \(S_4\), then interpolation from \(S_2\). The outer imaginary-part coefficient supplies \(\delta\). Therefore the clock portion of \(H_s'\) costs at most \(C_\kappa h M^2\rho_s^\kappa/\delta\), with \(C_\kappa=4[2(1+\sqrt2\pi)]^{4\kappa}\). This uses the exact congruence derivative with \(-[P,\cdot]\); it is an operator calculation and never interprets \(\rho_s\) as the density of a classical cut field.

Integrating 1 and 2 gives, for every \(0\le s\le\infty\),
\[
 \boxed{\quad
 |H_s-H_0|\le M^2\left\{
 2N\left[\Big(\frac p u\Big)^{\ell/N}
        +\Big(\frac p u\Big)^{r/N}+\frac p{2u}\right]
 +\frac{C_\kappa h}{\delta\kappa}\Big(\frac p u\Big)^\kappa
 \right\}.\quad}                                           \tag{4}
\]
The hard limit is \(A_\infty=QAQ\) on \(\operatorname{Ran}Q\), with \(QBQ\) between the surviving directed blanks. \(A_s\) converges in norm; its Nth-power trace converges by continuity in \(S_N\) under bounded congruence. The limiting transfer is injective on \(\operatorname{Ran}Q\) because \(A\) is. On the retained \(z_\infty\) the clock comparison follows by first cutting out \(L_{A_\infty^h}+R_{A_\infty^h}<\eta\) and using bounded continuous joint calculus, then taking \(\eta\downarrow0\). The missing null corner of the full-space zero extension is never used. This proof controls smooth frequency tests; it cannot compare a sharp projector across a boundary carrying uncontrolled weight. A Lorentzian majorizes half the window weight; for a matched reference with linear collar bound its own Lorentzian tail is bounded dyadically as before. No reference collar bound is supplied by the compression alone.

## 3. Make the exact correction compatible with physical momentum

Let \(P_0\) be the same product of separated low proper-subset color projectors as in [frozen Theorem 2](MANUSCRIPT.md#2-compact-wilson-soft-proper-subset-deletion) and its [continuous rank refinement](RANK-SENSITIVE-WILSON-MIDPOINT-2026-12-11.md). With \(\Delta=\prod_i C\sqrt{d(J_i)}\,\beta^{-3/4}\) capped at one, the original theorem's half-step Schatten bound and the remaining positive heat imply
\[
 p_0=\|P_0 A^{N/2}\|_2^2/Z_0\le\Delta^2 .
\]
Let \(U_x\) be the **actual** finite spatial translation action on the physical midpoint Hilbert space of the torus, with \(L\) translations, and \(P_x=U_x P_0 U_x^*\). Average \(\overline P=L^{-1}\sum_x P_x\); its spectrum is in [0,1] and it commutes with translations and the gauge action. Do **not** treat this average as a projector or assume the \(P_x\) commute. For a genuine positive threshold \(0<b<1\) define the orthogonal projector \(\widehat P=1_{(b,1]}(\overline P)\). By positive spectral comparison \(\widehat P\le\overline P/b\), so
\[
 \operatorname{Tr}(\widehat P A^N)/Z_0\le p_0/b,\qquad
 \|\widehat P\Pi_v\|^2\le b^{-1}\|P_0\Pi_v\|^2 .
\]
Here \(\Pi_v=1_{[e^{-v},1]}(A)\) after the original vacuum scale, so it commutes with all translations. The operator bound follows by compressing the positive comparison, averaging and using unitarity. Thus the [ordered low-band comparison](RELATIVE-LOW-BAND-PRIORITY-2026-12-10.md) still preserves the actual low levels when this cost is small, and (4) applies to \(\widehat P\) in exact spatial-momentum channels. For any \(z\in\ker\widehat P\) and each translated forbidden product,
\[
 \|P_x z\|^2=\langle z,P_x z\rangle\le Lb\,\|z\|^2.      \tag{5}
\]
This is **simultaneous small overlap**, not membership in the exact common kernel. The charge \(L b\) is explicit; no uniform volume assertion follows if L is allowed to grow without compensating rarity. On qualified fixed physical pages at logarithmic coupling, \(L=O(a^{-3})\): choose a positive polynomial b with \(Lb\to0\), and enough separated marks to make \(p_0/b\) and the angle bound arbitrarily small powers of a, as in the rank-sensitive estimate. With positive physical blank fractions, a polynomially bounded documented S and any prescribed polynomially shrinking positive clock width, (4) can then pay that polynomial precision. This is a symmetry-correct narrowing of the active physical sector, not a proof that an approximately projected state fails to exist at low energy. The charge is for the full original signed source and the unchanged period on both sides.

**Two controls** make the distinction sharp. In dimension two take translation \(U=\operatorname{diag}(1,-1)\), \(A=\operatorname{diag}(1,\lambda)\) with \(0<\lambda<1\), and \(P_\pm\) the projections onto \((\alpha,\pm\sqrt{1-\alpha^2})\), \(0<\alpha<1/2\). Both have \(p_0=(\alpha^2+\lambda^N(1-\alpha^2))/(1+\lambda^N)\). Their exact common kernel is zero, while \(\overline P=\operatorname{diag}(\alpha^2,1-\alpha^2)\) and \(b=1/2\) keep the vacuum exactly. Thus a zero-threshold rule is false even for very rare translated directions. Also take a positive diagonal transfer with many equal-energy spectator states, P selecting a single original line and a marked transition out of that line into a fixed other positive-frequency state. Scaling its signed matrix element like \(\sqrt{Z_0}\) makes its normalized spectral weight order one even as p tends to zero (keep both marked heat exponents in physical units). This forfeits the bounded normalized S assumption and explains why unweighted rarity alone is insufficient. Neither control permits cutting the ordinary neutral spectrum or relying on a Gaussian approximation.

## 4. Exact literature boundary and decision

| Primary precedent | What is established there | Relation to (1)–(5) |
|---|---|---|
| [Draper–Gupta, arXiv:2610.23681v1, §§3.2–3.3, (43)–(54), §3.4, (55)–(56), §§5.1 and 6](https://arxiv.org/html/2610.23681v1#S3.SS3) | Anisotropic transfer seam operators for exact SU(3) link irreps and prescribed site singlets, expectation/partition ratios and approximation of ground-state abundances; separate temporal-continuum comparison. They explicitly motivate dropping rare singlets. | Credit gauge-respecting projector measurement, full-vertex recoupling and the physical truncation motivation. Their one- or few-seam probabilities are not an all-slice noncommuting compression or an error bound for the complete signed, same-period frequency statistic. Conversely our SU(2) upper and transfer comparison do not reproduce their SU(3) abundance results or simulate Kogut–Susskind time evolution. |
| [Ciavarella–Hariprakash–Halimeh–Bauer, Quantum 10, 2216, §§2.1–2.3, (3)–(12), (49)–(51), (66)–(68)](https://arxiv.org/html/2508.00061v4#S2) | Quantitative real-time high-electric-field truncation errors via restricted Hamiltonian changes, levels and fragmented plaquette transitions; explicit U(1) and Schwinger examples. | Prior precision analysis for Hamiltonian truncation. Ordered Hamiltonian denominators or leaving a finite electric window do not establish this Wilson lower-color thermal input or a same-period two-energy source comparison with all hot levels included. Our smooth thermal comparison implies no factorial real-time Hamiltonian bound. |
| [Araki](https://doi.org/10.1007/BF01045887), [Peller, §1.5](https://arxiv.org/abs/1509.02803), and [Knyazev–Argentati, §§2.5–2.6](https://arxiv.org/pdf/math/0701784#page=7) | Trace-ideal power comparison, operator divided-difference calculus, and relative Ritz angles. | The individual trace, resolvent and low-band comparison tools are established. The candidate contribution is the combination **at the actual Wilson midpoint with a source-matched finite same-period comparison and an equivariant spectral selection with explicit errors**. No new general trace/perturbation principle is claimed. |

**Classification.** Static projector measurement, gauge invariance/recoupling, abstract trace and Ritz tools are prior or direct consequences. (1)–(4) extend the existing pointwise multiplication field comparison to the genuine noncommuting Wilson color directions; (5) supplies the missing exact momentum compatibility at a documented soft threshold. This is a **nontrivial extension, priority unresolved**; ruling out implication from these particular papers is not an exhaustive priority audit. No change to the frozen manuscript, combinatorial rank claims, author review or readiness B. The Track A next issue has moved to the compressed dynamics: test a signed magnetic transition estimate on the **interior of the surviving momentum-resolved sector** (not mere finite rank or further rare cutoff), with the actual retained exterior and the original stress. An inverse-5/2 bound, null exclusion, common dense threshold and continuum existence remain open. Maxwell, log-soft, compact-rotor, hidden-state and coherent typical neutral controls are all compatible with small compression error.

**Verification.** [Reproduction](verify-noncommuting-wilson-frequency-deletion.mjs) checks (1) in 21,450 exact BigInt trace cases (including noncommuting projectors); 480 original-period clock/source derivatives against independent finite differences, 1,440 ideal splits, 96 hard-limit cases, 15 threshold/covariance tests and three normalized-source countercontrols. These are operator fixtures, not a separate referee or a simulation of the isotropic Wilson limit.
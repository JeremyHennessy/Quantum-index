# Paper I: large color windows retain the original reflected Wilson word

December 12, 2026 UTC · Track B, finite-regulator theorem and primary-source comparison · exact base fdb2e1f3515f0074f521783b1f5303945f75db97. Frozen manuscript and readiness B unchanged.

**Result.** The Paper I two-sided cutoff **scale** shows where small windows cost powers; its capped factor \(\min(1,D(R)\beta^{-3/2})\) alone does not imply that a large window retains almost all the weight. For actual isotropic compact SU(2) **kinetic midpoints**, we prove a normalized high-label tail of order \(\exp[-cJ\log(1+J/\beta)]\) at either endpoint of the original repeated reflected path. It holds for **arbitrary bounded nonnegative seam-independent site sources** with nonzero denominator, not just sources inducing a reflection-compatible positive Wilson coefficient profile. It takes one locally strengthened temporal kinetic face in a comparison, not a changed temperature or a different observable. A two-sided Schatten estimate then gives a whole-word retention loss at most linear in the repetition count and the two endpoint tail costs. No new signed, nonreflected, site-seam, general-group or continuum assertions are made.

## 1. Native geometry and exact statement

Use the full actual Gauss-invariant Hilbert space of SU(2) Wilson gauge theory, on a finite nonaliasing periodic cubical regulator. Let \(K\) be the original temporal convolution with common \(\beta\ge1\), \(M\) the positive half spatial action, \(T=MKM\), \(A=K^{1/2}M^2K^{1/2}\). Constants common to the transfer and the entire period cancel and can be omitted. The one-link temporal factor uses probability Haar with
\[
 h(g)=1-\tfrac12\operatorname{ReTr}g,\qquad
 z(\beta)=\int e^{-\beta h(g)}\,dg,\qquad
 r_j(\beta)=I_{j+1}(\beta)/I_1(\beta)
\]
in highest-weight label \(j\in\{0,1,\ldots\}\). Use the native half-block \(L=L_F=K^{1/2}CK^{1/2}\) of \(r\ge1\) steps, with a bounded nonnegative physical site source \(F\) on the interior spatial coordinates which is unchanged by comparison on either bounding time-edge factor. It need not be homogeneous, small or a plaquette exponential. Weighted kernels may carry the full ordinary non-Abelian spatial interaction. At original period \(N=2rk\), \(k\ge1\), \(Z=\|L\|_{2k}^{2k}>0\); the other half is the actual adjoint, not another independently chosen source. These are the original [Paper I repeated boundary conventions](REPEATED-REFLECTION-WILSON-RETENTION-2026-12-11.md). At either midpoint choose a list \(P_i\), \(i=1,2\), of same-seam proper partial-color projections as in that theorem. Neighborhoods/contributing links from different marks may touch; the tail upper does not use spatial witnesses. A mark on subset \(S_b\) of \(q_b\) incident links has window \(\sqrt{\mathrm{Casimir}}\le R_b\). Define the integer
\[
 J_b=\max(1,1+\lfloor(R_b-1)/q_b\rfloor),\qquad
 \Phi_\beta(J)=J\log(1+J/\beta),\qquad E_i=C_0\sum_{b\in i}q_b e^{-c_0\Phi_\beta(J_b)}.
\]
An empty list has \(E_i=0\). Then, with universal SU(2) constants,
\[
 0\le 1-\frac{\|P_1 L P_2\|_{2k}^{2k}}{\|L\|_{2k}^{2k}}
 \le \min\{1,\, 2k(E_1+E_2+\sqrt{E_1E_2})\}.
\tag{1}
\]
Also, directly at either marked boundary, the probability of a high ordinary-link label \(j_e\ge J\) in its normalized original-period cyclic marginal is \(\le C_0 e^{-c_0\Phi_\beta(J)}\). In the unweighted homogeneous single-seam case that estimate holds at **each integer original period** using \(A^N\), and hence for the midpoint vacuum after fixed-regulator cooling. No upper bound for the pole of an actual low-energy Hamiltonian is inferred.

## 2. The one hardening comparison, paying the unchanged marked denominator

For completeness derive the needed kinetic ratio, rather than assuming that Wilson temporal convolution is a heat semigroup. On \(b>0\) let \(u_n=I_{n+1}(b)/I_n(b)\). The [Bessel recurrences](https://dlmf.nist.gov/10.29) give \(u_n'=1-((2n+1)/b)u_n-u_n^2\). The two elementary barriers are
\[
 e^{-\operatorname{arsinh}((n+1)/b)}
 \le u_n(b)\le e^{-\operatorname{arsinh}((n+1/2)/b)} .
\tag{2}
\]
For the upper, its algebraic derivative right-hand side is zero, but the barrier increases; the true solution is initially strictly below by the small-\(b\) series. At the lower, the right-hand side equals the barrier divided by \(b\), strictly greater than the barrier derivative, and the small-\(b\) cubic coefficients give the correct initial order. A first crossing is impossible. These are classical Amos-type bounds, not a new special-function assertion.

Choose \(\beta'=4(\beta+J)\). For \(j\ge J\), the product of (2) over \(n=1,\ldots,j\) for \(r_j(\beta)/r_j(\beta')\) is decreasing as an upper envelope in the number of factors: every term has \((n+1)/\beta'\le(n+1/2)/(2\beta)\). For \(J\le4\beta\) the summed difference of the two asinh arguments over \(n\le J\) is at least \(cJ^2/\beta\), by integrating \(1/\sqrt{1+x^2}\) on \([x/2,x]\). For \(J>4\beta\), use just \(J/2\le n\le J\), where
\[
 \operatorname{arsinh}((n+1/2)/\beta)
 -\operatorname{arsinh}((n+1)/\beta')
 \ge \operatorname{arsinh}(J/(2\beta))-\operatorname{arsinh}(1/2)
 \ge c\log(1+J/\beta).
\]
Thus uniformly for \(j\ge J\),
\[
 r_j(\beta)\le e^{-c\Phi_\beta(J)} r_j(\beta').
\tag{3}
\]
Important: the ratio compares two **different kernels at just one link**, not \(r_j(\beta)^t\), and this proof controls all labels beyond the stated window with no polynomial \((j+1)\) loss.

Let \(Q_{e,J}=\mathbf1_{\{j_e\ge J\}}\) on a specified link. All comparisons commute with the full Gauss projector. At an endpoint, for example \(LL^*=K^{1/2}D K^{1/2}\) with \(D=C K C^*\ge0\), folding its \(k\)-th trace once gives the exact unmodified environment
\[
 E_{\rm env}=D^{1/2}\big(D^{1/2}K D^{1/2}\big)^{k-1}D^{1/2}\ge0,\qquad
 \operatorname{Tr}Q_{e,J}(LL^*)^k
 =\operatorname{Tr}\big[(K^{1/2}Q_{e,J}K^{1/2})E_{\rm env}\big].
\tag{4}
\]
The opposite endpoint uses \(D=C^*KC\). Apply the actual positive-operator order from (3) in (4), with \(K'\) obtained by changing **only** the indicated link factor from \(\beta\) to \(\beta'\) at this one occurrence. This is legitimate because the environment is positive; an arbitrary cyclic product of positive operators would not suffice. Normalized temporal link kernels are nonnegative in whole-step position coordinates and their gauge integrations are positive. In the exactly unfolded original marked path, this replaces only its one temporal face by
\[
 \frac{e^{-\beta' h}}{z(\beta')}\le 
 \frac{z(\beta)}{z(\beta')}\frac{e^{-\beta h}}{z(\beta)} .
\]
All original factors of \(F\), including an arbitrarily small but nonzero marked normalizer, remain **the same**. This yields \(\operatorname{Tr}[K'E_{\rm env}]/Z\le z(\beta)/z(\beta')\). No hypothesis on pointwise positivity of the kinetic square root, ordinary positive tilting of the source strength, local approximate independence, a pressure guard, or physical vacuum dominance is used. The Haar integral \(z(b)\asymp b^{-3/2}\) for \(b\ge1\) follows from \(1-\cos\theta\asymp\theta^2\) and \(\sin^2\theta\,d\theta\) near the identity with a compact large-angle tail. The factor \(C(1+J/\beta)^{3/2}\) is absorbed into \(C_0e^{-c_0\Phi_\beta(J)}\) by decreasing \(c_0\). The unweighted original \(N\)-step version of (4) uses the same positive environment with \(D=M^2\), for any \(N\ge1\). The site transfer with genuine positive position kernel gives the simple midpoint top eigenvector by polar passage from the site; cooling at fixed regulator leaves the same bound on that vector.

At any fixed tuple of full link labels, the highest weight in a partial tensor product is at most \(\sum_{e\in S_b}j_e\), including duals. With SU(2) Casimir \(j(j+2)\), all \(j_e<J_b\) imply \(\sqrt{c_{\rm partial}}\le R_b\) (if \(J_b=1\) all these labels are zero). The single-mark omitted projection is bounded by the sum of these whole-link omitted projections. Within a seam the hard factors commute and preserve Gauss, so their combined omitted cost is bounded by the sum of the individual costs. This is positive union control **under the exact marked law**, not joint independence. Write
\[
 e_1=Z^{-1}\operatorname{Tr}[(I-P_1)(LL^*)^k],\quad
 e_2=Z^{-1}\operatorname{Tr}[(I-P_2)(L^*L)^k].
\]
Then \(e_i\le E_i\), even when marked stars share links.

## 3. Joint endpoint contraction without a high-power loss

The following argument applies to any \(L\in S_p\), \(p=2k\). Let \(Q_i=I-P_i\), \(G=L|L|^{p-2}\), \(Z=\operatorname{Tr}|L|^p\), \(p_1=Z e_1,p_2=Z e_2\). Convexity of \(\|\,\cdot\,\|_p^p\) with its gradient at \(L\) gives
\[
 Z-\|P_1LP_2\|_p^p
 \le p\,\Re\operatorname{Tr}[G^*(Q_1L+LQ_2-Q_1LQ_2)] .
\tag{5}
\]
The first two traces are \(p_1,p_2\). In the singular bases \(L=\sum_i\sigma_i|u_i\rangle\langle v_i|\) the cross trace terms have weights \(\sigma_i^{p-1}\sigma_j\) and entries from the two omitted projections. Weighted Young
\(\sigma_i^{p-1}\sigma_j\le((p-1)\sigma_i^p+\sigma_j^p)/p\), then row and column Cauchy–Schwarz, bound the cross absolute value by \(\sum_i \sigma_i^p\sqrt{\langle u_i,Q_1u_i\rangle\langle v_i,Q_2v_i\rangle}\le\sqrt{p_1p_2}\). The projection identity \(\sum_j|Q_{ij}|^2\le Q_{ii}\) on the retained singular bases pays that step even for zero singular values or missing orthogonal components. This proof uses only bounded contractions and the \(S_p,S_{p/(p-1)}\) pairing; finite singular compressions and ideal convergence justify it in the present Hilbert space. Equations (4)–(5) give (1); Schatten contractivity gives nonnegative loss. With one endpoint, ordinary convexity on \(D-D^{1/2}Q D^{1/2}\) even pays the exact sharper \(k E_i\), with the appropriate \(D=LL^*\) or \(L^*L\).

The rank-one control is decisive: \(\|P_1LP_2\|_{2k}^{2k}/Z=[(1-e_1)(1-e_2)]^k\), so a repetition-independent first-order bound in \(e_1+e_2\) is not available from endpoint omissions alone. Neither does inserting a hard cutoff at every time become an unchanged positive law to which (4) applies; the comparison in (4) is made **before** simultaneous hardening. As a sign control, reducing offdiagonal entries in a positive two-by-two \(K\) increases \(\operatorname{Tr}[(FK)^2]\) when \(F=\operatorname{diag}(1,-1)\). This is an abstract counterexample to the pointwise reweighting inference for signed sources, not a physical Wilson signed result.

## 4. Priority and what remains outside the theorem

| Primary or earlier result | What it actually establishes | What the present bound adds, or does not add |
|---|---|---|
| [Lüscher, original positive transfer, §II](https://bib-pubdb1.desy.de/record/396349) | The physical positive Wilson transfer and Gauss/character construction. | Already supplies the native \(K,M\) and is not novel here. Local substitution of one temporal factor using a spectral majorant and the full marked denominator is an additional quantitative use. |
| [Amos-type ratio estimates and their review](https://doi.org/10.1016/j.jmaa.2013.05.070) and [DLMF §10.29](https://dlmf.nist.gov/10.29) | Scalar Bessel bounds and recurrences, repackaged as (2). | Neither gives a gauge-seam distribution or a marked Wilson cutoff theorem. Conversely this proof does not improve the special-function inequalities. |
| [Draper–Gupta §3.2 (47c)–(48), §3.3 (49)–(54)](https://arxiv.org/html/2610.23681v1#S3.SS2) | Exact **split spatial site** link/irrep insertion, probability by partition ratio and vacuum limit, plus site-singlet component measurement. Representation counting and measuring projectors are not new. | Here the two actual kinetic halves are merged at the bounding **midpoint**, allowing one temporal face's hardening. The site insertion splits magnetic actions; the asserted estimate does not follow by reidentifying that insertion, and does not establish their anisotropic site measurement or special couplings. The new quantity is an analytic original-period loss bound for a product of partial windows in a reflected marked word. |
| [Faria da Veiga–O'Carroll, periodic generating bound Theorem 4/Eq. 83](https://arxiv.org/pdf/2205.07376#page=31) | Original-action bounded scaled plaquette generating functions by dissemination and stability assumptions. | This is established prior for Paper I's small-window action moment. The large-window bound here needs no dissemination because increasing one nonnegative temporal price dominates the same marked denominator after the one-link normalization is paid. Neither field generating result equals a midpoint representation tail. |
| [Earlier project ordinary-cut collective weights](../2026-12-03-native-collective-electric-moment-ordinary-cuts.md) and [unweighted fixed repeated cut](../2026-12-03-wilson-ordinary-cut-all-slice-gibbs-compression.md) | A complex-translation/character tail in an ordinary cut, and a trace-loss bound for one fixed unweighted compression at all slices. | These are preserved. The present argument instead yields the sharper \(J\log(1+J/\beta)\) form in the actual arbitrary **positive reflected marked midpoint**, permits unequal simultaneous endpoint masks, and uses no full-period heat/pressure tail assumption. It has no signed endpoint counterpart merely from this proof. |

The two-sided small-cutoff matching result of the [positive-profile companion](PAPER-I-REFLECTED-POSITIVE-PROFILE-2026-12-12.md) still needs its explicit profile and separated-witness guards; its \(D(R)\beta^{-3/2}\) scale is not replaced by (1). The [positive local price cancellation](PAPER-I-REFLECTED-MARKED-UPPER-DEPENDENCY-2026-12-12.md) invalidates a small-window uniform upper without that guard, but is not a counterexample to the high-window tail (which is charged only at a temporal midpoint). No arbitrary hard cyclic word, nonequivalent site estimate, uniform Hamiltonian anisotropy limit for other observables, external priority or paper readiness is certified. Qualitatively, reaching \(R\) only of order \(\sqrt\beta\) is the scale crossover for fixed marks; reaching \(k\sum E_i\ll1\) is the additional, quantified condition for near-unit whole-word retention. Standard operator and special-function ingredients credited. Classification: nontrivial finite-regulator extension of the supported internal theorem family; external priority remains unresolved.

[Verification](verify-paper-i-reflected-wilson-high-cutoff.mjs) checks exact two-sided Schatten traces of 2,000 integer-matrix cases, independent continued-fraction enclosures for 47,168 scalar barriers and 121 kinetic ratios, 240 normalized reflected finite cyclic-kernel fixtures, and an intentional signed countercontrol. These are internal checks, not external review or a compact-field simulation. No inverse stress moment, surviving physical spectrum or gap follows from high-label retention.

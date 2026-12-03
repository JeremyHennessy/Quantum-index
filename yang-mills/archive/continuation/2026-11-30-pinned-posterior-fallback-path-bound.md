# Local likelihood comparison survives observing the complete coarse field

**2026-11-30. Actual pinned SU(2) Wilson history, at a fixed pair of adjacent retained levels. Exponential suppression for a prescribed all-fallback path, not a bound for the union over connecting paths or for the stress-trace covariance.**

The [fallback-component decomposition](2026-11-30-pinned-fallback-tag-component-factorization.md) held the finer input fixed. This note lets that field fluctuate and proves a probability bound under its actual posterior given all coarse outputs. Volume-wide comparisons are unnecessary for this particular step.

## A local change of finer bonds costs only the output likelihood it can affect

Write \(U=U_{m+1}\), \(V=V_m\), and require \(N\ge m+2\) so the law of U itself is a last-step positive mixture. Fix a set A of k finer bonds and let D be the set of all level-m output bonds whose one-step input reads intersect A. The [exact pinned sampler and its footprint](2026-11-30-masked-pinned-rg-fine-separator.md) allow D to be enclosed by the backward-cone geometry, and the count \(|D|\) is volume independent for a fixed local A at fixed m. If \(U,U'\) differ only on A, the joint output marginal on \(D^c\) is the same: sample its needed frame and predictor tags once with the identical input arguments; unused tags and outputs do not change that marginal. This uses the joint shared-tag law, not separate one-edge marginals.

Conditional on U and all tags, the output density on D is a product of noise factors independently of the already observed \(V_{D^c}\). The density of \(V_D\) given \(U,V_{D^c}\) is then a positive tag-posterior mixture with every summand between \(q_{\min}^{|D|}\) and \(q_{\max}^{|D|}\), where \(q_{\max}/q_{\min}\le e^{2c_m}\), \(c_m=\beta_{m+1}\,\mathrm{penalty}\); this is the fundamental SU(2) price range in [the actual kernel](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L43-L72). Hence
\[
 e^{-2c_m |D|}\le\frac{K(V\mid U)}{K(V\mid U')}\le e^{2c_m |D|}.
\]
Take the pointwise positive-density version or read the comparison almost surely. In particular this does not replace the hidden tag posterior by independent tags.

By Bayes and the [finer level's unconditioned density comparison](2026-11-26-blocked-trace-finite-energy.md), the conditional posterior density of \(U_A\), given \(U_{A^c}\) **and the complete observed V**, is between \(e^{-\Lambda_A}\) and \(e^{\Lambda_A}\) relative to its product Haar, where
\[
 \Lambda_A=d_{m+1} k+2c_m|D| .
\]
The factor \(d_{m+1}=4\widehat{\beta}_{m+2}|\mathrm{penalty}|\) is the prior's pointwise log-variation per changed finer bond. Replace \(c_m\) by its pinned band upper endpoint if a cutoff-uniform constant is wanted. Normalizing the conditional density cannot double the displayed exponent: it is bounded by the ratio of largest to smallest unnormalized values. The comparison is independent of the finer cutoff and period at fixed m and fixed edit geometry.

## A real posterior bound for prescribed fallback paths

At a coarse site x the [frame-branch test](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L94-L153) checks the axial-coordinate-route loops in a fine box of radius \(R=(J(m+1)+3)L_m\) in fine sites. Each loop has length at most \(4R+8R+4R=16R\), and all its links are internal to the box. If every such bond lies in a Haar chord cap about identity of radius \(\rho=\min(1,\mathrm{frameCut}/(32R))\), the bi-invariant product chord bound puts that loop strictly below frameCut. The site is inactive regardless of all finer links outside the box. This cap is only sufficient, not a typical-flat assumption.

Use A equal to those internal bonds. At fixed m the uniform posterior finite energy gives
\[
 \Pr(x\text{ is inactive}\mid U_{A^c},V)\ \ge\ q_m>0,\qquad
 q_m=e^{-\Lambda_A}\,\mathrm{Haar}(\mathrm{cap}_\rho)^k,
\]
using uniform upper bounds on \(\Lambda_A,k\) at that scale if needed. For a prescribed simple path of n coarse sites, greedily keep sites with coarse periodic sup-separation greater than \(s=2(J(m+1)+3)\). Each selected site removes at most \(M=(2s+1)^4\) from the list and gives a disjoint fine box. At least \(\lceil n/M\rceil\) sites are kept. Apply the conditional bound successively, since all other kept sites' branch events are measurable off each box. Then
\[
 \Pr(\text{every site on the prescribed path is active}\mid V)
 \ \le\ (1-q_m)^{\lceil n/M\rceil}.
\]
Neither the boxes nor the hidden input were assumed independent. The estimate holds for a prescribed path or one chosen from the already observed V, not a path adaptively chosen after seeing the unobserved U. The same bound applies to a conditional same-path contribution in a bounded local observation derivative.

A union over all possible paths needs additional control: on the ordinary four-dimensional coarse lattice the upper count \(8\cdot7^{n-2}\) for n-site simple paths would require \(7(1-q_m)^{1/M}<1\), not established by the cap estimate. Nor does this estimate control the [posterior covariance term across different components](2026-11-30-pinned-fallback-tag-component-factorization.md). A long-range trace signal is still possible through the fluctuating fine field. This removes neither the signed normalized trace-response problem nor the need for a rate in physical units.

Two checks: nine exact periodic packing examples verified the excluded-site cap, and a finite two-output likelihood replay with one affected and one unaffected coordinate verified the common-marginal cancellation before comparing conditional likelihoods. The analytic comparison above is for the true pinned kernel, independently of those fixtures.

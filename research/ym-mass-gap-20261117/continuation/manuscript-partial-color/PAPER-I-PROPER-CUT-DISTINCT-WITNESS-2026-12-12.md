# Paper I scope correction: distinct ordinary witnesses for high partial cuts

December 12, 2026 UTC · Track B internal originality/referee audit · exact base 16d71a10824aafdb7a0ed3f07c023e68bfab8c37 · frozen manuscript unchanged.

**Result.** Up to valence-dependent constants, the *qualitative rate and product form* of the [adjacent compact partial-cut high tail](PAPER-I-COMPACT-JOINT-HIGH-CASIMIR-2026-12-12.md) already follow from the corresponding **joint ordinary-link** tail on the exact same Wilson seam once one uses full Gauss invariance and distinct witnesses. They do not follow from individual link marginals. The direct partial-cut theorem still gives an optimized actual cut factor, its own incidence debit, and no witness-count prefactor. Do not claim that neighboring recoupled high cuts require a new qualitative suppression mechanism.

## 1. A deterministic two-sided witness lemma

In the genuine invariant Hilbert space, fix one tuple of ordinary-link representations in a finite graph with no self-loops, valence ≤D, and at most one nonempty proper partial cut \(S_v\) at each distinct marked vertex v. Write \(a_e=\sqrt{c_e}\) for the fixed ordinary-link Casimir roots. With all generators oriented outward, full Gauss means \((D_{S_v,\mu}+D_{S_v^c,\mu})\psi=0\) on invariant vectors, for each orthonormal Lie-algebra component \(\mu\). These individual infinitesimal operators may leave the invariant space; the vector norm statement uses the ambient tensor product and the partial Casimirs preserve the physical space. For a unit vector in this tuple and in the high cut space \(Q_v=\mathbf1_{\sqrt{\mathcal C_{S_v}}\ge J_v}\),
\[
 J_v\le \big(\sum_\mu\|D_{S_v,\mu}\psi\|^2\big)^{1/2}
   =\big(\sum_\mu\|D_{S_v^c,\mu}\psi\|^2\big)^{1/2}.
\]
Minkowski in the direct sum of ambient Hilbert spaces bounds these norms by \(\sum_{e\in S_v} a_e\) and \(\sum_{e\in S_v^c}a_e\) respectively, since each ordinary Casimir is scalar on the tuple. Therefore there are **two distinct** incident links, one on each side, with
\[
 a_e\ge u_v:=J_v/\max(|S_v|,|S_v^c|).
\]
Ordinary labels commute with all cut projectors; projectors at distinct vertices commute even at opposite ends of a shared link. If the joint high range is nonzero in a tuple, the above statement holds simultaneously at every marked vertex. It is essential that both sides of the cut were used. With only one ordinary witness per vertex a shared link can serve two high cuts.

In the incidence bipartite graph of marked vertices versus ordinary links qualifying at their local threshold \(u_v\), each marked vertex has degree at least two and each physical link has at most two endpoints. For every subset \(A\) of marked vertices the incidence count gives \(2|A|\le 2|N(A)|\). Hall therefore assigns a *distinct* qualifying ordinary link to every v, even with unequal thresholds. Let \(\mathcal I\) be the at most \(D^{|V_*|}\) admissible injective choices and \(P_f=\prod_v \mathbf1_{a_{f(v)}\ge u_v}\) their ordinary projection. The joint physical partial high projector obeys \(Q\le P_\cup:=\bigvee_{f\in\mathcal I}P_f\). This is a blockwise Hilbert-space statement, not a probability model for link labels.

## 2. What the reduction actually gives

For any positive normalized state, \( \operatorname{Tr}\rho Q\le\sum_f\operatorname{Tr}\rho P_f\). If the **ordinary joint bound** on the original same-period positive Wilson midpoint has \(C\exp[-c u\log(1+u/\beta)]\) for each distinct link, this gives the same form per partial hit, with new constants depending on D, G and the Wilson representation. Indeed for \(m\in[1,D-1]\), \((J/m)\log(1+J/(m\beta))\ge m^{-2}J\log(1+J/\beta)\). The count of witness assignments is absorbed into one constant per cut.

For the original reflected word with \(L_F\) and period \(2rk\), use an ordered disjoint refinement \(R_f=P_f\prod_{g<f}(I-P_g)\) at each endpoint. These are commuting ordinary projectors resolving \(P_\cup\), and \(R_f\le P_f\). Then
\[
 \|Q_1L_F Q_2\|_{2k}\le
 \sum_{f,g}\|P_{1,f} L_F P_{2,g}\|_{2k}.
\]
This is the Schatten triangle on the exact expansion, followed by contraction, not a claimed operator order for a signed multipointed path. Apply the ordinary distinct-link reflected bounds and raise to \(2k\). The assignment factor is at most \(D^{2k(|V_1|+|V_2|)}\), absorbable into the product constant raised to k. Therefore the qualitative same-period reflected statement follows with a weaker coupling exponent constant. The general-group joint ordinary input can in turn use the same central one-link Jensen majorant and the simpler one-rotation per distinct link version of the whole-step complex proof. This is an internal deduction from **joint** Wilson comparisons, not a deduction from reported one-link distributions.

## 3. Closest primary literature and originality decision

- [Draper–Gupta, arXiv:2610.23681v1](https://arxiv.org/html/2610.23681v1#S3), §3.2 Eqs. (42), (47)–(48), and §3.3 Eqs. (50)–(54), already give seamed electric representation measurements and a multi-link projector with Gauss geometry. Their Eqs. (52)–(54) split a spatial-site action at the measured slice, and Eqs. (62)–(63) recover absolute probabilities from relative Monte Carlo normalization. Their exact identities are established prior geometry, not an analytic upper joint Casimir moment for the original reflected midpoint word. Correlated link labels can obey any one-link small tail and still have simultaneous high events with probability the size of one marginal, e.g. an all-high/all-low mixture; the distinction is quantitative, not one of notation.
- [Fang–Tong, arXiv:2611.26720v1](https://arxiv.org/html/2611.26720v1#S3), Definition 1 and Theorems 1–2, constrain truncation uniformly over low-energy windows of a compact \(U(1)\) Hamiltonian and bound dynamical error. That is a spectral-window/dynamical statement, not a normalized same-period marked thermal distribution including all common high energies for connected compact groups. Our high-cut result also does not imply their dynamical theorem.
- The direct compact high-cut estimate remains an internally checked candidate with a more local explicit penalty \(q_v\), cutoff parameter \(J_v\) without the witness threshold reduction, and no assignment entropy. What has now been falsified is the proposed distinction at the level of **qualitative** high-tail rate for adjacent cuts versus an existing joint ordinary midpoint estimate. This says nothing about **low** proper-subset deletion: a diagonal charge can be zero when both contributing ordinary labels are arbitrarily high. It also does not upgrade a frozen paper or certify priority. Readiness remains B. Next sharpen the theorem-level audit around the explicit finite-coupling reflected cut penalty or the low-window lower/upper comparison, where this reduction offers no substitute.

[Reproducible exact checks](verify-paper-i-proper-cut-distinct-witness.mjs): 14,872 valid graph/marked-set configurations, 79,640 Hall subset counts, 14,872 explicit matchings and 9,906 fixtures with actual shared candidate links. These checks support the combinatorial lemma, not external peer review or any mass-gap inference.

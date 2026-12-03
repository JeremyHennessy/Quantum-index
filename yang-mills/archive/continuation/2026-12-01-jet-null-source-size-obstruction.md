# Jet matching does not determine a typical Wilson lattice stress source

**2026-12-01. Exact source-audit obstruction in the actual weak-coupling Wilson measure.**

The [two-channel density reduction](2026-12-01-pinned-density-two-channel-pencil.md) still uses the actual chosen link section. The choice in the pinned source is explicit as a *choice of witness*, not an evaluated clover coefficient table: [Primary.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Next/FOUNDATIONS/Primary.lean#L95-L107) takes \((\mathrm{learns}\ G).\mathrm{builds}.\mathrm{choose}\); [Integrated.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Integrated.lean#L214-L219) produces the existence and pricing contract. This is not an ambiguity in the link ODE itself. Its unique flow is used for the jet-matching test, which is only a finite Taylor test over smooth radial connections. The additional pinned cost and history constraints must still be paid when changing a representative.

## A symmetric zero-jet modification

Let \(Q_x\) be the sum of the 24 real half-trace defects \(1-\operatorname{Re}U_p\) of the four signed clover faces in each of the six coordinate planes at \(x\). On a sufficiently large torus with the fixed stencil nonwrapping, set
\[
 Z_x=\tfrac18\sum_{a=1}^4\bigl(Q_{x+5e_a}+Q_{x-5e_a}\bigr)-Q_x .
\]
It is a real gauge-invariant signed-scalar polynomial about \(x\), with a fixed microscopic support, and has zero Wilson mean by translation invariance. It vanishes to engineering Taylor order four under the actual smooth radial holonomy test at \(x\): the face holonomy's leading nontrivial color term is \(h^2F_{ij}(0)\) with sign set by face orientation, irrespective of the fixed finite shift of its basepoint. The half-trace defect starts at \(h^4|F_{ij}(0)|^2/2\); lower derivatives vanish, and the averaged shift subtracts that same \(h^4\) coefficient. This is the same positive-link geometry and fixed smooth jet scaling used in [Local.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Local.lean#L59-L105).

In the grade-four section take the real signed-invariant linear functional that extracts the \(e\) coefficient of signed-scalar projection, so it is zero on the unit. Adding that linear functional times \(Z\) to the section leaves linearity, ordinary conjugation, gauge covariance, signed equivariance, the unit and every Taylor projection in \(\mathrm{SectionData.Sound}\) unchanged (use the union of the two invariant stencils). This does **not** assert preservation of the additional valuation, support and transfer budgets or identify a second realization of the full pinned history. It shows why symmetry and the classical match cannot by themselves identify the numerical section.

## Its size under the genuine periodic law is not a higher weak-coupling order

The [actual Wilson plaquette moment bound](2026-11-30-partition-ratio-and-mask-saturation.md) yields \(\|Q\|_2\le C/\beta\) by its single-plaquette chessboard bound, hence \(\|Z\|_2\le C/\beta\) on the stated dyadic tuning. A matching lower bound follows without a Gaussian comparison. At the central clover choose the plaquette in directions \(+e_1,+e_2\) and its parallel \(e_2\) edge starting at \(x+e_1\). This link is used by exactly one term of \(Z\). Condition on every other link. The remaining SU(2) quaternion \(U\) has a Haar density proportional to \(e^{\lambda n\cdot U}\), with \(0\le\lambda\le6\beta\); the selected half-trace is a unit linear functional \(q\cdot U\), plus no other dependence inside \(Z\).

For this \(S^3\) tilt the covariance has one radial eigenvalue \(\operatorname{Var}(\cos\theta)\) and three tangential eigenvalues \(\mathbb E\sin^2\theta/3\). As \(\lambda\to\infty\), the scaled angular law \(\sqrt\lambda\,\theta\) tends with moments to the Maxwell law, by the density \(\sin^2\theta e^{\lambda(\cos\theta-1)}\) and uniform Gaussian domination. Thus \(\lambda^2\operatorname{Var}(\cos\theta)\to3/2\) and \(\lambda\,\mathbb E\sin^2\theta/3\to1\). Positivity and continuity on bounded \(\lambda\) fill in the remaining range, so **every** unit linear functional has conditional variance at least \(c/(1+\lambda)^2\). The true law of total variance gives
\[
 \operatorname{Var}_{\rm Wilson}(Z)\ge c/(1+6\beta)^2 .
\]
Together, these estimates give \(\|Z\|_2\asymp\beta^{-1}\), despite exact vanishing of its prescribed weight-four jet. Neither the tilted staple direction nor a flat exterior is assumed.

This is a fixed microscopic size statement, not a lower bound for any separated normalized two-point function of \(Z\). Derivatives or cancellations may make a matched separated effect small, but that needs a true interacting estimate. An ordinary clover with the same Taylor jet cannot be substituted for the two pinned section polynomials on the basis of typical weak-coupling size alone, particularly before multiplying by inverse mesh powers. The finite incidence check enumerated 504 distinct stencil edges, with the proof's target appearing exactly once. No gap or construction claim.

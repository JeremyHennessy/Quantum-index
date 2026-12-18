# Local electric control for actual Wilson stress readouts, without a global Gibbs cutoff

December 18, 2026 UTC · Track A/A2–D1/C. Actual finite compact spatial \(SU(2)\) Wilson Hamiltonian after the ordered time refinement; original physical Gauss Gibbs law and arbitrary volume. A localized decrease of the kinetic coefficient can be paid while retaining half of the actual magnetic well. This gives a uniform local kinetic energy budget at every original period above a fixed positive minimum, control on the **whole physical low band**, and a quantitative finite-dimensional error for actual local reduced-state readouts. The unchanged exterior source signal and physical inverse moment remain unpaid.

## 1. Local kinetic pressure on the true Wilson law

Use \(H=-a\sum_e\Delta_e+\kappa W\), \(a=(2\kappa)^{-1}\), \(K_A=-a\sum_{e\in A}\Delta_e\). For the original four-staple vector \(S_e\) put \(D_e=|S_e|-u_e\cdot S_e\). This excess measures drift from the **actual** one-link minimizer, not from a flat field. For the moment take active links \(A\) of pairwise start-vertex distance at least nine. The exact split is \(H=H_o+K_A+\kappa\sum_{e\in A}D_e\) as in the [joint ordinary Wilson force theorem](2026-12-18-wilson-joint-ordinary-link-scale.md). Keep the entire minimized exterior \(H_o\) and its physical trace \(Z_o\). This comparison is not an independence statement for either physical law.

Let \(m=|A|\), \(J_A=K_A+\kappa\sum_{e\in A}D_e\), and \(H_\lambda=H-\lambda J_A\), \(0\le\lambda\le1/2\). Use the same normalized gauge-equivariant lift as in that theorem for the lower bound \(Z_H(B)\ge e^{-C B m}Z_o(B)\). For the upper bound on \(Z_\lambda\), use the same shared Gauss twist and one-cut heat Jensen on the sum of the remaining wells, with the local diffusion speed \((1-\lambda)a\) and remaining well depth \((1-\lambda)\kappa D_e\). The exterior paths and their Gibbs law are exactly those of \(H_o\); the original joint bad-staple estimate there is unchanged. Standard positive heat-path machinery is described in [Simon, Functional Integration and Quantum Physics](https://shop.elsevier.com/books/functional-integration-and-quantum-physics/simon/978-0-12-644250-2).

On an exterior fibre with \(r_e=|S_e|\ge1/8\), each such local integral has the bound
\[
 C[1+(\kappa/B)^{3/2}](1+B\kappa r_e)^{-3/2}\le C_{B_0}
 \qquad (B\ge B_0>0).
\]
Both changes by \(1-\lambda\in[1/2,1]\) are absorbed in this constant. Twisted local heat diagonals are bounded by the same untwisted free diagonal. On a bad staple take \(C_{B_0}(1+\kappa^{3/2})\) for that rotor. Their product is integrated against the **same** \(H_o\) trace by the exact common twist. Expand the product and apply the already-established bound \(e^{-c\kappa|S|}\) for every subfamily \(S\) of bad staples in that exterior trace. Therefore \(Z_\lambda\le Z_o C_{B_0}^{m}\), uniformly at all these \(\lambda,B\). It follows that
\[
 0\le\log Z_\lambda(B)-\log Z_H(B)\le C_{B_0}(1+B)m .
\]
The left inequality follows by variational spectral order as forms. No scalar Gibbs pointwise ordering of noncommuting weights is assumed.

For a general set \(A\), use the fixed conflict coloring with \(q\le3\cdot17^3\) from the joint force proof and write \(J_A=\sum_i J_{A_i}\), including all links and allowing nearby stencils. The average of the \(q\) deformed operators \(H-J_{A_i}/2\) is \(H-J_A/(2q)\). Convexity of log trace by the Gibbs variational principle (or the Duhamel Hessian) therefore yields
\[
 \log Z_{H-J_A/(2q)}-\log Z_H
 \le \frac {C_{B_0}(1+B)}q |A| .
\]
Testing the Gibbs variational principle for the deformed operator with the **original** state gives the lower bound \(B\,{\rm Tr}\rho_B J_A/(2q)\) on this pressure difference. Consequently
\[
       {\rm Tr}\rho_B J_A\le C'_{B_0}|A|.
\]
The original trial is admissible: at fixed volume \(J_A\le K+\mathrm{const}\le H+\mathrm{const}\) (where \(K\) is the entire kinetic term), the heat trace weighted by \(H\) is finite, and the deformed kinetic coefficients remain bounded above and below by positive multiples of the free ones. This argument needs no unbounded differentiation. The proof keeps the original Gibbs denominator, requires no global cooling and does not equate the pressure bound with an exponential moment of measured kinetic energy. Trace pressure with noncommuting \(J_A,H\) is not such a moment.

## 2. Actual band and a source-weighted real-time tail

Take \(B\to\infty\) first at a fixed regulator in the **same** dispersed normalized exterior lift. The compact exterior has an invariant ground state by positivity and uniqueness of its heat kernel, hence its bottom \(E_o\) bounds the exterior form on the complete kinematic space, not just a factorized Gauss sector. The partition lower bound proves \(0\le E_0-E_o\le C m\). Now \(H=H_o+J_A\) on the full configuration Hilbert space, so, as forms on the actual Gauss space,
\[
 J_A\le C m +(H-E_0) \quad\text{for a dispersed set},\qquad
 J_A\le C |A|+q(H-E_0)\quad\text{for arbitrary }A .
\]
The second statement sums across the actual coloring; no stopped high-energy sector is used. Thus for \(P_E=\mathbf1_{[0,E]}(H-E_0)\), every normalized vector in the **complete** physical band satisfies
\[
 \|J_A^{1/2}P_E\|^2\le C |A|+q E.
\]
This is an upper bound on local energy carried by genuine low-energy vectors; it does not replace physical energy by link Casimir or force.

Now let \(F\) be any smooth real gauge-invariant multiplication packet with its original normalization retained, and \(Q_{\Lambda,A}=\mathbf1_{[0,\Lambda]}(K_A)\). For \(v\in P_E\), the Schrödinger product form identity gives
\[
 \langle Fv,(H-E_0)Fv\rangle
 =\operatorname{Re}\langle F^2v,(H-E_0)v\rangle
     +a\int|\nabla F|^2 |v|^2
 \le (E\|F\|^2+a\||\nabla F|\|_\infty^2)\|v\|^2 .
\]
This controls the energy of a marked vector on the original Hilbert space, not under a stopped Hamiltonian. The right-hand form and vector norm are conserved by actual unitary time evolution, also after \(F\) acts on \(e^{-itH}v\). From \(K_A\le J_A\) and the spectral Markov inequality, for all real \(t\) we obtain the genuine local outgoing estimate
\[
 \|(I-Q_{\Lambda,A})\alpha_t(F)P_E\|^2
 \le \Lambda^{-1}\big[(C|A|+q E)\|F\|^2+q a\||\nabla F|\|_\infty^2\big].
\]
Putting it on an actual vacuum or low-band magnetic packet gives a local electric-error bound with the same explicit source factors, uniformly in evolution time and exterior volume. The absolute energy cutoff \(E\) is an explicit hypothesis for this source-vector estimate; a small transition frequency at large common thermal energy is not sufficient. This estimate is useful because it applies to all vectors on a band and to the original correlated law; replacing the real-time dynamics by \(QHQ\) is not justified by it.

## 3. A separate original Gibbs **local** readout bound, with no common-energy cutoff

On the kinematic link algebra let \(\rho_A\) be the actual reduced state, not a standalone local Gibbs state. For an arbitrary fixed finite link region, the original uniform energy budget gives \(\operatorname{Tr}\rho_A(1-Q_{\Lambda,A})\le C_{B_0}'|A|/\Lambda\). The gauge-invariant \(Q_{\Lambda,A}\) has finite rank on that link algebra, since the sum of finitely many compact Casimirs has finite multiplicities and discrete spectrum tending to infinity. Normalize \( \rho_{A,\Lambda}=Q_{\Lambda,A}\rho_AQ_{\Lambda,A}/\operatorname{Tr}(Q_{\Lambda,A}\rho_A)\) when the denominator is positive. Purify \(\rho_A\), apply \(Q_{\Lambda,A}\) only to that factor, and compare the normalized two vectors: their squared overlap is the keep probability. Pure-state trace distance and contraction under reduction (the [gentle measurement principle](https://arxiv.org/abs/quant-ph/9907077)) give
\[
 \|\rho_{A,\Lambda}-\rho_A\|_1\le 2\sqrt{C_{B_0}'|A|/\Lambda}.
\]
Thus every bounded readout inside the region has this error times its norm. In particular it can be applied to the **one bounded signed estimator** in the [force-cone local comparison](2026-12-17-wilson-force-cone-rest-cooling.md) or the [exact rest two-packet scheme](2026-12-18-wilson-two-packet-exact-momentum.md), after their separate spatial/time implementation tails are charged. It bounds the change of the signed local expectation when using a finite-rank representation of the actual marginal, without stopping any common energy in the original KMS sum. It is not a spectral or time-evolution cutoff: the readout operator must still be computed with the dynamics in the relevant comparison. The [Zeno falsification](manuscript-partial-color/PAPER-I-NATIVE-SUBDIVISION-ZENO-PRIORITY-2026-12-18.md) remains applicable if one instead inserts the electric projection into every step. The resulting accuracy is absolute and includes region size, readout norm, cutoff and any physical rescaling; no cost-free uniform spatial continuum limit is asserted.

## 4. What this does and does not pay

These arguments obtain local electric and magnetic-excess control through the fixed-period original Gibbs law, and an actual complete-band, source-weighted local truncation without an extensive trace. They do not pay the unchanged ordinary exterior means, which can carry the leading connected low-frequency response even when the local energy is finite. Maxwell and gapless/hidden-state controls still satisfy analogous finite local energy budgets, so no inverse-fifth estimate or mass-gap mechanism follows. Nor can the low-band marked-vector estimate be assigned to thermal pairs of all common energies. The next physical test is the **signed difference** of the complete local readouts (or the equivalent retained/exterior response), using this cutoff budget without interpreting it as physical scalar suppression.

[Independent finite fixture](verify-wilson-local-electric-energy-readout-2026-12-18.mjs): 5,049 checks of noncommuting thermal-pressure convexity, its directional derivative bracket and projection normalization. The actual Wilson compact shared-twist and form arguments are mathematical steps above, not outcomes of a simulation.

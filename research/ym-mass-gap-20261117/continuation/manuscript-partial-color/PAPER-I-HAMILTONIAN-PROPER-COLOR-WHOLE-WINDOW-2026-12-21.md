# Whole-window high proper-color truncation: what the prior flux proof already supplies

December 21 UTC · Track B1 with a Track A control. This additive result is for the genuine compact SU(2) continuous-time Wilson spatial Hamiltonian at fixed regulator. It does not replace the manuscript's original isotropic transfer or admit publication.

## Primary comparison and classification

[Liang–Qian v3, Theorem 1 (8)–(9), §§3 and 5, and Corollary 1 (21)–(22)](https://arxiv.org/pdf/2611.14188) already obtain dimension-free uniform containment of the **whole original low spectral window** (degeneracy and no upper-edge isolation gap allowed), real-time comparison, and ordered Ritz bounds under high-flux deletion, for compact U(1) on a periodic spatial lattice in its zero global flux sector. Their subsystem excision and Sylvester bounds in §3 (10)–(17) are the mechanism credited here. Their use of a lattice return flow and their sharp upper/lower asymptotics are not imported to SU(2).

[Bauer, D’Andrea, Freytsis and Grabowska, §§IV–V](https://arxiv.org/html/2307.11829) already give maximal-tree gauge and a mixed-basis digitization method for the SU(2) Hamiltonian; [Jakobs et al., §§3–5](https://link.springer.com/article/10.1140/epjc/s10052-025-15120-x) give a different finite-element digitization and single-plaquette weak-coupling test. Those comparisons do not identify a local diagonal proper-subset projector in the uncompressed periodic physical Hilbert space. They are not the source of the abstract whole-window estimate.

**Finding:** A restriction to the high tail of the genuine single-star proper-subset spin in the SU(2) Hamiltonian is a direct adaptation of the prior flux mechanism once the non-Abelian kinematic input below is inserted. Hence de-emphasize generic whole-window preservation as a novelty claim. This argument does **not** pay for deleting **low** proper color in the original **isotropic one-step** transfer or for the original-period signed Gibbs estimate. Those are the distinct manuscript comparisons; priority remains unresolved and readiness B.

## Exact non-Abelian input on the actual Hamiltonian

Let \(H=a\sum_e K_e+\kappa\sum_p(1-X_p/2)\), with \(a,\kappa>0\) fixed, \(K_e\) the positive electric Laplacian with eigenvalues \(n(n+2)\), \(X_p\) the SU(2) fundamental trace, on the gauge-invariant Hilbert space of a finite cubic periodic spatial lattice, \(L\ge 3\). Use the usual bi-invariant volume and Casimir conventions. At a vertex \(v\), choose a proper nonempty subset \(S\) of the six incident half-edges. Let \(k=|S|\) and \(n\) be the highest weight of their diagonal electric action at \(v\). \(P_{\le m}\) projects on weights \(n\le m\); \(Q_m=1-P_{\le m}\). The projector preserves the physical space: the corresponding Casimir commutes with full gauge rotations at \(v\) and at every other vertex. It also commutes strongly with all kinetic terms.

Remove the six incident kinetic terms and the \(r\) plaquettes touching \(v\) (on the ordinary cubic star there are twelve). On the remaining link group product the resulting environment Hamiltonian has minimum \(e_{\rm env}\). Its ground state is unique and strictly positive by bounded real potential and positivity improvement of compact-product heat flow; by uniqueness it is invariant under all residual vertex gauge transformations. Tensoring with constants on the six removed links is thus a physical trial state at energy at most \(e_{\rm env}+2\kappa r\); the full physical vacuum energy \(E_0\) is no greater. All removed plaquette costs are nonnegative for the lower estimate.

For each Lie algebra axis separately, Cauchy–Schwarz for the sum of the \(k\) electric derivatives yields
\[
 \sum_{e\in S}K_e\ \ge\ k^{-1} C_S.
\]
The complement gives the analogous bound with \(6-k\); on invariant vectors its total charge acts with opposite sign, so \(C_{S^c}=C_S\) there (also by the singlet coupling rule). Set \(\alpha=a(1/k+1/(6-k))\). Restricting the closed quadratic form to \(Q_m\), its Hamiltonian \(H_{Q_m}\) obeys
\[
 H_{Q_m}\ \ge\ e_{\rm env}+\alpha(m+1)(m+3).
\]
This proof neither replaces the true vacuum by free Haar nor estimates the environment ground energy by an extensive bound.

For a plaquette containing no chosen half-edge or two chosen half-edges at \(v\), \(X_p\) is invariant under the partial rotation and commutes with its spin projector. If it contains exactly one, its partial rotation dependence is a linear combination of fundamental matrix coefficients; multiplying a spin \(n\) by these coefficients has support only at \(n\pm1\) by Clebsch–Gordan. This multiplication statement can be made before the Gauss restriction, then restricted since both \(X_p\) and the spin projections preserve it. Thus the **only** cross-wall terms are crossing plaquettes, and \(Q_m H P_{\le m}=Q_m H P_{n=m}\) with bounded norm at most \(b=\kappa\,\#\{\text{crossing plaquettes}\}\). No magnetic sign, entrywise positivity, or common recoupling basis across other cuts is needed.

## Whole window, then ordered energies

Let \(W=\mathbf 1_{[E_0,E_0+E_*]}(H)\) be the original physical spectral projection. Put \(d_m=\alpha(m+1)(m+3)-2\kappa r-E_*\) and \(R_{-1}=1\), \(R_m=R_{m-1}\min(1,b/d_m)\) if \(d_m>0\), and \(R_m=R_{m-1}\) otherwise. If \(b=0\), the separated bound gives zero as soon as \(d_m>0\). Then
\[
 \|Q_m W\|\le R_m .
\]
Indeed, the projected eigenoperator satisfies \(H_{Q_m}Q_mW-(Q_mW)(H|_W)=-Q_m H P_{\le m}W\). These operators have a common form construction: \(Q_m\) reduces the link Laplacians, the bounded potential gives the same kinetic domain in the compression, and the original window has finite rank by compact resolvent. With \(d_m>0\), integrate the separated left/right heat semigroups to bound the Sylvester inverse by \(1/d_m\). The forcing term has norm at most \(b\|P_{n=m}W\|\le b\|Q_{m-1}W\|\). The alternate bound \(\|Q_mW\|\le\|Q_{m-1}W\|\) follows from nesting. For fixed couplings and \(b>0\), \(\log R_m\le-2m\log m+O(m)\). No independence assumption on sites is used.

If \(R_m<1\), let \(\lambda_j\le E_*\) be an original ordered vacuum-relative energy and \(\lambda_j^{(m)}\) its ordered Ritz counterpart in the closed form compression to \(P_{\le m}\), measured with the same \(E_0\). Projecting each original span through index \(j\) is injective. For unit \(\psi\) in that span, \(p=P_{\le m}\psi,q=Q_m\psi\), the discarded contribution \(\langle q,(H-E_0)q\rangle\) is nonnegative. The cross term has absolute value bounded by \(b R_m R_{m-1}\), since only \(P_{n=m}p\) enters. The variational principle gives
\[
 0\le \lambda_j^{(m)}-\lambda_j
 \le \frac{\lambda_j R_m^2+2bR_mR_{m-1}}{1-R_m^2}.
\]
The lower bound is domain restriction, not termwise magnetic sign. For multiple invariant hard walls, finite box union estimates on the discarded amplitude are possible, but this calculation does not multiply mismatched cuts or assert small total losses under physical refinement.

## Countercontrols and next proof obligation

In the purely electric limit the vacuum has proper color zero, so deleting **low** proper colors can remove it entirely even as every high-tail bound above is exact. For small positive magnetic coefficient at fixed volume, continuity preserves a near-unit overlap with the deleted vacuum component. Further, the high-tail numerator only tests vectors already in \(W\). An unconstrained signed operator can connect such a retained low state to arbitrary removed hot states, or couple near-degenerate high thermal states. Thus neither heat-period normalization nor a signed small-frequency estimate follows from these bounds. This method can hold in gapless sequences and pays no continuum mass gap. The next manuscript comparison must concern the actual low-color original-step Wilson defect and signed-source consequences, not another general high-energy Hamiltonian truncation variant.

[Replay](verify-paper-i-hamiltonian-proper-color-whole-window-2026-12-21.mjs): 740,114 exact local six-carrier fusion, Casimir, fundamental-bandwidth and cubic cut-incidence assertions. The heat/operator argument and attribution are analytic, not consequences of the finite checks. No external referee or priority claim.

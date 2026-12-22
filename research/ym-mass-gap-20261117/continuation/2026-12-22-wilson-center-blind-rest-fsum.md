# A smooth center-blind readout with an exponentially small full-rest f-sum debit

December 22 UTC · Track A1/A3/C/D1 · actual ordered-time compact SU(2) Hamiltonian, at the same finite spatial regulator and original period. The estimate changes a **source readout only**. The Hamiltonian, vacuum, Gauss sector and all common-energy Gibbs weights are unchanged. In contrast to the quadratic adjoint proxy, this one agrees exactly with the fundamental trace on its ordinary positive branch.

## 1. Exact native comparison
Take the compact periodic setting of the [natural-energy Wilson tail estimate](2026-12-20-wilson-natural-energy-magnetic-chessboard.md): \(H=-a\Delta+\sum_p V_p\), \(a=(2\kappa)^{-1}\), \(V_p=\kappa(1-c_p)\), \(c_p=\frac12\operatorname{tr}U_p\), volume \(N\) and nonaliasing sites. Use the same admissible reflection boxes and vacuum or original Gibbs period \(B\ge 2+b\log(2+\kappa)\), fixed \(b>0\). In particular the original state \(\rho\) gives \(\mathrm{Tr}\rho e^{s V_p}\le K_b\) at every face for some fixed \(s>0\). We take the link Laplacian normalization of that result and the standard [electric-plus-magnetic Wilson Hamiltonian](https://doi.org/10.1103/PhysRevD.11.395).

Let \(\chi\) be a fixed smooth step, zero on \((-\infty,1/4]\), one on \([1/2,\infty)\), and let \(\psi(c)=c\chi(c)-c\chi(-c)\). This function is smooth, even, and equals \(c\) for \(c\ge1/2\). The multiplier \(1-\psi(c_p)\) descends to the adjoint links: changing an individual lift multiplies \(c_p\) by at most a sign, and no lift is chosen. It keeps every order of the original observable on the positive branch, unlike the [quadratic adjoint proxy](2026-12-19-wilson-adjoint-proxy-maxwell-soft-weight.md), whose raw squared-deficit correction has low-frequency Maxwell weight.

Set \(S=(\sum_p V_p+a\Delta)/\sqrt N\). On strictly positive Bohr differences its matrix elements are exactly those of \(M=2\sum_p V_p/\sqrt N\), since their difference is a multiple of \(H\). Put \(A=2\kappa\sum_p(1-\psi(c_p))/\sqrt N\), \(R=M-A\); no stationary piece of \(H\) is treated as a positive line. The derivative of each error \(R_p=\kappa(\psi(c_p)-c_p)\) vanishes where \(c_p\ge1/2\). For an incident link \(e\), \(|\nabla_e c_p|^2=1-c_p^2\le1\) in round normalization by the linear quaternion representation; other links have zero derivative. Thus
\[
 |\nabla_e R_p|^2\le C\kappa^2\,\mathbf1_{\{V_p\ge\kappa/2\}}.
\]
A smooth even function cannot equal \(c\) at both \(c\) and \(-c\) unless \(c=0\); a rare-branch debit really is needed, not a claim of exact sign deletion everywhere.

## 2. Pay the coherent sum, not the covariance of separate plaquettes

For \(\rho_i\) the true spectral weights, use \(\mu_R=\sum_{E_j>E_i}(\rho_i-\rho_j)|R_{ij}|^2\delta_{E_j-E_i}\). The standard energy-weighted sum follows directly from the spectral commutator (compare the response framework of [Kubo](https://doi.org/10.1143/JPSJ.12.570)):
\[
 \int_{0}^{\infty}\omega\,\mu_R(d\omega)
 =\tfrac12\mathrm{Tr}\rho[R,[H,R]]
 =a\,\mathrm{Tr}\rho|\nabla R|^2 .
\]
The second equality is a product rule for the full smooth multiplier and the actual gauge-invariant core; the potential commutes exactly. At fixed volume and coupling smooth multiplication preserves the elliptic domain. The summed spectral terms can be justified by the eigenbasis quadratic form \(\sum_j E_j|R_{ji}|^2=\|H^{1/2}R|i\rangle\|^2\), bounded by a fixed-regulator linear function of \(E_i+1\); positive-time heat trace then controls the absolute energy sums. The vacuum formula is the corresponding single-state Dirichlet identity. This is a bound on **all** the signed dissipative spectral pairs, not a vacuum-only factorization or a diagonal approximation in space.

Each link supports at most four summands. Bound its squared derivative by four times the sum of the four squares **before** summing links. Each plaquette is counted at four links. With \(R=2\sum_pR_p/\sqrt N\) this yields \(|\nabla R|^2\le (64/N)\sum_{p,e\in p}|\nabla_e R_p|^2\) (a nonsharp constant), hence
\[
 \int_{0}^{\infty}\omega\,\mu_R(d\omega)\le C_b\kappa e^{-s\kappa/2}.
\]
The volume cancels without a mixing assumption or a separate spatial light cone; all spatial coherence is still present in the form. This is not an upper bound on the weight of the retained even measure.

## 3. Physical price and exact limit of the reduction

Write \(\omega_{\rm ph}=u\omega\), \(u>0\), and multiply both sources by the same actual calibration \(Z\). Restrict the inverse fifth to a physical interval \(I=[\delta,D]\), \(0<\delta<D\). The triangle inequality in the common weighted transition Hilbert space gives
\[
 \left|\Big(\int_I\omega_{\rm ph}^{-5}\mu_{S,\rm ph}\Big)^{1/2}
       -\Big(\int_I\omega_{\rm ph}^{-5}\mu_{A,\rm ph}\Big)^{1/2}\right|
 \le \big(C_b |Z|^2 u\,\delta^{-6}\kappa e^{-s\kappa/2}\big)^{1/2}.
\]
Indeed \(\omega^{-5}\le(\delta/u)^{-6}\omega\) in the original lattice units, and weighted squared amplitudes use \(|Z|^2u^{-5}\). This retains their interference exactly by norm comparison and does not equate intensities of different observables. If the coefficient \(|Z|^2u\kappa e^{-s\kappa/2}\) actually tends to zero, the debit disappears on each fixed positive window in the regulator-first order. With a uniform bound for the retained measure one could then take \(\delta\downarrow0\) by monotone convergence **in the limiting measure**, rather than assuming the error has a finite regulator-uniform inverse fifth down to zero. No such coefficient or retained bound is assumed along the physical path; at \(\delta\) too small the displayed estimate gives no control. This is not the separate original-step isotropic temporal insertion, for which the stationary Hamiltonian simplification was not established here.

**Decision.** This pays source-only sign dependence on resolved windows without deleting quartic ordinary terms, projecting the dynamics, discarding hidden even channels, or conditioning away exterior covariance. Center-blind Maxwell and the log-soft, hidden-state and volume-first controls still apply. Pivot to the actual interacting, center-even stress response under the **original** full law. Do not merely improve the rare tail or call it a gap. Physical inverse fifth, the common threshold and continuum construction remain open.

[Exact arithmetic replay](verify-wilson-center-blind-rest-fsum-2026-12-22.mjs) checks a compact-support even proxy, the normalized gradient overlap inequality, and the physical-cutoff scaling. It is an internal check of the algebra, not a simulation of the Wilson state or external review.

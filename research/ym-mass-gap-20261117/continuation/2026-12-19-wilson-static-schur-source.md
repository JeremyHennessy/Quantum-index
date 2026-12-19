# Vacuum-relative Wilson Schur reduction without spending an additive gap error

December 19 UTC · Track A C/D1 · actual compact Wilson Hamiltonian at fixed spatial regulator, in the ordered continuous-time convention. Use the genuine magnetic multiplication representative of the homogeneous signed rest mark modulo the stationary Hamiltonian; local applications below are to its individual bounded plaquette summands, not an assertion for their connected rest sum.

**Result.** On a specified patch, above the local high-spin barrier one can remove the exterior of the spin cutoff without erasing light energies: the static Schur complement preserves the entire low counting function up to a *multiplicative* frequency factor. For a bounded magnetic source entering the same reduction, keep the first three dressed source terms coherently. The remaining energy-dependent sector is rigorously paid even for the inverse-fifth moment on the full low vacuum band, with a local constant and no band-rank or extensive energy factor. This does not pay the retained source.

## Actual Wilson denominators and multiplicative counting

Use the [original Hamiltonian and local energy estimate](2026-12-19-wilson-factorial-local-spin-tail.md). On a finite box write \(K=H-E_0\). For the prescribed fixed patch \(S\) let \(Q=Q_n\) be the maximum-spin cutoff and \(P=1-Q\). In the physical Gauss space these projectors preserve the kinetic domain, are gauge invariant and commute with the cut exterior Hamiltonian. Put
\[
 A=PKP,\quad D=QKQ,\quad B=QKP,\qquad J=\kappa\#\{p:p\cap S\ne\varnothing\}.
\]
The upper ground estimate uses a constant Haar state on all patch links and the exterior vacuum, so \(E_0-E_{\bar S}\le J\), without asserting factorization of physical Gauss states. The exact cut and bounded plaquette potential imply \(D\ge d=a n(n+2)-J\) and \(\|B\|\le J\): subtract the constant \(J\) from the removed potential before bounding its off-block norm. Take \(0<b<d\), fixed for this assertion. All compressed operators are self-adjoint on the corresponding kinetic domains (bounded potential); compact resolvent at finite regulator persists.

Define \(F_0=A-B^*D^{-1}B\ge0\) on \(P\). Completing squares yields the usual [Feshbach–Schur isospectral relation](https://doi.org/10.1016/S0022-1236(03)00057-0). At \(0<\omega\le b\), the eliminated block \(D-\omega\) is positive, and the other block after triangular congruence is
\[
 F_\omega=F_0-\omega\left[I+B^*D^{-1}(D-\omega)^{-1}B\right].
\]
Consequently \(F_0-\Gamma_b\omega\le F_\omega\le F_0-\omega\), where \(\Gamma_b=1+J^2/(d(d-b))\). Let \(N_X(u)\) count eigenvalues strictly below \(u\), with multiplicities and the vacuum when \(u>0\). The negative inertias of \(K-\omega\) and \(F_\omega\) are equal: the triangular map acts invertibly on the form domain since \((D-\omega)^{-1}B\) is bounded into the eliminated domain, and the other form block is positive. Min-max gives, with no band interior gap hypothesis,
\[
 N_{F_0}(\omega)\ \le\ N_K(\omega)\ \le\ N_{F_0}(\Gamma_b\omega).
\]
This gives multiplicative control near arbitrarily small positive energy, not merely an additive comparison at one resolved frequency. The nullspace maps exactly, with \(Q\psi=-D^{-1}BP\psi\) at zero. The hard block \(PKP\) is *not* the corrected operator: already a two-level corner \(\bigl[\begin{smallmatrix}\epsilon+u^2/(d-\epsilon)&u\\u&d\end{smallmatrix}\bigr]\) has true energy \(\epsilon>0\) with \(u\ne0\), while the hard block tends to \(u^2/d\). Adding a separate vacuum gives a misleading positive hard-block excitation threshold as \(\epsilon\downarrow0\). This is a diagnostic toy corner, not a claimed specific Wilson state.

## The exact source and the paid high-sector energy dependence

Let \(\Omega\) be the actual vacuum and \(g=O\Omega\), where any bounded physical mark \(O\) is centered first if desired. For an actual normalized excitation vector \(\psi_\omega\), the eliminated component is \(-(D-\omega)^{-1}BP\psi_\omega\). Hence the exact original Bohr amplitude is
\[
 \langle\psi_\omega,g\rangle
 =\langle P\psi_\omega,Pg-B^*(D-\omega)^{-1}Qg\rangle .
\]
Define fixed vectors in \(P\) by \(v_0=Pg-B^*D^{-1}Qg\) and \(v_j=-B^*D^{-j-1}Qg\) for \(j\ge1\). For \(\Pi={\bf1}_{(0,b]}(K)\) the exact vector identity is
\[
 \Pi g=\Pi(v_0+K v_1+K^2v_2)+R_3,\qquad
 R_3=\sum_{j\ge3}K^j\Pi v_j .
\]
Interpret \(\Pi K^j v_j\) as \(K^j\Pi v_j\) regardless of domains of the unprojected vectors. A convergent resolvent series at each actual excitation gives the identity; the operator norm estimate \(b^j\|v_j\|\) gives norm convergence on the entire band, without counting its states. Taking the inverse weight **after** spectral projection yields
\[
 \boxed{\ \|K^{-5/2}R_3\|\le
     \frac{J\,\|Qg\|\sqrt b}{d^4(1-b/d)}\ .\ }
\]
For proof, each term is bounded by \(b^{j-5/2}Jd^{-j-1}\|Qg\|\), and one sums the geometric series. The closed spectral calculus then gives the claimed inverse-weight domain inclusion, not a division by an assumed positive level spacing. The power three is sufficient because it pays the inverse-five weight in squared amplitude. A quadratic certificate would leave an unpaid inverse-first norm. The rest of the mark is the **joint** vector \(\Pi(v_0+Kv_1+K^2v_2)\); the three cross terms cannot be discarded in claiming a signed cancellation.

For a single original fundamental plaquette or constant-subtracted plaquette \(O\), bounded multiplication shifts every touched active-link representation by at most one. Thus \(Q_n O(1-Q_{n-1})=0\) when the patch contains its selected links and \(\|Q_nO\Omega\|\le\|O\|\,t_{n-1}(0)\), using the prior factorial bound. This supplies a rank- and exterior-volume-independent bound on the **local Taylor remainder** in weighted physical excitation units of the fixed regulator. For the complete rest sum one may apply the operator identity directly, but its debit is the true \(\|QO_{\rm rest}\Omega\|\); it is not bounded by the local constant without an actual connected argument. No substitution by the bare electric spectrum or a charge cutoff estimates that debit.

## Scope and next use

This allows an energy-independent low-state **counting comparator** and three explicit dressed source vectors on the same original dynamics. It pays high-spin *spectral dependence*, not low-frequency source weights, continuum normalization, dense state coverage or a threshold. Even with an arbitrarily well separated eliminated block, taking \(g\) along the retained coordinate in the toy example gives \(Qg=0\), zero Taylor debit, and order-one weight on the arbitrarily soft \(\epsilon\) line. Maxwell, log-soft sequences and hidden neutral weight are therefore not excluded. Correlated exterior means, coherent or rare fields and fixed-period near-degeneracies with both endpoint energies large are not controlled. The fixed-box vacuum was taken before this argument; no uniform interacting thermal-to-vacuum or isotropic limit is inferred. The next decisive question is suppression of the joint, normalized **retained** Wilson source, not a higher Taylor order, a sharper cutoff, or a gap for a hard truncated matrix.

[Exact bounded-block checks](verify-wilson-static-schur-source-2026-12-19.mjs): 57,728 rational checks of inertias via the scalar sign, frequency bounds and Taylor identity, plus unequal eliminated block checks with noncommuting off-diagonal coupling. This is internal verification of the operator algebra, not Wilson spectral simulation, independent peer review or scientific priority.

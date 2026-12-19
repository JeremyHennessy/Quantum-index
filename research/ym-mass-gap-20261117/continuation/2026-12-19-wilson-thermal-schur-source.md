# All-common-energy Wilson source reduction: quadratic for commutator, cubic for forward

December 19 UTC · Track A C/D1 · actual physical compact Wilson Hamiltonian on a finite spatial regulator in the ordered continuous-time convention. This pays one **local elimination error** in the original Gibbs response, not the retained stress. All common endpoint energies are kept; no limit interchanging energy cuts with Gibbs or physical refinement is used.

## Initial-energy-centered reduction without dropping any thermal state

Keep the notation \(K=H-E_0\) and the [physical patch cutoff \(Q_n\)](2026-12-19-wilson-static-schur-source.md). On any patch \(S\), \(D_n=Q_nKQ_n\ge a n(n+2)-J\) and \(B_n=Q_nK P_n\) has norm at most \(J\), independent of exterior volume. Write \(\mathcal B>0\) for the actual inverse temperature. Let \(\psi_i\) be a physical eigenbasis with \(K\psi_i=E_i\psi_i\), \(p_i=e^{-\mathcal B E_i}/\operatorname{Tr}e^{-\mathcal B K}\). Fix a spatial cutoff lower index \(n_*\), a Bohr window \(0<\omega\le b\), and a guard \(d_*>b\). For each initial energy \(E_i\) choose the smallest \(n_i\ge n_*\) such that \(a n_i(n_i+2)-J-E_i\ge d_*\). This is an upward-adaptive elimination index, not a condition that removes any initial eigenstate. At a degenerate \(E_i\) choose the same index throughout that eigenspace. Define \(L_i=D_{n_i}-E_i\ge d_*\).

Let \(g_i=O\psi_i\) for the actual bounded gauge-invariant magnetic mark. No different Gibbs state is substituted. For \(E_f=E_i+\omega\), the actual amplitude is
\[
 \langle\psi_f,g_i\rangle
 =\langle P_{n_i}\psi_f,\,P_{n_i}g_i-
          B_{n_i}^*(L_i-\omega)^{-1}Q_{n_i}g_i\rangle .
\]
In the right hand side keep the first \(m\) resolvent terms, orders \(0,\ldots,m-1\), and denote the omitted original transition amplitude by \(R^{(m)}_{fi}\). These definitions retain the actual final eigenvectors; they do not declare a new Hamiltonian or its spectrum. The oriented reduction is used only on the positive frequency window, not asserted to equal a symmetric operator at both orientations.

For each initial eigenstate, the summable expansion gives
\[
 R^{(m)}_{fi}=-\sum_{j\ge m}\omega^j
 \langle\psi_f,B_{n_i}^*L_i^{-j-1}Q_{n_i}g_i\rangle.
\]
The full low transition window is handled by Bessel's inequality or the spectral theorem, not a per-entry bound summed over final states. Let
\[
 {\cal T}=\sum_i p_i\|Q_{n_i}O\psi_i\|^2
 \le \|Q_{n_*}O\rho^{1/2}\|_{\rm HS}^2,\qquad
 \rho=e^{-\mathcal B K}/\operatorname{Tr}e^{-\mathcal B K}.
\]
Nested projectors give the inequality without assumptions on total common energy. Consider only \(0<E_f-E_i\le b\) in all the following sums. The triangle inequality in the appropriately weighted square-summable amplitudes followed by the geometric series gives
\[
 \sum_{i,f}p_i\,\omega^{-5}|R^{(3)}_{fi}|^2
 \le \frac{J^2 b}{d_*^8(1-b/d_*)^2}\,{\cal T}.
\]
Indeed at power \(j\ge3\) the multiplier \(\omega^{j-5/2}\) costs at most \(b^{j-5/2}\) on the true window. In the **positive commutator** measure there is an additional \(1-e^{-\mathcal B\omega}\le\mathcal B\omega\); the multiplier at power \(j\ge2\) then costs only \(\sqrt{\mathcal B}b^{j-2}\). Hence one fewer retained derivative term suffices:
\[
 \boxed{\sum_{i,f}p_i(1-e^{-\mathcal B\omega})\,\omega^{-5}|R^{(2)}_{fi}|^2
 \le \frac{J^2\mathcal B}{d_*^6(1-b/d_*)^2}\,{\cal T}.}
\]
The two inequalities are on the same unmodified states, at the same Gibbs period, and keep all high common energies. Neither controls the coherent sum of the retained amplitudes. The forward cubic bound has no explicit growing factor \(\mathcal B\); the quadratic commutator bound does.

For the original bounded smooth local plaquette mark, the [source-weighted Wilson Gibbs electric pressure bound](2026-12-18-wilson-thermal-marked-electric-readout.md), at time zero, controls \({\cal T}\) by its displayed local heating, entropy and \(\rho(O^2)\) cost divided by \(a n_*(n_*+2)\). This uses the genuine marked Gibbs trace rather than a global partition function for a truncated system. For a completely summed rest source, \({\cal T}\) is still its true marked-state tail and no separate volume-uniform assertion is supplied. In particular the adaptive \(n_i\) may be large when \(E_i\) is extensive; this is an estimate for the eliminated response, not an efficient fixed-rank thermodynamic compression.

## Sharp obstruction at genuinely positive thermal common energy

At fixed \(\mathcal B>0\), detailed balance cannot be ignored to promote the quadratic estimate to a forward estimate. An exact small positive block suffices, with a vacuum gap uniformly one. Keep a vacuum level 0 and an independent initial level \(E_i=1\). In a three-dimensional orthogonal block take, relative to energy 1, \(L=\operatorname{diag}(2,3)\) on two eliminated coordinates, coupling \(B=(1,1)^T\), and retained diagonal
\[
 A=\epsilon+\frac1{2-\epsilon}+\frac1{3-\epsilon},\qquad 0<\epsilon\le\tfrac12 .
\]
The Schur equation makes \(1+\epsilon\) the true least energy of this block, and the normalized retained part of its eigenvector is bounded away from zero uniformly. Take a bounded self-adjoint source pairing \(\psi_i\) with the vector \((-1,4,-9)\) in this block and its adjoint. The two retained coefficients of the transition both vanish:
\[
 -1-\left(4/2-9/3\right)=0,\qquad 4/2^2-9/3^2=0.
\]
But the exact full dressed amplitude, before the bounded normalization, is
\[
 -1-\frac4{2-\epsilon}+\frac9{3-\epsilon}
 =-\frac{\epsilon^2}{(2-\epsilon)(3-\epsilon)}.
\]
Its forward squared weight times \(\epsilon^{-5}\) grows like \(1/\epsilon\) at each fixed positive Gibbs period: the initial Gibbs probability at energy 1 stays bounded below as \(\epsilon\downarrow0\). Its positive commutator inverse-fifth weight remains finite and nonzero in that limit. This is an exact comparison and not an assertion of such a Wilson line. It separates a vacuum gap, low Bohr differences at high common energies, and two differently weighted positive measures. The prior Maxwell and log-soft controls still apply; hidden neutral and coherent ordinary Wilson components remain possible, regardless of the elimination norm.

## Research decision

The original-period **thermal Gibbs weighting in the ordered Hamiltonian scheme** pays an eliminated quadratic remainder only for the commutator; keep cubic for forward reception. The result preserves all transition weight in the retained source and uses a real Wilson denominator, but gives no stronger inequality on the actual retained connected low spectrum at fixed physical separation. Additional Taylor orders do not attack that obstruction. Continue with the source-weighted interacting Schur response or a genuine physical-scale comparison; do not infer calibrated stress closure, mass gap, isotropic transfer or full continuum existence.

[Exact replay](verify-wilson-thermal-schur-source-2026-12-19.mjs): 15,048 rational checks of the resolvent tail, weighted comparison, and positive-energy counterexample. Bounds on the actual Wilson spectrum are analytic, not based on the finite test matrices.

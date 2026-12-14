# Physical Wilson population bound and a positive timelike-shell current estimate

December 14, 2026 UTC · Track A C/D1 · exact base bf4c05db5eceabe03e2d7fe2565cf6ab006247a9. Actual compact SU(2) likelihood and physical Gibbs law after the ordered time limit, fixed spatial mesh.

**Result.** The actual electric kinetic energy per site in the original physical thermal state is \(O(g^2/\Delta)\) plus an explicit low-temperature Gauss heat-trace term, not \(O(g)\). The proof keeps a positive ordinary-link energy form, uses the exact first kinetic rotation and pays the true whole-volume pressure. This gives a volume-uniform \(O((g/\Delta)^3)\) squared-electric-unit upper for the **complete signed source averaged over momenta** on original positive timelike-reference shells of frequency \(\omega\asymp g\), under the stated cooling. It does not pay fixed-coupling arbitrarily soft shells, physically calibrated simultaneous refinement, or the inverse-5/2 moment.

## 1. Exact density of actual occupied electric levels

Let \(V=|\Lambda|=L^3\) for the nonaliasing periodic cubic graph (\(L\ge6\)). On the full Gauss Hilbert space put \(K=\Delta\sum_e C_e\), \(C_e=-\Delta_e\) with link eigenvalue \(j(j+2)\), and
\[
 H=K+g W,\qquad W=\sum_p W_p,\quad W_p=-\chi_1(U_p)/2.
\]
This subtracts the constant \(3gV\) from the previous Wilson Hamiltonian and leaves all normalized Gibbs averages, transitions and nonstatic signed readouts unchanged. \(\Delta>0\), \(g>0\), \(\lambda=g/\Delta\), and \(\tau=B\Delta\) with \(B\) the original thermal period. All quantities below are those of the **actual** Hamiltonian. For numerical constants \(\lambda_0,C,c_0>0\), the claim is
\[
 \frac{\langle K\rangle_{H,B}}{V\Delta}
       \le C\left[\lambda^2+\tau^{-1}e^{-3\tau}\right]
       \quad (0<\lambda\le\lambda_0,\ \tau\ge c_0).          \tag{1}
\]

Use the exact on-link kinetic average and primitive of the [original-period rest proof](2026-12-14-wilson-volume-uniform-rest-shell.md): \(W_0=\mathsf E W,\ W_1=W-W_0,\ A=\mathsf I W\), with \([K,A]=W_1,\ A^*=-A\). These operations preserve support and gauge invariance *upstairs*, then restrict; the local norm cost for \(A_p=\mathsf I W_p\) is \(C/\Delta\). Let \(P_p\) project onto the product of four trivial link colors on the boundary of \(p\); \(Q_p=1-P_p\). The actual \(P_p W_pP_p\) vanishes (one Haar fundamental character integral is zero). The local kinetic average commutes with that local kinetic operator, hence
\[
 (W_0)_p=Q_p(W_0)_pQ_p,\qquad
 Q_p\le \tfrac13\sum_{e\subset p} C_e.
\]
Averaging uses exactly the four-link generator because the rest of \(K\) commutes with the face. Thus \(-CK/\Delta\le W_0\le CK/\Delta\) in form sense; each link occurs in four faces. The statement concerns local angular electric color occupation, **not** physical Bohr energies.

## 2. Exact conjugation and the original whole partition

Conjugate both law and observable by \(Y=e^{gA}\). There is an exact bounded remainder
\[
 H'=Y H Y^*=K+gW_0+R_H,\qquad
 YK Y^*=K-gW_1+R_K,\qquad
 \|R_H\|+\|R_K\|\le C g^2 V/\Delta.                      \tag{2}
\]
Indeed \(YKY^*-K=-\int_0^g e^{sA} W_1 e^{-sA}\,ds\) on \(D(K)\): \(A\) is bounded, preserves this domain and has bounded commutator with \(K\) for each finite volume. Subtract the constant integrand. The remainder costs \(g^2\|[A,W_1]\|/2\), and the conjugated magnetic term costs \(g^2\|[A,W]\|\). Both commutators have \(O(V)\) overlapping local terms with coefficient bound \(C/\Delta\); nonoverlapping brackets vanish before Gauss restriction. This is a unitary identity plus a norm debit, not evolution under a replacement Hamiltonian. No global assumption \(gV\ll\Delta\) enters.

With \(g/\Delta\) small, \(H'\ge K/2-Cg^2 V/\Delta\). In the ordinary constant physical vector, \(K=W_0=0\); Jensen on \(e^{-BH'}\) gives \(\log Z_{H'}(B)\ge-CBg^2 V/\Delta\). Min–max gives \(\log Z_{H'}(B/2)\le C B g^2V/\Delta+\log Z_{K,\mathrm{phys}}(B/4)\). Convexity between the **same Hamiltonian's** two moments gives
\[
 \frac{\langle K\rangle_{H',B}}{V}
 \le C\left[g^2/\Delta+\frac{\log Z_{K,\mathrm{phys}}(B/4)}{BV}\right].
\]
This is an inequality for the state at original period \(B\), not a replacement of either endpoint of any response by a hotter state.

For completeness the positive Gauss kinetic partition at real \(b\Delta\) large satisfies \(\log Z_{K,\mathrm{phys}}(b)\le C V e^{-12b\Delta}\). In the exact Peter–Weyl decomposition nontrivial link supports have no leaf vertex, since one nontrivial carrier cannot contract to a singlet. A connected such support has at least four edges on this graph. Its positive activity is at most \(w^\ell\) for \(\ell\) edges, with \(w=\sum_{j\ge1}(j+1)^2 e^{-b\Delta j(j+2)}\le C e^{-3b\Delta}\): bound each invariant multiplicity by its ambient tensor dimension. There are at most \(V C^\ell\) connected supports by rooted walks on a bounded-degree graph. Taking the product over all polymers while dropping their disjointness restriction is an upper bound, so the log is bounded by the sum of activities starting at \(\ell=4\). This uses the full actual Gauss kinetic heat trace, not an independent-link approximation. At \(b=B/4\) the error is \(C V e^{-3\tau}\).

Lastly \((W_1)_p\) also has zero \(P_p,P_p\) block, but need not commute with local energy. In **any** state \(\rho\),
\[
 |\rho((W_1)_p)|\le C\sqrt{\rho(Q_p)}.
\]
Decompose into the two off-diagonal pieces and the \(Q_p,Q_p\) block and use Cauchy–Schwarz. Sum over faces to get \(V^{-1}|\rho(W_1)|\le C\sqrt{\rho(K)/(V\Delta)}\), with no assumption on correlations. Use \(\rho\) of \(H'\) at \(B\) and the second equality of (2); the cross term \(g\sqrt{\rho(K)/(V\Delta)}\) is paid by the kinetic density and \(C g^2/\Delta\). This proves (1) for the original electric readout, not just a dressed surrogate.

## 3. Put the improved population through the actual current

Take the native symmetric endpoint/corner full signed cell \(S_q=K(f_q)-gW(f_q)\), \(f_q(x)=V^{-1/2}e^{iq\cdot x}\). For the positive shell \(I_\eta=[\eta,2\eta]\) use the original forward normalized squared-source measure \(\mu\) (the balanced weight is smaller there). For a momentum set \(\mathcal Q\), put \(d_*=\sup_{q\in\mathcal Q}(\sum_i|1-e^{iq_i}|^2)^{1/2}\), \(\nu=|\mathcal Q|/V\), and \(M_S=V^{-1}\sum_{q\in\mathcal Q}\mu_{S_q}(I_\eta)\). The [previous moving-source proof](2026-12-14-wilson-moving-neutral-current.md) gives the exact identities with the native opposite-edge current. Its squared thermal local budget is bounded by \(C g^2\Delta\langle K_e+K_{e'}\rangle_{H,B}\); the contact cancels and \(|\nabla h_p|\le1\). This is the unbounded differentiated current on the actual smooth eigenvectors. Summing, applying ordinary momentum Parseval and dividing by the actual \(\omega\ge\eta\), (1) improves the full current leg to
\[
 M_S\le C\nu g^2\,\frac{(1+g/\eta)^3}{1-e^{-B\eta}}
   \left[(\eta/\Delta)^2+\lambda^2+(g d_*/\eta)^2+
                           (g^3/(\eta\Delta^2))^2\right]
  + C g^2\Delta^2 \left(\lambda^2+\tau^{-1}e^{-3\tau}\right)
                      \frac{d_*^2}{\eta^2}.              \tag{3}
\]
The first line is the interacting moving **magnetic** window; the second line is the energy component of the **complete signed cell**. Positive measure square inequalities charge both terms; no cancellation of the surviving momentum current is claimed. The second line is only a momentum average and has no extra \(\nu\).

For fixed \(0<c_1\le c_2<\infty\), \(M<\infty\), take \(c_1g\le\eta\le c_2g\) and \(d_*\le M\eta/\sqrt{g\Delta}\), i.e. a band timelike relative to an explicitly specified lattice reference speed when \(M\le1\). There is no assertion that \(\sqrt{g\Delta}\) is the physically renormalized speed. Take \(\tau\ge \max(c_0,\log(1/\lambda))\). Then \(d_*\le C\sqrt\lambda\), the current line of (3) divided by \(\Delta^2\) is \(O(\lambda^3)\), and \(\nu\le C(\sqrt\lambda+L^{-1})^3\) by the grid-point count. The magnetic line in the same units is \(O\big(\nu\lambda^3[1+(\tau\lambda)^{-1}]\big)\). Thus \(M_S/\Delta^2\le C\lambda^3\) for \(L\sqrt\lambda\ge1\), in particular as a uniform large-torus bound at fixed \(g,\Delta,B\) with the stated cooling. This does not require a small **total** number of excitations. With \(B\) fixed and \(g\downarrow0\) the Boltzmann floor in (3) remains, so this cubic corollary cannot be claimed in that order of limits.

## 4. Sharpness, falsification and remaining obligation

For any one fixed nonaliasing torus, the constant Gauss vacuum at \(g=0\) is simple. The exact degree-four plaquette chars \(\chi_1(U_p)\) are normalized, mutually orthogonal (a link in their symmetric difference Haar-kills the cross term), and \(K\) has eigenvalue \(12\Delta\) on all of them. Hence the first-order ground-state correction is \(g(24\Delta)^{-1}\sum_p\chi_1(U_p)\). It is a graph-norm expansion at fixed volume by the resolvent and bounded perturbation, so
\[
 \langle K\rangle_{\mathrm{ground}}/(V\Delta)
                =\lambda^2/16+O_L(\lambda^3).
\]
Thus even a perfectly cooled compact system has a genuine order-\(\lambda^2\) **electric occupation** floor; this is not a spectral lower bound on \(M_S\). It rules out relying on a pure thermal population factor for the actual current. Conversely full Gibbs entropy may be extensive, as the same-support polymer sum explicitly permits. The weak-magnetic regime and integer electric grades do not rule out Maxwell, gapless tiny-frequency spectra or hidden neutral states in the required simultaneous continuum construction.

[Abanin et al., §3.2](https://arxiv.org/pdf/1509.05386#page=9) is precedent for kinetic-charge rotation methods; here only a finite exact first conjugation with bounded commutators on the unbounded rotor domain is used. [Langelage–Münster–Philipsen](https://arxiv.org/abs/0805.1163) gives the prior strong-coupling glueball-gas pressure setting; the direct positive graph bound above is for the precise Gauss kinetic reference used in (2). The first kinetic correction is ordinary compact perturbation theory and the new result is its **upper** use in an original-period, actual interacting positive source shell. No external referee or historical priority claim.

The bound worsens toward arbitrarily small \(\eta\) at fixed \(g\). Weak magnetic \(g/\Delta\ll1\) is not the physical logarithmic weak-coupling ray, and the exact calibrated stress multiplier has not been paid. The next decisive test is a genuine interacting connected bound at fixed physical period with no helpful cooling sequence, or a source-weighted mechanism that buys a positive power of the timelike distance to the cone, not merely the total magnetic ratio.

[Exact structural fixture](verify-wilson-timelike-current-population-2026-12-14.mjs): checks 48 shortest four-edge cycles across four nonaliasing cubes, 60 momentum grid boxes, 512 independent quaternion second-moment contractions for the character/current contact, and the exact vacuum coefficient (1/16). The auxiliary geometric majorants are arithmetic controls, not numerical thermodynamic estimates. The interacting Gibbs bound follows from the analytic domain, positivity and pressure arguments above.

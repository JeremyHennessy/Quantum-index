# Signed Wilson stress: an original-period resonance bound without a volume-small perturbation

December 13, 2026 UTC · Track A C/D1 · base 67378d90c4c697e78814cf7f1cba19992fef04d2 · research only.

**Result.** Exact local electric-period averaging gives an interacting **upper** bound on an intermediate, slow Bohr band of the complete signed Hamiltonian cell of compact SU(2) Wilson theory. It is uniform in spatial volume and the original Gibbs period above one in electric units. It keeps all common hot energies and all signs of the resonant magnetic dynamics; the magnetic perturbation need not be small in total operator norm. The gain is at **strong electric coupling**, below microscopic electric frequencies but above the second-order scale, with a small momentum-to-frequency ratio. Neither the arbitrarily soft band nor the isotropic weak-coupling physical limit is paid.

## 1. Exact original thermal setting and test

Use the ordered time-refinement limit of the actual Wilson transfer on each fixed nonaliasing spatial cubic torus (each side at least four). Take the round unit quaternion metric and the full physical Gauss-invariant Hilbert space. Set
\[
 D=\sum_e(-\Delta_e),\quad V=\sum_p v_p,\quad v_p=1-\operatorname{Re}U_p,\quad
 H=D+gV=2\kappa H_{\rm phys},\quad g=2\kappa\gamma .
\]
All spatial faces are present; \(g\ge0\). The spectrum of each positive electric Casimir is \(n(n+2)\), \(n=0,1,\ldots\), with no representation cutoff. With physical period \(B\) keep \(\mathcal B=B/(2\kappa)\), \(\rho=e^{-\mathcal B H}/\operatorname{Tr}_{\rm phys}e^{-\mathcal B H}\). This is the actual Gibbs law, not a product approximation. See [Kogut and Susskind, PRD 11 (1975), 395–408](https://doi.org/10.1103/PhysRevD.11.395) and [the native time-refinement identification](2026-12-12-wilson-electric-guard-light-front.md).

For a site profile \(f\), use the literal symmetric cell stencil: \(D_f=\sum_e \overline f_e(-\Delta_e)\) with the two-endpoint average, \(V_f=\sum_p\overline f_p v_p\) with the four-corner average, \(H_f=D_f+gV_f\), and \(S_f=D_f-gV_f\). Use \(f_k(x)=N^{-1/2}e^{ikx}\), \(N=|\Lambda|\), and \(d(k)=(\sum_j|1-e^{ik_j}|^2)^{1/2}\). For each momentum choose any measurable set \(I_k\) of actual differences \(\omega=E_m-E_n\), with \(\delta\le|\omega|\le\epsilon\) and \(d(k)/|\omega|\le r\) throughout, where \(0<\delta\le\epsilon\). In the oriented thermal norm define
\[
 {\mathcal W}_{I}(O)^2=\frac1N\sum_k\sum_{\omega\in I_k}
       \frac{\rho_n+\rho_m}{2}|(O_{f_k})_{mn}|^2 .
\]
This is the two-leg original-period weight, before any spatial or spectral limit. A one-sided oriented version follows by the same proof; no absolute energy cutoff is imposed. We prove
\[
 {\mathcal W}_{I}(V)\ \le C(\epsilon+g+gr+g^2/\delta), \qquad
 {\mathcal W}_{I}(S)\ \le Cg\big[\epsilon+g+g^2/\delta+(1+g+\sqrt q)r\big], \tag{1}
\]
where \(q=2\mathcal B^{-1}\log z(\mathcal B/2)+2g\), \(z(u)=\sum_{n\ge0}(n+1)^2e^{-u n(n+2)}\), and \(C\) is independent of the torus size, \(g,\mathcal B,I\). In particular \(q\) is uniformly bounded for \(\mathcal B\ge1, g\le1\). The average is over the full momentum grid, with empty windows contributing zero; it is **not** a pointwise bound on a selected normalized Fourier mode.

## 2. Preserve the full interacting signs

Let \(v_p(t)=e^{itD}v_p e^{-itD}\),
\[
 R_p=\frac1{2\pi}\int_0^{2\pi}v_p(t)\,dt,\qquad
 Y_p=\frac1{2\pi}\int_0^{2\pi} i(t-\pi)v_p(t)\,dt .
\]
Integrals are strong on the fixed graph. As the electric factors commute and only the four face links do not commute with \(v_p\), these are actual face-supported operators upstairs, commute with gauge transformations, and satisfy \(\|R_p\|\le2\), \(\|Y_p\|\le\pi\). The Casimir matrix elements give \([D,R_p]=0\), \(Y_p^\dagger=-Y_p\), and \([D,Y_p]=v_p-R_p\): the nonzero integer Fourier coefficient of \(i(t-\pi)\) at sign \(e^{imt}\) is \(1/m\). Entries with zero electric energy difference remain in \(R_p\) with their **original signs and multiplicities**. In particular this averaging does not make the [exact negative resonant cube cycle](2026-12-13-wilson-casimir-resonant-magnetic-sign.md) nonnegative. This elementary averaging is part of the general normal-form idea in [Abanin, De Roeck, Ho and Huveneers, CMP 354 (2017), 809–827, §3](https://arxiv.org/abs/1509.05386); we neither use a finite on-site Hilbert-space theorem for this compact space nor claim priority for the averaging.

Write \(R=\sum_pR_p\), \(Y=\sum_pY_p\), and \(R_f,Y_f\) with the literal face weights. On the smooth gauge-invariant core, with \(\mathcal L X=[H,X]\), put \(B_f=[Y,R_f]\), \(A_f=[R,R_f]\). Jacobi gives
\[
 [D,B_f]=[V-R,R_f],\qquad
 \mathcal L R_f=g A_f+g\mathcal L B_f-g^2[V,B_f],\qquad
 V_f=R_f+\mathcal L Y_f-g[V,Y_f].                         \tag{2}
\]
The canonical electric rotations preserve all fixed-graph Casimir Sobolev norms; smooth multiplication acts on them and each integral preserves their domains. Thus (2) holds on the smooth core, and hence in actual interacting eigenfunction matrix elements (elliptic regularity at each fixed graph). Only on the specified nonzero Bohr band may we divide by \(\omega\):
\[
 (V_f)_{mn}=(\omega Y_f+gB_f-g[V,Y_f])_{mn}
                 +\frac g\omega(A_f)_{mn}
                 -\frac{g^2}{\omega}([V,B_f])_{mn}.            \tag{3}
\]
The power \(g^2\) on the last term is an exact cancellation; replacing \([V-R,R_f]\) by its entrywise absolute size loses it. In particular no physical transfer energy has been identified with an electric label.

## 3. Spend the cancellation on full physical energy pairs

For any translation family \(C_x\) with norm at most \(c\), summing over the complete momentum grid before restricting the spectral windows gives
\[
 \frac1N\sum_k\left\|N^{-1/2}\sum_x e^{ikx}C_x\right\|_{\rho,2}^2
 =\frac1N\sum_x\tfrac12\operatorname{Tr}\rho(C_x^*C_x+C_xC_x^*)\le c^2 .
\]
Here \(\|X\|_{\rho,2}^2=\sum_{mn}(\rho_n+\rho_m)|X_{mn}|^2/2\); real weights or complex Fourier modes both obey this identity. It is finite also for the unbounded current terms below. Dropping entries only for these upper bounds costs no extra powers. Connected support is crucial: \(B_f,[V,Y_f],[V,B_f]\) are sums of translates of **finitely many** bounded operators on connected unions of at most three faces. Disjoint link supports commute before restricting to the Gauss space, and restriction preserves those zero commutators. The normalized coefficients on each translated shape are a bounded face trigonometric polynomial times \(f_k(x)\), so the associated norm constant is independent of \(N\). There is no use of \(\|gV\|\ll1\).

For \(A_f\), antisymmetry gives
\[
 A_f=\tfrac12\sum_{p,q}(\overline f_q-\overline f_p)[R_p,R_q].
\]
Every nonzero pair has overlapping support. The two four-corner Fourier weights differ by a finite sum of bounded lattice displacements, giving \(|\overline f_q-\overline f_p|\le C d(k)/\sqrt N\) and exactly zero at rest. More precisely for each translation family after factoring \(f_k(x)\) its multiplier is bounded by \(Cd(k)\). On the mask, dividing by \(\omega\) gives \(Cr\). Apply the preceding Plancherel identity termwise and the triangle inequality in (3) to prove the first inequality in (1).

For the complete signed cell, \(S_f=H_f-2gV_f\). The exact energy-current identity from [the opposite-edge calculation](2026-12-12-wilson-opposite-edge-thermal-current.md) here reads
\[
 [H,H_f]=g\sum_{p,e\in p}(\overline f_p-\overline f_e)[-\Delta_e,v_p].
\]
The finite face/edge difference again costs \(C d(k)\) after factoring the translating anchor. The commutator is first order with bounded coefficients, and is skew adjoint as a form on the smooth core. Its original thermal two-sided norm is at most \(C(1+\sqrt{\langle-\Delta_e\rangle_\rho})\) by the product rule and the actual gradient norm of each eigenfunction. To bound it, min–max gives \(Z_H(\mathcal B/2)\le z(\mathcal B/2)^{3N}\) as \(H\ge D\) and the unrestricted product supplies an upper. Jensen in the normalized Haar constant physical state gives \(Z_H(\mathcal B)\ge\exp(-\mathcal B g\,3N)\): the Haar mean of every single face real trace is zero. Convexity of \(\log Z_H\) implies \(\langle H\rangle_\rho\le 2(\log Z_H(\mathcal B/2)-\log Z_H(\mathcal B))/\mathcal B\); \(D\le H\), and cubic symmetry on equal-sided tori gives the bound \(q\) per edge. On noncubic periodic tori translation symmetry by orientation instead gives the bound \(3q\) per edge, absorbed in \(C\). This does not assume decay of a Gibbs covariance. Apply Plancherel to each current, divide only on the actual mask, and combine with the magnetic bound to prove the second inequality. At \(k=0\), the exact spectral reinforcement \(S=-2gV\) persists; the volume uniformity in (1) is for the stated average.

A supplementary individual real-profile version replaces the two occurrences of volume-normalized Plancherel by the triangle bound: for an individual profile, the unaveraged thermal norm on \(\delta\le|\omega|\le\epsilon\) is at most
\[
 C g\left[(\epsilon+g+g^2/\delta)\|f\|_{\ell^1}
          +(1+g+\sqrt q)\delta^{-1}\sum_j\|f(\cdot+\widehat j)-f\|_{\ell^1}\right].
\]
Indeed the telescoping difference of the anchor averages is a finite sum of translated first differences, and all other source coefficients have \(\ell^1\) norm at most a fixed multiple of \(\|f\|_1\). In particular the spatial **mean** \(f=1/N\) satisfies this bound without a momentum average; it must not be relabeled as the unitary zero mode \(f=1/\sqrt N\).

## 4. What the interacting inequality does and does not buy

For example choose \(\mathcal B\ge1,\ 0<g\le1,\ g/2\le|\omega|\le 2g\) and \(d(k)\le g|\omega|\). Then (1) bounds the magnetic **amplitude** by \(C g\) and the complete signed amplitude by \(C g^2\) (squared weights \(C g^2\) and \(C g^4\)). More generally the proof can pay masks below order \(g\) as long as \(g^2/\delta\) remains small. This is a whole interacting finite-regulator estimate, not an identification of one finite cube's bright states. No plateau, hot state, coherent Wilson configuration, exceptional field, negative face transition or competing transport route was omitted. No probability measure was replaced and there is no small-error-to-relative-error inference.

It is not a soft spectral threshold. Division by \(\omega\) leaves the central \(|\omega|\lesssim g^2\) gap in the estimate. A comparator at fixed \(D=\mathrm{diag}(0,0,1,2)\) with \(V\) coupling the two low levels respectively to the two high levels, unit amplitudes, and with a unit off-diagonal between the high levels, has a genuine eigenvalue difference \(g^2/2+O(g^3)\). Indeed its low Schur matrix is \(-g^2(\mathrm{diag}(1,2)+g\begin{psmallmatrix}0&1\\1&0\end{psmallmatrix}-EI)^{-1}\). It even has a nonzero **signed-source** line, not just a dark small difference. If a normalized eigenvector is \((x_j,y_j)\), its first two rows give \(y_j=(E_j/g)x_j\). For the two low distinct energies, orthogonality gives \(x_1^\mathsf{T}x_2=0\), since \(1+E_1E_2/g^2>0\). Writing \(W=\begin{psmallmatrix}0&1\\1&0\end{psmallmatrix}\) for the upper-energy block of \(V\), one obtains
\[
 V_{12}=\frac{E_1E_2}{g^2}x_1^\mathsf{T}W x_2
 =\tfrac12g^2(1+o(1)),\qquad S_{12}=-2gV_{12}=-g^3(1+o(1)),
\]
after choosing the two low components tending to the two standard positive unit vectors. The upper norm estimates and integer grading alone therefore do not exclude a soft positive **source** line. This example is not a Wilson lower bound or a sharpness claim for (1). Gapless logarithmic or other soft spectral weights may live inside the unpaid band; the estimate does not exclude a hidden line. Transverse Maxwell lacks this compact integer-period electric rotation in its noncompact oscillator formulation, but the estimate does not show an SU(2) threshold as a distinction from Maxwell. There is no reliance on a volume-small heat trace, so a large gapped extensive comparison does not silently satisfy an extra hypothesis.

In physical variables the difference is \(\omega_{\rm phys}=\omega/(2\kappa)\) and the signed cell given here is \(S_f/(2\kappa)\); the complete renormalized stress calibration still requires its separate identification. The usual weak-coupling scaling has \(g=2\kappa\gamma\) large, and the bound ceases to be small there. It also does not bound exterior mean covariance at fixed physical separation by a pointwise spatial estimate. Do not iterate this form simply to shrink the strong-electric central scale: the next primary test needs a genuine weak-coupling, source-specific estimate for its central magnetic response, or a nonperturbative signed resummation with usable constants there. The normalized inverse-5/2 stress moment, null exclusion, continuum construction and common dense mass threshold stay open.

The [exact arithmetic fixture](verify-wilson-electric-resonance-band.mjs) checks the cancellation independently on integer-graded signed matrices and tests complex Fourier weights, the original two-sided Parseval convention and the supplemental telescoping stencil. It also reconstructs the soft comparator's signed transition in two independent ways. These checks complement the above compact-space proof; they are not external peer review or certification of an isotropic estimate.

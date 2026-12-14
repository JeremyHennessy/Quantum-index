# The actual Gauss-projected hot Wilson clock has a classical dynamical limit

2026-12-14 UTC · Track A C/D1 · base 616f8926e8585b60e3a749b7d2694fa4b421e3e5. Actual time-continuum-first compact SU(2) Wilson theory, fixed finite connected cubic spatial lattice, full Gauss law. This is a hot, ordered limit of the unchanged Hamiltonian source; not a fixed-coupling infrared upper or a four-dimensional continuum statement.

**Result.** At fixed original period and fixed strictly positive dimensionless magnetic strength, the **entire rescaled Bohr measure of the literal signed cell** converges weakly to the autocorrelation spectrum of the classical, zero-Gauss-charge Hamiltonian flow with its actual reduced Gibbs measure. This identifies finite-time evolution on the scale \(B/\sqrt{\beta}\); it goes beyond an equal-time quotient or two Taylor coefficients. For the full rest cell, an annulus with **both frequency edges** at constant multiples of \(\sqrt{\beta}/B\) carries a strictly positive limiting lower weight at each fixed spatial graph, for any fixed positive magnetic strength. That classical convergence is fixed-graph. Separately, the original finite-regulator Gibbs pressure curvature gives a **volume-uniform two-sided annulus lower** on at least half of every tested small-magnetic coupling interval, with the good subset allowed to vary with the regulator. Neither result gives an upper on arbitrarily soft modes at fixed regulator or on the physical inverse moment.

## 1. Exact native quantities

Let \(M=SU(2)^E\) with its product round metric, \(G=SU(2)^N/\{\text{simultaneous centers}\}\) acting by the actual vertex gauge transformations. Set \(N=|\Lambda|\), \(E=3N\) on the nonaliasing cubic tori with \(4\mid L\), \(L\ge8\), to use the proven hot electric heat bound. At fixed original period \(B>0\), put \(h=\sqrt{B\Delta}\), \(z=Bg>0\) fixed, and write the original dimensionless Hamiltonian
\[
 A_h=B H=h^2 K+zW,\qquad K=\sum_e C_e,\quad
 W=\sum_p W_p,\quad W_p=1-\tfrac12\operatorname{tr}U_p.
\]
The Casimirs are the round \(-\Delta_e\). Shifting the action by a common scalar would not affect the discussion; here use \(W\ge0\). Use the [same literal signed source and positive window](2026-12-14-wilson-hot-positive-stress-band.md), for real fixed spatial coefficients \(f\):
\[
 S_h=h^2\sum_e a_e^f C_e-z\sum_p b_p^f W_p.
\]
The coefficients are the two-endpoint and four-corner averages of \(f\). In particular at rest \(f\equiv N^{-1/2}\) this is \(N^{-1/2}(A_h-2zW)\), including the entire native kinetic term. Let \(\Pi\) be the trivial-isotype projector, \(Z_h=\operatorname{Tr}_{\rm G}e^{-A_h}\) and \(F_h=S_h-\omega_h(S_h)I\). Define \(\epsilon_i=BE_i\), \(\rho_i=e^{-\epsilon_i}/Z_h\). The finite nonnegative measure at the original endpoint is
\[
 \mu_h=\sum_{m,n}\rho_n |(F_h)_{mn}|^2
               \delta_{(\epsilon_m-\epsilon_n)/h}.
\]
All physical energies are present; this includes the whole equal-energy block, not just diagonals. Its characteristic function is \(\omega_h(F_h\tau^h_t(F_h))\), where \(\tau^h_t=e^{it A_h/h}(\cdot)e^{-it A_h/h}\); \(t\) corresponds to physical real time \(Bt/h\). No shorter thermal period is substituted. The midpoint weight adds \(e^{-hu/2}\) at rescaled frequency \(u\), and converges to the same weight uniformly on compact \(u\)-intervals.

## 2. Classical dynamics is the actual zero-charge reduction

On the full cotangent bundle let \(a(U,p)=\sum_e|p_e|^2+zW(U)\) and \(s_f(U,p)=\sum_e a_e^f|p_e|^2-z\sum_p b_p^f W_p(U)\). The moment map is the cotangent lift \(J(U,p)=D_U^*p\), where \(D_U\) is the derivative of the ordinary vertex gauge orbit map; after left trivialization one choice of edge coordinates gives \((D_U v)_e=v_x-\operatorname{Ad}_{U_e}v_y\). Gauge conservation preserves \(J=0\). A spanning tree contracts the stabilizer to the simultaneous centralizer of all based non-tree holonomies. Two noncommuting independent holonomies occur in a dense open subset, implying a trivial principal stabilizer for the effective quotient \(G\). Hence \(\kappa=3N\) and the regular reduced configuration dimension is \(d=3(E-N)>0\). No all-configurations free action is assumed.

The principal symplectic stratum of \(J^{-1}(0)/G\) carries the induced Hamiltonian flow \(\Phi^t\) and Liouville measure \(d\lambda\). Off a null set this measure is the canonical cotangent measure over the regular configuration quotient. One may formulate flow on the principal phase orbit-type stratum instead of discarding trajectories if a coordinate chart on regular configurations becomes singular; upstairs the invariant smooth flow is complete on compact energy shells and preserves phase stabilizers. Use
\[
 d\pi_{\mathrm{cl}}=\mathcal Z^{-1} e^{-a}\,d\lambda,\qquad
 F_{\mathrm{cl}}=s_f-\int s_f\,d\pi_{\mathrm{cl}}.
\]
In horizontal \(p\) coordinates this is the Gaussian \(e^{-|p|^2}\) on \(\ker D_U^*\), conditional on the quotient position. The position law is \(e^{-zW}\) times quotient Riemannian volume. Equivalently on principal link configurations, written with ordinary Haar and probability integration over the orbits, its density is proportional to \(e^{-zW}(\det D_U^*D_U)^{-1/2}\). Indeed principal orbit volume is a common group-volume constant times the square root of the gauge tangent Gram determinant, and the submersion disintegrates product volume into quotient volume times orbit volume. This is the same genuine determinant mechanism present in the [fixed-torus interacting radial chart](2026-12-14-wilson-periodic-center-neutral.md), not independent face fields nor a pinned exterior. It is a **position** statement only: \(\Phi^t\), not a static radial resampling, determines the clock.

The equivariant trace theorem used below explicitly integrates the regular zero-momentum quotient, with singular orbits handled by its proof. One may not insert an independent Haar projection of the mark, assume a global flat gauge, or infer an exact spectral identity from a classical orbit space.

## 3. Pass to the long original-time correlation with all thermal legs controlled

First, for each fixed \(c>0\), \(\operatorname{Tr}_{\rm G} e^{-cA_h}\asymp_{\Lambda,c,z} h^{-d}\) as \(h\downarrow0\). The two-sided size bound follows by min–max against \(h^2K\) with bounded potential, and the [actual electric Gauss heat-trace estimate](2026-12-14-wilson-hot-positive-stress-band.md#2-an-original-temperature-electric-moment-uniform-in-the-spatial-volume) on this fixed graph (equivariant heat asymptotics with a tail argument give the same size). Thus normalized thermal polynomial energy moments of every fixed degree are bounded; the normalized hot input tail with any fixed polynomial times \(1_{\{\epsilon>M\}}\) is \(O_{\Lambda,z,p}(e^{-M/4})\). This is an original-denominator comparison, not a claim that the whole heat trace is volume independent.

**Both source legs.** On actual unit eigenvectors,
\[
 \|S_h\psi_n\|\le C(1+\epsilon_n),\qquad
 \|A_h S_h\psi_n\|\le C(1+\epsilon_n)^2.
\]
The first bound holds because the \(C_e\) commute and are nonnegative: the weighted kinetic row is dominated in norm by a constant times \(h^2K\), and the remaining finite-volume operator is bounded. For the second, write \(A_hS_h=S_h A_h+[A_h,S_h]\) on the smooth eigenvectors. The kinetic–kinetic and multiplication–multiplication commutators vanish; each mixed term is a bounded smooth scalar times \(h^2\) plus a bounded smooth vector field times \(h^2\nabla_e\). Since \(h^2\langle K\rangle_{\psi_n}\le\epsilon_n\), its column norm is at most \(C h(1+\sqrt{\epsilon_n})\), uniformly on the fixed graph. This is separate control of high **output** energy and cannot be replaced by an input restriction alone.

For a smooth \(0\le q_M\le1\) equal to one on \([0,M]\) and zero above \(2M\), take \(S_h^M=q_M(A_h) S_h q_M(A_h)\). Split \(S_h-S_h^M=(1-q_M)S_h+q_M S_h(1-q_M)\). The output term is paid by \(M^{-1}\|A_h S_h \rho_h^{1/2}\|_2\), the input term by the actual Gibbs tail from the first column estimate. Thus \(\|(S_h-S_h^M)\rho_h^{1/2}\|_2\le C(M^{-1}+e^{-M/8})\), and the adjoint obeys the same estimate. The original thermal means and two-time correlation error obey the same order uniformly in real \(t\) by Cauchy–Schwarz and thermal invariance, with uniform uncapped second moments. This auxiliary localization disappears from the result.

**Finite classical time, not finite microscopic time.** For fixed \(M\), semiclassical functional calculus gives \(S_h^M\) principal symbol \(q_M(a)^2s_f\), supported on compact energies. On the full compact link manifold the ordinary fixed-time Egorov argument gives its evolved symbol \((q_M(a)^2s_f)\circ\Phi^t\) with \(O_{M,T}(h)\) operator-norm control for \(|t|\le T\). Here one can quantize the classically transported compact symbol, differentiate it using \((i/h)[A_h,\operatorname{Op}_h(b)]\) with the Poisson principal symbol and a bounded \(O(h)\) remainder, and integrate the error in the exact unitary dynamics. The compact band is preserved by energy flow; quantizations may be averaged over \(G\). This is ordinary compact-time Egorov (see [Galkowski–Zworski, introductory compact-manifold exposition](https://www.homepages.ucl.ac.uk/~ucahalk/ma2sj.pdf)), used **upstairs** before reducing; it does not assume a globally smooth free gauge quotient.

Use [Küster–Ramacher, Theorem 3.1 and Remark 3.2](https://arxiv.org/pdf/1508.03540#page=14) for the single trivial character and fixed smooth compact energy trace test. This theorem applies to the invariant Schrödinger operator on the closed link manifold with effective compact group just identified. Its leading measure is the zero-charge regular quotient; all orbit singularities are part of the stated theorem. For the trace insert \(e^{-a}\) via a compact fixed smooth energy approximation, remove that extra cutoff with the trace-size/tail bound above, and take the ratio to the corresponding unmarked trace. The numerator involves either the mean mark or the product with the evolved compact mark. Any Egorov norm error is bounded after trace normalization by the same operator norm. The classical cutoff can then be removed in \(L^2(\pi_{\mathrm{cl}})\) by Gaussian momentum tails and invariance of the same flow. First \(h\downarrow0\) at a fixed spatial regulator and fixed cutoffs; then remove cutoffs. There is no exchange with the spatial thermodynamic or continuum limit.

Consequently, uniformly for \(t\) in compact intervals,
\[
 \omega_h(F_h\tau^h_t(F_h))
 \longrightarrow C_{\mathrm{cl}}(t)
  :=\int F_{\mathrm{cl}}\,(F_{\mathrm{cl}}\circ\Phi^t)\,d\pi_{\mathrm{cl}}.
\]
The right side is continuous and positive definite (unitary Koopman flow on the true invariant probability). Finite-measure continuity for characteristic functions, including convergence of masses at \(t=0\), gives weak convergence \(\mu_h\Rightarrow\mu_{\mathrm{cl}}\), the spectral measure of the classical autocorrelation. On compact subsets strictly away from zero it also gives the midpoint conclusion. This is not convergence of the size of the quantum zero atom: arbitrarily small positive quantum lines may collapse there.

## 4. Both annulus edges for the actual complete rest mark

Set \(f=N^{-1/2}\). Then \(s_f=N^{-1/2}(a-2zW)\), so the classical derivative of its centered version has magnitude \(4z|\langle p,\nabla W\rangle|/\sqrt N\). Gauge invariance makes \(\nabla W\) horizontal; it is nonzero on an open subset of regular configurations. To see nonconstancy on the true torus, vary one link with all other links identity: all four incident traces respond, so \(W\) changes. The nonzero-gradient open set intersects the dense free locus. The resulting Liouville/Gibbs measure of the horizontal derivative's nonzero set is positive. Conditional Gaussian covariance is \(1/2\) times the horizontal metric, which gives the explicit **nonzero** second moment of the classical measure:
\[
 M_2=\int u^2\,\mu_{\mathrm{cl}}(du)
      =\frac{8z^2}{N}\int|\nabla W|^2\,d\pi_{\mathrm{cl}} > 0 .
\]
The fourth moment \(M_4\) is the squared norm of the second classical time derivative and is finite: on the compact link manifold that derivative has polynomial growth in \(p\), and the reduced horizontal distribution is Gaussian. These moment identities follow by differentiating the strongly continuous Koopman flow on the indicated smooth polynomial observables, justified by Gaussian integrability over the energy-conserving flow. The even real classical autocorrelation gives an even spectral measure. With \(M_0=\|F_{\mathrm{cl}}\|_2^2>0\), choose \(a_*= \sqrt{M_2/(4M_0)}\), \(b_*=\sqrt{4 M_4/M_2}\). The portions of the second moment below \(a_*\) and above \(b_*\) are each at most \(M_2/4\). Therefore
\[
 \mu_{\mathrm{cl}}((a_*,b_*))
 \ge M_2/(4 b_*^2)>0,\qquad
 \liminf_{h\downarrow0}\mu_h((a_*,b_*))\ge M_2/(4 b_*^2).
\]
The endpoints in physical frequencies are \(a_*\sqrt{B\Delta}/B,\ b_*\sqrt{B\Delta}/B\), with no zero atom in this test. The same lower holds in midpoint squared units after the asymptotically unit factor on this annulus. To express the result in unscaled Hamiltonian source units divide by \(B^2\). Unlike the [previous hot positive-window estimate](2026-12-14-wilson-hot-positive-stress-band.md), no volume uniformity or small-\(z\) assertion is used here; the lower edge comes from an actual limiting temporal law on the fixed graph.

A related exact check is that \(T=|p|^2\) under \(\pi_{\mathrm{cl}}\) has Gamma\((d/2,1)\) law, independent of the quotient position by the horizontal Gaussian. Thus the centered rest source's covariance with the conserved \(a=T+zW\) is \((d/2-z^2\operatorname{Var}_{\rm cl} W)/\sqrt N\). When nonzero it contributes to the classical zero atom, without reducing the demonstrated positive annulus. No classical ergodicity, equality of zero atoms, or plateau subtraction theorem is presumed.

## 5. A volume-uniform annulus by paying the lower edge with pressure curvature

This separate finite-regulator argument does **not** exchange limits in the clock theorem. Use the compatible periodic tori and small magnetic strength range \(0<z\le z_*\) of the [actual hot first and third moment bounds](2026-12-14-wilson-hot-positive-stress-band.md#4-third-moment-and-the-actual-conserved-density-cancellation). On the original positive endpoint spectrum of the normalized complete rest cell, in the **unscaled** dimensionless frequency \(w=B\omega>0\), they give
\[
 R_1=\int w(1-e^{-w})\,\mu_z^+(dw)\ge c_1 h^2 z^2,\qquad
 R_3=\int w^3(1-e^{-w})\,\mu_z^+(dw)\le C_3 h^4 z^2 .
\]
Their constants are volume-uniform for small \(h\). The missing lower edge for a coherent spatial packet cannot be paid by the single-plaquette operator norm. At rest it can be paid by the actual magnetic susceptibility at the *same* quantum regulator, with a coupling average rather than a pointwise assumption.

Let \(p_{h,\Lambda}(z)=N^{-1}\log\operatorname{Tr}_{\rm G}e^{-A_h(z)}\). Duhamel differentiation of the original Gibbs trace gives
\[
 -p'(z)=N^{-1}\omega_z(W)\in[0,6],\qquad
 p''(z)=N^{-1}\int_0^1\operatorname{Tr}_{\rm G}
       (\rho_z^{1-v}\widetilde W\rho_z^v\widetilde W)\,dv\ge0 .
\]
Here \(\widetilde W=W-\omega_z(W)I\), and \(6=2\) times the three plaquettes per site. This holds on the full trace because the potential at fixed volume is a bounded perturbation and the unperturbed trace converges. In a Lehmann pair the two orientations yield \(2\rho_n(1-e^{-w})/w\) when \(E_m>E_n\). The zero-energy block contributes a **nonnegative** additional term, not something set to zero. Since the exact rest entry at nonzero frequency is \(-2z W_{mn}/\sqrt N\), one obtains
\[
 \int \frac{1-e^{-w}}{w}\,\mu_z^+(dw)\le 2 z^2 p''(z) .
\]
Hence \(R_1\) below \(a h\) is at most \(2 a^2 h^2z^2 p''(z)\), while \(R_1\) above \(b h\) is at most \(C_3 h^2 z^2/b^2\). These are statements about the original strict-positive Bohr measure, not the zero Matsubara sector or a change of thermal period.

For any compact interval \(I=[z_1,z_2]\subset(0,z_*]\), \(\int_I p''(z)\,dz\le6\), independently of \(h,\Lambda\). Thus its good set \(G_{h,\Lambda}=\{p''(z)\le12/|I|\}\) has length at least \(|I|/2\). Set \(C_I=12/|I|\) and choose fixed \(a>0,b>a\) with \(2a^2C_I\le c_1/4\) and \(C_3/b^2\le c_1/4\). At every \(z\in G_{h,\Lambda}\),
\[
 \mu_z^+([ah,bh])\ge \frac{c_1}{2b^2} z^2,
\]
because \(w(1-e^{-w})\le b^2 h^2\) on this retained annulus. The balanced measure has the same lower times \(e^{-bh/2}\). Equivalently \( \int_I z^{-2}\mu_z^+([ah,bh])\,dz\ge c_1 |I|/(4b^2)\) at every qualified finite \(h,\Lambda\). Unlike the [prior coupling-averaged inverse first moment](2026-12-13-wilson-coupling-averaged-first-bohr.md), the price is a **volume-uniform intensive pressure slope**, not a thermal level-rank expectation, and the result is a lower annulus, not an inverse moment. The good set may move with \(h,\Lambda\); this gives neither a fixed \(z\) guarantee uniform along an arbitrary sequence nor a statement on any specific physical ray. Such a pointwise extension would require actual control of susceptibility or a different source mechanism.

## 6. Cross-checks, falsifiers and next obligation

The [independent one-square clock checks](verify-wilson-hot-gauss-dynamics-2026-12-14.mjs) use the exact reducing conjugacy-invariant square sector with kinetic eigenvalues \(4j(j+2)\) and actual fundamental matrix shifts \(1/2\). At \(z=0\) a **magnetic multiplication probe**, not the conserved full signed rest source, has classical correlation \(\tfrac12 e^{-4t^2}\) and second spectral moment 4. Five \(h\) values replay it, with finest four-time real-part error below .013 and second moment 4.05243. At \(z=.4\) the same square has the actual pendulum flow for the comparison, not free evolution: five finite Jacobi/thermal replays against two independently resolved numerical classical grids and time steps lower the four-time error from .202 to .023; the label-boundary extension changes values by less than \(10^{-10}\), and the finite Jacobi residual is below \(10^{-8}\). These are clock/normalization controls, not a computation of a large cubic lattice flow or proof of the analytic estimates. An independent avoided-crossing fixture checked 96 exact pressure-curvature decompositions into diagonal and Bohr parts, both moment-cut bounds, and nine integrated slope controls; it supports the divided-difference normalization, not the Wilson force inequalities used as premises.

The trace formula and Egorov calculus are established mathematics, not claimed original here. The new scope is their exact application to the complete thermal Wilson source and the annular deduction; no novelty or external-review claim. A classical Hamiltonian limiting spectrum is not a gap: it may pile up at \(u=0\), and semiclassical weak convergence does not control shells shrinking with \(h\). The free rotor, Maxwell, soft spectral tails and the fixed pressure soft ladder remain valid countercontrols. The fixed spatial graph and the changing electric parameter preclude transplanting the result to fixed interacting infrared scale, arbitrary refinement, or the inverse-\(5/2\) scalar moment. **Next decisive obligation:** a quantitative estimate on the long-time part of the actual interacting neutral dynamics that remains valid under the necessary spatial and spectral limits; neither extrapolate these bounded-time clocks nor assert that the reduced classical flow mixes.

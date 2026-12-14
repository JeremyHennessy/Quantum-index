# Ambient control of the actual Wilson magnetic middle and its soft-band replacement error

December 14, 2026 UTC · Track A C/D1 · base dd43841f5af9c4e6da2b1b99180cff7806f14972. Genuine ordered compact SU(2) Wilson Hamiltonian, unchanged original Gibbs period. A fixed-coupling spatial input in the declared weak magnetic, not physical weak-electric, regime. No physical infrared or mass-gap conclusion.

**Result.** A smooth *two-leg* middle window of the actual signed cell's magnetic pressure has summable **ambient** spatial covariance, including the exterior-mean contribution, when the resummed electric Gibbs background is contractive. Its replacement error on the actual \(0<\omega\le h\) band is bounded at **every** normalized momentum, not merely in the momentum average, by \(C[g^2/R+g\min(1,(h/R)^2)]\) in unsquared source units. All common thermal energies, the original Gibbs denominator, and the separate nonzero-momentum energy density are retained. The approximation leaves a real middle signal. An explicit fixed, translation-invariant, gapped-vacuum product control satisfies the same center-pressure identities and has zero ambient offsite covariance, yet its smooth-middle positive thermal spectral measure has no power upper at zero. Thus even the paid spatial estimate does not close D1.

## 1. Original Hamiltonian and genuinely bilateral filter

Use \(H=\Delta\sum_e C_e+g\sum_p(1-w_p)\) on the full Gauss sector of the nonaliasing cubic spatial tori, \(g,\Delta>0\), \(w_p=\operatorname{tr}_2 U_p/2\). The original state is \(\omega_B(A)=\operatorname{Tr}_{\rm G}(e^{-BH}A)/Z_B\). Let \(\beta=B\Delta\), \(z=Bg\), and assume the [full resummed electric-background criterion](2026-12-14-wilson-electric-background-dobrushin.md): its exact \(u(\beta)\le1/8\) (in particular \(\beta\ge6/5\) suffices), and \(0<z\le z_0\) for the small constant in that criterion. Fix \(R\ge g\), in original energy units.

The [pressure identity](2026-12-14-wilson-center-pressure-legs.md#1-actual-center-action-gives-the-unchanged-signed-magnetic-source) is \(D_e=J_eHJ_e-H=2g\sum_{p\ni e} w_p\), \(J_e^2=I\), \([H,J_e]=-D_e J_e=J_eD_e\), with \(\|D_e\|\le8g\). Write \(J_\pm(t)=\tau_{\pm t/2}(J_e)\), \(D_\pm(t)=\tau_{\pm t/2}(D_e)\), \(\tau_t=\operatorname{Ad}(e^{itH})\). In the following, \(e\) is fixed unless written out. Define \(A(t)=J_+(t)J_-(t)\), and the normalized triangular kernel \(k_R(t)=R(1-R|t|)_+\) with characteristic function \(\eta_R(s)=\operatorname{sinc}^2(s/(2R))\). Then set
\[
 M_R=\int k_R(t)\,i A'(t)\,dt .
\]
The derivative exists strongly on the entire Hilbert space: the kinetic term commutes with \(J_e\), the commutator with the magnetic potential is bounded, and the Duhamel identity for \(J_e\) gives a strong integral with uniform bounds. This uses neither norm continuity of the rotation of arbitrary magnetic multiplication nor a bounded-site kinetic replacement. The even kernel makes \(M_R\) Hermitian because \(A(t)^*=A(-t)\).

With \(E_m,E_n\) the actual external energies, \(r_{j;mn}=E_j-(E_m+E_n)/2\), the exact entry is
\[
 (M_R)_{mn}=\sum_j r_{j;mn}\eta_R(r_{j;mn}) (J_e)_{mj}(J_e)_{jn}.
\]
Each leg enters the same midpoint test. This is not a product of independently band-limited factors and it is not a hard deletion: \(\eta_R\) is positive near zero and decays algebraically. At every finite regulator the matrix formula follows on energy eigenvectors; the vector \(J_e\psi_n\) belongs to \(D(H)\), which justifies the two-leg series by Cauchy–Schwarz.

## 2. Pay the nonlinear remainder at its own spatial scale

The product rule, the oddness of \(D_e\) under \(J_e\), and \(J_\pm^2=I\) give, exactly,
\[
 iA'(t)=\tfrac12(D_+ A+A D_-)
        =\tfrac12(D_++D_-)
         +\tfrac12\{D_+(A-I)+(A-I)D_-\}.
\]
Here the braces merely group the displayed sum. Let \(L_R(D_e)\) be the integral of the first term and \(N_{e,R}=M_{e,R}-L_R(D_e)\) the integral of the second. Its norm is genuinely quadratic, because
\[
 A-I=J_+(J_--J_+),\qquad
 J_--J_+=-i\int_{-t/2}^{t/2}\tau_v([H,J_e])\,dv .
\]
Thus \(\|A-I\|\le |t|\,\|D_e\|\), \(\|M_{e,R}\|\le\|D_e\|\), and
\[
 \|N_{e,R}\|\le \|D_e\|^2 \int |t| k_R(t)dt
              =\|D_e\|^2/(3R).
\]
This bound is for an exact nonlinear term with no estimate on the common external energy and no operation on the Gibbs denominator.

To retain the quadratic scale after spatial localization, truncate **the real-time dynamics only**, on an edge ball of graph radius \(r\ge r_0\) containing the whole support of \(D_e\). Keep all on-link Casimirs in that ball and only plaquette interactions contained in it; the original \(J_e,D_e\) and \([H,J_e]\) inside it are unchanged. All terms commute with the full gauge group before restriction to the physical sector. By the bounded-interaction Lieb–Robinson estimate with unbounded on-link terms (interaction-picture Theorem 3.1 and truncated-dynamics comparison (83) of [Nachtergaele–Sims](https://arxiv.org/pdf/1410.8174#page=8)), in our bounded-degree geometry
\[
 \|\tau_t(C)-\tau_t^{(r)}(C)\|
 \le c\,\|C\|e^{c g|t|-\mu r}
\]
for the fixed-stencil \(C=J_e,D_e,[H,J_e]\); the exponential absorbs the boundary count and there is no \(\Delta\) in the velocity. The electric terms act independently on the link tensor factors in the interaction picture, and the bounded plaquette interaction norm is \(O(g)\). The estimates are first upstairs and restrict to the physical sector.

For the nonlinear remainder use the displayed integrated difference of the two \(J\)'s, not separate norm estimates on both \(J\)'s. The replacement error on \(A-I\) is \(C|t|g e^{c g|t|-\mu r}\): it is a difference in \(J_+\) times an \(O(g|t|)\) difference of centers, plus a unitary times the Liouvillian integral difference. Integrating the product with \(D_\pm\), and using \(R\ge g\), gives
\[
 \begin{split}
 \|M_{e,R}-M_{e,R}^{(r)}\|&\le Cg e^{-\mu r},\\
 \|N_{e,R}-N_{e,R}^{(r)}\|&\le C(g^2/R)e^{-\mu r}.
 \end{split}
\]
Moreover the truncated operator norms obey the same \(O(g)\) and \(O(g^2/R)\) scales. These are estimates on the original operators and bona fide bounded local approximants, not on spectral projectors purported to be local.

## 3. Use actual interacting Gibbs clustering, not conditional cancellation alone

The [resummed criterion](2026-12-14-wilson-electric-background-dobrushin.md#3-a-stable-vertex-comparison-pays-the-ambient-covariance) uses both the linked fixed-gauge mark derivative and the covariance of the two gauge-dependent means. The support-size consequence of that proof needed here is the following conservative estimate for disjoint bounded gauge-invariant link marks \(F_X,G_Y\) in the original state:
\[
 |\omega_B(F_XG_Y)-\omega_B(F_X)\omega_B(G_Y)|
 \le C \|F_X\|\|G_Y\|
      \exp(C(|X|+|Y|)-c\,d(X,Y)).
\]
To track the support cost, use the two fixed-gauge sources \(I+a F_X,I+b G_Y\), treating each as one marked atom. For a fixed gauge-angle configuration the ordinary polymer constants have the same exponential slack in atom count as in the resummed proof. Dividing only the actual electric factors charges at most \(((1+u)/(1-u))^{|X|}\) for links of the first mark and similarly for the second, in addition to the same per-ordinary-atom costs. With a marked atom removed, the ordinary components of any connected marked polymer must each touch the mark vertex support (or the union of the two supports if both marks are removed). The pinned exponential activity sum at any one vertex is bounded. The product summation for those components therefore costs at most \(\exp(C_1(|X|+|Y|))\), by summing attachment vertices on the mark footprints. Swelling the marked activity weights by another fixed exponential in their support sizes preserves an ordinary exponential slack; choose the actual source radii \(|a|\le\|F_X\|^{-1} c_1 e^{-C_2|X|}\), and analogously for \(b\). The pinned sums of all polymers with a given mark are then bounded by a small constant with their exponential ordinary-cluster costs still included. This is the marked KP bookkeeping of [Ueltschi's cluster/correlation expansion](https://arxiv.org/pdf/math-ph/0304003), with linear support charges retained rather than calling the fixed-support constant uniform. Connected mixed terms bridge \(d(X,Y)\) using ordinary atoms, so a smaller portion of the same exponential slack gives the spatial debit. The single derivatives' site oscillation norms with weight \(e^{c d(x,X)}\) carry at most an additional \(|X|+O(N)\) for \(N\) ordinary atoms; absorb it into the same exponential bounds. Cauchy at the two controlled radii gives the displayed support factors. Applying the actual gauge-background weighted Dobrushin resolvent to the two single derivatives completes the exterior covariance with the same distance cost. The final covariance is that of the full Gauss Gibbs state; no phase mean is discarded. For overlapping marks use the elementary bounded-operator estimate.

Now localize the two bounded pressures in balls of radius \(\lfloor\epsilon d^{1/3}\rfloor\), with \(\epsilon\) sufficiently small and \(d\) the link or cell-center separation in lattice units. Their discrete link volumes are \(O((r+1)^3)\). Localized covariance costs \(C e^{-c d/2}\) in units of the two corresponding amplitudes for large \(d\); replacing each local approximant by the exact operator costs \(C e^{-\mu r}\) in the **same units**. Thus for \(U,V\) any of \(D_e,M_{e,R},N_{e,R}\) at separated translated links,
\[
 |\operatorname{Cov}_B(U_e,V_f)|
 \le C A_U A_V e^{-c d(e,f)^{1/3}},
 \qquad (A_D,A_M,A_N)=(g,g,g^2/R).
\]
This is uniform in volume and \(R\ge g\) in the declared Gibbs regime. It is an ambient bound on the interacting smooth **middle itself**, not just on discarded far paths. At most a fixed number of incident links form each site cell, so the same bound holds for the three corresponding site densities. Indices here name links, not a spatial source profile.

## 4. Same-period error at any momentum, and the remaining term

Use the actual endpoint/corner assignment of the signed cell. For complex spatial \(f\), write
\[
 S_f=Q_f-2g\sum_p b_p^f I+D_f,\qquad
 D_f=\tfrac18\sum_x f_x\sum_{e\ni x}D_e ,
\]
and \(S_{R,f}\) with only \(D_f\) replaced by \(M_{R,f}\) using the same coefficients. Neither the nonzero-momentum energy part \(Q_f\) nor any electric state has been removed. At strictly positive frequency the scalar drops. Write \(\|X\|_{+,h,B}^2=\sum_{0<E_m-E_n\le h}(e^{-BE_n}/Z_B)|X_{mn}|^2\). This seminorm is bounded by original equal-time centered variance; centering changes no positive matrix elements. At any \(f\), the summable covariance envelope and the Schur bound on its spatial matrix give \(\|N_{R,f}\|_{+,h,B}\le C(g^2/R)\|f\|_{\ell^2}\) and \(\|D_f\|_{+,h,B}\le C g\|f\|_{\ell^2}\). The exact ordinary multiplier in \(L_R\) is \(\eta_R(\omega/2)\); hence
\[
 \|S_f-S_{R,f}\|_{+,h,B}
 \le C\|f\|_{\ell^2}
       \left(\frac{g^2}{R}+g\min\{1,(h/R)^2\}\right).
\]
The exact same estimate bounds the midpoint seminorm, since \(e^{-B\omega/2}\le1\) on this window. There is no \(1/N\) momentum average, no input-frequency cutoff, and no supposition of noncoherent momenta. This is the benefit of paying the ambient term instead of merely bounding each spatial column or conditioning it away. A physical multiplier on the original observable multiplies the right side, and all exponents are in lattice distance and regulator energy units. This regime may support strong-electric fixed-physical-separation examples with polynomial calibration, but it is not an established estimate along the prescribed weak-electric four-dimensional ray. Also this estimate gives no small power of \(h\) for \(M_{R,f}\) itself; at fixed \(R\) the pressure error has a nonzero upper floor, and increasing \(R\) includes more intermediate dynamics.

## 5. Fixed homogeneous countertest to using the new spatial bound as a spectral rate

At every site take the same on-site Hilbert space with one vacuum at energy zero and, for each integer \(j\ge1\), a three-dimensional block of energies \(j,j+1,j+1+\epsilon_j\), where \(\epsilon_j=e^{-j^2}\). The lattice Hamiltonian is a sum of these independent identical one-site Hamiltonians. At any \(B>0\) the single-site heat trace converges, the vacuum gap is one, and connected pressure covariances at distinct sites vanish identically. On the vacuum let \(J=1\); on each block let \(J=I-2vv^*\), \(v=(1,1,1)/\sqrt3\). It is a local involution and the pressure \(D=JHJ-H\) is uniformly bounded since the common \(j\) cancels. If a commuting kinetic split is desired, \((H+JHJ)/2\) is nonnegative and commutes with \(J\); the remaining odd part is bounded. Adding/subtracting a common local constant can make that remaining part nonnegative while retaining the same contrast at positive frequency. This is a comparator, not the compact Wilson Hamiltonian.

For the upper transition within each block, the two small opposite intermediate terms cancel exactly because the midpoint filter is even. The single lower intermediate gives
\[
 |(M_R)_{j,2;\,j,1}|=\tfrac49(1+\epsilon_j/2)\,
                       \eta_R(1+\epsilon_j/2).
\]
This is bounded below by a common positive constant at \(R\ge2\), independent of \(j\). Each such strict-positive line at \(\omega=\epsilon_j\) therefore carries weight at least \(c\,e^{-B(j+1)}/Z_{\rm site}\). Distinct site flips from one product input yield orthogonal outputs even if their energies agree; the same lower holds at every normalized spatial Fourier mode, with no volume factor. A midpoint weight only adds \(e^{-B\epsilon_j/2}\). Since \(\epsilon_j\) shrinks faster than exponentially in \(j\), no fixed positive power of \(h\) bounds this spectral mass at \(h=\epsilon_j\), and every positive inverse-power moment diverges. This is one fixed homogeneous model, not a sequence with a tuned Hamiltonian at each tested frequency. It differs from the [phase-mixture/soft comparator](2026-12-12-local-gapped-vacuum-neutral-control.md): here spatial covariance is zero off site, the exact pressure and two-leg middle algebra are present, and only the temporal soft signal fails. Therefore even a future upgrade to faster ambient spatial decay of this pressure alone would not by itself pay the missing spectral moment.

**Verification and decision.** [Independent deterministic controls](verify-wilson-ambient-center-middle-2026-12-14.mjs) compare 64 literal finite-matrix spectral and symmetric time-integral decompositions, 768 quadratic-error checks, 64 strict-positive band bounds, 64 large common-energy shifts, and 72 homogeneous on-site middle-line cases. The operator and cluster comparison arguments, rather than fixture sampling, give the stated native-lattice bounds. They do not certify a novelty claim or external review. Maxwell, log-soft, coherent curvature, rare relative amplification and hidden neutral states are not excluded by an ambient bounded-pressure result. Keep the actual two-square shell-exterior obstruction and the unpaid full energy-density, calibration, physical weak-electric path, inverse-\(5/2\), null exclusion and dense common gap. Next pivot from source localization to a Wilson-specific **temporal** estimate on the surviving neutral spectral weight at the original period: seek a bound on the middle double spectral weights or a cancellation with the retained energy-density contribution, rather than another spatial cutoff improvement.

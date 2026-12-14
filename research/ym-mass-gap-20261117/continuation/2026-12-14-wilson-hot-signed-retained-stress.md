# The retained Wilson resonance survives in the complete signed site stress

December 14, 2026 UTC · Track A C/D1 A1 · exact base c995e6a823db65b9b3bbfd2ce153658185c9f808. Compact SU(2) on filled cubic tori, \(4\mid L\), \(L\ge8\). Original finite period, time refinement first, hot electric limit on each fixed spatial lattice, then weak \(z=Bg>0\). This result concerns the literal signed BH-unit site mark in the actual hot Gibbs clock \(u=B\omega/\sqrt{B\Delta}\). It is not a physically calibrated fixed-coupling or continuum mass-gap claim.

**Advance.** A true retained simple resonance yields strictly positive spectral weight for the **complete** signed Wilson site stress. On a positive hot-clock band \([c_L\sqrt z,C_L\sqrt z]\) its squared weight is of order \(z^{3/2}\) on each fixed torus. It is the nonuniform kinetic endpoint weights that carry the leading signal; the magnetic corner contribution does not cancel it. The local divided derivative has the volume-uniform small-ball upper \(C(\ell+\sqrt z)\). The lower constants and choice of band are fixed-volume; the leading coefficient is a spatial difference, so the result cannot be transferred to a rest probe or a smooth physical profile by simply multiplying by a volume factor.

## 1. Keep the exact signed cell and its actual generator

Use [the true Gauss-reduced clock](2026-12-14-wilson-hot-gauss-dynamics.md) and [the retained simple resonance](2026-12-14-wilson-hot-retained-pendulum.md) in the unchanged \(\pi_z\). Set \(I_e=|p_e|\), \(K=\sum_e I_e^2\), \(F_q=\tfrac12\operatorname{tr}U_q\), \(P=\sum_q F_q\), \(L_0=\{\cdot,K\}\), \(V=\{P,\cdot\}\) and \(L_z=L_0+zV\). Let \(L_z\) be the skew-adjoint real-time generator, frequency variable \(u\) for either corresponding self-adjoint convention.

For a real site test \(f\) take exactly the endpoint and corner weights of the original mark:
\[
 a_e^f=(f_x+f_y)/2,\qquad b_q^f=\tfrac14\sum_{x\in q}f_x,\qquad
 T_f=\sum_e a_e^f I_e^2,\quad
 S_f=T_f-z\sum_q b_q^f(1-F_q).
\]
The priority here is \(f=\delta_x\) at a single lattice site. For \(z>0\) the actual divided derivative \(D_{z,f}=L_zS_f/z\) has a *single underlying local formula* \(D_f\) (its law and evolution still depend on \(z\)):
\[
 D_f=\{P,T_f\}+\sum_q b_q^f L_0F_q
     =\sum_{q,m} i(\lambda^f_{q,m}+b_q^f\lambda_{q,m})\,F_{q,m},
 \quad \lambda^f_{q,m}=2\sum_{e\in q} a_e^f m_e I_e,\qquad
 \lambda_{q,m}=2\sum_{e\in q}m_e I_e.                           \tag{1}
\]
Indeed \(L_0T_f=0\); the two multiplication observables have zero Poisson bracket upstairs and after imposing Gauss law; and \(\{F_{q,m},I_e\}=im_eF_{q,m}\) under the free edge-circle actions. This uses both original signs without replacing the magnetic or electric operator by a new mark. The terms are on finitely many faces adjacent to the nonzero site weights. The gauge-invariant actual \(D_f\) is smooth upstairs, and its expression as a function is linear in momenta with bounded coefficients and local derivatives in \(U\). Because conditional momenta are horizontal Gaussian and the exact Hamiltonian flow preserves the law, \(S_f\) lies in the Gibbs generator domain. For example first use the chain identity for smooth functions on finite energy sets and then convergence in \(L^2\) of their derivatives using the Gaussian moments. Its spectral measure and that of (1) satisfy
\[
 d\mu_{D_f,z}(u)=u^2 z^{-2}\,d\mu_{S_f,z}(u).                 \tag{2}
\]
There is no inversion at \(u=0\); \(\mu_{S_f,z}\) is for the original centered source and \(D_f\) has zero stationary mean.

## 2. Weighted local resonance pays the divided derivative for the full law

Extend the [two-cycle resonance budget](2026-12-14-wilson-hot-two-cycle-resonance.md) to polynomial momentum weights on a measured face. For \(J_q=1+\sum_{e\in q} I_e\) and every fixed \(m_0\ge0\),
\[
 E_{\pi_z}\!\left[J_q^{m_0}1_{\{|\lambda_{q,m}|\le\delta\}}\right]
 + E_{\pi_z}\!\left[J_q^{m_0}1_{\{I_e\le\delta\}}\right]\le C_{m_0}\delta
 \quad (0<\delta\le1,\ e\in q).                               \tag{3}
\]
For the first estimate, give one measured edge the two outside horizontal loop directions already constructed. Condition on \(U\) and the orthogonal Gaussian coordinates; the other three face momenta are fixed. On the resonant slice the fourth length is bounded by one plus the sum of the other three. The affine-plane annular area is at most \(C\delta(1+\sum_{\mathrm{other}} I)\); divide by the projected area Jacobian, as in the prior proof. All the polynomial moments of the three fixed momenta averaged over this conditional orthocomplement are uniformly bounded given \(U\) by the horizontal Gaussian contraction. The actual inverse sine angle expectation is uniformly finite by the two Haar witnesses and the retained four-endpoint radial moment. For the second estimate one outside loop (touching no other measured edge) yields a scalar Gaussian direction of variance at least \(1/8\) on \(e\). The event forces that scalar into an interval of length at most \(2\delta\), and the remaining face momenta are unaffected by the varied coordinate. These arguments give the *weighted* estimates, not independent probabilities multiplied by unconditional moments. The constants are spatial-volume independent at bounded \(z\).

For each harmonic in (1), with \(C_{q,m}=i(\lambda^f_{q,m}+b_q^f\lambda_{q,m})F_{q,m}\), use the same local finite-time primitive \(Y_T^D\) and mean \(A_T^D\), summing the face-local ones for \(D_f\). Its two multipliers are \(h_T(\lambda)=-\int_0^T (1-t/T)e^{it\lambda}dt\) and the normalized finite-time mean. They satisfy
\[
 |h_T|\le\min(T/2,2/|\lambda|),\quad
 |h'_T|\le\min(T^2/6,4/|\lambda|^2).
\]
Since \(|C_{q,m}|\le C_f J_q\), (3) and dyadic shells pay \(\|A_T^D\|\le C_fT^{-1/2}\), \(\|Y_T^D\|\le C_f\sqrt T\), and the \(h'_T\) part of the momentum derivative by \(C_fT^{3/2}\). For the coefficient derivative on \(I_e\ge1/T\), the projectors' directional derivative costs \(C_f J_q(1+1/I_e)\), and the small-\(I_e\) part of (3) again gives \(C_fT^{3/2}\) in norm after multiplying by \(|h_T|\le T/2\). On \(I_e<1/T\) differentiate the unsplit integral of the original linear-in-momentum force mark composed with the free rotations. Its derivative is bounded by \(C_f(1+t)J_q\) under the integral; the fourth and other length moments are already in (3). Use the bounded full Wilson force in the finitely many momentum directions. This proves \(\|VY_T^D\|\le C_f T^{3/2}\). Constants are uniform in the volume at a fixed site test. All norms are in \(\pi_z\); no time-invariance of the auxiliary free flow *in* \(\pi_z\) was used. The polynomial thermal bounds also justify the generator identities on these primitives.

The exact identity \(D_f=L_zY_T^D+A_T^D-zVY_T^D\) now gives, with \(T=1/\max(\ell,\sqrt z)\) when \(\ell,z\le1\),
\[
 \mu_{D_f,z}([-\ell,\ell])\le C_f(\ell+\sqrt z).               \tag{4}
\]
For \(\ell\ge1\) use the bounded thermal second moment rather than a time cutoff. The projector here is for \(L_z\), not for the free \(\lambda\)'s.

## 3. Evaluate the actual signed coefficient on the retained core

Use the target face \(p\) and exact Gauss chart of the previous pendulum result, with cyclic stored links whose traversal signs are \(n=(1,1,-1,-1)\). At the reference chart the magnitudes \((1,4,2,3)\) obey that simple resonance only, both distant noncommuting holonomies keep the chart regular, and the target coefficient is \(A=F_{p,n}=\frac12\). In choosing generic scalar currents in the collar, impose the same nonresonance condition also on every other face contributing to (1). For \(f=\delta_x\) with \(x\) the first corner, all of these are finitely many faces touching \(x\), which the preceding outside-edge perturbation proof admits. The target kinetic weights are \(a=(1/2,0,0,1/2)\) and \(b=1/4\). Consequently
\[
 \lambda^f_{p,n}=2(1/2-3/2)=-2,\qquad
 \lambda_{p,n}=0,\qquad
 \lambda^f_{p,n}+b_p^f\lambda_{p,n}=-2.                       \tag{5}
\]
In particular the leading term is not a purely magnetic signal, or an absolute comparison between kinetic and magnetic norms. It is their exact retained signed coefficient. On each nearby weak-\(z\) slab of that chart the interacting drift changes \(\lambda^f_{p,n}\) by \(O(\sqrt z)\) on a fixed slow-time interval and \(\lambda_{p,n}=O(\sqrt z)\). The two retained harmonics of \(D_f\) are
\[
 -2\,(\lambda^f_{p,n}+b_p^f\lambda_{p,n})\,|A|\sin\phi.
\]
On time \(s=\sqrt z\,t\), the previous exact finite-time comparison gives the pendulum for \(\phi\) with \(O(\sqrt z)\) discrepancy, while \(|A|\) changes by \(O(\sqrt z)\). The other terms of (1) average to \(O(\sqrt z)\) against a fixed smooth compactly supported weight in \(s\): the divided nonresonant coefficient \(C_{q,m}/(i\lambda_{q,m})\) is smooth, has bounded \(V\)-derivative on this chart's momentum window and solves the free generator equation; use the unchanged interacting chain identity and integration by parts. Its linear momentum growth is harmless on this particular local slab because those finitely many initial momenta are bounded and the force drift is small. No extra source filtering appears in (1).

For the reference phase \(\phi(0)=0,\ y(0)=\lambda/\sqrt z=1,\ |A(0)|=1/2\), the filtered target function in (5) is a nonconstant multiple of \(\sin\phi(s)\) (its derivative at zero is nonzero). Use a difference of two real smooth unit-integral pulses, one near \(s=0\) and one at a small positive time, to give a nonzero filtered value. It persists by continuity on a smaller fixed compact Gauss subchart with \(y\) in an interval about one. Its actual thermal mass is at least \(c_L\sqrt z\) by the same true submersion and positive density. Thus for the zero-mean pulse multiplier \(g\) the unchanged-law spectral theorem gives
\[
 \int |g(u/\sqrt z)|^2\,d\mu_{D_f,z}(u)\ \ge\ c_L\sqrt z.
\]
The two tails are paid, not assumed: \(|g(v)|\le C|v|\) near zero gives \(C\delta^2(1+\delta)\sqrt z\) below \(\delta\sqrt z\) by (4); rapid decay and (4) on dyadic outer bands give \(C_j R^{1-2j}\sqrt z\) above \(R\sqrt z\). Choose \(\delta_L>0,R_L<\infty\) so both costs leave a fixed fraction. The spectral measure of the real stationary \(D_f\) is symmetric, so the positive half of the band has squared mass bounded above and below by multiples of \(\sqrt z\). Apply (2), using \(\delta_L\sqrt z\le u\le R_L\sqrt z\), to prove
\[
 c'_L z^{3/2}
 \ \le\ \mu_{S_f,z}\big([\delta_L\sqrt z,R_L\sqrt z]\big)
 \ \le\ C'_L z^{3/2}                                         \tag{6}
\]
for this exact native-site mark and sufficiently small \(z>0\) at fixed spatial torus. The lower concerns positive frequencies of the complete actual signed source, not an auxiliary zero harmonic, a static plateau, or a directly filtered magnetic-only surrogate. At fixed \(z,L\), the existing weak hot-clock convergence passes the lower to an arbitrarily slightly enlarged open band for the original quantum source in the stated order of limits; no uniform rate in the hot parameter is claimed.

## 4. Exact spatial cancellation and limits

The kinetic coefficient in (5) cannot be used at rest. For every exactly resonant face \(\sum_e n_e I_e=0\), it equals
\[
 \lambda^f_{p,n}=\sum_{x\in p} f_x\!\!\sum_{\substack{e\ni x\\e\in p}}\!n_e I_e.
\]
The four inner sums add to zero. For the reference face they are \((-2,5,2,-5)\) in cyclic vertex order. This kills the leading contribution for constant weights and bounds it by a constant times the local variation of \(f\) in general, not by the total packet magnitude. Smooth \(f_x=a^{3/2}G(ax)\) has one further lattice factor \(a\) for this single-face coefficient on bounded momenta. No measure or coherence estimate for the sum of all such interacting faces has been inserted. Moreover \(B\omega=h u\) with \(h=\sqrt{B\Delta}\); the whole observed hot band collapses in original units. This neither establishes gaplessness nor rules out a positive physical gap, and it leaves the fixed-coupling inverse-5/2 and dense common threshold open. The Maxwell, soft-spectrum and hidden-state controls remain relevant. The earlier [gapped extensive comparator](2026-12-14-wilson-hot-slow-density-innovation.md) already demonstrates that small finite-temperature differences can coexist with a gapped vacuum; the local thermal site band in (6) is not a contradiction. The next meaningful test is simultaneous source-weighted dynamics of several resonant faces and its coherent contribution after these exact spatial differences. A further isolated cell with the same coefficients does not close the physical obligation.

[Reproducible fixture](verify-wilson-hot-signed-retained-stress-2026-12-14.mjs) checks 6,859 affine endpoint/corner cases, 30 two-mesh retained phase/transfer comparisons, 210 weighted annular cases, 625 cutoff balances, 48 spectral-unit conversions and 25 tail balances. No synthetic test substitutes for the compact Gauss chart or external review.

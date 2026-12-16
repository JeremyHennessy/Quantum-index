# A cooled first-moment bound for the true low Wilson magnetic source at each momentum

December 16 UTC · Track A C/D1 · base 7d2af8901c081806ea55dc8b73851803d4131206. Compact ordered SU(2) Wilson Hamiltonian; known strongly electric gapped phase at fixed spatial regulator only.

Use the setup of [endpoint comparison-rate cooling](2026-12-16-wilson-endpoint-cooling-momentum-budget.md), \(H_g=K-gW\), \(M_x=2gW_x\), original period \(B\), and \(d_g=6(1-C_0g)>0\). There is a fixed \(\eta_*>0\) such that at **each prescribed momentum**, for \(0<2\eta\le\eta_*\),
\[
 \int_{(0,\eta_*]}\omega\,\mu_{M,B,k}(d\omega)
 \le Cg^3 e^{-d_gB}(1+B)^6,\qquad
 \mu_{M,B,k}([\eta,2\eta])\le Cg^3\eta^{-1} e^{-d_gB}(1+B)^6.
\]
At rest the strictly positive-frequency measure in these bounds is that of the **complete homogeneous signed source**, since the additional Hamiltonian term is diagonal. This does not substitute the magnetic source for the complete moving stress. The original estimate grows as \((1+g/\eta+B^2)^3\); the new bound improves the frequency exponent and the two estimates can be combined by taking their minimum. In particular the new result pays one weighted moment for all low shells at once without a cutoff-dependent time cone. Uniform in volume, admitted \(g\), \(B\ge B_*\) and momentum. No common-energy truncation.

## 1. A soft source whose derivative gains a full magnetic factor

Let \(\chi\) be the same real even compact Gevrey-2 multiplier but choose its support strictly inside both the known full-link-space product-phase gap and \((-1/2,1/2)\). It equals one on \([-\eta_*,\eta_*]\) and has a rapidly decaying real even inverse kernel \(f\), with \(f\) and \(f'\) bounded by \(Ce^{-c\sqrt{|t|}}\). This further restriction costs only a fixed, volume-independent plateau width: in the prescribed electric units each link Casimir has eigenvalue \(n(n+2)/2\), so bare \(K\) Bohr frequencies are in \(\frac12\mathbb Z\).

Define \(F_x=\int f(t)\tau_t^{H_g}(M_x)dt-\langle M_x\rangle_{\rm vac}I\) and \(J_x=i[H_g,F_x]=-\int f'(t)\tau_t^{H_g}(M_x)dt\). The derivative holds in norm for the **filtered** operator: time-shifting its integrable kernel gives the difference quotient in \(L^1\), without differentiating the bare unbounded onsite generator against the multiplication mark. This yields a bounded self-adjoint \(J_x\). In the bare evolution, the \(f'\) filter is identically zero on all Bohr frequencies including 0. The exact Duhamel difference for each finite box is therefore the sole contribution to \(J_x\):
\[
 \tau_t^{H_g}(M_x)-\tau_t^K(M_x)
 =\int_0^t \tau_{t-s}^{H_g}\big(i[-gW,\tau_s^K(M_x)]\big)\,ds .
\]
The bare evolution preserves the original finite support of \(M_x\) because \(K\) is a sum of onsite link generators. Only finitely many plaquettes of \(W\) overlap it. Thus the inner commutator has support in a fixed larger stencil and norm \(O(g^2)\), uniformly in \(s\), keeping track of the explicit factor \(g\) in \(M_x\). This identity can first be taken on \(\operatorname{Dom}(K)\) for the two strongly continuous evolutions and integrated in the bounded-perturbation (interaction-picture) formulation; the right side has norm at most \(Cg^2|t|\). In particular \(J_x\) is \(O(g^2)\), not merely \(O(g)\).

The original-frame norm errors for radius-\(R\) approximants of \(F_x,J_x\) are respectively \(Cg e^{-c\sqrt R}\) and \(Cg^2 e^{-c\sqrt R}\). For \(J_x\), apply the bounded-interaction Lieb–Robinson estimate to the supported inner commutator in the displayed Duhamel formula; split at \(|t|\) proportional to \(R\) and integrate the tail against \(|t f'(t)|\). For \(F_x\) use the same argument as in endpoint cooling. The infinite-dimensional unbounded onsite rotation remains inside each support, and does not move information from site to site. Both marks and their adjoints kill the actual ground: the spectral window is below the true gap, the scalar subtraction centers \(F_x\), and \(J_x=i[H_g,F_x]\) then kills it automatically.

## 2. Original thermal density, spatial sum and exact first moment

By the endpoint comparison proof, the dressed state has bare kinetic density \(Ce^{-d_gB}=C\rho\). The gauge-covariant [quasi-local spectral flow](https://arxiv.org/abs/1102.0842) preserves weighted locality with these explicit prefactors. The vacuum-compression telescoping argument of the [dressing note](2026-12-15-wilson-dressed-vacuum-cooling.md) places each dressed localized difference between two local exciting projections \(Q_R\), with \(\langle Q_R\rangle_B\le C(1+R)^3\rho\). Using spatial weights of any sufficiently high fixed power, Minkowski therefore gives \(\|F_x\rho_B^{1/2}\|_2\le Cg\sqrt\rho\) and \(\|J_x\rho_B^{1/2}\|_2\le Cg^2\sqrt\rho\). No assertion of finite-temperature clustering is made.

For each \(x,y\), two thermal Cauchy estimates give a commutator-expectation bound \(Cg^3\rho\). At equal time the original supported approximants commute on disjoint supports, giving another bound \(Cg^3 e^{-c\sqrt{d(x,y)}}\). Taking the smaller and cutting the spatial sum at \(R_B=C'(1+B)^2\) gives
\[
 \sum_y|\operatorname{Tr}\rho_B [F_x,J_y]|
 \le Cg^3\rho(1+B)^6.
\]
Indeed one sums \(\rho\) over the near ball, and bounds the far stretched tail by \(\rho e^{-(c/2)\sqrt{d}}\) by choosing \(C'\) large. Chord lengths on the torus do not increase maximal shell counts. This is a doubly filtered local commutator estimate and does not pay conditional covariance separately or replace it by a small equal-time connected correlator.

Let \(A=V^{-1/2}\sum_x e^{ikx}F_x\). The exact finite-temperature energy-weighted sum rule in the physical subspace is
\[
 \operatorname{Tr}\rho_B[A^\dagger,[H_g,A]]
 =\sum_{m,n}(p_n-p_m)(E_m-E_n)|A_{mn}|^2\ge0.
\]
It follows by spectral expansion of the bounded filtered commutators; absolute summation follows also from compact frequency support and the bounded finite-volume \(A\). Both signs of the difference give nonnegative summands; dropping the negative-frequency side bounds the positive moment at the specified \(k\), with **no need to invoke inversion symmetry** or silently change \(-k\) to \(k\). The upper bound is the preceding spatial sum after the \(1/V\) normalization, since \([H_g,F_y]=-iJ_y\). The plateau leaves every original positive-frequency magnetic matrix element unchanged in \((0,\eta_*]\). At \(k=0\) the exact diagonal addition recovers the signed source just as in endpoint cooling. This establishes the stated shell bound by dividing by \(\eta\), not a zeroth-moment bound at \(k=0\) from an all-momentum average.

## 3. What the gain does not pay

At fixed \(B\), the new bound still grows as the shell shrinks. The weighted sum cannot imply the missing inverse-\(5/2\) invariant spectral moment. For a concrete gapped thermal control, independent cells with levels \(0,1,1+\delta_j\), \(\delta_j=g2^{-j}\) and positive type frequencies proportional to \(2^{-\varepsilon j}\), can have a local source \(g(|1\rangle\langle2|+|2\rangle\langle1|)\) acting only on the two excited levels. Its exact vacuum spectral weight is zero and its original-period positive line weight is absolutely proportional to \(g^2 2^{-\varepsilon j} e^{-B}(1-e^{-B\delta_j})/Z_j\); the first frequency moment is at most \(Cg^3e^{-B}\) uniformly in \(B\). For fixed finite \(B>0\), an inverse-frequency moment of order \(p\ge1+\varepsilon\) diverges. The density control is local even though the full heat trace grows with volume. This is a logical check in frequency units, not a model for the calibrated Yang–Mills invariant mass variable. Gapless Maxwell and log-soft controls need not meet the dressing hypothesis; hidden states and coherent exterior means are not excluded. Nothing here proves a weak-coupling or continuum physical gap.

The numerical companion separately reconstructs the double-commutator factor and positivity under non-Hermitian Fourier orientation, the infrared shell division, the stretched spatial sum and the fixed-temperature gapped countertest. Next: return to the actual unchanged weak-coupling neutral signal; no further positive-frequency-moment improvement alone can settle an inverse budget.

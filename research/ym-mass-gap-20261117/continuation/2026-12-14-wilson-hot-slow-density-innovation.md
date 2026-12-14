# A surviving slow Wilson energy-density component and the signed cancellation test

December 14, 2026 UTC · Track A C/D1 · exact base 7c46582fe95c6e8c02dd29ff103a33707aa995aa. Original-period compact SU(2), full Gauss law, smooth physical profiles on cubic tori, time continuum then hot limit at **each fixed** spatial lattice; spatial comparisons only afterwards. Literal \(BH\)-unit fields, not the calibrated continuum stress.

**Advance and limitation.** A broad moving energy-density packet has an order-one spectral component within \(O(z a)\) of rescaled zero in the actual hot Wilson law, with a fixed nonzero overlap with the conditional momentum innovation. Here \(a\) is spatial mesh. It cannot be removed by projecting solely on retained static configuration/radius data. This set includes the exact zero atom: neither the strictly positive share of the Wilson energy packet nor the overlap of that share with the complete signed trace is established. A genuinely gapped local harmonic comparator has order-one **strictly positive** energy-density weight this close to zero while its complete signed mark has just \(O(k^4)\) weight there. A current bound, plateau subtraction, or a density lower bound cannot decide the original stress. This identifies a specific dynamical cancellation test rather than another shrinking-hot positive annulus for stress.

## 1. Actual horizontal cycle in every compact connection

Use the [actual hot Wilson quotient and clock](2026-12-14-wilson-hot-gauss-dynamics.md) and [native endpoint/corner source and energy-current estimate](2026-12-14-wilson-hot-kinetic-annulus.md). Conditional on the position \(U\), the link momentum is Gaussian with covariance \(P_U/2\), where \(P_U\) projects orthogonally to \(D_U^*p=0\). For an oriented edge \(e=xy\), the map is \((D_Uv)_e=v_x-O_e v_y\) with \(O_e=\operatorname{Ad}(U_e)\). No independence of the link momenta is assumed.

Fix an elementary plaquette with four distinct links. Traverse it in order. The composition of adjoint transports around it is in \(SO(3)\), so it fixes a real unit axis, even at identity or a half turn. Begin with half that unit vector at the initial vertex and parallel transport it around the cycle. At a link traversed in its stored direction put the current vector at the stored tail; on a link traversed backwards put the negative of the transported vector at the stored tail. Incoming and outgoing terms in \(D_U^*p\) cancel at each corner, including the closing vertex by the fixed-axis condition. Set the momentum zero on other links. The result is a unit \(q_p\in\ker D_U^*\), with length \(1/2\) on each of the four links. For edge-disjoint plaquettes these vectors are orthonormal; no global choice of their axes is needed to bound the pointwise squared trace. This uses the actual compact face holonomy, not a flat-background projection or a constraint on the ensemble.

For real \(f\), let \(T_f=\sum_e a_e^f|p_e|^2\) and \(M_f=z\sum_p b_p^f W_p\), with the native weights \(a_e^f=(f_x+f_y)/2\) and \(b_p^f=\frac14\sum_{x\in p}f_x\). Write \(H_f=T_f+M_f\) and \(S_f=T_f-M_f\). Let \(A_f\) be multiplication by \(a_e^f\) on the three real edge momentum coordinates. Each constructed vector gives
\[
 \langle q_p,P_U A_fP_U q_p\rangle
 =\tfrac14\sum_{e\in p}a_e^f=b_p^f .
\]
The sum of squared diagonal entries on any orthonormal subset is no larger than the squared Hilbert–Schmidt norm. Hence for any edge-disjoint face set \(\mathcal P\),
\[
 \operatorname{Var}(T_f\mid U)
 =\tfrac12\|P_U A_fP_U\|_{\rm HS}^2
 \ge\tfrac12\sum_{p\in\mathcal P}|b_p^f|^2 .
 \tag{1}
\]
Together with the Gaussian upper \(\tfrac92\|f\|_2^2\), this is a deterministic conditional lower and upper under the exact Wilson Gauss law, with no rare-field or exterior probability loss. The variance formula uses the actual horizontal covariance, and the Gaussian upper does not require positive \(f\).

## 2. An order-one slow signal remains after projecting out static configuration data

Take a real smooth, nonzero, fixed-size \(F\) in a physical chart, and \(f_x=a^{3/2}F(ax)\) up to a bounded normalization. Choose a smaller physical ball where \(F\) is bounded away from zero with one sign. An even two-step grid of plaquettes of one orientation inside that ball supplies at least \(c a^{-3}\) edge-disjoint faces whose \(|b_p^f|\) are at least \(c_F a^{3/2}\). Equally covered are real normalized moving Fourier sine/cosine packets with small nonzero lattice wavevectors, by selecting a positive-density subset away from their nodal walls and an edge-disjoint face subfamily of bounded packing cost. Only the smooth physical profile case is needed below.

Let \(Q\) be the orthogonal subtraction of conditional expectation given the full quotient position. The same argument holds on the enlarged static probability space with the auxiliary radius/axis variables, because they and the momenta are independent **conditional on the links**; then condition on both U and the auxiliary data. Only observables of the original flow are evolved, not the auxiliary variables. In either case \(QH_f^\circ=T_f-E[T_f\mid U]\). Formula (1) gives \(\|QH_f^\circ\|_2\ge c_F>0\). This is an ambient statement independent of the sign or size of the retained magnetic radius mean.

Let \(P_{\le\ell}\) be the actual Koopman spectral projection on \(|u|\le\ell\) in inverse time units of the fixed-graph hot clock. The established current identity gives \(\|L H_f\|_2\le2\sqrt2 z\|\nabla_{\rm lat}f\|_2=O_F(za)\) on this family. The **operator** \(Q\) need not commute with the spectral projection. Contraction alone gives
\[
 \|Q P_{\le\ell}H_f^\circ\|_2\ge c_F-\|P_{>\ell}H_f^\circ\|_2
 \ge c_F-\frac{2\sqrt2 z\|\nabla_{\rm lat}f\|_2}{\ell}.
 \tag{2}
\]
Equivalently the normalized kinetic innovation \(A=QH_f^\circ/\|QH_f^\circ\|\) has real overlap at least that same right side with \(P_{\le\ell}H_f^\circ\). Set \(\ell=C_F z a\) with \(C_F\) sufficiently large. Then the real two-sided energy spectral mass in \([-\ell,\ell]\) is at least \(c_F^2/4\); its projection orthogonal to every static configuration observable is still norm at least \(c_F/2\). This lower is above and beyond a result only about covariance of conditional means. The direction of the bound cannot be reversed to control a small-frequency upper.

The fixed-graph hot trace/clock proof also applies to \(H_f\): changing the potential sign in the **mark** only preserves its linear energy column bound, compact cutoff, Egorov calculation and original denominator. The Hamiltonian and thermal period remain unchanged. The quantum rescaled \(H_f\) spectral mass therefore has the same liminf lower on the open interval \((-2\ell,2\ell)\), by weak convergence at each spatial lattice. There is no claim of uniform convergence along growing spatial graphs, equal-atom convergence, or a lower on positive Bohr weight. In physical units the interval has width of order \(hza/B\). For exact zero-sum \(f\), translation invariance kills the overlap with every function of the total energy, but does not rule out other zero-frequency components. The statement that \(P_{\le\ell}H_f^\circ\) retains momentum innovations does **not** mean it lies outside the time-invariant subspace.

## 3. Actual positive slow density can cancel in a signed source, even with a gapped vacuum

Use a periodic pinned harmonic chain with \(m,\kappa>0\) fixed:
\[
 H=\sum_x \bigl(p_x^2/2+m^2q_x^2/2+\kappa(q_{x+1}-q_x)^2/2\bigr).
\]
Give each endpoint half of a bond potential in the local \(V_x\). In the spatial Fourier modes, let \(T_k,V_k\) have normalization \(N^{-1/2}\), \(E_k=T_k+V_k\), \(S_k=T_k-V_k\). The vacuum gap is at least \(m\) at every \(N\), since \(\epsilon_p=(m^2+4\kappa\sin^2(p/2))^{1/2}\). This is a separate exactly soluble control, not a Wilson approximation. For background on why local energy is a distinct dynamical channel, see [Spohn, early equilibrium conservation-law equations](https://arxiv.org/abs/1305.6412); the pinned symmetric-bond calculation here follows directly.

In the component \(a_p^\dagger a_{p+k}\), the \(E_k\) and \(S_k\) amplitudes are
\[
 N^{-1/2}\frac{\epsilon_p\epsilon_q\ \pm\ v(p,q)}{2\sqrt{\epsilon_p\epsilon_q}},\qquad
 q=p+k,\quad v(p,q)=m^2+4\kappa\sin(p/2)\sin(q/2)\cos(k/2).
\]
The one-half assignment to the bond endpoints produces \(\cos(k/2)\). Since \(\sin^2(p/2)+\sin^2(q/2)-2\sin(p/2)\sin(q/2)\cos(k/2)=\sin^2(k/2)\),
\[
 \epsilon_p\epsilon_q-v(p,q)
 =2\kappa\sin^2(k/2)-\tfrac12(\epsilon_p-\epsilon_q)^2=O(k^2).
 \tag{3}
\]
The pair creation/annihilation terms lie at \(|\omega|\ge2m\). For fixed positive inverse temperature \(B\), a directed number-conserving entry has weight \(\bar n_q(1+\bar n_p)\) times its squared amplitude, with \(\bar n_p=(e^{B\epsilon_p}-1)^{-1}\). Distinct directed moves cannot cancel in this positive sum. For small \(k>0\), on any fixed compact negative-momentum interval strictly between \(-\pi\) and zero where \(\epsilon'_p\) stays negative and bounded away from zero, \(\epsilon_p-\epsilon_q\in[c k,C k]\). A positive density of the finite-grid momenta lies there for large \(N\). The energy amplitude there is bounded below in units \(1/\sqrt N\), and the Bose occupations are bounded below by a positive constant at the fixed period. Hence \(E_k\) has order-one weight at **strictly positive** frequencies between \(ck\) and \(Ck\), after subtracting the *entire* exact zero block. In contrast, (3) and bounded Gibbs occupation give \(O(k^4)\) total \(S_k\) weight in \(0<\omega<2m\). Taking the real cosine mode divides the two conjugate contributions into real components without altering these orders. At zero coupling between cells, an independent pinned array has the opposite limiting extreme: the entire energy-density signal is exactly static, even in nonzero spatial Fourier modes. Both controls are compatible with a momentum-innovation floor and a small gradient current.

For this harmonic example a local dynamical cancellation explicitly explains the distinction. With \(D_f=\frac14\sum_x f_x(q_xp_x+p_xq_x)\) and \(\mathfrak Df_x=2f_x-f_{x-1}-f_{x+1}\), the exact canonical commutator is
\[
 S_f=i[H,D_f]+\frac{\kappa}{4}\sum_x(\mathfrak Df)_x q_x^2.
\]
The bond identity behind it is \(\sum_{\langle xy\rangle}(f_x-f_y)(q_x^2-q_y^2)=\sum_x(\mathfrak D f)_x q_x^2\). This is an identity in the harmonic model's original signed source, not a claim of a corresponding compact Wilson dilation.

## 4. Decisive limitation and next target

One cannot globally implement the harmonic virial by a smooth gauge-equivariant vector field on the compact product of links with a uniform **nonzero pure dilation** on horizontal momenta. If its horizontal symmetrized derivative were \(c\) times the horizontal metric for \(c\ne0\), its descended smooth flow on the regular quotient would scale the regular quotient volume by \(e^{cdt}\) in dimension \(d\). The equivariant vector field is complete upstairs on the compact product; its flow and inverse preserve orbit type and hence act bijectively on the regular quotient. That quotient has positive finite volume (the established finite-graph hot position normalization at \(z=0\)). Its total volume cannot scale this way. This obstruction is only to a global exact dilation: it does not exclude a gauge-invariant local signed virial with nontrivial errors, source differences, or mixed higher-order terms. In particular subtracting functions of conserved energy can also alter the matching problem.

The decisive next test is a same-source **dynamical cancellation** or outright unweighted calibrated bound on the low positive contribution, with all source-weighted errors and collective exterior terms paid. Neither differentiating the source again, assuming ergodicity, dropping the near-zero thermal pairs, nor controlling the unweighted static radii alone qualifies. The harmonic gapped and independent-cell controls explicitly falsify those generic inferences; Maxwell, logarithmically soft spectra, hidden states, coherent curvature, signs and normalization controls are not displaced. No inverse-5/2 estimate, null exclusion, physical threshold, continuum construction or originality claim.

The independent fixture checks transported axes on 96 compact loops (including identity and half turn), their horizontal quadratic Rayleigh identity, 2,496 harmonic entries on four grids and eight finite wave families. It does not compute a genuine Wilson time spectrum; the analytical compact statement comes from the loop construction, actual horizontal Gaussian law and exact current inequality.

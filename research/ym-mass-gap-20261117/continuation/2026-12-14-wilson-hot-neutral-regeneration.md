# The first hot Wilson magnetic correction regenerates a singular neutral piece

December 14, 2026 UTC · Track A C/D1 A1 · exact reviewed base 24600ebdeac6c17f3b2c2f9652d5c3ca92fed485. Compact SU(2) on filled cubic tori, side \(4\mid L\), \(L\ge8\). Keep the original period and full Gauss law after time refinement and then take the hot electric limit at each fixed graph. Only then compare spatial regulators. These are literal hot-clock observables, not the calibrated physical continuum trace.

**Result.** In the unchanged interacting Gibbs law, the first Wilson force correction to the finite-time free plaquette primitive has a volume-uniform thermal \(L^2\) bound \(C T^{3/2}\), improving the previous deterministic \(C T^2\). The power is sharp on each fixed admitted torus: the *actual same-face* interaction recreates a neutral torus-average term of height \(T^2\) on configurations of probability of order \(1/T\). All different-face forces drop from that average exactly. The unregularized primitive's corresponding neutral part has a nonintegrable inverse-square singularity even locally on the true Gauss surface. Thus a second free primitive alone cannot pay this term. The improved weak-coupling source upper has \(z^{1/4}\), but still does not decrease to zero at fixed \(z\) as the observed frequency shrinks.

## 1. Conventions and the exact first-insertion identity

Use the [actual hot compact clock and Gauss law](2026-12-14-wilson-hot-gauss-dynamics.md) and the [two-cycle resonance bound](2026-12-14-wilson-hot-two-cycle-resonance.md). Put \(I_e=|p_e|\), \(K=\sum_e I_e^2\), \(F_q=\frac12\operatorname{tr}U_q\) for a fundamental face and \(W=\sum_q(1-F_q)\). Use \(L_0 f=\{f,K\}\), \(V_q f=\{F_q,f\}\), \(V=\sum_q V_q\) and \(L_z=L_0+zV\). Real \(z=Bg\) is in the prior bounded admissible interval; \(\pi_z\) is the actual hot Wilson Gibbs law. A torus rotation used below is a free auxiliary Hamiltonian action, not the projector onto energies of \(L_z\).

For a fixed face \(p\) set \(F=F_p\) and use the identical finite-time primitive
\[
 h_T(\lambda)=-\int_0^T(1-t/T)e^{it\lambda}\,dt,\quad
 Y_T=\sum_n h_T(\lambda_n)F_n,\quad
 \lambda_n=2\sum_{e\in p}n_e I_e,\quad n_e\in\{-1,1\}.
\]
Each \(F_n\) is the coefficient as a *function on phase space* transforming by \(e^{i n\cdot\theta}\) under \(U_e\mapsto\exp(\theta_e p_e/I_e)U_e\) at fixed \(p\), for \(e\in p\). It is the corresponding spectral-projector product of the four fundamental SU(2) matrices. Reversed links put the rotations on the other side with reversed sign and the same mode set. At \(I_e>0\) these functions are smooth; \(F_{-n}=\overline{F_n}\) and \(\{F_n,I_e\}=i n_e F_n\). The primitive is well defined also at zero momenta by its integral on the full cotangent flow. In the unchanged interacting dynamics,
\[
 F=L_zY_T+A_T-zVY_T,\qquad A_T=T^{-1}\int_0^T F\circ\Phi_0^t\,dt .
\]
The previous work gives \(\|A_T\|_{2,\pi_z}\le C T^{-1/2}\) and the all-mode resonance debit \(\Pr_{\pi_z}(|\lambda_n|\le a)\le C a\) for \(0<a\le1\), uniformly on the graph family. We do not use the auxiliary harmonic \(\lambda_n\) as an interacting Bohr difference.

## 2. Thermal bound \(T^{3/2}\) for the complete first force

The derivative kernel satisfies
\[
 |h_T(\lambda)|\le T/2,\qquad
 |h_T'(\lambda)|\le \min(T^2/6,\ 4/|\lambda|^2).
\]
For the second bound integrate \(t(1-t/T)e^{it\lambda}\) twice by parts. The weight vanishes at both endpoints, and the sum of absolute endpoint slopes and second-derivative integral is four. The actual linear resonance debit then gives \(E_{\pi_z}|h_T'(\lambda_n)|^2\le CT^3\): the inner interval \(|\lambda_n|\le1/T\) costs \(O(T^3)\); the annuli contribute \(O(T^3 2^{-3j})\). Momentum derivatives of \(\lambda_n\) cost at most two per measured edge.

For the other derivative, the fundamental projectors depend smoothly and linearly on \(p_e/I_e\), so \(|\partial_{p_e}F_n|\le C/I_e\). At each connection choose one local horizontal cycle through \(e\) with amplitude \(1/2\) on \(e\), as in the [exact horizontal innovation proof](2026-12-14-wilson-hot-slow-density-innovation.md). Given \(U\), the horizontal Gaussian has variance \(1/2\) in this unit direction, so a projection of \(p_e\) has variance at least \(1/8\). Thus \(\Pr_{\pi_z}(I_e\le s)\le Cs\), already uniformly conditional on \(U\). On \(I_e\ge1/T\) the coefficient term is bounded by \(CT/I_e\), with squared expectation \(O(T^3)\) by the same small-ball debit. On \(I_e<1/T\) use the unsplit integral derivative of the compact matrix exponentials to bound the *entire* derivative by \(CT^2\), without differentiating any singular direction coordinate. It has \(O(T^3)\) squared expectation on that set. All force components on the four measured links are bounded in absolute value by four adjacent plaquette forces, and no other momentum derivative occurs. Consequently
\[
 \|VY_T\|_{2,\pi_z}\le C T^{3/2}\quad (T\ge1).
 \tag{1}
\]
This proof includes all rare-field and Gauss-constrained momenta in these units. It is a volume-uniform improvement on the first correction before any averaging in space.

Projecting the exact identity to the actual \(|u|\le\ell\) band and centering yields the local bound
\[
 \|P_{|u|\le\ell}F^\circ\|_{2,\pi_z}
 \le C(T^{-1/2}+\ell T+zT^{3/2})
 \le C(\ell^{1/3}+z^{1/4})
 \tag{2}
\]
using \(T=\min(\ell^{-2/3},z^{-1/2})\) when \(0<\ell,z\le1\). The earlier common-band Plancherel and exact current then extend (2) to the literal signed source with amplitude \(Cz(\ell^{1/3}+z^{1/4}+R)\) on its same strictly nonzero, momentum-averaged mask \(d(k)\le R |u|\). No fixed-momentum interacting bound or removal of the timelike margin is offered. Fixed-graph ordered quantum comparison is the same as in the previous note, not a newly proved rate for the hot limit.

## 3. Exact neutral regeneration in the full Wilson perturbation

Let \(\Pi_p\) average the four independent \(I_e\) Hamiltonian angles. Each flow is canonical and preserves the Gauss fiber (the outgoing and incoming momenta are unchanged). It preserves \(K\), Haar-Liouville measure and \(\pi_0\). One direct check uses \(e^{-K}dU\,dp\) times a positive Gaussian approximation to the constraint at zero Gauss charge: the constraint and \(K\) are invariant even before taking the limit. At fixed graph, Gaussian integration of the mollifier is dominated by the original integrable \((\det D_U^*D_U)^{-1/2}\) marginal, so the limit is the known reduced law. Under \(\pi_z\), rotating the measured links affects at most sixteen faces of width two. Jensen and the corresponding pointwise likelihood ratio give \(\|\Pi_p g\|_{2,\pi_z}\le e^{16z}\|g\|_{2,\pi_z}\), with no volume loss in this comparison.

The Poisson bracket adds the torus weights, because the rotations are canonical. If \(q\ne p\), then \(q\) does not include all four edges of \(p\) on these tori, and its trace has zero weight on any missing edge. The primitive has weight \(\pm1\) there. Thus, without setting any neighboring force to zero,
\[
 \Pi_p VY_T=\Pi_p\{F,Y_T\}
 =\sum_n \left[
 h_T(\lambda_n)\{F_{-n},F_n\}
 -2i|n|^2 h_T'(\lambda_n)|F_n|^2
 \right].
 \tag{3}
\]
Indeed the invariant multiplier's derivative satisfies \(\{F_{-n},\lambda_n\}=-2i|n|^2F_{-n}\). The sum is real. Each pair \(n,-n\) contributes \(4|n|^2\operatorname{Im}(h_T'(\lambda_n))|F_n|^2\) to its second term. This is a regenerated torus-neutral term even though the initial mark has no zero character. The same-face contribution is not a positivity argument for the full transfer.

## 4. A true Gauss resonance with nonzero weight and sharp lower

Use a target \(xy\) face with its stored-edge traversal signs \(n_*=(1,1,-1,-1)\). Put the target links and a small surrounding collar at identity. At a distant common vertex, give two distinct plaquette holonomies different axes by changing a separate opposite link in each. The two axes have no common fixed vector, making \(D_U^*D_U\) invertible on this otherwise freely chosen compact configuration. There is room on every admitted torus, and no global flat representative is used.

Choose all four stored target momenta along the same unit Lie-algebra direction, with respective magnitudes \((1,4,2,3)\). This is compatible with the true Gauss law: for each edge take an outside plaquette spanning that edge and the remaining third direction; its scalar oriented cycle adjusts that measured edge by an arbitrary signed amount without touching the other three. All its links lie in the identity collar. Add the four divergence-free cycles (they need not be disjoint outside the measured face). The true target angle action gives \(F=\cos(\theta_1+\theta_2-\theta_3-\theta_4)\) at this phase point. In particular \(|F_{n_*}|=1/2\), and \(\lambda_{n_*}=0\); all other modes except the opposite have a strictly positive margin away from zero. The same cycle through one face edge differentiates \(\lambda_{n_*}\) nontrivially. Near this point, the horizontal bundle is smooth by invertibility and the momenta remain away from zero on the measured face. Extend the direction by smooth horizontal projection. The inverse function theorem gives a local positive-density chart with \(\lambda_{n_*}\) a real coordinate; on a fixed compact smaller chart \(|F_{n_*}|\ge1/4\), other frequency gaps persist, and the bracket coefficients in (3) are bounded. The original Gibbs density is strictly positive there. At fixed torus and fixed \(z\) a slab \(|\lambda_{n_*}|\le 1/T\) has probability at least \(c(L,z)/T\). This transversality uses an actual Gauss-compatible phase point, not a product momentum construction.

On this slab,
\[
 \operatorname{Im}h_T'(\lambda_{n_*})
 =-\int_0^T t(1-t/T)\cos(t\lambda_{n_*})\,dt
 \le-(\cos1)\,T^2/6.
\]
The other derivative modes cost \(O(1)\) on the chart and the bracket terms \(O(T)\); thus (3) has magnitude at least \(c T^2\) throughout the shrinking slab for sufficiently large \(T\). For fixed \(z>0\), stationarity in the exact first-insertion identity gives \(|E_{\pi_z}VY_T|\le2/z\). For \(z=0\) Gaussian integration in the horizontal momentum and free skew adjointness give \(E_0 VY_T=-E_0[(F-A_T)\sum_q F_q]\); independent link center flips remove each \(q\ne p\), leaving a bounded mean. The center subtraction therefore changes no lower power. Use the boundedness of \(\Pi_p\) to get
\[
  \|(VY_T)^\circ\|_{2,\pi_z}\ge c(L,z)T^{3/2}.
 \tag{4}
\]
This lower is fixed-lattice with a nonuniform constant; it is not a fixed-physical-volume lower.

For the formal unregularized primitive away from all zero harmonic surfaces, use \(h(\lambda)=1/(i\lambda)\) in (3). The resonant pair contributes \(+4|n_*|^2|F_{n_*}|^2/\lambda_{n_*}^2\), with at most \(O(1/|\lambda_{n_*}|)\) from the corresponding bracket terms in this chart. Other modes stay bounded. This torus-neutral component is not even locally \(L^1(\pi_z)\). Any smooth free primitive addition invariant under the measured torus has zero same-face bracket average and cannot cancel it. More generally, a nonzero real fixed one-sided taper in place of \(1-t/T\) still has a nonzero cosine transform of \(s\,w(s)\) on some open interval of the scaled frequency \(T\lambda\), by uniqueness of the Fourier transform of its even extension. That interval gives the \(T^{3/2}\) lower for the uncentered projected correction by the same shrinking-slab calculation. On the other harmonics, the differentiated multiplier of a compact \(L^1\) taper is \(o(T^2)\) after scaling, by the Riemann–Lebesgue lemma for \(s\,w(s)\). No sign assumption is needed for that observation.

**Interpretation.** The previous small free-resonance probability does not make a second free inverse admissible: dynamics differentiates the small denominator and puts a genuinely neutral component back. (4) is a correction-norm obstruction, not an interacting low-Bohr spectral lower or a massless counterexample. The projection \(\Pi_p\) is not the interacting time-invariant projector, and neighboring terms may matter in later resummation. Maxwell or other linear/free comparators alone do not supply or rule out this specific compact same-face derivative. Gapped extensive and logarithmically soft controls remain compatible with the actual weak-\(z\) upper, as do hidden light states. No first missing inverse moment or physical threshold is paid. The next mechanistic test is a genuine resonant normal form that **retains** the core before solving the nonresonant remainder, or a nonperturbative interacting source estimate. Do not repeat a longer free cutoff or treat the large neutral corrector as a physical excitation.

[Independent fixture](verify-wilson-hot-neutral-regeneration-2026-12-14.mjs) checks 6,720 periodic faces and 53,760 actual outside-edge cycles, the isolated signed resonance, 14 analytic-versus-quadrature transforms, 42 core and 63 off-core bounds, five \(T^3\) squared scalings, 196 parameter balances and 160 different-face weight exclusions. These exercise geometry and exact analytic identities. They are not external referee review.

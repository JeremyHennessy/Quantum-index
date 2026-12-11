# A guarded Ward estimate for the actual slab endpoint fourth moment

December 11, 2026 UTC · Track A C/D1 · base 5759aa03ea347a50baa048fff16e0251a4ff11a6.

**Result.** A specific signed time profile removes the homogeneous boundary contribution and gives a finite-mesh endpoint \(L^4\) bound in terms of the longitudinal spatial stress and a **measurable, explicitly required Ward defect**. On the original fixed positive-frequency annulus the profile changes source weights by an exact bounded and invertible multiplier, even with arbitrarily high common thermal energies. The missing interacting conservation input is not an ordinary small Ward correlation: even strong \(L^2\) defect control can fail to give the required endpoint \(L^4\) on the actual compact Wilson boundary law.

## 1. A real finite-mesh test, not assumed conservation

Use the complete original normalized symmetric stress slots \(E=T_{00}\), \(J_i=T_{i0}=T_{0i}\) and \(S_{ij}=T_{ij}\) on a fixed declared compatible cut, with common momentum q, spatial lattice derivative symbols \(i\kappa_i=i\sin(aq_i)/a\), and \(\delta u(t)=(u(t+a)-u(t-a))/(2a)\). This choice specifies a reproducible centered **test**. It need not be the native conservation scheme; any mismatch with staggered or improved differences remains in the defect. Do not substitute a fitted stress for the chosen one: use the [literal normalized native energy-density slots](2026-12-10-native-mixed-annular-wrap.md#1-identify-the-two-complete-physical-marks-before-filtering) and keep the pinned terminal scaling. In an actual Wilson path law, if a slot is only defined after transfer or positive gluing, the formulas apply when its translated path realization is identified on this same body. No such path identifications or exact local conservation are assumed here.

Define, on the same time layers and primitive sources,
\[
 D_0=\delta E+i\sum_i\kappa_i J_i,\qquad
 D_i=\delta J_i+i\sum_j\kappa_j S_{ji}.
\]
For any unchanged real reflection-even compact time profile \(\chi\) whose support leaves both the full physical stencil and the two further difference steps strictly in the same body, take \(\phi=\delta^2\chi\). Let \([b,O]=a\sum_t b(t)O(t)\). Translational derivatives commute on this mesh and the symmetric tensor shares the mixed slots, so the following is an **exact source algebra identity**:
\[
 [\phi,E]
 =-[\chi,\sum_{ij}\kappa_i\kappa_j S_{ij}]
   -[\delta\chi,D_0]-i[\chi,\sum_i\kappa_iD_i] .                    \tag{1}
\]
Indeed \(\delta^2E+\sum\kappa_i\kappa_jS_{ij}=\delta D_0-i\sum_i\kappa_i D_i\), and the support gives discrete summation by parts without endpoint terms. It removes arbitrary affine homogeneous profiles, including those separately affine on the two parities for this centered difference. For a real sine/cosine packet carry both q and −q with their actual conjugate signs. The reflection-odd current is not replaced by a reflection-even scalar; the profile and the full right-hand combination have the symmetry of the left.

Condition (1) on the **actual joint endpoints** \(\mathscr H\) in the original period. Thus
\[
 \| \mathbb E_N([\phi,E]\mid\mathscr H)\|_4\le
 \|\mathbb E_N([\chi,\sum_{ij}\kappa_i\kappa_j S_{ij}]\mid\mathscr H)\|_4
 +\|\mathbb E_N([\delta\chi,D_0]+i[\chi,\sum_i\kappa_iD_i]\mid\mathscr H)\|_4. \tag{2}
\]
Keep both signed sums before taking the norm. No independent exterior or averaging of its coherent component is needed. In the exact continuum Ward limit with every bounded compatible endpoint test and no contact support, the second term of the corresponding identity vanishes. A statement for fixed separated test correlators alone does not certify the finite-regulator second term here. This distinction is needed even with conventional lattice energy-momentum normalization: [Giusti–Pepe, §§II–III, especially (4) and their introduction](https://arxiv.org/html/1503.07042v2) use specified Ward relations with cutoff effects, not an \(L^4\) estimate for a conditional full local defect on arbitrarily dependent endpoint data.

## 2. Exact comparison on the physical annulus

Use the actual positive one-step transfer A at spacing a, with the fixed original clock \(ah=1\), original partition \(Z_N=\operatorname{Tr}A^N\), and the native positive annular weights of [the previous comparison](2026-12-10-native-positive-energy-density-shell.md). Require that translating the *same* primitive E mark through the valid \(\chi\) slots moves only its left and right untouched blank powers: no stencil changes, editing of a source window or change of physical normalization and period. This is a concrete correspondence condition, not a declaration that a new sliced stress token equals the native one.

With this condition, a t-shift of that mark between transfer eigenvectors multiplies its entry by \(e^{-\omega t}\) or its reflected convention; the following multiplier is even in either convention. Summation by parts with the centered difference gives
\[
 (P_{\phi})_{ij}
   =\left[\frac{\sinh(a\omega_{ij})}{a}\right]^2 (P_\chi)_{ij},\qquad
 \omega_{ij}=(\log\lambda_i-\log\lambda_j)/a .
\]
Therefore the already positive spectral weights of \(P_\phi\) are the weights of \(P_\chi\) times \([\sinh(a\omega)/a]^4\), with exactly the same outside heat and original denominator. On any fixed positive physical energy window \([\omega_0,W]\), \(\omega_0>0\), this factor is bounded below by \(\omega_0^4\) and bounded above uniformly as a→0. In particular, a positive near-null tube bound for \(P_\phi\) transfers to the original \(P_\chi\) there by multiplying by at most \(\omega_0^{-4}\). The exact multipliers continue to hold for common hot energies. They do **not** give a uniformly bounded transformation outside a finite physical frequency window and do not address zero energy. Do not condition on an abstract physical-energy projector first and assume the result has the same local signed body. Apply the [exact same-period magnetic estimate](2026-12-11-native-wilson-original-period-magnetic-moments.md) only when the entire compensated mark has its authentic body readout and the defect and spatial fourth moments in (2) are paid.

## 3. Mandatory controls and the exact missing input

- **The unguarded boundary term is real.** In the [full signed original-period Maxwell comparator](2026-12-11-signed-maxwell-endpoint-fourth-moment.md), q=0 has a nonzero time-independent conditional mode from the two cross images. Its second derivative vanishes exactly without forcing the mode to vanish. The compensated test deliberately drops it; only the positive-frequency comparison above has a reverse implication. The same method would preserve any supported massless or log-soft spectrum on the positive annulus and furnish no interacting gap. Existing gapped finite-temperature soft transition controls still apply.
- **Strong L2 is insufficient, even under the genuine Wilson boundary law.** At any finite regular compact Wilson regulator the distribution of a nontrivial retained plaquette's real trace is atomless (positive ordinary finite-volume Wilson density relative to Haar, and a nonconstant plaquette coordinate with Haar-continuous trace). Thus boundary events E of arbitrarily small exact probability \(\pi\) can be chosen, also along a sequence of regulators. A possible signed residual \(X_\pi=\pi^{-1/3}(\mathbf 1_E-\pi)\) is already measurable on \(\mathscr H\); it tends to zero in \(L^2\) at order \(\pi^{1/6}\), but its conditional \(L^4\) diverges at order \(\pi^{-1/12}\). Cauchy–Schwarz then makes every uniformly \(L^2\)-bounded correlation test on this residual small. This is a logical control on the **actual law**, not an assertion that the native Ward defect equals this constructed observable. It rules out promoting weak Ward convergence or even a strong \(L^2\) bound to (2) without a source-weighted moment or uniform-integrability argument.
- **The exact gate is productive.** One can now seek only the two conditional norms in (2), not a guessed all-frequency operator norm or measured restriction of the entire heat spectrum. The magnetic or electric pieces separately are not substitutes; the Gaussian sign test shows their cost differs by a power of the time clearance. The remaining defect must include native time differences, contact/site-transport terms and the actual normalization. No distortion of source perimeter, simultaneous smallness of ancestral fields, or disappearance of signed coherent and hidden neutral contributions is inferred.

**Decision.** Keep the compensated profile as a noncircular positive-annulus comparison tool, not as an established native Ward estimate. Independently trace the actual translated stress, contact terms and conditional error in its original geometry. Then bound the longitudinal spatial term and the signed conditional defect in (2), or demonstrate a concrete divergence in that exact native expression. This cycle did not pay the interacting estimate, the inverse-5/2 moment, null exclusion or a common dense physical gap. No manuscript change.

**Verification.** [Fixture](verify-guarded-ward-endpoint-source.mjs): 192 exact signed finite-mesh Ward identities, 768 independent centered parity-boundary evaluations, 960 exact rational transfer multipliers, 191 grouped exterior linearity comparisons and 38 rare-field norm controls. These support the exact algebra and scope; no separate referee.

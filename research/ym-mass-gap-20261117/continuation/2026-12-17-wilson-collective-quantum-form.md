# A collective Wilson quantum form bound and its local-gauge obstruction

December 17 UTC · Track A C/D1 · base a866278e01d0e5b3c40557a170548ada6c7ffbcb. This tests the quantum lift of the [literal weak-flux lowering witness](2026-12-17-wilson-weak-flux-exact-transverse.md). A single supported collective direction gives an exact bound against the original quantum vacuum with **zero kinetic translation debit**, even when the support grows. However, averaging over independent vertex gauge frames reverses the desired inequality on weak flux. The useful bound is on specified frame-resolved configurations, not the whole gauge-invariant coherent sector.

## Quantum comparison on the original finite spatial lattice

Use the finite-lattice continuous-time Hamiltonian \(H=-\Delta+\kappa W\) with the product bi-invariant metric on \(SU(2)^{\rm links}\), \(\kappa>0\), \(W=\sum_p(1-\operatorname{Re}U_p)\). All energies here are in those units. See [Kogut–Susskind, Phys. Rev. D 11, 395](https://doi.org/10.1103/PhysRevD.11.395) for the Hamiltonian setting. No finite-time isotropic transfer error is included in this argument. The bounded smooth potential gives a closed form on \(H^1\). The heat kernel is strictly positive on the connected compact full configuration space, by ellipticity and bounded-potential comparison, so the ground state is unique and strictly positive. A gauge transformation commutes with \(H\) and preserves positivity and norm, hence fixes that ground state. The full and Gauss-singlet vacuum energies thus equal \(E_0\); the equality is crucial before using non-gauge-equivariant translations.

For fixed Lie-algebra coefficients \(A_e\) supported in a block, \(T_t U=(e^{tA_e}U_e)_e\) is a product isometry. Define \(D_t=W-(W\circ T_t+W\circ T_{-t})/2\). Unitary conjugation preserves the kinetic part exactly. Averaging the two conjugate lower bounds \(H\circ T_{\pm t}\ge E_0\) gives the form comparison
\[
                     H-E_0\ \ge\ \kappa D_t .
\]
Neither side has been projected onto a model collective Hamiltonian. Both translations may leave the Gauss-singlet subspace, but the full-space lower bound still applies. This does not establish the same statement with \((D_t)_+\) or a pointwise supremum over frames in place of \(D_t\). The symmetric comparison cancels first order in \(t\) uniformly on the full group, not just at the embedded field.

Assume \(\sup_e|A_e|\le C\) and there are at most \(CM\) touched plaquettes. Writing each rotated plaquette as the ordered product of up to four fixed-group exponentials and link matrices, its paired \(t\)-increment and its first link derivatives are all \(O(t^2)\) by the mixed differentiation bound of unit products. Each link occurs in boundedly many plaquettes. Thus the product metric gives \(L:=\|\nabla D_t\|_\infty\le C't^2\sqrt M\) independently of the total lattice volume. At the previous exactly aligned weak-flux witness, take \(t=\alpha\sqrt\phi\) and \(M=R\|\chi\|^2\|\xi\|^2\) with \(R=\phi^{-1/2}\). The signed decrement there is at least \(cM\phi^2\) by the exact previous calculation; this time there is no separate growing-fibre trial energy.

## Precisely what this buys on the full physical band

For a unit \(\psi\) in \(1_{[E_0,E_0+\Lambda]}(H)\) and a real multiplier \(f\), the exact product identity is
\[
 \langle f\psi,(H-E_0)f\psi\rangle
 =\operatorname{Re}\langle f^2\psi,(H-E_0)\psi\rangle+\|\,|\nabla f|\psi\|^2.
\]
Use \(f=\min(1,(D_t-d)_+/d)\), \(d>0\). On its support \(D_t\ge d\), \(f=1\) on \(D_t\ge2d\), and \(\|\nabla f\|_\infty\le L/d\). Writing \(m=\|f\psi\|\) gives \(\kappa d\,m^2\le \Lambda m+L^2/d^2\). Consequently
\[
 \|1_{\{D_t\ge2d\}}1_{[E_0,E_0+\Lambda]}(H)\|\le
 \min\!\left(1,\frac{\Lambda+\sqrt{\Lambda^2+4\kappa L^2/d}}{2\kappa d}\right).
\]
Restriction on the right to Gauss singlets preserves the bound. This is not an eigenfunction-only statement; the Cauchy–Schwarz estimate was used instead of replacing \((H-E_0)\psi\) by a scalar. For one eigenfunction of relative energy \(\lambda\le\Lambda<\kappa d\), the weighted argument is stronger. Take \(f=f_0 e^{\gamma(D_t-2d)_+}\) with the above taper \(f_0\). Its two derivative supports are disjoint a.e., so
\[
 (\kappa d-\lambda-\gamma^2 L^2)\|f\psi\|^2 \le L^2/d^2.
\]
Taking \(\gamma=\sqrt{(\kappa d-\lambda)/2}/L\) for \(L>0\) gives a squared tail above \(3d\) of at most \(2L^2[d^2(\kappa d-\lambda)]^{-1}e^{-2\gamma d}\). This is a quadratic-form weight of the type developed by [Agmon](https://cris.huji.ac.il/en/publications/bounds-on-exponential-decay-of-eigenfunctions-of-schrodinger-oper/), not a new general inequality or a physical-time decay claim. Bounded Lipschitz multipliers on the compact regulator justify these identities by form approximation.

With \(d\asymp M\phi^2\) below the certified aligned decrement and \(\lambda\le\kappa d/2\), the bound certifies an exponent scale \(\sqrt\kappa M\phi^2\) from the displayed Lipschitz bound. For a block with all supported directions of magnetic length, \(M\asymp\phi^{-3/2}\), this is of order \(\sqrt{\kappa\phi}\), which vanishes if \(\kappa\phi\to0\) (including \(\phi\asymp a^2\) and logarithmic powers of \(1/a\)). This is the guarantee from the **available** gradient bound, not a sharp obstruction to a better gauge-covariant observable or better local modulus. There is no assertion that a frame-resolved event covers the normalized source support.

## Exact falsification of independent vertex gauge averaging

For a plaquette read as \(U_1 U_2 U_3^{-1}U_4^{-1}\) starting at the corner with both forward links, use \(S_j=e^{tA_j}\) where indices label the four forward links. Conjugating \(T_t\) by a vertex gauge change randomizes each \(S_j\) by its starting vertex's \(g\); links 1 and 4 start together, while 2 and 3 have distinct starts (use distinct plaquette vertices). For either sign of \(t\), independently average over Haar at those three vertices. The single factors for 2 and 3 become their scalar parts. Cyclically move \(S_4^{-1}\) beside \(S_1\); their shared conjugation averages their **product**, not the two scalars separately. Thus the averaged real plaquette readout is exactly
\[
  \operatorname{Re}(S_4^{-1}S_1)\,\operatorname{Re}S_2\,\operatorname{Re}S_3\,
  \operatorname{Re}U_p.
\]
The product of scalar parts is at most 1, so if all touched plaquettes have nonnegative real trace, the gauge average of \(D_t\) is **nonpositive**, in either sign and also after pairing. The aligned embedded weak-flux field satisfies the trace condition and has strictly positive unaveraged \(D_t\). The obstruction applies to every field in that class, not just a special parameter or mesh. It does not rule out correlated parallel-transported directions, selection under finitely many coherent frames with a proved gradient payment, or nonlocal gauge-invariant sources. Averages over independently chosen frames cannot simply turn the local charged instability into a useful gauge-invariant operator bound.

## Scientific scope and decisive next test

The comparison is compatible with a positive Gaussian Maxwell curl energy: for quadratic \(W\), the paired translation leaves a nonpositive \(D_t=-t^2 W(A)\). Adding a spectator, whether gapped and extensive or with hidden arbitrarily soft source weight, leaves the form comparison unchanged. Neither it nor its localized bound implies an absolute stress-trace inverse moment. No Wilson-loop relative error, exterior covariance or original signed source estimate was replaced by an absolute probability. At physical refinement the neutral signal, source normalization and native-time comparison are unpaid. The next nonredundant test is a **parallel-transported coherent frame** on the actual field: show its conditional probability and cost in Dirichlet form at magnetic length, or quantify why its Jacobian/derivative cost erases the gain. Do not repeat the pointwise uniform-field Hessian or independent-frame average.

[Independent calculation route](verify-wilson-collective-quantum-form-2026-12-17.mjs) uses explicit quaternion multiplication and an exact conjugation-design average (four basis quaternions realize the Haar adjoint mean on scalar plus imaginary parts). It checks both signs, an arbitrary-link derivative diagnostic, and the strict weak-flux sign reversal at 45 distinct strengths: 10,131 checks. These fixtures corroborate the compact-plaquette identities; the spectral estimates are certified by the separate form derivation, not by numerical diagonalization or external peer review.

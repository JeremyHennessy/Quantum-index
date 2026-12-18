# Finite local dynamics for the original signed Wilson stress readout

December 18, 2026 UTC · Track A/A2/C–D1, with exact Track B attribution. Actual ordered-time compact spatial \(SU(2)\), finite Wilson regulator, original Gauss Gibbs state. The previous local pressure and pulse bounds handled an electric cutoff at a **readout insertion**, not substituting projected time evolution. Here a buffered electric label cutoff does control a finite-dimensional Hamiltonian used **inside a finite spatial comparison region**, with the original reduced state, original times, and every common thermal energy retained in the error estimate. The output is a controlled local implementation of the signed measurement, not an upper bound on the distant correlated stress itself.

## 1. A label-space cone that does not grow with the number of links

Let \(A\) be the comparison region of links containing the desired packet stencils, \(m=|A|\), and \(H_A=K_A+\kappa W_A\) the actual local comparison Hamiltonian with the complete on-link electric generators and those elementary faces contained in \(A\). Work in the upstairs algebra on \(A\); do **not** impose a new independent Gauss condition on its reduced state, whose boundary degrees can retain correlation with the exterior. Let \(N_e\) count the highest \(SU(2)\) representation weight on link \(e\); \(K_e=aN_e(N_e+2)\), \(a=(2\kappa)^{-1}\). All these link labels commute and their simultaneous cutoff \(Q_J=\prod_{e\in A}\mathbf1_{\{N_e\le J\}}\) respects gauge transformations. An incident fundamental plaquette multiplier shifts \(N_e\) by exactly one in either direction on its nonconstant part—multiplication on that link contains \(V_1\) and uses \(V_n\otimes V_1=V_{n+1}\oplus V_{n-1}\); the constant contributes zero shift. A face outside that incidence does not change this label. At most four faces touch the link.

For a fixed \(s>0\) use \(T_N=e^{s\min(N_e,N)}\). It is bounded invertible, commutes with \(K_A\), and multiplication by the plaquette is split into two partial shifts plus constants. Each partial shift has norm no larger than the original bounded multiplier by orthogonality of its source and target label ranges. Across a single shift the capped exponential change factor is \(1\) or \(e^{\pm s}\). Therefore the skew part of \(T_N H_A T_N^{-1}\) has norm at most \(C\kappa\sinh(s)\) with a constant independent of \(N,A\). Only the at most four incident faces contribute. The Schrödinger norm derivative (or bounded interaction picture around the unchanged kinetic operator) gives
\[
 \|T_N e^{-itH_A}T_N^{-1}\|\le e^{C\kappa|t|\sinh(s)}.
\]
No derivative of an unbounded full exponential is taken. For \(N\ge J>J_0\), \(T_N\) weighs every \(N_e\ge J\) component by at least \(e^{sJ}\), while \(T_NQ_{J_0}\) has norm at most \(e^{s J_0}\). Sum the squared single-link estimates by the union bound for commuting projectors:
\[
 \|\mathbf1_{\{\max_{e\in A}N_e\ge J\}}e^{-itH_A}Q_{J_0}\|
 \le \sqrt m\,e^{-s(J-J_0)+C\kappa|t|\sinh(s)} .
\]
This is a cone in the *electric representation label*, not spatial decay or an energy threshold. Its velocity is independent of the number of plaquettes in the ball.

The general leakage and Hamiltonian truncation mechanism is already in [Tong–Albert–McClean–Preskill–Su, §B and Theorem 6, especially (64), (70)–(71)](https://arxiv.org/pdf/2110.06942#page=25): commuting local quantum numbers, a bounded term moving a label by at most one, and evolution from an input label cutoff. The simple exponential-weight derivation here uses that same mechanism. Its distinguishing use below is the combination with genuine source-weighted Gibbs input errors and the original signed rest comparison; neither a new generic truncation principle nor better oracle complexity is claimed.

## 2. Buffer the actual finite Hamiltonian

Let \(U(t)=e^{-itH_A}\), and let \(\widetilde U_J(t)=e^{-it(Q_JH_AQ_J)|_{\operatorname{Ran}Q_J}}Q_J\) be the finite-block unitary extended by zero. Compare through the true block-diagonal extension \(H_A^{\rm bd}=Q_JH_AQ_J+(1-Q_J)H_A(1-Q_J)\). The difference \(V_{\mathrm{cross}}=H_A-H_A^{\rm bd}\) is a bounded magnetic operator with \(\|V_{\mathrm{cross}}\|\le C\kappa m\); all electric terms commute with \(Q_J\). Moreover it is zero on any input with all \(N_e\le J-1\), since a single face cannot leave \(Q_J\) there. Duhamel with the **unmodified local evolution on the input side** and the block-diagonal unitary on the other side yields, for \(|t|\le T\),
\[
 \|(U(t)-\widetilde U_J(t))Q_{J_0}\|
 \le \epsilon_{\rm dyn}
 :=C\kappa m^{3/2}T
          \exp[-s(J-J_0)+C\kappa T\sinh(s)] .
\]
The common unbounded kinetic domain is unchanged by the bounded change. In particular a sufficient buffer for fixed \(s\) is a constant times \(\kappa T+\log[(1+\kappa m^{3/2}T)/\epsilon]\); only the dimension prefactor contributes a logarithmic volume cost to the label buffer. At a fixed finite region this is not a Zeno/subdivision claim based on negligible electric occupation: it is an actual guarded comparison to the original local differential generator using the one-step representation shift and the known time window. Both \(J\) and \(J_0\) must still be kept at their required scales.

## 3. Restore the actual all-energy Gibbs input

Let \(\rho_A\) be the actual \(\rho_B\) reduced density on \(A\), not the finite-region Gibbs state of \(H_A\). Let \(F,G\) be smooth real multiplication packets on that region with the original signed normalization; define \(r_G=\sqrt{\rho_B(G^2)}\), \(U=U(t)\), \(\widetilde U=\widetilde U_J(t)\), so the original local comparison correlation reads \(\operatorname{Tr}(\rho_A U^*FU G)\). Define the input losses
\[
 d_0=\|(1-Q_{J_0})\rho_A^{1/2}\|_{\rm HS}^2,\qquad
 d_G=\|(1-Q_{J_0})G\rho_A^{1/2}\|_{\rm HS}^2 .
\]
Since \(1-Q_{J_0}\le K_A/[a(J_0+1)(J_0+3)]\), the [ordinary local pressure bound](2026-12-18-wilson-local-electric-energy-readout.md) and [thermal marked-vector bound](2026-12-18-wilson-thermal-marked-electric-readout.md) imply
\[
 d_0\le \frac{C_{B_0}m}{a(J_0+1)(J_0+3)},\qquad
 d_G\le \frac{\mathcal E_G}{a(J_0+1)(J_0+3)},
\]
where \(\mathcal E_G\) is the actual local marked budget in that theorem, including \(\rho_B(G^2)\), Dirichlet heating and the binary entropy price. Both equal-time expectations computed in the reduced state equal those of the full physical density for these localized operators, also for \(K_A\) by monotone form approximation. This is how the hard initialization hypothesis of the prior dynamical cutoff is paid without assuming that the Gibbs state has bounded labels, low total energy or small exterior heat.

For \(X=\rho_A^{1/2}\) and \(X=G\rho_A^{1/2}\), separate the \(Q_{J_0}\) input from its complement and use contraction of both evolutions. This gives \(\|(U-\widetilde U)X\|_{\rm HS}\le \epsilon_{\rm dyn}\|X\|_{\rm HS}+2\sqrt{d_X}\). Apply it on **both** sides of the Hilbert–Schmidt pairing \(\langle U\rho_A^{1/2},FUG\rho_A^{1/2}\rangle_{\rm HS}\) to conclude
\[
 |\operatorname{Tr}\rho_A(U^*FU G-\widetilde U^*F\widetilde U G)|
 \le 2\|F\|_\infty\big( \epsilon_{\rm dyn}r_G+r_G\sqrt{d_0}+\sqrt{d_G}\big).
\]
The last trace only uses \(Q_JFQ_J\), the finite \(H_J\), and the finite matrix \(Q_JG\rho_AQ_J\). This last matrix is an original source-weighted marginal; it is **not** automatically \(G_J\) times the bare truncated Gibbs marginal. For the actual packet \(G\) used at rest, however, \(G\) is a linear combination of elementary plaquette multipliers and possibly the identity. Each shifts a link label by at most one, so \(Q_JG(1-Q_{J+1})=0\). Therefore
\[
 Q_JG\rho_AQ_J=Q_JGQ_{J+1}(Q_{J+1}\rho_AQ_{J+1})Q_J
\]
**exactly** from one extra layer of the unnormalized finite marginal. No uncontrolled source insertion in the reduced density is needed, and no assumption is made that the marginal is stationary for \(H_A\). For a general bounded \(G\) without link bandwidth, replacing by \(Q_JGQ_J\rho_AQ_J\) needs a separate cross term; Hilbert–Schmidt Hölder bounds its trace norm by \(\|G\|\sqrt{\operatorname{Tr}\rho_A(1-Q_J)}\).

In particular the Hamiltonian truncation works for a signed difference of the two genuine packets in the [original rest extraction theorem](2026-12-18-wilson-two-packet-exact-momentum.md), by adding this error with the original bounded gain and the spatial force-cone error, then integrating against the original compact-time \(L^1\) kernel. Reverse products give the corresponding commutator estimate. The finite comparison need not separately preserve positivity of the two original readings. Every common thermal energy enters \(\rho_A\) and the marked budget; none is removed from the original KMS sum. There is no new uncontrolled dependence on the ambient lattice volume. Finite dimension here is a mathematical cut, not a resource efficiency or ground-state preparation guarantee.

## 4. Scope and negative controls

This supplies a way to compute or bound the *complete already-localized* signed stress measurement with a genuine finite dynamical comparison and explicit electric, time and source costs. It strengthens the readout procedure rather than the physical source bound. Maxwell, logarithmically soft spectra and surviving neutral propagation may also survive increasingly accurate local cutoffs. Only the preexisting spatial cone suppresses sufficiently far commutators; no estimate of the interacting **ordinary** covariance inside that cone has been obtained. No inverse-fifth/5/2 moment, physical calibration, isotropic finite-step dynamics or mass gap follows. The next scientific test is a source-specific signed estimate or a certified finite-region comparison that truly distinguishes the Wilson signal from the Maxwell benchmark, not a tighter cutoff of the same signal.

[Independent fixture](verify-wilson-local-finite-dynamics-readout-2026-12-18.mjs): 18,887 checks of the protected label margin, finite tridiagonal dynamical estimates and the exact Casimir union bound. Finite fixtures are not simulations of the compact Wilson ensemble.

# A true Wilson energy-density line survives the calibrated time probe at nonzero momentum

December 11, 2026 UTC · Track A D1 · exact base 5f9288625e8cfd04d3dd6045d3c56064f5fa5589 · research only.

**Result.** For the same actual anisotropic SU(2) Wilson transfer as the [uniform time-scale calibration](2026-12-11-wilson-calibrated-time-scale.md), spatially vary the calibrated local coefficients, using symmetric endpoint and plaquette-corner weights. At fixed spatial lattice and arbitrary refinement of time at a fixed original period, the resulting mark has a genuine **nonzero-momentum vacuum transition** with nonvanishing limiting weight. The one-plaquette contribution cancels at first magnetic order; the two adjacent plaquettes that form a rectangle produce an exact second-order term proportional to a second spatial difference, \(\kappa\gamma^2/288\) times that difference in the units below. At strictly positive interaction one can place the true line arbitrarily close to the timelike side of a fixed nonzero momentum shell by a continuous Hamiltonian-scale choice, without changing the time probe's calibration or shrinking the period. Therefore the qualified zero-momentum time-step suppression does not supply uniform light-front suppression even for the actual time-refined local energy probe. This result is **not** for the literal native stress cylinder, not an isotropic spatial continuum result, and not a mass-gap estimate.

## 1. Use a named local variation of the actual compact law

Fix a three-dimensional cubic torus of side at least six, spatial spacing one, compact SU(2) links, full Gauss-invariant Haar Hilbert space. Let
\[
 D_e=\frac{C_e}{2\kappa},\qquad D=\sum_e D_e,\qquad
 v_p=\frac12\operatorname{ReTr}U_p,\qquad V=\sum_p v_p,\qquad H=D-\gamma V
\]
with \(\kappa>0\), \(\gamma>0\). The Casimir \(C_e\) has eigenvalue \(n_e(n_e+2)\). The transfer is the exact compact Wilson \(T_a=M_a K_a M_a\), \(M_a=\exp(a\gamma V/2)\), normalized temporal factors with \(\beta_t=\kappa/a\). Use original \(N\), \(0<B_-\le Na\le B_+\), no restriction on common thermal energies. For foundational positive transfer see [Lüscher, DESY-76-054](https://bib-pubdb1.desy.de/record/396349); the [calibration proof](2026-12-11-wilson-calibrated-time-scale.md) gives the weighted graph and norm-resolvent bounds for this exact family.

For a site weight \(f\) let \(w_e\) be the average of \(f\) over the endpoints of \(e\), \(w_p\) its average over the four vertices of \(p\), and \(D_f=\sum_e w_eD_e,\ V_f=\sum_p w_pv_p,\ H_f=D_f-\gamma V_f\). Use the following **literal Wilson mark**, with the same calibration as for uniform \(f\):
\[
 Q_{f,a}=\left(1-\frac{a}{2\kappa}\right)M_a K'_{a,f}M_a
                +\frac{\gamma}{2}\{V_f,T_a\},\qquad
 K'_{a,f}=\sum_e w_e\left(\partial_a K_{a,e}\right)
                        \bigotimes_{\ell\ne e}K_{a,\ell}.           \tag{1}
\]
It differentiates the original plaquette couplings in the specified local direction: temporal coefficient \(w_e(-\kappa/a^2+1/(2a))\) against \(\partial_{\beta_e}\), and spatial coefficient \(\gamma w_p\). Only the variation is changed, not the ambient ensemble. For a complex Fourier weight use linearity from two real weights; the ordered positive autocorrelation is computed with its conjugate mark. No claim of equality to a native stress lift is made.

The marked physical-body average is \(P_h(Q)=h^{-1}\sum_{\ell=0}^{h-1}T_a^\ell Q T_a^{h-1-\ell}\), \(1\le h\le N/2\). Write \(\lambda_i>0,E_{i,a}=-a^{-1}\log\lambda_i,Z=\operatorname{Tr}T_a^N\). The forward measure uses \(Z^{-1}\lambda_i^{N-2h}|P_h(Q)_{ji}|^2\) at positive physical \(E_{j,a}-E_{i,a}\). Using the transpose convention of the earlier real mark amounts to reversing the momentum label, not the nonnegative weights. Retain all other ordered pairs, without any auxiliary heat replacing this original period.

## 2. An exact current identity and the one-face cancellation

All needed vectors are in the graph domains of the kinetic powers. Bounded smooth plaquette multiplication acts boundedly in each fixed kinetic graph norm by its finite nearest-label shifts. The Hamiltonian domain is \(\operatorname{Dom}D\); its eigenvectors belong to all finite such graph norms by iteration of the eigenvalue equation. On the core, and hence on these vectors,
\[
             [H,H_f]=\gamma J_f,\qquad
 J_f=[D_f,V]-[D,V_f]
      =\sum_{p}\sum_{e\in p}(w_e-w_p)[D_e,v_p].                     \tag{2}
\]
Nonincident links commute, and \(D,D_f\) commute and \(V,V_f\) commute. This is the actual signed Hamiltonian response, not the norm of an unsigned collection of local sources. If \(f=1\) it is zero identically.

The Haar constant \(1\) is the kinetic vacuum. Each fundamental face character \(\psi_p=\operatorname{Tr}U_p=2v_p\) has energy \(\varepsilon=6/\kappa\). Its \(D_f\) eigenvalue is \(\varepsilon w_p\): the sum of the four link endpoint averages around the face equals the sum of its four vertex values. It follows that \(J_f1=0\) exactly for every \(f\). In particular the leading **one-face** probe would wrongly suggest that the calibrated signal vanishes at nonzero momentum. This cancellation uses matched electric and magnetic placement and cannot be claimed for an arbitrary bare plaquette.

Let \(\Omega_\gamma\) be the normalized continuation of the kinetic vacuum, with phase positive against \(1\). The zero level is isolated and simple on the fixed graph. Bounded perturbation by \(-\gamma V\) gives
\[
 \Omega_\gamma=1+\gamma V1/\varepsilon+O(\gamma^2)
 \quad\hbox{in the graph norm of }D .
\]
Indeed \(V1\) is entirely in the elementary face band, and the Riesz resolvent has that convergent expansion on a fixed circle, in the graph norm by the kinetic resolvent followed by a bounded Neumann inverse. The vacuum energy shifts by \(O(\gamma^2)\) since each face has Haar mean zero. The operator \(J_f\) is bounded from this graph norm to Hilbert norm (directly from (2), the one-link Casimir shift has at most linear degree in \(n_e+1\)). If \(P_\gamma\) is the exact Riesz projection of the entire kinetic band at \(\Delta=9/\kappa\), then \(P_\gamma=P_0+O(\gamma)\) on the fixed graph, and \((H-E_0)^{-1}P_\gamma=\Delta^{-1}P_0+O(\gamma)\). No assumption about simplicity or unresolved multiplicities in this excited band is used. Applying (2) to the true vacuum yields
\[
 P_\gamma H_f\Omega_\gamma
       =\frac{\gamma^2}{\Delta\varepsilon}\,P_0 J_f V1
                          +O(\gamma^3).                            \tag{3}
\]
The proof uses a shifted resolvent only on the specified isolated true excitation band; no infrared or vacuum-gap assumption is used outside this fixed regulator.

## 3. The true rectangle coefficient, including all competing two-face terms

Take a rectangle \(R\) that is the union of the two adjacent unit plaquettes \(p_1,p_2\) in the 12 plane, length two in direction 1. Its normalized state \(\psi_R=\operatorname{Tr}U_{\partial R}\) is gauge invariant, has norm one (the ordered independent loop factors have Haar product), and lies in the kinetic \(\Delta=9/\kappa\) band (six fundamental links). For different supports the rectangular or plaquette characters are orthogonal, as follows from the Peter–Weyl parity on every independent link. The only product of two face terms that can overlap \(\psi_R\) uses \(p_1,p_2\) in either order. To verify this without assuming a planar support, the union parity of the two face boundaries must equal the six outer links. Thus two distinct faces share exactly one link and all their unshared edges are in the declared rectangle. Each face then contains three of the six outer links. A face with three such planar outer links lies in that plane, and the two unit faces of the rectangle are the only compatible ones. A side of length at least six prevents wrap aliases; the same reasoning works when the chosen two cells straddle the conventional seam.

With orientations chosen to put \(U\) and \(U^{-1}\) on the common link, Haar integration gives \(\int\operatorname{Tr}(A U)\operatorname{Tr}(U^{-1}B)\,dU=\operatorname{Tr}(AB)/2\). Equivalently this is second moment \(\delta_{\alpha\beta}/4\) of the unit quaternion. Hence
\(\langle\psi_R,v_{p_1}v_{p_2}1\rangle=1/8\).
Let \(d_f(R)\) be the \(D_f\) eigenvalue on \(\psi_R\). The two orderings in \(J_f V1\) give
\[
 \langle\psi_R,J_f V1\rangle
       =\frac18\,[2d_f(R)-\Delta(w_{p_1}+w_{p_2})].
\]
Indeed the initial one-face weighted energy is \(\varepsilon w_{p_i}\); the second commutator in (2) pays \((\Delta-\varepsilon)w_{p_j}\) for the other face. Both signs and both orderings are required. For \(f\) depending only on coordinate 1, write \(f_0,f_1,f_2\) at the three rectangle columns. Since every boundary vertex occurs twice in the six-edge sum,
\(d_f(R)=3(f_0+f_1+f_2)/\kappa\) and \(w_{p_1}+w_{p_2}=(f_0+2f_1+f_2)/2\).
Combining these equalities with (3) gives
\[
          \langle\psi_R,P_\gamma H_f\Omega_\gamma\rangle
             =(\kappa\gamma^2/288)(f_0+f_2-2f_1)+O(\gamma^3).      \tag{4}
\]
Take \(f=e^{ipx_1}\) for any nonzero allowed \(p\) modulo \(2\pi\); the difference is \(2(\cos p-1)\) times the middle phase, so the coefficient is nonzero. Translation invariance of the true vacuum and the spectral projection puts the vector in the corresponding momentum fiber (with the usual choice of Fourier sign). The full Riesz cluster, not a chosen unperturbed character pretending to be a true eigenvector, is what has the nonzero overlap. Since the band has finite rank, at least one of its **actual** fixed-Hamiltonian eigenvalues has a nonzero projected overlap. The nonabelian shared-link calculation keeps the entire ambient model; the other common-link representation is not deleted from \(T_a\). Its projection onto the six-link rectangle is simply zero by the stated orthogonality.

## 4. Pass to the original clock and place the true line on the timelike side

For every fixed \(\kappa,\gamma\) in this regime, \(S_a=(I-T_a)/a\to H\) in norm resolvent at a common negative resolvent point by the [proved actual Wilson kinetic estimate](2026-12-11-wilson-calibrated-time-scale.md#4-original-heat-all-transitions-and-a-genuinely-sharp-bare-residual). This gives norm convergence of the finite vacuum and chosen spectral projections, with unchanged translation fibers. The actual physical energies \(-a^{-1}\log(1-a S_i)\) converge on bounded bands with order preserved. The literal local derivative \(Q_{f,a}\to-H_f\) strongly on fixed smooth vectors by the angular Bessel expansion. To justify convergence of its crossed matrix elements on these **moving** subspaces, first note \(|r'_{n}(a)|\le C\min(c_n,a^{-1})\) on each link: when \(a c_n\le1\) use the exact covariance derivative, \(1-f_n(\theta)\le c_n\theta^2/6\), and \(1-\cos\theta\le\theta^2/2\); otherwise \(|f_n|\le1\) gives the \(1/a\) bound. The product derivative is dominated by \(C(1+D_a)\) at fixed graph; the graph norms and magnetic multiplier estimates already established imply a uniform bound of \(Q_{f,a}\) on each bounded physical spectral cluster. The adjoint is \(Q_{\bar f,a}\), so approximate the left vector by its fixed limit using that bound on the right, then evaluate the adjoint on the fixed smooth left vector. This proves convergence of the actual crossed matrix elements, not just of formal cutoffs. It does not make a claim about convergence of the complete \(Q_{f,a}\) thermal norm.

For a precise detuning countercontrol, fix sufficiently small \(\eta=\kappa\gamma>0\) first. All \(H,H_f\) equal \(\kappa^{-1}\) times fixed operators depending on \(\eta\), so their spectral projections are independent of \(\kappa\). Pick a distinct true eigenvalue in the rectangle cluster with nonzero overlap, and denote its positive energy difference to the vacuum in this fixed operator by \(d_\eta\). For any sufficiently small \(\delta>0\) set \(\kappa=d_\eta/(|p|+3\delta/4)\), \(\gamma=\eta/\kappa\). The resulting exact Hamiltonian frequency is strictly in \((|p|+\delta/2,|p|+\delta)\). Then for sufficiently small \(a\) (depending on the fixed \(\delta\)), the whole corresponding true Wilson spectral cluster is in the same open shell, with a nonzero crossed overlap bounded away from zero as \(a\to0\). Constants for the limiting line are bounded along this compact family of \(\kappa\)'s. The shell receives a strictly positive lower bound independent of \(\delta\) in the iterated time-refined limit, though the coefficient can be small for small \(\eta\).

For \(P_h(Q)\) the matrix element is multiplied by a scalar between \(\lambda_j^{h-1}\) and \(\lambda_i^{h-1}\). The quotient of those factors is bounded below by \(e^{-a(h-1)\omega}\), with \(\omega\) in the fixed bounded band and \(ah\le B_+/2\). The true forward weight is therefore bounded below by the **original vacuum** probability times a fixed factor and the squared crossed overlap. That probability is uniformly positive in the time-refined fixed graph by the same kinetic heat bound used in the calibration proof, because \(\kappa\) stays bounded and positive and \(Na\ge B_->0\). No positive-energy thermal terms are subtracted. A vacuum line alone suffices to refute a bound uniform over this family based only on the corrected clock, even when all original higher-energy contributions are included. This does not prove that a single fixed \(\delta\)-independent theory in this family has a positive weight on infinitely many strictly timelike dyadic shells.

## 5. Scientific scope and next decisive test

The first-order cancellation comes from discrete energy conservation geometry; it is not a mass-generation mechanism. A conserved zero-momentum Hamiltonian density also occurs in a massless comparator. The \(p^2\) factor in (4) is a spatial difference, not a power of \(s=\omega^2-|p|^2\) on the fixed positive annulus. At \(\gamma=0\) the line's amplitude is zero; at nonzero interaction it is created by the actual signed magnetic commutator, and time-step correction cannot erase it. Finite spatial resolution breaks Lorentz restrictions; tuning \(\kappa\) changes the physical anisotropy rather than producing continuum null support. The [previous bare spacelike floor](2026-12-11-wilson-local-coupling-spacelike-floor.md) uses a different, strong-coupling fixed-isotropic-lattice local source; the [previous Hamiltonian-clock hot example](2026-12-10-wilson-hamiltonian-clock-detuning.md) uses a nonlinear mark and a vanishing spatial interaction. Neither entails the matched local energy vacuum line at strictly positive fixed Hamiltonian interaction. Internal result only; no originality verdict. The true native normalized stress, isotropic spatial refinement, retained exterior covariance, null exclusion, inverse-5/2 moment and common threshold remain open. The next viable approach must use the actual normalized source and a genuine spatial/Lorentz Ward or interacting near-cone estimate; do not continue retuning the time-only derivative as if it paid the timelike term.

[Exact internal checks](verify-wilson-calibrated-local-energy-line.mjs): 7,206 first-order matches, 14,412 rectangle difference checks, 14,412 unique parity-path checks on nonaliasing periodic graphs, 195 Haar/normalization identities and 840 original-body endpoint weight inequalities. The test is algebraic/geometry evidence, not simulation of the full Wilson spectrum or an external referee.

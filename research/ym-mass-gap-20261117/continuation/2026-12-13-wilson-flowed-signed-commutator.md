# Exact matched electric–magnetic Wilson flow derivative and its remaining bent-loop term

December 13, 2026 UTC · Track A C/D1 · exact base 74851ac87c6b770229bd0bc0bd6ff7d27de991b3 · ordered time limit at fixed spatial regulator, with volume-uniform thermal cell bounds in their stated scope.

**Result.** The correctly centered electric–magnetic coarse mark has an exact joint flow derivative on the unchanged compact Wilson law. The self-gradient contributions cancel into a double commutator and a matching magnetic multiplier. At zero spatial momentum the whole off-energy measure, after one explicitly determined scalar rescaling of the mark, has the **exact nonpositive** first derivative \(-(\kappa/\gamma)\omega^2\) times its original weight, retaining all hot states. For nonzero momentum the remaining local term is made entirely of distinct touching plaquettes, not isolated-face forces; it admits a same-period original-leg derivative bound of order \(t_*|\omega|+d(k)\) in dimensionless cell units. A perpendicular two-face witness proves that the local defect cannot be declared quadratic in momentum as an operator. This pays a genuine interacting infinitesimal comparison, not a bound on the unchanged physical normalized stress or a finite physical-flow extrapolation.

## 1. Differentiate the joint, already corrected mark

Use \(H=D+\gamma A\), \(D=-\Delta/(2\kappa)\), \(A=\sum_p h_p\), \(h_p=1-\Re U_p\), on the ordinary round product SU(2) link metric. Choose a periodic nonaliasing cubic spatial graph and take the ordered time limit at fixed spatial graph as in the [compact Wilson transfer reconstruction](2026-11-27-wilson-bridge-hamiltonian-limit.md) and [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf). All eigenvalues, kernels and \(p_i=e^{-B E_i}/Z_B\) are from the **unchanged** original regulated Hamiltonian and physical Gauss trace. The spatial Wilson flow has generator \(-\nabla A\) on these same links; it is used to evaluate sources only.

For a site profile \(f\), use \(\bar f_e\) equal to the endpoint average, \(\bar f_p\) the four-corner average, \(D_f=-\Delta_f/(2\kappa)\) with \(\Delta_f=\sum_e\bar f_e\Delta_e\), and \(A_f=\sum_p \bar f_p h_p\), \(c_f=\sum_p \bar f_p\). The parallel block tensor of length weights is \(W_f=\oplus_e\bar f_e I_e\). Put \(H_f=D_f+\gamma A_f\). Real profiles suffice; for complex Fourier profiles complexify afterwards with the true conjugate mark. The kinetic mark below is the [finite flux-ordered mark](2026-12-13-wilson-flowed-electric-contact.md), after both the state-dependent leading withdrawal and the finite ordering subtraction. Omitting either changes the question.

At flow time \(\tau\), let \(G_{\tau,f}=(D\Phi_\tau)^*W_fD\Phi_\tau\) (the tensor \(W_f\) on the target round metric) and \(S_{\tau,f}= -\operatorname{div}(G_{\tau,f}\nabla)/(2\kappa)-\gamma A_f\circ\Phi_\tau\). Thus \(S_{0,f}=D_f-\gamma A_f\). Differentiating the pullback yields \(\dot G_{0,f}=-(W_f\operatorname{Hess}A+\operatorname{Hess}A\,W_f)\) on the real smooth core. This follows by differentiating the covariant tangent map of the flow; \(W_f\) is parallel.

Let \(M_f=\tfrac12(W_f\operatorname{Hess}A+\operatorname{Hess}A\,W_f)\). The operator identity
\[
 [\Delta,[\Delta_f,A]]=4\operatorname{div}(M_f\nabla)+\Delta\Delta_f A
\tag{1}
\]
can be verified without ignoring curvature. The inner commutator is \(\Delta_f A+2W_f\nabla A\cdot\nabla\); in normal product coordinates the principal part of the outer commutator is \(4M_f:\operatorname{Hess}\). Both the full expression and the divergence operator are real formally self-adjoint, so their first-order difference is zero and the scalar value is obtained by applying to \(1\). This proves (1) separately from an intrinsic Bochner expansion. Next \([A,[D_f,A]]=\kappa^{-1}\langle\nabla A,W_f\nabla A\rangle\). Since \(\Delta_e h_p=3\Re U_p\) for \(e\in p\) and \(\sum_{e\in p}\bar f_e=4\bar f_p\), one has \(\Delta_f A=12(c_f-A_f)\) and \(\Delta\Delta_f A=144(A_f-c_f)\) exactly. Combining the electric pullback and \(\partial_\tau(-\gamma A_f\circ\Phi_\tau)|_0=\gamma\langle\nabla A,\nabla A_f\rangle\) gives
\[
 T_f:=\dot S_{0,f}+\frac{36}{\kappa}(A_f-c_f)
 =\kappa[H,[D_f,A]]+\gamma R_f,\quad
 R_f=\langle\nabla A,\nabla A_f-W_f\nabla A\rangle .
\tag{2}
\]
No external-field smallness was used. There is an equivalent **matched** identity, not an extra estimate:
\[
                  T_f=\kappa[H_f,[H,A]].                       \tag{3}
\]
Indeed \([D_f,D]=0\), and \([H,H_f]=\gamma([D,A_f]-[D_f,A])\). Consequently \(\kappa[A,[H,H_f]]=\gamma R_f\), and Jacobi gives (3). Only (2) immediately supplies the physical Bohr factor; replacing \(H_f\) by \(H\) at nonzero momentum in (3) would lose the actual interacting defect.

## 2. Rest-frame relative response on the unchanged measure

For \(f=1\), \(R_f=0\), \(H_f=H\). For every pair with \(\omega=E_i-E_j\ne0\),
\[
       (\dot S_{0,1})_{ij}
            =\frac{36/\kappa-\kappa\omega^2}{2\gamma}(S_{0,1})_{ij}.
\tag{4}
\]
This uses \(S_{0,1}=H-2\gamma A\) and does not apply a diagonal subtraction to a genuine transition. It includes common hot energies, any exact degeneracy is explicitly excluded only from the off-energy statement, and the identities are independent of \(B\).

Set \(b^2=\kappa\gamma\) and calibrate the comparison source at rest by \(\widetilde S_{\tau,1}=e^{-18\tau/b^2}S_{\tau,1}\), not by changing the Hamiltonian. In the forward, reverse or balanced original-period positive spectral measure restricted to \(\omega\ne0\),
\[
 \left.\partial_\tau \mu_{\widetilde S_{\tau,1},B}(d\omega)\right|_{\tau=0}
           =-\frac{\kappa}{\gamma}\omega^2\,\mu_{S_{0,1},B}(d\omega).
\tag{5}
\]
The exact eigenbasis yields this pairwise. At each finite graph the smooth source derivative has fixed elliptic graph-domain bounds in a compact flow-time interval, and the original Gibbs polynomial moment is finite; apply Hilbert–Schmidt Cauchy–Schwarz and graph-norm Taylor bounds to justify the off-energy derivative also in total variation. No vacuum replacement of the finite-temperature trace is used. This is not vanishing of \(S_{0,1}\), and does not bound its variance or promote this result to a fixed nonzero momentum cone. A free transverse quadratic mode can have the same initial \(\omega^2\) rate even in a gapless Maxwell limit.

## 3. Actual nonzero-momentum derivative norm without cutting hot legs

Use precisely the standing original-period [adaptive electric and instantaneous magnetic moment hypotheses](2026-12-12-wilson-opposite-edge-thermal-current.md#2-remove-the-scalar-contact-and-pay-a-genuine-nonlinear-current), including the stated dyadic spatial geometry, \(b\ge2,\ t_*=\sqrt{\kappa/\gamma},\ B\ge4t_*\) and bounded \(\log b/L\). The two needed actual local bounds are \(\|D_e\rho^{1/2}\|_2\le C/t_*\) and \(\|(1-(\Re U_p)^2)\rho^{1/2}\|_2\le C/b\), \(\rho=e^{-BH}/Z_B\) on the physical space. Works on the actual fixed graph and uniformly as these hypotheses permit, rather than from a total partition bound. Write \(F_p=1-(\Re U_p)^2\). The true first-order commutator satisfies
\[
 \|\kappa [D_e,A]\rho^{1/2}\|_2+
 \|\kappa \rho^{1/2}[D_e,A]\|_2\le C .
\tag{6}
\]
For each smooth eigenvector integrate by parts in the original ordinary link:
\(\int F_p|\nabla_e\psi|^2=2\kappa\Re\langle F_p\psi,D_e\psi\rangle+\frac12\int(\Delta_e F_p)|\psi|^2\).
The last term is bounded since \(\Delta_e F_p=8(\Re U_p)^2-2\), and the Gibbs sum of the middle bound is at most \(C\kappa/(b t_*)=C\). Use \(|\nabla_e h_p|^2=F_p\), bounded incidence, and \(|\Delta_e A|\le C\) in the explicit first-order formula for \([D_e,A]\). Skew adjointness on the eigenbasis gives the other thermal end. This is a genuine graph-domain estimate with source insertions, not an assumption that an arbitrary multiplier is bounded in an unweighted operator space.

For the remainder expand and symmetrize the exact finite incidence sum:
\[
 R_f=\sum_{e}\sum_{\{p,q\}\ni e,\ p\ne q}
          (\bar f_p+\bar f_q-2\bar f_e)\,
             G_{e,pq},\qquad
 G_{e,pq}=\langle\nabla_e h_p,\nabla_e h_q\rangle.              \tag{7}
\]
The terms \(p=q\) drop **identically**, because \(F_p\) is the same at all four incident edges and the four weights balance. There is no isolated-face remnant hiding in a bound. By Cauchy–Schwarz \(\|G_{e,pq}\rho^{1/2}\|_2\le C/b\) on either endpoint, from \(|G|^2\le F_pF_q\). At a unitary momentum profile \(f_k(x)=|\Lambda|^{-1/2}e^{ikx}\), let \(d(k)^2=\sum_j|1-e^{ik_j}|^2\). Each relative face-edge profile in (7), divided by the phase at the common edge, has magnitude \(\le C d(k)\); all edge Fourier factors in (6) are bounded by one. With \(T_f\) from (2), one obtains, for either forward or reverse \(w_{ij}=p_j\) or \(p_i\) and also \(w_{ij}=\sqrt{p_ip_j}\),
\[
 \frac1{|\Lambda|}\sum_{\substack{k,i,j\\
     (t_*\omega)^2+d(k)^2>0}}
      w_{ij}\frac{|(t_* T_{f_k})_{ij}|^2}
                    {(t_*\omega)^2+d(k)^2}\le C,\qquad
                 \omega=E_i-E_j .                            \tag{8}
\]
For the first numerator on (2), the factor \(t_*\omega\) acts on \(\kappa[D_f,A]\); bound its division by the denominator's square root, use finitely many Fourier edge factors and Plancherel. For the second, use (7), the factor \(d(k)\) and \(t_*\gamma/b=1\) before the same Plancherel argument on finitely many adjacent pair types anchored at their shared edge. The zero denominator term vanishes exactly. This is a bound on the **corrected derivative** in cell units, valid in every indicated band and no thermal cutoff. For \(t_*\sim a_s\) and \(k=a_s p\) with physical frequencies and momenta bounded it gives \(O(a_s)\) in the averaged dimensionless norm, but a fixed physical spatial diffusion time uses \(\tau\) of order \(a_s^{-2}\). Even multiplying the infinitesimal estimate by that scale would not be small, and is not a justified integration of the true nonlinear flow.

## 4. Where a linear spatial defect actually survives

Orient two perpendicular faces \(p=(x,y),q=(x,z)\) around their common \(x\)-edge based at zero and take spatial torus side at least five. For their six-edge bent perimeter \(\Gamma\), fixing all other links and varying \(U_e\) gives linear quaternion forms \(w_p=\Re U_p,w_q=\Re U_q\); their Euclidean coefficient dot product is \(w_\Gamma=\Re U_\Gamma\). This follows by orienting the two faces oppositely at the common link: if \(w_p=\Re(U_e A_p),w_q=\Re(U_e^{-1} A_q)\), the two coefficient vectors have dot product \(\Re(A_p A_q)\). Hence \(G_{e,pq}=w_\Gamma-w_p w_q\). Product Haar's exact four-coordinate second moment gives \(\int dU_e\,w_p w_q=w_\Gamma/4\). The original fundamental perimeter character \(\psi_\Gamma=2w_\Gamma\) is a unit Haar vector, so
\[
 \langle \psi_\Gamma,G_{e,pq}\rangle_{\rm Haar}=3/8 .
\]
No other adjacent pair contributes to this coefficient: independent link-center parity requires the same six outer edges; each of its two faces would have to contain three boundary edges. For the perpendicular perimeter only the two displayed faces have that property. This is a statement about the actual compact multiplication operator; it is not an inference that full Gibbs states are Haar. For \(k\) along \(y\), the coefficient multiplying this pair in (7) is \(f_k(0)(e^{ik_y}-1)/2\). Therefore the exact bent-loop coefficient of \(R_{f_k}\) is \(3 f_k(0)(e^{ik_y}-1)/16\). This rules out an algebraic claim of universal second-order spatial cancellation for this operator. It does not preclude an interacting physical-band suppression or provide a thermal near-null lower. Opposite coplanar pairs alone miss this witness.

## 5. Scope and next step

The construction uses the exact signs, time alignment and withdrawals of the [two-slice electric calibration](2026-12-13-wilson-flowed-electric-contact.md). Equations (5), (7) and (8) are for that signed Hamiltonian cell on a true interacting original law, not the literal [pinned scalar hierarchy](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) at simultaneous logarithmic Wilson refinement. Pair creation/scattering in the Maxwell control, gapless low spectral weights and extensive gapped thermal transitions remain compatible with (8). The absolute ambient exterior means, finite fixed-output nonlinear flow stability, and the inverse-5/2 stress moment remain unpaid. The next test needs actual finite-flow source-weighted control or a bound on the original normalized trace, not another zero-momentum derivative or an unproved extension of the first-order cancellation.

[Fixture](verify-wilson-flowed-signed-commutator.mjs) reiterates 1,024 exact noncommuting Jacobi matches with literal commuting magnetic multipliers, 512 exact quaternion second-moment contractions, the unique bent perimeter incidence and 128 isolated-face cancellations. These checks are not a numerical continuum experiment or external review.

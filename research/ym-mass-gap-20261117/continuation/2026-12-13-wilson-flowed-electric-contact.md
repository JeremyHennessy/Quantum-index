# A real two-slice Wilson flow needs a configuration-dependent electric counterterm

December 13, 2026 UTC · Track A C/D1 · exact base 899399e943c0472fba18ccfcb141c94c31121d85 · fixed spatial regulator and time-refined compact Wilson law.

**Result.** A gauge-covariant spatial flow may be applied to both endpoints of an electric Wilson chord on the actual fixed-spatial, original-period interacting law. But it cannot simply inherit the bare rotor's **constant** electric contact. The necessary leading electric withdrawal is the original-coordinate trace of the squared flow Jacobian. For the spatial Wilson gradient flow this is nonconstant at **every** positive flow time. If only a scalar is subtracted, the leftover produces divergent squared weight in a genuine bounded positive Bohr band of the unchanged compact Hamiltonian. An explicit symmetric local multiplication withdrawal and explicit finite ordering term give a well-defined signed two-slice electric–magnetic mark with an original-period two-endpoint comparison. This is an actual interacting source construction and falsification of its naive variant; it does not identify the resulting physical-scale source with the pinned normalized trace or pay the missing physical infrared moment.

## 1. The gauge-aligned chord is an ordinary operator identity

Fix a finite nonaliasing spatial cubic graph, including an embedded contractible box with at least one face. The actual time-refined Wilson Hamiltonian on product probability Haar is
\[
 H=D+V,\qquad D=-\Delta/(2\kappa),\quad
 V=\gamma\sum_p (1-\Re U_p),\qquad \kappa>0,\ \gamma>0 .
\]
Use the full ambient \(V\), not a box-isolated equilibrium law. Use the physical Gauss-invariant subspace for traces, the original positive period \(B\), and the raw kernel \(P_\ell=e^{-\ell H}\) in a short marked slab of length \(0<\ell<B/4\). This is the ordered fixed-spatial [Wilson transfer limit](2026-11-27-wilson-bridge-hamiltonian-limit.md), not a stochastic-link update. See [Lüscher's positive transfer](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf). No restriction on thermal common energies is imposed.

Let \(\Phi\) be a smooth vertex-gauge-equivariant map of spatial links to spatial links, such as the within-box gradient flow of its own spatial Wilson action, identity outside. At finite graph it is a smooth ODE on the compact product group (compare the different four-dimensional [Wilson flow](https://arxiv.org/abs/1006.4518) for the standard flow setup). At upper and lower time slices first align them by the actual temporal parallel transports. Gauge covariance makes the sum of squared Euclidean quaternion chord lengths invariant under the remaining common gauge transformation. For the quaternion coordinate \(f_\alpha\) of a selected output link, write \(F_\alpha=M_{f_\alpha}\), and let \(w_\alpha=w_e\) be its real coefficient, constant across that link's four coordinates. With \(q_\Phi(x,y)=\sum_\alpha w_\alpha(f_\alpha(x)-f_\alpha(y))^2\), its exact marked kernel in temporal gauge is
\[
 L_{\ell,\Phi}=\sum_\alpha w_\alpha [F_\alpha,[F_\alpha,P_\ell]].
\tag{1}
\]
The quaternion chord is exactly \(2(1-\Re U'_e U_e^{-1})\) with flowed aligned endpoints. This is not a small-angle replacement. Individual coordinates need not be gauge invariant, so apply (1) upstairs, then restrict the **contracted** mark. Inserting Gauss projections between the individual \(F_\alpha\) would change the result. The long unmarked arc has the true original Gauss closure.

Define the multiplication \(C_\Phi=\kappa^{-1}\sum_\alpha w_\alpha|\nabla f_\alpha|^2\), with derivatives in the **input** product metric, and \(A_\alpha=[F_\alpha,H]\). The direct product rule gives \([F_\alpha,[H,F_\alpha]]=\kappa^{-1}M_{|\nabla f_\alpha|^2}\); this is the usual [diffusion square field](https://www.math.univ-toulouse.fr/~ledoux/LevyGromov.pdf#page=6), not a postulated stochastic independence. Taylor on the raw core yields
\[
 L_{\ell,\Phi}
 =\ell C_\Phi-\tfrac12\ell^2\{H,C_\Phi\}
       +\ell^2\sum_\alpha w_\alpha A_\alpha^2+O_{\rm gr}(\ell^3).
\tag{2}
\]
The sign follows from the two derivatives of \(H^2\), including the term \(2[F_\alpha,H]^2\). The remainder means a norm bound after right multiplication by \((1+H)^{-3}\) at the fixed graph. Indeed \(P_\ell=1-\ell H+\ell^2H^2/2+R_\ell\), \(\|R_\ell (1+H)^{-3}\|\le\ell^3/6\). Multiplication by each smooth coordinate and its square is bounded on the order-three graph domain by compact ellipticity. No semiclassical typical-path estimate is needed here.

## 2. The corrected kinetic source, ordering and exact spectral comparison

Subtract \(\frac{\ell}{2}\{C_\Phi,P_\ell\}\) in (1) **before** applying the native electric scale \(-\kappa/(2\ell^2)\). The limiting differential operator is \(K_\Phi=-\frac{\kappa}{2}\sum_\alpha w_\alpha A_\alpha^2\). Since \(A_\alpha=\kappa^{-1}(\nabla f_\alpha\cdot\nabla+\frac12\Delta f_\alpha)\), write
\[
 K_\Phi=-\frac1{2\kappa}\operatorname{div}(G_\Phi\nabla)+W_\Phi,\qquad
 G_\Phi=\sum_\alpha w_\alpha\nabla f_\alpha\otimes\nabla f_\alpha,
\]
\[
 W_\Phi=-\frac1{2\kappa}\sum_\alpha w_\alpha
     \left(\tfrac12\langle\nabla f_\alpha,\nabla\Delta f_\alpha\rangle
            +\tfrac14(\Delta f_\alpha)^2\right).
\tag{3}
\]
In particular a second **finite** multiplication term matters if the target is the flux-ordered operator rather than the sum of squares. All contracted coefficients are gauge covariant or gauge invariant as appropriate. For the original unflowed coordinates, on one unit three-sphere \(\sum f_\alpha^2=1,\ \Delta f_\alpha=-3f_\alpha,\ \sum\nabla f_\alpha\otimes\nabla f_\alpha=g_{\rm link}\). Thus \(C_{\rm id}=3\sum_e w_e/\kappa\), \(W_{\rm id}=9\sum_e w_e/(8\kappa)\), and the flux-ordered term is exactly \(\sum_e w_eD_e\). The finite constant follows from the intrinsic round metric; subtracting a contact on a Euclidean tangent space alone would not derive it.

Let \(V_\Phi\) be the chosen equally supported signed magnetic partner, the original declared real weighted plaquette prices evaluated on the flowed spatial links. Define the full mark
\[
 B_{\ell,\Phi}
   =-\frac{\kappa}{2\ell^2}\left(L_{\ell,\Phi}
                        -\tfrac{\ell}{2}\{C_\Phi,P_\ell\}\right)
                    -\tfrac12\{W_\Phi+V_\Phi,P_\ell\}.
\]
Its target \(S_\Phi=-\operatorname{div}(G_\Phi\nabla)/(2\kappa)-V_\Phi\) keeps both parts, and at \(\Phi=\mathrm{id}\) gives the usual stated signed Hamiltonian cell with its literal weights. Equations (2)–(3) imply
\[
 \|(B_{\ell,\Phi}-P_{\ell/2}S_\Phi P_{\ell/2})(1+H)^{-3}\|
                  \le C_{\Phi,\kappa,\gamma,\Lambda}\ell.        \tag{4}
\]
In using (4), the template's finite terms are not claimed to be the entire calibrated relativistic trace. The order-two operator \(S_\Phi\) maps graph order \(k+1\) to \(k\) on the compact graph. Expanding the two auxiliary exterior half steps therefore costs \(O(\ell)\) on graph order two and justifies the comparison, including the actual magnetic placement.

Let \(p_j=e^{-BE_j}/Z_B\) at the true physical energies. Interpret the recovered midpoint entries solely as \(A_{\ell,ij}=e^{\ell(E_i+E_j)/2}(B_{\ell,\Phi})_{ij}\); no bounded inverse heat operator is claimed. In the forward law at \(|E_i-E_j|\le\Omega\), its squared error from \(S_{\Phi,ij}\) is at most
\[
 C^2\ell^2 e^{\ell\Omega}Z_B^{-1}
       \operatorname{Tr}_{\rm G}\big[(1+H)^6 e^{-(B-2\ell)H}\big].
\tag{5}
\]
Indeed the depadding exponential is at most \(e^{2\ell E_j+\ell\Omega}\), and the squared error sums by columns using (4). The real mark is self-adjoint, so the reverse law has the same bound and the cold max weight is paid by their sum. The balanced law, with no Bohr cutoff, is bounded by \(C^2\ell^2 Z_B^{-1}\operatorname{Tr}_{\rm G}[(1+H)^6e^{-(B/2-\ell)H}]\): after depadding discard the nonnegative other endpoint weight only **inside** the graph-error estimate. Both formulas retain all common hot energies. These full finite-graph comparisons cost a polynomial heat moment and allow polarization with other properly weighted marks; no uniform estimate of the expanding spatial heat trace or relative error at a vanishing signal is assumed.

For the **literal** compact temporal Wilson one-step \(T_a\), its [uncapped kinetic expansion on graph order three](2026-12-11-wilson-calibrated-time-scale.md) and the symmetric magnetic sandwiches give \(T_a=I-aH+a^2(H^2/2-D/(2\kappa))+O_{\rm gr}(a^3)\) in the fixed spatial setting. Replacing \(\ell\) in the symmetric leading withdrawal by \(a+a^2/(2\kappa)\), while retaining scale \(a^{-2}\), cancels the extra \(a^2 C_\Phi/(2\kappa)\) in (2). This is a mark-only clock correction on the true compact graph core, not a change of the law. Equations (4)–(5) for **every thermal leg** above are stated for the ordered time-limit heat kernel; we do not apply the \(H\)-graph estimate to unrestricted eigenvectors of \(T_a\) to assert a simultaneous time/spatial lattice result.

## 3. Falsify scalar centering in the actual interacting physical trace

Take the entire selected box's output links with weights one under its spatial Wilson gradient flow \(\Phi_\tau\), generated by negative gradient of \(\sum_{p\ {\rm in\ box}}(1-\Re U_p)\). This produces \(C_{\Phi_\tau}=\kappa^{-1}\operatorname{tr}(D\Phi_\tau^* D\Phi_\tau)\) on the box link coordinates. At all-central link configurations the flow is stationary: the first variation of each plaquette trace is zero. At a stationary central field the differential is \(D\Phi_\tau=\exp(-\tau \mathcal H)\) with \(\mathcal H\) the real product-metric Hessian of the box potential. Every link adjoint there is identity. For a face of sign \(w_p=\pm1\) the Hessian is \(w_p\,d_p^* d_p\otimes I_3\), where \(d_p\) is the signed four-link row. This follows by twice differentiating the quaternion product: the commutator terms have zero real part at a center element. At all-positive center links \(H_+=\sum_p d_p^*d_p\otimes I_3\). Flipping the sign of one box link incident on a face gives \(H_-=H_+-R\) with \(R=2\sum_{p\ni e}d_p^*d_p\otimes I_3\ne0\). For every \(\tau>0\),
\[
 C_{\Phi_\tau}(U_-)-C_{\Phi_\tau}(U_+)
 =\frac{2\tau}{\kappa}\int_0^1\operatorname{tr}
       (R e^{-2\tau(H_+-vR)})\,dv
 \ \ge\ \frac{2\tau}{\kappa}e^{-2\tau\|H_+\|}\operatorname{tr}R>0 .
\tag{6}
\]
Only the cyclic differentiated **trace** is used, not operator monotonicity of the exponential. The minus field also has a negative quadratic direction along that flipped link. These configurations certify nonconstancy; no assertion about the population near them, or decay on the full Gibbs law, is inferred from a center point. For initial small flow time the exact first derivative is independently \(C'_{\Phi_0}=-2\Delta \sum_p (1-\Re U_p)/\kappa=-24\sum_p\Re U_p/\kappa\), since each plaquette has four link Laplacians \(3\Re U_p\).

For fixed \(\tau>0\) and fixed graph the true compact \(H\) has a strictly positive and simple ground vector \(\psi_0\), by the positive heat kernel on a connected compact manifold. Gauge invariance puts it in the physical space. Because \(C_{\Phi_\tau}\) is smooth, gauge invariant and not constant, \(C_{\Phi_\tau}\psi_0\) is not proportional to \(\psi_0\); its component in some **bounded, separated positive physical excitation band** is nonzero. Equation (2) then shows the mark scaled by \(-\kappa/(2\ell^2)\) but centered by only any scalar (even an \(\ell\)-dependent one) has band amplitude \(-\kappa C_{\Phi_\tau, i0}/(2\ell)+O(1)\). Midpoint depadding, bounded magnetic and ordering terms are \(O(1)\) on that band. The exact original \(p_0>0\) gives squared forward weight at least \(c_{\Phi,B,\Lambda}\ell^{-2}\). The divergence is an off-energy effect, so removing a mean or a zero-frequency plateau does not remove it. It is not a claim about how close this band is to the cone, or about a positive mass threshold in a volume/mesh limit. The conclusion also explains why using constant contact from the Abelian **linear** flow comparator is not adequate for a nonlinear compact flow.

## 4. Limits and next decisive test

This pays the **first necessary operator calibration** for keeping the electric part in the two-slice coarse measurement, on the actual interacting fixed-spatial theory. The nonlinear contact itself cannot be dropped as a harmless absolute comparison error. The construction is compatible with the [same-law short-arc idea](2026-12-13-wilson-short-arc-quotient-band.md), but (4)–(6) do not uniformly control the derivatives of a flow at fixed *physical* spatial scale or connect \(S_\Phi\) to the [literal pinned stencil](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md). The Maxwell scalar polarization, gapped-hot near-null, hidden states, correlated exterior, and rare-source amplification controls remain. The existing Ward budget and missing inverse-5/2 moment are unchanged. Next obtain an actual source-weighted comparison of the **corrected** joint mark to the native normalized stress at fixed physical scale, or an interacting ambient bound; no further scalar-only regression or retiming alone.

[Independent fixture](verify-wilson-flowed-electric-contact.mjs) checks 1,024 exact noncommuting clock and withdrawal identities, 3,600 spherical ordering evaluations and a one-face sign-flipped compact Hessian (five positive times). The spectral theorem and the nonconstant ambient contact proof are analytical, not inferred from a finite matrix or a numerical Wilson run. No external referee or novelty claim.

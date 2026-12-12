# Opposite-edge Wilson current: where electric and magnetic strength can cancel

December 12, 2026 UTC · Track A C/D1 · exact base 78f9e03e46054148ba6ff6c02151ffa6c0d14937 · research only.

**Result.** On the original, fully interacting, time-refined compact Wilson law, the exact spatial transport current for a symmetric cell energy can be written using opposite edges of a plaquette. Each elementary current is an actual Haar-divergence-free vector field, kills every function of its own plaquette trace and acts nontrivially on a touching plaquette. Its original Gibbs norm is uniformly bounded in cell units under the already qualified electric and magnetic moment hypotheses, **without** a kinetic cutoff, near-flat condition or assumption that an arbitrary multiplier acts boundedly on the thermal operator space. A volume-uniform momentum-averaged inequality controls the difference between the complete signed source and its negative twice-magnetic part on all windows with small momentum-to-frequency ratio. At zero spatial momentum and strictly positive frequency the electric and magnetic terms **reinforce**, rather than cancel, in electric minus magnetic. This shows a specific limitation of the proposed sign-cancellation mechanism; it does not yield a near-null or fixed-separation decay bound.

## 1. Exact original-setting divergence

Take the ordered time limit at fixed periodic cubic spatial graph as in the [native Hamiltonian result](2026-12-12-wilson-electric-guard-light-front.md). Use the Kogut–Susskind electric normalization and full Gauss restriction, ordinary product SU(2) probability Haar upstairs, and the actual original period \(B\). See [Lüscher's positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349) for the foundational transfer, and [the local calibrated mark](2026-12-11-wilson-calibrated-local-energy-line.md) for the precise symmetric cell stencil and its literal time-refined identification. Define
\[
 D_e=-\Delta_e/(2\kappa),\quad D=\sum_e D_e,\quad
 v_p=\gamma h_p,\quad h_p=1-\Re U_p,\quad V=\sum_p v_p,\quad H=D+V .
\]
An additive constant in \(H\) cancels in every normalized Gibbs value. For a site function \(f\), set \(D(f)=\sum_e\overline f_eD_e\), \(V(f)=\sum_p\overline f_pv_p\), where the edge and face bars average the two endpoints and four corners, respectively. Put \(H(f)=D(f)+V(f)\) and \(S(f)=D(f)-V(f)\). This \(S\) is the specified signed **Hamiltonian cell**, not an identification with a renormalized continuum trace. Use \(f_k(x)=|\Lambda|^{-1/2}e^{ikx}\) on the spatial grid, with \(k\) dimensionless. Bars on \(f\) in this definition denote averaging, not complex conjugation.

The known current identity on the common smooth core is
\[
 [H,H(f)]=\sum_p\sum_{e\in p}(\overline f_p-\overline f_e)[D_e,v_p].
\]
Regroup the four terms on each \(\mu\nu\) face \(p\) based at \(x\) into opposite pairs. Denote its parallel \(\mu\) edges \(e_{\mu,0},e_{\mu,1}\), on the lower and upper \(\nu\) side, and define the \(\nu\) pair by interchange. Define
\[
 J_{x,\mu\nu}^{\mu}=[D_{e_{\mu,0}}-D_{e_{\mu,1}},v_p],
 \qquad J_{x,\mu\nu}^{\nu}=[D_{e_{\nu,0}}-D_{e_{\nu,1}},v_p].
\]
If \(\widehat J_{\mu\nu}^{\mu}(k)=\sum_x f_k(x)J_{x,\mu\nu}^\mu\), the regrouping is exact:
\[
 [H,H(f_k)]=\sum_{\mu<\nu}
 \left(g_{\mu\nu}^{\mu}(k)\widehat J_{\mu\nu}^{\mu}(k)
       +g_{\mu\nu}^{\nu}(k)\widehat J_{\mu\nu}^{\nu}(k)\right),\qquad
 g_{\mu\nu}^{\mu}=-\tfrac14(1+e^{ik_\mu})(1-e^{ik_\nu}).
 \tag{1}
\]
The other coefficient interchanges \(\mu,\nu\). In dimension three the six coefficients satisfy
\[
 \sum_{\mu<\nu,i=\mu,\nu}|g_{\mu\nu}^i(k)|^2\le \tfrac12 d(k)^2,\qquad
 d(k)^2=\sum_{j=1}^{3}|1-e^{ik_j}|^2.
\]
This is a signed difference, not an unsigned local propagation matrix. It is exactly zero at \(k=0\). Equivalently the site-weight current is an explicit sum of discrete gradients in the transverse direction. No continuum or conservation assumption is imposed at nonzero mesh.

## 2. Remove the scalar contact and pay a genuine nonlinear current

Fix any one of these opposite pairs \(e,e'\). With the other variables fixed a plaquette trace is a real linear function on the unit quaternion sphere at the varying link, with unit coefficient vector. This holds also when the link is inverted. In the round unit metric,
\[
 \Delta_e h_p=3w_p,\qquad |\nabla_e h_p|^2=1-w_p^2,\qquad w_p=\Re U_p ,
\]
with the same identities at \(e'\). Thus the multiplication (Laplacian) contacts cancel **exactly** in the difference:
\[
 J=-\frac{\gamma}{\kappa}
 \left(\nabla_e h_p\cdot\nabla_e-\nabla_{e'}h_p\cdot\nabla_{e'}\right).
 \tag{2}
\]
Its raw Haar divergence is zero. It is real, skew symmetric on the smooth core, Gauss invariant as a commutator of two Gauss-invariant operators, and \(J h_p=0\) since the two gradient lengths agree. It annihilates \(F(h_p)\) for every smooth \(F\), not just the Haar constant or a first perturbative plaquette state.

The current is not zero on the physical space. On a nonaliasing cubic torus choose a perpendicular plaquette \(q\) sharing \(e\) and not \(e'\). Put every link except \(e\) at the identity, and set \(U_e=\exp(\theta Q)\) for a unit imaginary quaternion \(Q\), \(0<\theta<\pi\). With the other links frozen, both \(w_p\) and \(w_q\) are \(\Re U_e\) independently of the traversal orientation. So
\[
 J h_q=-\gamma\sin^2\theta/\kappa\ne0
\]
at this field. This shows nonzero action on an actual neighboring gauge-invariant observable by continuity, not a claim about how that open set is populated in a physical limit. It is the explicit local multi-plaquette piece that remains after an exact single-plaquette cancellation.

For the thermal budget put \(b=\sqrt{\kappa\gamma}\ge2\), \(t_*=\sqrt{\kappa/\gamma}\), \(\rho=e^{-BH}/\operatorname{Tr}_{\rm G}e^{-BH}\). Use the common hypotheses of the [adaptive electric guard](2026-12-12-wilson-adaptive-electric-guard.md) and [instantaneous magnetic endpoint](2026-12-12-wilson-magnetic-endpoint-bridge.md), in particular the specified dyadic tori, \(B\ge4t_*\), bounded \(\log b/L\), and the fixed-spatial time-limit order. They give the actual moments \(\|D_e\rho^{1/2}\|_2\le C/t_*\), \(\|(1-w_p^2)\rho^{1/2}\|_2\le C/b\). These are same-period bounds, not conditioned fields. Set \(F=1-w_p^2\). For each smooth physical eigenvector \(\psi\) extended as a smooth invariant function upstairs, integration by parts in the selected ordinary link yields
\[
 \int F|\nabla_e\psi|^2
  =2\kappa\,\Re\langle F\psi,D_e\psi\rangle
    +\tfrac12\int(\Delta_e F)|\psi|^2,\qquad \Delta_e F=8w_p^2-2\le6.
\]
Indeed the additional term arises by integrating the derivative of \(\Re(\overline\psi\,\nabla\psi)=\nabla|\psi|^2/2\). This argument uses qualified second moments only and never multiplies unbounded Gibbs-space adjoint operators. Apply it to the Gibbs eigenbasis sum, first at finite energy then pass by convergence of the displayed moments (the left side is nonnegative). By Hilbert–Schmidt Cauchy–Schwarz the right side is bounded by \(2C\kappa/(b t_*)+3=2C+3\). Therefore
\[
 \|t_*^2 J\rho^{1/2}\|_2+\|t_*^2\rho^{1/2}J\|_2\le C.
 \tag{3}
\]
The first inequality follows from (2) and the pointwise Cauchy–Schwarz \(|\nabla_e h_p\cdot\nabla_e\psi|^2\le F|\nabla_e\psi|^2\); the other side follows from skew symmetry by closure or the identical weighted eigenbasis computation. Matrix elements of \(J\) are legitimate since compact elliptic regularity gives each physical eigenvector smooth upstairs. The balanced quadratic Gibbs norm also satisfies this bound by the arithmetic–geometric mean of its two endpoint weights. This is **source-restricted**, in contrast to the [unbounded action of a generic multiplier on a Gibbs operator space](2026-12-12-wilson-quantum-thermal-flux-obstruction.md). In particular, we have not replaced the ambient Wilson law by a free oscillator, discarded a rare field, or independently truncated the two Bohr legs.

## 3. Interacting spectral inequality and sign comparison

For a set \(\mathcal W\) of pairs \((k,\omega)\) with \(\omega\ne0\), define a window norm, for any family of probe matrices \(A(k)\), by
\[
 \|A\|_{\mathcal W,B}^2=
 \frac1{|\Lambda| Z_B}\sum_{\substack{k,m,n:\\(k,E_m-E_n)\in\mathcal W}}
       w_B(E_m,E_n)\,|A(k)_{mn}|^2 .
\]
Here \(w_B=e^{-BE_n}\) for the forward law; one may use \(e^{-BE_m}\) for the reverse law or \(e^{-B(E_m+E_n)/2}\) for the balanced law. Use any one convention consistently. This is an average over discrete spatial momentum modes with a separate unitary Fourier normalization; it is not a bound at every individual momentum. No high common energy is excluded. Let
\(r_{\mathcal W}=\sup_{\mathcal W} d(k)/(t_*|\omega|)\).
On each genuine physical matrix element the commutator in (1) is \((E_m-E_n)H(f_k)_{mn}\). By the exact coefficient bound, spectral Cauchy–Schwarz, and Plancherel in the endpoint operator Hilbert norm for each current component,
\[
 \|t_*H(f_\cdot)\|_{\mathcal W,B}^2
 \le \frac{r_{\mathcal W}^2}{2|\Lambda|}
        \sum_{\mu<\nu,i}\sum_x \|t_*^2 J_{x,\mu\nu}^i\|_{\mathrm{Gibbs},B}^2
 \le C r_{\mathcal W}^2.                                             \tag{4}
\]
The unbalanced endpoint case follows directly from (3), not by converting from balanced and paying \(e^{B\omega/2}\). More strongly, insert \((t_*\omega/d(k))^2\) into the squared **dimensionless** energy-density weight on \(d(k)>0,\omega\ne0\) to obtain the same bound \(C\) for the full weighted window; this follows by applying (1) once before taking any supremum. This is an actual uniform current envelope in cell units, not a claim of small current spectral mass in a thin physical shell.

With \(\mathcal V=t_*V(f_\cdot)\) and \(\mathcal S=t_*S(f_\cdot)\), the identity \(\mathcal S+2\mathcal V=t_*H(f_\cdot)\) yields
\[
  \big|\|\mathcal S\|_{\mathcal W,B}-2\|\mathcal V\|_{\mathcal W,B}\big|
             \le C r_{\mathcal W},\qquad
  \Re\langle t_*D(f_\cdot),\mathcal V\rangle_{\mathcal W,B}
             \le -\|\mathcal V\|_{\mathcal W,B}^2
                        + C r_{\mathcal W}\|\mathcal V\|_{\mathcal W,B}.
 \tag{5}
\]
In particular wherever the measured magnetic norm exceeds the current allowance, its interference with electric in the **oppositely signed** source is constructive up to that allowance. At \(k=0\) the stronger pairwise relation is exact: \(D(f_0)_{mn}=-V(f_0)_{mn}\) for every nonzero \(\omega\), because \(H(f_0)=|\Lambda|^{-1/2}H\). Consequently the full positive signed weight there is exactly four times magnetic weight, with every common energy retained. This is true also at arbitrarily small **positive** Bohr differences. It says nothing about the exactly zero-energy-difference block and gives no permission to subtract a locally weighted energy density as if it were conserved. It does not presume magnetic weight actually exists in a particular Wilson window. Formula (4) is a genuine nonzero-momentum, quantitative extension of the rest identity, not a relabeling of that algebra.

The [typical chord representation](2026-12-12-wilson-typical-chord-source.md) applies to the same signed stencil and exact interacting law, at fixed finite spatial regulator or under its ordered polynomial error allowances. It permits an implementation of (5) with electric chord finite-time insertions without requiring their variance at equal time to converge; it does not change the exact current calculation or pay a missing relative spectral precision.

## 4. Negative controls and actual remaining scale

For a soft, single transverse Maxwell oscillator of frequency \(m>0\), \(D-V=-(m/2)(a^2+(a^\dagger)^2)\). At positive frequency \(2m\) its exact balanced thermal weight is \(m^2 z/(2(1-z)^2)\), \(z=e^{-Bm}\), from summing \((n+1)(n+2)\) over the *original* occupation numbers. It tends to \(1/(2B^2)\) as \(m\downarrow0\), not to zero; the forward weight has the same limit with the numerator \(z\) omitted. This is a frequency-compressed oscillator control, not a Wilson spectral lower bound or a volume-normalized Maxwell limit. It falsifies any generic low-frequency suppression inferred solely from the signed rest identity plus a uniform local thermal norm. The [actual anisotropic hot doublets](2026-12-12-wilson-signed-hot-detuning.md) already falsify vacuum gap alone in the compact interacting setting, while the [static Maxwell power law](2026-12-12-maxwell-static-signed-floor.md) keeps long-distance covariance distinct.

At spatial spacing \(a\), \(d(k)=a|p|+O(a^3|p|^3)\) on fixed finite momenta with \(k=ap\). In the usual bounded-speed comparison \(a/t_*\) is order one. On the physical near-null annulus \(\omega\sim|p|\) the ratio in (4) therefore has no small factor in \(s=\omega^2-|p|^2\); as \(\omega\to0\) at a fixed \(k\ne0\) it can grow. No geometric rearrangement of (1) alone will make that estimate a near-null upper. Gauge neutrality, thermal tails, relative rare-error controls and coherent-field tests do not supply a small **retained** flux window either. What can change the strategy is an actual sign-sensitive interacting estimate for the multi-plaquette part of (2) in a fixed physical spectral window, or a direct control of the surviving magnetic propagation; another contact or norm envelope is insufficient. The inverse-\(5/2\) moment, true isotropic source normalization, continuum null exclusion and a common dense-state positive gap all remain open.

[Reproducible structural checks](verify-wilson-opposite-edge-thermal-current.mjs) independently check quaternion identities and the moving-axis orientation, the touching-plaquette witness, exact Fourier coefficients and the current-window inequalities in forward/reverse/balanced positive matrix weights, with the soft oscillator as an independent check. These are checks of the formulas, not an external referee or simulations of the compact interacting spectrum.

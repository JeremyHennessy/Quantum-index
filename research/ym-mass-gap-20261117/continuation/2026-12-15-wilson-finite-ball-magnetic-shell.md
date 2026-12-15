# A finite-ball estimator for the actual Wilson magnetic soft shell

December 15, 2026 UTC · Track A D1 · exact base 48f54820953859865c7693ca7907b238f18ebd52. Research only.

**Result.** A positive, frequency-localized **commutator** test that majorizes an entire dyadic magnetic shell can be evaluated with exponentially small absolute error from one source-local reduced state of the unchanged compact Wilson law. Its time kernel has support out to \(1/(2\eta)\) in cell units. In particular it needs no globally small excited-state heat trace, no spectral cutoff on the common thermal energy, and no change of the original period. A separate precise local thermal-to-vacuum sufficient condition follows. The necessary smallness of the actual local signal is **not** established; the localization theorem separates the missing dynamical/state estimate from its infrared and spatial costs.

## 1. A positive window with compact time support

Use the cell units, fixed \(b\), dyadic spatial tori and actual ordered time-refined Hamiltonian \(\mathcal H=D+M\) in the [quadratic moving-shell debit](2026-12-15-wilson-quadratic-moving-shell-debit.md). Let \(A_x=M_x\), the actual bounded magnetic share of the symmetric cell. The original-period normalized Gauss Gibbs state is \(\rho\). Keep fixed-volume spectra until the inequalities are established. Let \(\omega=E_j-E_i\); for \(\omega>0\) let the positive measure \(d\mu_{\rho,k}^{c}(\omega)\) have weights \((\rho_i-\rho_j)|A(k)_{ji}|^2\), with \(A(k)=|\Lambda|^{-1/2}\sum_x e^{ikx}A_x\). This differs from the forward measure by \(1-e^{-\mathcal B\omega}\). The spectral test selects true physical Hamiltonian differences, not electric representations.

Fix an integer \(m\ge2\). Let \(u\) be the uniform probability density on \([-1/(4m),1/(4m)]\), \(\phi=u^{*m}\), \(g=\phi*\phi\), so \(g\) is supported on \([-1/2,1/2]\). Define \(\widehat\phi(s)=\int e^{-its}\phi(t)dt=\operatorname{sinc}(s/(4m))^m\), and \(h_\eta(\omega)=(\omega/\eta)|\widehat\phi(\omega/\eta)|^2\). Integration by parts in \(g\) gives
\[
 h_\eta(\omega)=\int e^{-it\omega} w_\eta(t)dt,\qquad
 w_\eta(t)=-i\eta g'(\eta t),\qquad
 \|w_\eta\|_1\le4m .
\]
The last bound uses the variation of a single top hat and the unit \(L^1\) mass of the other factors. Thus the support is exactly contained in \(|t|\le T=1/(2\eta)\). Unlike a compactly supported smooth frequency mask, it gives no uncontrolled time tail. The odd test is nonnegative on positive frequencies. On \([\eta,2\eta]\), the characteristic function of a symmetric probability supported on \([-1/4,1/4]\) is at least \(\cos(1/2)\), so \(h_\eta\ge c_0=\cos^2(1/2)\) there. For \(\omega\ge\Delta>0\),
\[
 0\le h_\eta(\omega)\le(\omega/\eta)\min(1,(4m\eta/\omega)^{2m}). \tag{1}
\]
In particular any leakage is at larger **energy differences**, not a high-common-energy approximation.

Write \(U_z(t)=\operatorname{Tr}\rho[\alpha_t(A_0),A_z]\). The Fourier sum \(\sum_z e^{ikz}U_z(t)\) is the commutator \(\operatorname{Tr}\rho[\alpha_t(A(k)^*),A(k)]\). Positive and negative portions of its Lehmann measure test as \(W_{\rho,\eta}(k)+W_{\rho,\eta}(-k)\), with \(W_{\rho,\eta}(k)=\int h_\eta\,d\mu_{\rho,k}^{c}\), because \(h_\eta\) is odd. Scalar inversion equates both. The exactly degenerate block vanishes, and this formula contains no subtraction of another physical observable. Therefore
\[
 c_0\,\mu_{\rho,k}^{c}([\eta,2\eta])
 \le W_{\rho,\eta}(k)
 =\tfrac12\int w_\eta(t)\sum_z e^{ikz}U_z(t)\,dt.       \tag{2}
\]
The sign uses \(e^{-it(E_j-E_i)}\) for the orientation with \(i\) in the initial Gibbs slot. Absolute bounds below do not depend on sign conventions for the Fourier transform.

## 2. Actual localized Wilson estimator and error

For \(R\) larger than the cell stencil, write \(B_{2R}\) for the set of links in a ball of radius \(2R\) about the origin (enlarge it by a fixed stencil collar). Retain the on-link generators and only those face interactions in this ball. They remain gauge invariant. Use the corresponding real-time dynamics \(\alpha^{2R}\), and **the actual full Gibbs state's restriction** \(\rho_{2R}\) to the links in that ball. It is not the Gibbs state of the smaller Hamiltonian. Fix \(R\ge 1+v_bT\), with \(v_b\) chosen to bound the actual Wilson real-time locality estimate at fixed \(b\). Work on volume large enough to contain the ball without wrapping; the estimates are uniform as the remaining volume grows. Define from this single reduced state the estimator
\[
 {\cal L}_{R,\eta}(\rho;k)=\tfrac12\int_{-T}^T w_\eta(t)
 \sum_{d(0,z)\le R} e^{ikz}\operatorname{Tr}\rho_{2R}
           [\alpha_t^{2R}(A_0),A_z]dt .
\]
Work upstairs in the tensor product over links to define restriction, and embed the Gauss density operator there; the evaluated probes commute with gauge transformations. No factor related to the dimension of the Gauss subspace enters. Locality as in [Nachtergaele–Sims–Young, Theorem 3.1 and the dynamical comparison, Theorem 3.4](https://arxiv.org/pdf/1810.02428#page=20) applies to bounded observables despite unbounded independent on-link kinetic terms. Differentiation between the two evolutions in the interaction picture introduces only bounded faces near the boundary: faces wholly outside commute with the truncated source; kinetic generators outside can remain in both full-space evolutions. For concreteness summation over the boundary of the standard exponential estimate costs at most a polynomial in \(R,T\), absorbed into a weaker exponential prefactor by enlarging the estimated velocity. Hence
\[
 \|\alpha_t(A_0)-\alpha^{2R}_t(A_0)\|\le C_b e^{-\alpha(2R-v_b|t|)}
 \quad (|t|\le T).
\]
Also the commutator tail \(\sum_{d(0,z)>R}\|[\alpha_t(A_0),A_z]\|\) is at most \(C_b(1+R)^2e^{-\alpha(R-v_b|t|)}\): the number of lattice sites at distance \(s\) is \(O((1+s)^2)\) and the geometric tail converges. The error of replacing the dynamics in the retained \(O((1+R)^3)\) terms is smaller with the \(2R\) radius. Absorbing the unnecessary \(e^{-\alpha R}\) gives, with adjusted constants,
\[
 \big|W_{\rho,\eta}(k)-{\cal L}_{R,\eta}(\rho;k)\big|
 \le C_{b,m}(1+R)^2 e^{-\alpha(R-v_bT)} .              \tag{3}
\]
This is a Wilson-specific usable error estimate at fixed regulator, independent of total volume, temperature-state correlations, and momentum. It includes any contribution of the correlated exterior **to the local reduced state**; it does not prove that those correlations are small or that \(\rho_{2R}\) can be generated independently of the exterior. There is no lightcone assumption about an ordinary connected covariance. Nor can the cutoff radius be held microscopic while soft \(\eta\) decreases.

## 3. Consequence for a local vacuum comparison, and why it is not free

If a translation/inversion-invariant vacuum state \(\rho_0\) for the **same** Hamiltonian is available, (3) also holds for it since no property of the density operator was used in the locality bound. Set
\[
 d_{R,\eta}=\sup_{\substack{d(0,z)\le R\\|t|\le T}}
 \left|\operatorname{Tr}(\rho_{2R}-(\rho_0)_{2R})
         [\alpha_t^{2R}(A_0),A_z]\right|.
\]
This is a source-only difference; a stronger sufficient datum would be \(d_{R,\eta}\le2\|A_0\|^2\|\rho_{2R}-(\rho_0)_{2R}\|_1\). The triangle inequality and (2)–(3) yield
\[
 c_0\mu_{\rho,k}^{c}([\eta,2\eta])
 \le W_{\rho_0,\eta}(k)
    +C_m(1+R)^3d_{R,\eta}
    +C_{b,m}(1+R)^2 e^{-\alpha(R-v_bT)} .              \tag{4}
\]
If the vacuum measure at the chosen momentum has threshold \(\Delta>0\) by a **separate** argument and a first moment \(K_1(k)\), then its term is at most \(K_1(k)\eta^{-1}(4m\eta/\Delta)^{2m}\) by (1). The commutator/debit criteria do not assume this threshold in Wilson. In the vacuum the magnetic first f-sum is bounded for normalized packets at fixed \(b\) directly by the bounded per-edge derivatives of the finite-support plaquette stencil and finite row degree. To sum the comparator shell weight against \(\omega^{-5}\), take \(m\ge4\) and \(R=\lceil v_bT+C\log(1/\eta)\rceil+O(1)\) with adequately large \(C\). The window leakage and spatial remainder are then summable after weighting. A sufficient quantitative input for the remaining term is \(d_{R,\eta}=O(\eta^{8+\epsilon})\). For the **forward** convention at fixed positive \(\mathcal B\), divide by \(1-e^{-\mathcal B\eta}\); the sufficient source precision is \(O(\eta^{9+\epsilon})\). These are explicit requirements of this sufficient criterion, not necessary exponents in a different physical representation. Uniformity under physical source rescaling and in \(b\), and the link to \(\sigma\), are not supplied.

Generic local trace distance cannot be assumed to meet this criterion. For independent two-level sites of energy gap \(\Delta\), the vacuum probability on the all-ground configuration of \(N\) sites is 1, while the fixed-period Gibbs probability is \((1+e^{-\mathcal B\Delta})^{-N}\). Their local trace distance is exactly twice one minus that probability and tends to 2, even with a uniform vacuum gap; this does not show the **source-selective** difference is large. The [massive moving thermal floor](2026-12-15-wilson-moving-thermal-soft-floor.md) is stronger for that source: it has a nontrivial strictly positive scattering continuum and violates the desired inverse-weighted estimate at fixed period despite a vacuum threshold. Maxwell, hidden low modes, coherent fields and rare response amplification are not excluded by localization; no replacement of \(\rho_{2R}\) by a conditional reference is licensed. **Next task:** an actual bound on the local original-period functional in (2)–(3), or Wilson-specific bounds on the source-only difference in (4) with the explicit physical rescaling paid. No mass-gap proof follows.

[Reproducible checks](verify-wilson-finite-ball-magnetic-shell-2026-12-15.mjs) independently integrate the compact time kernel and test positivity, leakage, thermal comparison geometry and the extensive countercontrol. Full interacting spectral simulations are not claimed.

# Keeping typical compact Wilson chords without losing the physical source

December 12, 2026 UTC · Track A C/D1 · exact base 4df1b3c4601582305bf0d1940981a38b635038dc · branch-only research.

**Result.** At the original Gauss-closed period, the true interacting Wilson law gives selected short, gauge-aligned link chords Gaussian-scale tails after one explicit relative heat debit. This holds jointly, including for links sharing plaquettes, without assuming independent Wilson chords. For the complete signed Hamiltonian-cell source, replace the electric bridge response by the **free off-diagonal electric score times the exact interacting bridge kernel** and keep the magnetic multiplication exactly. The local raw operator error is \(O(\gamma\sqrt{\ell/\kappa})\), with volume-independent constant. A balanced, self-adjoint reconstruction then gives the same explicit error in square-amplitude norm for **both** physical energy legs at the original period, times the relative heat debit. The resulting complete finite-regulator positive stress spectral measure is approximated in absolute total variation, even on arbitrarily narrow windows; no physical band or common thermal energy is dropped. This is a source representation with physical-unit error, not an upper bound on the weight left inside the window.

## 1. Setup and two different norms

On a fixed finite periodic cubic spatial lattice with side lengths at least four, use the original time-continuum Wilson Hamiltonian on the raw link space \(L^2(\mathrm{SU}(2)^{N_e})\):
\[
 D_e=-\Delta_e/(2\kappa),\quad D=\sum_eD_e,\quad
 V=\gamma\sum_p(1-\Re U_p),\quad H=D+V .
\]
Write \(P_{\rm G}\) for the gauge projector, \(Z_B=\operatorname{Tr}_{\rm G}e^{-BH}\), and \(K_\ell(x,y)\) for the unprojected interacting heat kernel. We always use the physical trace, with one Haar Gauss closure in the complement of the marked intervals; the open marked intervals have the usual temporal gauge. Unprojected product-Haar Schur bounds restrict to the physical Hilbert space when the kernels commute with the gauge group. Take time refinement first at fixed spatial regulator as in the [native Hamiltonian limit](2026-11-27-wilson-bridge-hamiltonian-limit.md). The new auxiliary short time \(\ell\) satisfies
\[
 0<\ell<B/8,\qquad \rho=\ell/\kappa\le1,\qquad b=\gamma\ell\le1 .
\]
It does not stand for spatial mesh or change the original period. Put \(d_e=d(x_e,y_e)\), \(r_e=d_e/\sqrt\rho\), with \(d\) the unit three-sphere geodesic distance. In a gauge with nontrivial temporal transports use the corresponding aligned endpoints. Consequently \(d_e\) is exactly a gauge-invariant two-time chord, not a naked comparison of independent gauge representatives.

Let \(k_\ell(x_e,y_e)\) be the free rotor heat kernel, and \(c_\ell(d)=-\partial_\ell\log k_\ell(d)\). The bare kinetic contact at \(d=0\) is not the relevant random short chord score. The scalar pressure constant between \(V\) and \(-\gamma\sum w_p\) has been fixed to make \(V\ge0\). This gives the pointwise comparison \(0<K_\ell\le\prod_j k_\ell(x_j,y_j)\), *not* a PSD comparison of two noncommuting semigroups.

## 2. Uniform one-link error across the cut locus

The [spherical heat bound, Theorem 1 of Nowak–Sjögren–Szarek](https://arxiv.org/pdf/1802.09385) implies the classical upper \(C\rho^{-3/2}e^{-c d^2/\rho}\) and lower \(c\rho^{-3/2}e^{-C d^2/\rho}\) for \(0<\rho\le1\). The polynomial antipodal loss in the sharp upper is absorbed into a weaker Gaussian, not assumed absent. The fixed-start free bridge's initial half is thus dominated by \(Ce^{C r^2}\) times free Brownian path law. The final half satisfies the same bound with the path reversed and free Brownian started at the ending anchor.

For a free Brownian path on the unit sphere, the Euclidean embedding is a bounded-drift coordinate martingale with quadratic variation bounded by \(t/\kappa\) per coordinate. Chord and geodesic distances are comparable on the whole sphere. The maximal martingale exponential inequality therefore bounds the free half-path's scaled maximum displacement tail by \(Ce^{-c R^2}\) (enlarge \(C\) on the bounded small-\(R\) range). For the bridge integrate the minimum of one and \(Ce^{C r^2-cR^2}\), split at \(R=C'(1+r)\), and include \(d\) when the reversed half is measured from \(x_e\). Let \(L\) be the one-axis Girsanov score on the first half as in the [exact tagged bridge calculation](2026-12-12-wilson-short-bridge-reduction.md). Its free path law is normal with variance \(2/\rho\). Applying the identical split for this Gaussian tail proves, for \(q<\infty\),
\[
 \|\sup_{s\le\ell}d(U_e(s),x_e)\|_{q,0}\le C_q\sqrt\rho(1+r_e),\qquad
 \|L\|_{q,0}\le C_q\rho^{-1/2}(1+r_e).
 \tag{1}
\]
In particular no exponential in \(r_e^2\) survives in the **moment** bound. The Gaussian comparison is a bound on the free bridge's half-path chart, not a replacement of the compact Wilson measure.

Condition on all other paths inside the original slab. For link \(e\) alone the true conditional measure has free bridge density proportional to \(J=e^{-\gamma\int_0^\ell v_e}\), where \(v_e=\sum_{p\ni e}(1-w_p)\in[0,8]\). Write \(J_0\) for the same function with the selected link held at \(x_e\) in its factors while the other paths stay arbitrary. The quaternion product is an isometry in the varying link (also with inverse orientation); thus
\[
 \|J-J_0\|_{2,0}\le 4b\,\|\sup d(U_e,x_e)\|_{2,0},\quad
 \mathbb E_0 J\ge e^{-8b}.
\]
For \(Y_0=L^2-2/\rho\), subtract its free bridge mean and use \(J_0\) as a constant in the numerator. By (1),
\[
 \big|\mathbb E_JY_0-\mathbb E_0Y_0\big|
 \le C b\rho^{-1/2}(1+r_e)^3 .
\]
The exact signed electric mark uses \(Y_0+2L\mathcal M_1+\mathcal M_1^2+\mathcal M_2\). Both \(\mathcal M_j\) are bounded by \(4b\), and the bound on the normalized one-link tilt transfers (1) to \(\mathbb E_J\) with constant \(e^{8b}\). These last three terms cost at most the same right side. Multiply by \(-1/(2\kappa)\), sum the three axes, and average all other paths under their true conditional law. The Laplacian insertion identity applies before the Gauss projection; in the free product it reduces to \((D_e k_\ell)/k_\ell=c_\ell(d_e)\). We get, at **all** endpoints,
\[
 \left|\frac{(D_e)_x K_\ell(x,y)}{K_\ell(x,y)}-c_\ell(d_e)\right|
 \le C\gamma\sqrt\rho(1+r_e)^3,\qquad
 |c_\ell(d_e)|\le C\ell^{-1}(1+r_e)^2 .
 \tag{2}
\]
At matched anchors the previous inversion result gives the better \(O(\gamma\rho)\) pointwise error. It is unnecessary for (2). In particular no near-flat spatial field, path parity off the diagonal, reflection tiling, or weak-coupling endpoint prior is assumed here.

## 3. Actual joint population and rare-source debit

For selected distinct links \(J\) mark either the intersection \(E_J(R)=\{r_j>R\ \forall j\in J\}\) or union \(E^\cup_J(R)=\{\exists j\in J:r_j>R\}\) in one slab. The kernel for either event is its indicator times \(K_\ell\). By the Gaussian bound and Haar radial volume element \((2/\pi)\sin^2d\,dd\), each row and column integral of \(k_\ell(d){\bf1}_{r>R}\) is at most \(Ce^{-cR^2}\). With any fixed polynomial in \(r\) inserted use a smaller \(c>0\). Product factorization here is only for the **free upper kernel**. Schur and the exact physical trace on the remaining segment give
\[
 \Pr_B(E_J(R))\le (Ce^{-cR^2})^{|J|}\frac{Z_{B-\ell}}{Z_B},
 \qquad
 \Pr_B(E^\cup_J(R))\le C|J|e^{-cR^2}\frac{Z_{B-\ell}}{Z_B}.
 \tag{3}
\]
There is a single heat debit, not an assumption that original Wilson link events multiply. An operator norm bound against the positive trace class complement also applies to a signed marked kernel.

More precisely, let \(S=\sum_{e\in I}\alpha_eD_e+\gamma\sum_{p\in I'}\beta_p(1-w_p)\) be a real signed local stencil in the physical Hilbert space, possibly with a scalar subtraction. Denote a coefficient-size constant by \(C_S\); for a physically rescaled stencil the corresponding absolute coefficient sum is carried explicitly. At each \(x,y\) form
\[
 \widetilde A_\ell(x,y)=K_\ell(x,y)
 \left[\sum_e\alpha_e c_\ell(d_e)+\gamma\sum_p\beta_p(1-w_p(x))\right]
\]
including the scalar exactly when present. The full kernel remains interacting; only its electric **insertion** is simplified. In (2), use \(K_\ell\le\prod k_\ell\) and the bounded row *and column* polynomial moments of the free kernel. For \(A_\ell=S e^{-\ell H}\),
\[
 \|A_\ell-\widetilde A_\ell\|_{2\to2}\le C_S\gamma\sqrt\rho .
 \tag{4}
\]
One may additionally multiply the approximant by the typical event where every selected source chord lies within \(R\sqrt\rho\). For a fixed finite local stencil the added norm error is at most \(C_S(\ell^{-1}+\gamma+|c_0|)e^{-cR^2}\), where \(c_0\) is any centering scalar (or include the scalar exactly in a separate untruncated term). For many selected chords a union bound incurs the number of selected chords; there is no exponential volume cost. The estimate uses polynomial weighted Gaussian integrals whether the tail occurs on the same edge as the score or on a different selected edge. Thus small probability alone is not claimed sufficient for an unbounded electric observable. Below call the total chosen bound \(\delta\) (with or without the optional cutoff).

## 4. Both original energy legs: positive and absolute window control

It is invalid to multiply (2) by the other mark and merely take absolute path moments: the free endpoint score is of order \(1/\ell\) in typical configurations, so the resulting naive product error need not vanish. Instead let
\[
 D_\ell=e^{-\ell H}S e^{-\ell H},\qquad
 F_\ell=\tfrac12(e^{-\ell H}\widetilde A_\ell+
                       \widetilde A_\ell^*e^{-\ell H}),\qquad
 v=B/2-2\ell>0.
\]
These self-adjoint smoothed source operators are not replacement Hamiltonians. From (4) and \(H\ge0\), \(\|F_\ell-D_\ell\|\le\delta\). In an exact physical eigenbasis of \(H\), set \(w_{mn}=Z_B^{-1}e^{-v(E_m+E_n)}\). Then
\[
 \sum_{mn} w_{mn}|(F_\ell-D_\ell)_{mn}|^2
 \le\delta^2 Z_{B-4\ell}/Z_B .
 \tag{5}
\]
For example, \(e^{-v(E_m+E_n)}\le(e^{-2vE_m}+e^{-2vE_n})/2\), and use both row and column operator \(\ell^2\) bounds. This is just the balanced Hilbert–Schmidt inequality and does not estimate an exponentially large unweighted count of common hot states. The net weight of the **exact** balanced source is
\[
 w_{mn}|(D_\ell)_{mn}|^2
   =Z_B^{-1}e^{-B(E_m+E_n)/2}|S_{mn}|^2 .
\]
Thus it is exactly the original period, including all energy legs and without any \(E_n-E_m\) restriction. Its total mass is at most \(K^2=Z_B^{-1}\operatorname{Tr}_{\rm G}(S^2 e^{-BH})\), by the same arithmetic-geometric mean comparison. For the two finite positive measures on the Bohr frequencies \(E_n-E_m\) having respective weights \(w_{mn}|D_{mn}|^2\) and \(w_{mn}|F_{mn}|^2\), Cauchy–Schwarz before grouping coincident frequencies gives
\[
 \|\nu_{S,B}-\widetilde\nu_{S,B,\ell}\|_{\rm TV}
 \le \varepsilon(2K+\varepsilon),\qquad
 \varepsilon=\delta\sqrt{Z_{B-4\ell}/Z_B}.
 \tag{6}
\]
Here TV denotes total variation **norm**, not half the norm. The result applies even to arbitrarily narrow Borel windows and an exact restriction away from the zero-frequency atom. No use of a window-dependent Fourier multiplier is required. For connected centering insert the true scalar \(\langle S\rangle_B\) exactly in the approximant \(A\) as \(\langle S\rangle_B e^{-\ell H}\); (4) then has unchanged error. For a complex Fourier mode use linearity and \(F_\ell(S)=\tfrac12[e^{-\ell H}\widetilde A_\ell(S)+\widetilde A_\ell(S^*)^*e^{-\ell H}]\). The arithmetic-geometric bound uses \(\operatorname{Tr}((S^*S+SS^*)e^{-BH})/2\) for its two legs. This also proves mixed-source estimates by polarization. The unchanged \(E_n-E_m\) are physical Hamiltonian frequencies, not electric representation or stochastic update eigenvalues.

The heat debit can be paid on finite physical volume without an illicit uniform bound on the entire heat trace. Indeed \(\inf\sigma(H|_{\rm G})\le2\gamma N_p\) by the constant trial state, and \(Z_s\le z_D(s)^{N_e}\) where \(z_D(s)=\sum_{m\ge1}m^2e^{-(m^2-1)s/(2\kappa)}\le C(1+\kappa/s)^{3/2}\) by the raw kinetic min–max comparison. Convexity of \(\log Z_s\) gives \(\langle H\rangle_v\le(2/v)\log(Z_{v/2}/Z_v)\) for \(v>0\). Hence throughout \(v\ge B/2\),
\[
 \langle H\rangle_v\le M_B=C[\gamma N_p+(N_e/B)(1+\log(1+\kappa/B))],\qquad
 Z_{B-4\ell}/Z_B\le e^{4\ell M_B}.
\]
Likewise \(Z_{B/2}/Z_B\le e^{C B M_B}\) and Markov on \(e^{BH/2}\) gives an exponential energy tail above \(C'M_B\). Its integral bounds \(\langle H^2\rangle_B^{1/2}\le C(M_B+1/B)\). The domain estimate \(\|D_e\psi\|\le\|D\psi\|\le\|H\psi\|+2\gamma N_p\|\psi\|\) uses commuting nonnegative free link terms, not form domination squared for noncommuting operators. It bounds \(K\) polynomially for the actual finite signed source. Existing local sharper moment bounds can replace it. Along polynomially controlled spatial regulator families at finite physical volume and fixed positive period, \(\ell\) can consequently be chosen as a sufficiently high independent mesh power (after the time limit), and \(R\) as a sufficiently large multiple of \(\sqrt{\log(1/a)}\), to pay any **specified absolute** mesh accuracy including fixed polynomial normalization multipliers. This is not uniform in a simultaneous isotropic limit or in a frequency-dependent inverse moment at fixed mesh. It neither lowers the original ensemble's population weight nor compares it to a different temperature.

## 5. Falsification: near-diagonal is not diagonal

In the actual finite interacting Gibbs law at fixed graph and positive \(B\), for a fixed link the scaled radial chord \(r_e\) tends to the norm of a standard three-dimensional normal as \(\ell\downarrow0\). Indeed \(K_\ell/\prod k_\ell\) lies between \(e^{-2\gamma N_p\ell}\) and 1; the physical closing kernel at \(B-\ell\) is smooth and converges uniformly to a positive kernel as \(\ell\to0\). On the entire compact spatial configuration it can be replaced in this **fixed-regulator chord limit** by its diagonal as all free chords tend to zero. Uniform continuity and the Gaussian bound justify this, including all endpoint tails. The exact sphere character sum, or nearest-image Poisson term, gives \(\ell c_\ell(\sqrt\rho\,r)\to(3-r^2)/2\) locally uniformly for bounded \(r\). In the Poisson formula the paired nonnearest images are exponentially small also at zero by their odd cancellation, whereas the leading term is \(e^{\rho/2}\rho^{-3/2}(d/\sin d)e^{-d^2/(2\rho)}\) up to a constant. Estimate (2) and the weighted tail from (3) justify second moments. Therefore \(\ell[c_\ell(0)-c_\ell(d_e)]\) has a nonzero limiting squared moment \(15/4\), even under the unchanged interacting law. It would be incorrect to replace every typical electric endpoint by the diagonal contact. This is an absolute contact obstruction, not a claim about the surviving positive low-energy spectral weight of the signed source after exact transmission.

The surviving off-diagonal score and exact signed magnetic insertion both remain in (6), along with the actual interacting kernel and the full correlated exterior law. Maxwell, logarithmically soft spectra, hidden neutral modes and extensive gapped systems all remain compatible with this local short-time mechanism; rare-event relative amplification is not ruled out by an absolute error and no magnetic positivity of signed matrix elements was assumed. The advance is the entire source-weighted **two-leg** representation on the real near-diagonal population, not another sample of prescribed anchors. The next decisive estimate must exploit the retained law's signed electric-chord/magnetic covariance, or its physical low positive window, beyond this representation. For a direct falsification of the proposed TV-to-inverse-moment step, adding mass \(\eta\) at positive invariant scale \(s=\eta\) costs only \(\eta\) in TV but costs \(\eta^{-3/2}\) in the inverse weighted moment. This also distinguishes absolute from relative shell accuracy when a signal is very small. The inverse-\(5/2\) stress moment, null exclusion and a common dense-state threshold are still open.

[Independent computational checks](verify-wilson-typical-chord-source.mjs) use the exact compact heat image sum versus a separate character trace, selected tail and contact controls, and direct two-leg matrix sums including near-degenerate transitions. These are reproducibility fixtures, not an external referee or novelty claim.

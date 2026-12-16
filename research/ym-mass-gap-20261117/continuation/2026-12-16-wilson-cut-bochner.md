# Original-law Wilson cut: a volume-free bound for adaptive neutral test directions

December 16 UTC · Track A C/D1 · base e55ffcc01f5b1c2eafac0ac5883dfabd80acfc4b. Actual compact isotropic SU(2) Wilson law at one lattice cutoff, not a physical spectral threshold.

**Result.** On each existing outward full-cut collar rung, the normalized conditional source pays only its one-rung information loss when paired against a family of gauge-invariant, tangential plaquette tests. The joint bound on all tests costs neither the cut area nor any exceptional-field cutoff. This supplies a volume-free averaged coefficient estimate for the cut-force covariance in these adaptive test directions; it does not provide an inverse on collective exterior modes or identify the auxiliary marginal operator with physical transfer energies.

## 1. Do not freeze the wrong side of the force

Use the same exact geometry, fields \(\mathcal E_{j-1}\supset\mathcal E_j\), complete source \(F\), predictors \(h_j=E[F\mid\mathcal E_j]\), \(\delta=h_{j-1}-h_j\), and budget \(D_j=E\delta^2\) as [centered source-side collar](2026-12-10-native-source-side-collar-score.md). Fix \(j\ge1\), before cuts touch, and keep every tangential link of both stored cuts. Let \(\rho\propto \exp(\beta\sum_p w_p)\) with \(w_p=\frac12\operatorname{Tr}U_p\) on the product of unit quaternion spheres and let \(\nu=\rho_{\mathcal E_j}\) be its exact raw-exterior marginal relative to product Haar. Both are smooth and strictly positive for the finite graph. Marginalize only the unretained raw links; no gauge fixing, clipping, product replacement, source change, or temperature adjustment.

Write \(A_b\) for the one entering plaquette force at tangential link \(b\). The full log density derivative in that link is \(\beta A_b\) plus exterior-only terms: the other incident plaquettes use only retained links. This uses the same nonaliasing geometry as the original collar lemma, not an arbitrary link deletion. On retained directions the log marginal derivative is the conditional mean of the full derivative by differentiation under the Haar integral. Thus for any smooth real \(\phi\) depending on the cut fields only, extended constantly in all other coordinates,
\[
(L_\rho\phi)-(L_\nu\phi) =
\beta\sum_b (A_b-E[A_b\mid\mathcal E_j])\cdot\nabla_b\phi.
\]
Here \(L_\rho=\Delta+\nabla\log\rho\cdot\nabla\) and \(L_\nu\) is the analogous raw marginal operator; \(E[L_\rho\phi\mid\mathcal E_j]=L_\nu\phi\). These are auxiliaries for integration by parts, not physical Wilson evolutions. The collar regression gives the exact identity
\[
-\langle h_j,L_\nu\phi\rangle_\nu
 = E\langle\nabla h_j,\nabla\phi\rangle
 = E\{\delta (L_\rho\phi-L_\nu\phi)\}.
\]
The first equality is integration by parts on the retained manifold; only the two cut derivatives enter, because \(\phi\) uses no other coordinates. The sign in the second uses the action \(+\beta\sum w_p\).

## 2. Original-law Hessian budget with no area factor

Use the exact \(L^2\) orthogonality of conditional expectation and then the integrated weighted Bochner identity (see [Sturm, Bochner formula and drift convention](https://arxiv.org/abs/1401.0687)):
\[
\|L_\rho\phi-L_\nu\phi\|_2^2
 = \|L_\rho\phi\|_2^2-\|L_\nu\phi\|_2^2,\qquad
\|L_\rho\phi\|_2^2
 = E\{\|\nabla^2\phi\|_{\rm HS}^2+
 [\mathrm{Ric}-\nabla^2\log\rho](\nabla\phi,\nabla\phi)\}.
\]
For sign checking, integrate \(\tfrac12 L_\rho|\nabla\phi|^2\) to zero and integrate the term \(\langle\nabla\phi,\nabla L_\rho\phi\rangle\) to \(-\|L_\rho\phi\|^2\). The product of unit round SU(2) spheres has \(\mathrm{Ric}=2g\), not an area-dependent curvature. Crucially no bound on the Hessian of the *marginal* exterior action is needed here.

For a product geodesic with tangent \(v\), the two derivatives of a unit quaternion link along it have norms \(|v_b|\) and \(|v_b|^2\); inverses are conjugate quaternions with the same bounds. The trace half is the real component of their product. Leibniz therefore gives \(|\nabla^2 w_p(v,v)|\le(\sum_{b\in p}|v_b|)^2\le4\sum_{b\in p}|v_b|^2\). In four dimensions each link is in six plaquettes. Hence \(|\nabla^2\log\rho(v,v)|\le24\beta|v|^2\), including coherent configurations and not assuming positive curvature. The conclusion for the literal normalized source is
\[
|\langle h_j,L_\nu\phi\rangle|^2
 \le D_j\big(E\|\nabla^2\phi\|_{\rm HS}^2+(2+24\beta)E|\nabla\phi|^2-\|L_\nu\phi\|_2^2\big).
\]
Dropping just the last negative term gives a simpler bound; it is not a pointwise bound on the conditional covariance or on the large eigenvalues of the retained-measure force matrix. As a test inequality it includes configuration-dependent gradient directions, not only fixed colored vectors whose coupling to a gauge-invariant source can vanish by symmetry.

## 3. Actual neutral seam probes and a quantitative remaining test

For distinct tangential plaquettes on the two planes, put \(\phi=\sum_p a_p u_p\), \(u_p=1-w_p\), with real deterministic \(a_p\); \(\phi\) is gauge invariant. Each link shares a bounded number of these plaquettes, and \(|\nabla_b u_p|^2\le 2u_p\) on each participating link. Hence the original [bare face moments in their admitted regime](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) give \(E|\nabla\phi|^2\le C\beta^{-1}\sum_p a_p^2\). The geodesic estimate for one face bounds its Hessian operator norm by 4 and its Hilbert–Schmidt norm by an absolute constant (only twelve tangent coordinates). Each link-pair Hessian block sees only a bounded number of faces. Blockwise Cauchy–Schwarz then gives the **pointwise** \(\|\nabla^2\phi\|_{\rm HS}^2\le C\sum_p a_p^2\). There are no assumptions of independent plaquettes, pointwise small fields or a complete-cut Poisson estimate. For \(\beta\ge1\) in the admitted moment regime the pairing is bounded by \(C\sqrt{D_j}\|a\|_{\ell^2}\). By duality,
\[
\sum_{p\ {\rm tangential}}\big|\langle h_j,L_\nu u_p\rangle\big|^2\ \le C D_j .
\]
One may sum this over successive original-law rungs, spending \(C(B_{\rm info,0}-B_{\rm info,m})\) by telescoping. The test span includes volume-normalized wavepacket coefficients without an area debit. This is a bound on the overlaps with the **actual marginal divergences** \(L_\nu u_p\), not with the raw deficits \(u_p\) or with a complete orthonormal family of physical states.

For a second centered retained predictor \(k_j\) on the same exterior, the estimate yields the explicit comparison
\[
|\langle h_j,k_j\rangle|
\le C\sqrt{D_j}\|a\|_{\ell^2}
    +\|h_j\|_2\|k_j-L_\nu\sum_p a_pu_p\|_2 .
\]
There is no free improvement without an interacting approximation with the correct normalization and a cost and residual that decay at the physical separation/frequency scale. This comparison neither replaces the conditional mixed response nor guarantees that a second stress mark has small residual. A nearly harmonic collective mode can be weak against all such divergences and still persist; Maxwell and the [dynamic shared-seam negative control](2026-12-16-dynamic-seam-dirichlet-countertest.md) are consistent with this result. It leaves hidden states, the fixed-period coherence obstruction, and relative accuracy after source normalization unpaid. It does not establish any bound on the physical inverse-5/2 moment, which requires actual separation or frequency gain, not the auxiliary operator's eigenvalues.

**Verification.** The [5,275-check fixture](verify-wilson-cut-bochner-2026-12-16.mjs) independently differentiates compact quaternion products, checks all orientation patterns against finite differences, and compares Gaussian joint/retained weighted divergences against the direct conditional force Gram and the independent Hessian identity. The compact product Bochner and collar calculations above establish the result analytically; fixtures are not ensemble experiments or external referee review. Next: determine whether the complete low-shell neutral predictor can be approximated by these marginal divergences at a paid coefficient cost, or whether it has a collective direction lying outside the useful tested span; do not relabel this estimate as a physical spectral bound.

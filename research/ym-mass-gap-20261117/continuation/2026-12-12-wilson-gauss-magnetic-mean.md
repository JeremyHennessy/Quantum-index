# Gauss projection cancels bulk entropy in a Wilson magnetic cell mean

December 12, 2026 UTC · Track A D1/C · exact base 710e992bb93cc622e3d4107253159a92781975ff · research only.

**Result.** On the cubic periodic spatial lattice of side L≥3, the actual time-refined SU(2) Wilson Gibbs law, with its original period B, obeys
\[
 r^2\,\mathbb E_B(1-w_p)\le C\left(1+\frac{\log(r^2)}L\right)
 \quad \text{for every spatial plaquette }p,\qquad
 r=(\kappa\gamma)^{1/4}\ge1,\quad B\ge2\sqrt{\kappa/\gamma}.
 \tag{1}
\]
There is no bulk log of the weak coupling. The exact Gauss projection of the quantum heat kernel removes the overcount from tree links, matching the leading volume entropy of a classical Wilson slice. The remaining log is a boundary-over-volume term from opening the spatial seams in a partition **upper bound** only. Thus a bounded-speed fixed-physical-box refinement with \(\log(r^2)/L\) bounded controls the original interacting magnetic **first** moment in the same electric-cell units as the [adaptive electric guard](2026-12-12-wilson-adaptive-electric-guard.md). This does not control fourth moments or the normalized low-energy stress.

## 1. Classical periodic trial with matching bulk powers

Use probability Haar, \(w_p=\frac12\operatorname{ReTr}U_p\), \(h_p=1-w_p\ge0\), \(S=\sum_p h_p\), and \(V=L^3\). For the purely spatial Wilson partition \(Z_{\rm sp}(c)=\int\exp(-cS)\,dU\), put \(q=2V+1\) (the number of periodic non-tree links) and \(q_o=q-3L^2\) (the open-box number). For \(b=r^2\ge1\) and \(c\in[b/2,b]\) there are universal constants such that
\[
 -C V-\tfrac32q\log b\le\log Z_{\rm sp}(c)
 \le C V-\tfrac32q_o\log b.
 \tag{2}
\]
Here is a direct coarse proof. For the lower bound use the same probability-Haar maximal tree gauge on the full torus; all non-tree link variables are still independent Haar in this reference measure. Indeed transport from a root along the tree, condition on the tree variables, and re-express each old non-tree variable by fixed Haar-preserving translations. Restrict every such variable to a ball of chord radius \(1/(8\sqrt b)\) about identity. The ball probability is at least \(c_0 b^{-3/2}\) by direct unit-three-sphere polar volume. The unit quaternion chord triangle now gives \(h_p\le1/(8b)\) on every face, including wraps. This proves the lower estimate.

For the upper estimate drop all wrap faces; unrestricted wrap links integrate to one. The surviving open-box tree consists of every vertical z link, every y link in the plane z=0, and the x chain y=z=0. For each horizontal x/y link at height z>0 select the vertical face immediately below with that link as its upper edge. For each unfixed x link at z=0,y>0 select the face immediately toward y=0 in that plane. There are exactly \(q_o\) such faces. Their holonomies, taken in order bottom-plane y and then rising z, are triangular Haar coordinates: in the chosen orientation an exposed new link occurs once as \(F=U_{\rm old}U_{\rm new}^{-1}\), since the two connecting tree links are identity. Given prior variables, \(F\) is Haar and inversion/recovery is exact. This uses no commutative gauge approximation. Drop the other nonnegative action terms. Each kept face contributes the same integral \(\int \exp[-c(1-\cos\theta)] (2/\pi)\sin^2\theta\,d\theta\le C b^{-3/2}\), using \(1-\cos\theta\ge 2\theta^2/\pi^2\) on \([0,\pi]\). This proves (2). Classical axial gauge and sharp pressure asymptotics have prior literature, e.g. [Chatterjee, The leading term of the Yang–Mills free energy](https://arxiv.org/abs/1602.01222); the present two inequalities are intentionally much coarser and use them to bound the actual quantum Gibbs mean.

Convexity of \(\log Z_{\rm sp}\) gives, in the trial density \(d\mu_b=Z_{\rm sp}(b)^{-1}e^{-bS}\,dU\),
\[
 \mathbb E_{\mu_b}S\le\frac{2}{b}\{\log Z_{\rm sp}(b/2)-\log Z_{\rm sp}(b)\}
 \le \frac{CV}{b}\,F_L(b),\qquad F_L(b)=1+\log(b)/L.
 \tag{3}
\]
The state \(\psi=Z_{\rm sp}(b)^{-1/2}e^{-bS/2}\) is smooth, real and exactly gauge-invariant. Use \(C_e=-\Delta_e\) with unit quaternion metric, so \(|\nabla_e w_p|^2=1-w_p^2\le2h_p\) if e lies on p: varying one factor is an isometry of the three-sphere. Each edge lies on four faces, each face on four edges, so \(\sum_e|\nabla_e S|^2\le32S\). For the shifted positive Hamiltonian
\[
 H^+=D+\gamma S,\qquad D=\sum_e C_e/(2\kappa),
\]
the actual ground upper from this trial is \(E_0\le 5\gamma\mathbb E_{\mu_b}S\le C V F_L(b)/t_*\), with \(t_*=\sqrt{\kappa/\gamma}\) and \(b/t_*=\gamma\). The coefficient 5 uses \(b^2/\kappa=\gamma\). No suppression of the true ground measure or thermal excitations is inferred from the trial.

## 2. Project the heat trace **before** counting states

Write \(Z_H(s)=\operatorname{Tr}_{\rm Gauss}e^{-sH^+}\). We only bound \(Z_H(t_*)\) as an intermediate device; all final Gibbs expectations are at their original period B. The [Golden–Thompson trace inequality](https://www.numdam.org/item/RCP25_1973__19__A4_0.pdf#page=27) on the physical space gives
\[
 Z_H(t_*)\le\int e^{-bS(U)} K_\tau^{\rm Gauss}(U,U)\,dU,\qquad
 \tau=t_*/(2\kappa)=1/(2b).
 \tag{4}
\]
For level of rigor one may compress to an increasing kinetic spectral core on the Gauss space, apply the finite matrix inequality, then pass to the limit. Rayleigh–Ritz for the bounded potential perturbation gives each eigenvalue convergence, with the summable dominating kinetic heat eigenvalues. The compressed potential exponentials converge strongly with norms ≤1, and kinetic heat is trace class. The physical trace on the right equals the raw trace with one Haar Gauss insertion because the magnetic multiplication and kinetic heat commute with that projector.

On the diagonal the genuine projected heat kernel is
\[
 K_\tau^{\rm Gauss}(U,U)=\int \prod_{e=(x,y)}
 K_\tau(g_x U_e g_y^{-1}U_e^{-1})\,\prod_x dg_x ,
\]
up to equivalent link conventions. The single-link heat kernel is nonnegative, integrates to one, and is bounded by \(K_\tau(1)\) using the character expansion, \(|\chi_j|\le j+1\). Bound only the q non-tree factors by that supremum. The tree factors integrate to one: recursively integrate a leaf gauge variable, whose single factor is a translate of \(K_\tau\), then peel its edge; the root finally has unit Haar integral. This bound is pointwise for all actual spatial fields, including frustrated or large plaquettes. Hence
\[
 K_\tau^{\rm Gauss}(U,U)\le K_\tau(1)^q,\qquad
 K_{1/(2b)}(1)=\sum_{j\ge0}(j+1)^2 e^{-j(j+2)/(2b)}
 \le C b^{3/2}.
\]
The last bound is the Gaussian integral comparison after shifting \(j+1\). Inserting (2) into (4) gives
\[
 \log Z_H(t_*)\le C V+\tfrac32(q-q_o)\log b \le C V F_L(b).
 \tag{5}
\]
The bulk powers cancel exactly. Taking the raw heat trace instead would leave an uncontrolled extensive \(\log b\) in this step (the raw heat factor has \(3V\) rather than q link factors). Inequality (5) **does not** say the extensive full trace becomes small.

## 3. Return to the unchanged physical ensemble

Since \(H^+\ge0\), \(Z_H(B/2)\le Z_H(t_*)\) for \(B\ge2t_*\). The original Gibbs energy satisfies
\[
 \mathbb E_B H^+\le\frac{2}{B}\{\log Z_H(B/2)-\log Z_H(B)\}
 \le 2 E_0+\frac{C V F_L(b)}B
 \le \frac{C V F_L(b)}{t_*}.
\]
The first inequality is the supporting secant for the differentiable convex trace log; the second uses \(Z_H(B)\ge e^{-B E_0}\) and (5). The shift from \(H\) to \(H^+\) is an additive scalar and changes no original normalized expectation. Positivity of D, then translation and cubic symmetries of the unchanged \(\rho_B\), give \(\gamma(3V)\mathbb E_B h_p\le\mathbb E_B H^+\), proving (1). Equivalently, with \(v=\ell/t_*\) bounded, \(\mathbb E_B[\ell\gamma h_p]\le C v F_L(b)\). The time-continuum limit is taken first at fixed spatial regulator as in the adaptive electric guard. No statement at simultaneously isotropic time and space spacing is used.

## 4. Limits and negative controls

No comparable assertion is made for conditional exteriors, correlations at positive physical separation, fourth moments, or site stress renormalization. A first moment gives a Markov tail but cannot rule out rare, increasingly large magnetic contributions in cell units. For example, a variable equal to b with probability 1/b has bounded mean but fourth moment \(b^3\); this is an abstract sharp limitation of the inference, not a model of the actual Wilson tail. One cannot apply (5) to a single changed plaquette by simply dividing an extensive trace bound. Transverse Maxwell's oscillator means are finite at this scale while Maxwell remains gapless; hidden low weight and logarithmically improved gapless controls are not excluded. Full source-weighted fourth moments, physical normalization, retained signed covariance, the inverse-5/2 moment and the dense-family threshold remain open.

[Reproducible structural checks](verify-wilson-gauss-magnetic-mean.mjs): 6,600 noncommuting quaternion reconstructions, 32 exact shape counts, 15 independent twisted finite-group tree integrals, 9 heat-kernel scale fixtures and 36 bulk-entropy identities. Evidence supports the counting and normalization steps; no empirical spectral or originality claim follows.

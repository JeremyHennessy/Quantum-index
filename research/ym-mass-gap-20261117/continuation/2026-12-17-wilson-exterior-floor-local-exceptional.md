# Local exceptional-field screening from the actual Wilson exterior floor

Track A C/D1 · December 17 UTC · base e6d5b73b58bf9cf92528caf4241e7a01759c5083. The earlier global high-magnetic-energy bound needed exceptional energy proportional to volume. For a specified link we now pay a volume-independent energy floor and obtain exponential suppression of a genuine large local misalignment, in operator norm on the entire physical vacuum-relative low band. The exterior remains a quantum variable and its configuration-dependent optimal incident action is retained. This does not control the ambient correlations of that optimum and is not a stress-trace moment or gap result.

## 1. Exact split and statements

Use the [original compact near-continuous-time SU(2) Wilson Hamiltonian](2026-12-17-wilson-weak-rest-fsum.md) \(H=-a\Delta+\kappa W,\ a=(2\kappa)^{-1}\) on a periodic spatial box with side lengths at least three. Write a selected link as \(q\in S^3\), exterior links as \(y\), and the exact action as
\[
 W=W_{\rm untouched}(y)+4-q\cdot s(y),\qquad
 D(q,y)=|s(y)|-q\cdot s(y),\quad 0\le D\le8,
\]
where \(s\) is the quaternion staple sum. The [classical single-link heatbath](https://doi.org/10.1016/0370-2693(85)91632-6) uses this geometry; no Gibbs sampler or conditional classical ground law is substituted for \(H\). The exterior operator is
\[
 H_{\rm env}=-a\Delta_y+\kappa\bigl(W_{\rm untouched}(y)+4-|s(y)|\bigr)
\]
and \(H=H_{\rm env}-a\Delta_q+\kappa D\) as forms. Both terms and \(D\) are gauge invariant under the combined transformations, and \(H_{\rm env}\) alone is invariant under the exterior gauge action because its staple norm is invariant. Let \(E_{\rm env}=\inf\sigma(H_{\rm env})\) and \(E_0=\inf\sigma(H)\) in the physical space. There is a constant independent of links, volume and \(\kappa\ge1\) with
\[
 0\le E_0-E_{\rm env}\le C\kappa^{1/3}.
\]
For \(0<\tau\le8\), \(Q_\tau=1_{\{D\ge\tau\}}\), and \(P_\Lambda=1_{[E_0,E_0+\Lambda]}(H)\), a constant \(c>0\) independent of volume satisfies
\[
 \|Q_\tau P_\Lambda\|\le e^{-c\kappa\tau^{3/2}}
 \quad\text{provided}\quad C\kappa^{1/3}+\Lambda\le \tfrac14\tanh(1)\,\kappa\tau.
\]
Here \(\Lambda\) is an energy window of the original physical Hamiltonian in lattice units, not a link-update rate. The estimate holds for arbitrary superpositions in \(P_\Lambda\).

## 2. Lift the exterior vacuum without treating it as fixed data

There are at most 12 other links in the four incident plaquettes. Quaternion multiplication and inversion are isometries; each first partial derivative of \(s\) along a unit tangent has norm bounded by four. Hence \(\sum_y\|D_y s\|_{HS}^2\le C_s=576\) is a permissible coarse bound. No division by \(|s|\) is required for the trial state. Let \(\chi(y)\) be the positively normalized ground state of \(H_{\rm env}\) and use the gauge-invariant trial vector \(\chi(y) g_\gamma(q,y)\), where
\[
 g_\gamma(q,y)=\frac{e^{\gamma q\cdot s(y)/2}}{\bigl(\int_{S^3}e^{\gamma r\cdot s(y)}\,dr\bigr)^{1/2}},\qquad
 \gamma=\kappa^{2/3}.
\]
The bounded continuous potential of \(H_{\rm env}\) gives a positive, unique compact ground state by positivity-improving heat evolution, so \(\chi\) is invariant; the lifted vector is in the form domain and physical. \(\int g_\gamma^2\,dq=1\) annihilates every exterior derivative cross term exactly. The \(y\)-derivative of \(\log g_\gamma\) is the \(\gamma/2\)-scaled contraction of \(\partial_y s\) with \(q-\mathbb E q\), uniformly bounded by \(\gamma|\partial_y s|\); its \(q\)-derivative is bounded by \(2\gamma\). Both added kinetic terms thus cost at most \(C\gamma^2/\kappa\).

For the tilted unit-quaternion coordinate \(T=q\cdot s/|s|\) and tilt strength \(\ell=\gamma|s|\), the Haar variable \(x=1-T\) has tilted density proportional to \(e^{-\ell x}\sqrt{x(2-x)}\) on \([0,2]\). For \(\ell\ge1\), its numerator for the mean \(x\) is bounded by \(\sqrt 2\,\Gamma(5/2)\ell^{-5/2}\), and its normalizer is at least \((2/3)e^{-1}\ell^{-3/2}\) by integrating \(0\le x\le1/\ell\). For \(\ell\le1\) just use \(x\le2\). Consequently \(\int Dg_\gamma^2\,dq\le C/\gamma\), also at zero staple. The magnetic excess costs at most \(C\kappa/\gamma\). Min–max gives the claimed upper bound with the chosen \(\gamma\); the lower bound is the nonnegative exact decomposition.

## 3. Run the heat-weight argument above the exterior floor

Let \(L_\tau=\kappa(D-\tau/2)_+\). It is Lipschitz, \(0\le L_\tau\le\kappa D\), and \(|s|\ge\tau/4\) wherever its derivative is supported. There \(|\nabla_q D|^2\le8D\) and
\[
 |\nabla_y D|^2\le C_s|\widehat s-q|^2
 =2C_s D/|s|\le8C_s D/\tau.
\]
Write \(B_\tau=4+4C_s/\tau\); then \(a|\nabla L_\tau|^2\le B_\tau\kappa D\). In the [full-band weighted heat identity](2026-12-17-wilson-exceptional-source-band.md) apply the Lipschitz weight \(\phi(t)=\theta(t)L_\tau\) to evolution by \(H-E_{\rm env}\); the identity holds in forms by the usual Sobolev product rule for this Lipschitz multiplier. After conjugation, the full exterior form \(H_{\rm env}-E_{\rm env}\) and the \(q\) kinetic form are nonnegative on the weighted vector. The remaining potential controls \(\partial_t\phi+a|\nabla\phi|^2\) if \(\theta'+B_\tau\theta^2=1\), \(\theta(0)=0\). Thus \(\|e^{\theta(t)L_\tau}e^{-t(H-E_{\rm env})}\|\le1\), with \(\theta=B_\tau^{-1/2}\tanh(\sqrt{B_\tau}\,t)\). Inserting the actual spectral projector costs \(e^{t(C\kappa^{1/3}+\Lambda)}\); on \(Q_\tau\), \(L_\tau\ge\kappa\tau/2\). Choose \(t=B_\tau^{-1/2}\) and use the stated threshold. This proves the operator norm bound without an eigenstate sum.

## 4. Source scale and failure modes

The exact local excess term \(M_e=2\kappa D/\sqrt V\) is part of the original rest mark written as \(M=2\kappa(W_{\rm untouched}+4-|s|)/\sqrt V+M_e\); no local magnetic determinant is identified with a physical transfer energy. The absolute contribution of \(M_e Q_\tau\) from the entire low band is bounded by \(16\kappa e^{-c\kappa\tau^{3/2}}/\sqrt V\), and projecting its output onto any actual frequency window cannot amplify an amplitude. The coherent exterior \(|s|\) term stays in \(M\). Large plaquette action with the link already at its frustrated conditional optimum has \(D=0\), so it is **not** removed by this bound. Near alignment, scale \(\tau=O(\kappa^{-2/3})\) has no guaranteed growing exponent, and summing one-link estimates by a triangle inequality can cost a volume factor. No uniform continuum/refinement bound or arbitrary thermal common-energy estimate follows. Gapless Gaussian/Maxwell comparators likewise allow local fluctuations to be paid while an unchanged long-distance mode survives; a hidden neutral spectator is not excluded by a local bound. The signed retained exterior covariance and the inverse-5/2 stress moment remain open.

[Fixture](verify-wilson-exterior-floor-local-exceptional-2026-12-17.mjs): 241 normalized Haar-tilt quadratures, 16,400 local scalar derivative checks and 250 threshold/rate checks. These are arithmetic checks and not independent scientific referee approval. A next meaningful step is truly collective source-weighted control of the retained conditional minimum or a controlled multi-link extension that does not add single-link costs without checking correlations.

# The ordinary Wilson link fluctuation has its thermal scale without freezing the exterior

December 18, 2026 UTC · Track A/C–D1 · actual compact periodic SU(2) Hamiltonian after ordered time refinement. At any prescribed link, for fixed \(\mathcal B_0>0\) and \(\kappa\) sufficiently large, uniformly in exterior volume and all original periods \(\mathcal B\ge\mathcal B_0\),
\[
 {\rm Tr}_G\big(\rho_{\mathcal B}\exp[c\kappa D]\big)\le C_{\mathcal B_0}.
\]
Here \(D=|S|-u\cdot S\) is the actual one-link magnetic action excess at fixed exterior, not a resampled model. In particular the typical ordinary angular deviation is of order \(\kappa^{-1/2}\) as an upper bound, and all fixed moments of \(\kappa D\) are bounded. This does **not** control the random exterior minimizer or its spatial correlations.

## 1. A cancelled staple is rare even in the specific minimized comparison law

Use \(a=(2\kappa)^{-1}\), \(r=|S|\le4\), and the exact decomposition \(H=H_o+K_e+\kappa D\), where \(H_o\) is the kinetic operator on the exterior links with magnetic potential equal to the original potential minimized over \(e\), and \(K_e=-a\Delta_e\). Let \(Q=1_{\{r\le1/8\}}\). The [two-link instability](2026-12-18-wilson-two-link-staple-instability.md) already gives \(\rho_{\mathcal B}(Q)\le e^{-c_0\kappa}\) in the original law. A second use is needed: if \(u^\star\) is a minimizer on the \(e\) fibre (existence is enough), then at the configuration \((u^\star,x)\) the one-\(f\)-link excess of the minimized exterior action is **exactly** the original \(\{e,f\}\)-excess there, since successive minima over the two compact fibres equal the joint minimum. At \(r\le1/8\), the latter is at least \(3/4096\).

The [short-slab excess bound](2026-12-18-wilson-short-slab-thermal-excess.md) applies to this specific exterior Schrödinger operator and one active link \(f\): the terms affected by \(f\) are ordinary Wilson plaquettes plus the term \(4-|S|\) depending on a fixed finite stencil. They have bounded range, bounded Lipschitz constants, and simultaneous gauge invariance; no smooth minimizer or Wilson action outside these affected terms is needed in that proof. In particular the ordinary Haar fibre tilt requires just a bounded-Lipschitz potential, the weight uses the Lipschitz cutoff gradient, and the gauge-twisted comparison uses positivity of heat kernels of real bounded potentials at fixed volume. Thus for the physical \(H_o\) Gibbs law at the same original period, \(\rho_o(Q)\le e^{-c_1\kappa}\), again uniformly. These are two separate marginal estimates, not a substitution of the exterior comparison law for the original one.

## 2. A constant-cost lift into the original Hamiltonian

Choose \(b(S)=S/\sqrt{r^2+r_0^2}\) with \(r_0=1/8\), and the normalized positive fibre \(G_x(u)\) proportional to \(e^{(\kappa/2)b(S)\cdot u}\). The lift \(I\psi=\psi(x)G_x(u)\) preserves gauge invariance and is an isometry. On \(r\ge1/8\) its squared density is a rotor tilt with parameter \(t\asymp\kappa\). Under Haar measure on \(S^3\), \(s=1-u\cdot\widehat S\) has density proportional to \(\sqrt{s(2-s)}\) on \([0,2]\). Direct integration gives
\[
 \int e^{-ts}\,du\asymp (1+t)^{-3/2},\quad
 \mathbb E_t s\le C/(1+t).
\]
For the lower integral restrict \(0\le s\le1/(1+t)\); for the upper and the first numerator use the elementary gamma integral (handle \(t\le1\) by boundedness). Hence \(\kappa\mathbb E_tD\le C\), and the centred Euclidean rotor covariance has trace at most \(\mathbb E_t|u-\widehat S|^2=O(1/\kappa)\). For any exterior derivative \(\partial\log G_x=(\kappa/2)\partial b(S)\cdot(u-\mathbb E_tu)\); the finite local derivative norms of \(b(S)\) are uniformly bounded. The same bound on the uncentred transverse variance pays the active gradient, using \(|\nabla_u(b\cdot u)|^2\le C(1-u\cdot\widehat S)\). On the small-\(r\) set use the crude bound \(O(\kappa)\) on the full kinetic-plus-magnetic lift cost. Cross terms with \(\partial\psi\) are zero since \(\int G_x\partial G_x=0\). Thus
\[
 I^*HI\le H_o+C+C\kappa Q
\]
as a form. In the exterior physical eigenbasis of \(H_o\), the lifted vectors are orthonormal. Scalar Jensen applied first to each vector's \(H\) spectral law and then to the \(H_o\) Gibbs weights gives
\[
 Z_H(\mathcal B)\ge Z_o(\mathcal B)\exp[-\mathcal B(C+C\kappa\rho_o(Q))]
 \ge Z_o(\mathcal B)e^{-C'\mathcal B}.
\]
This avoids a worst-case \(O(\kappa)\) lift cost, without relying on pointwise regularity at a cancelled staple.

## 3. Retain half the magnetic well to cancel the local heat entropy

Let \(H_*=H_o+K_e+\frac12\kappa D\). Dropping the well altogether would leave a spurious power of \(\kappa\) in the active trace. Instead use the compact heat path representation (background: [Simon, *Functional Integration and Quantum Physics*](https://shop.elsevier.com/books/functional-integration-and-quantum-physics/simon/978-0-12-644250-2)). Haar-average one **shared** Gauss twist \(g\), with the exterior reference heat path from \(x\) to \(g x\) under \(H_o\), and the active free heat path from \(u\) to \(g u\) under \(K_e\), using the corresponding action on each endpoint. Conditional on these endpoints the reference weights factor, but the \(\kappa D/2\) insertion is on the original pair of paths. For every such pair of paths apply the scalar inequality
\[
 e^{-(\kappa/2)\int_0^{\mathcal B}D(x_t,u_t)dt}
 \le \mathcal B^{-1}\int_0^{\mathcal B}e^{-(\mathcal B\kappa/2)D(x_t,u_t)}dt .
\]
After integrating over the active endpoint \(u\), the active kernel at each cut is the twisted diagonal \(k^{(e)}_{\mathcal B}(v,g v)\), by covariance and the semigroup composition law. It is bounded by the constant untwisted diagonal \(k^{(e)}_{\mathcal B}(1,1)\), using kernel Cauchy–Schwarz. On the exterior, a bounded gauge-invariant function of \(r(x_t)\) has the same one-cut law at every \(t\) by cyclicity on the \(H_o\) physical subspace (or by the same twist composition and Haar average). There is no assumption of a slowly varying exterior path. With the previous explicit rotor integral,
\[
 \frac{Z_*(\mathcal B)}{Z_o(\mathcal B)}
 \le C[1+(\kappa/\mathcal B)^{3/2}]\,
       \mathbb E_o\big[(1+\mathcal B\kappa r)^{-3/2}\big]
 \le C_{\mathcal B_0}.
\]
For the last inequality split at \(r=1/8\): the good contribution now cancels the local free heat growth, and on the bad contribution the exterior rarity beats the free heat factor. The free heat diagonal is the usual \(\sum_{j\ge0}(j+1)^2e^{-a\mathcal B j(j+2)}\) on the unit quaternion sphere. No approximation of the exterior partition value or any gauge constraint is made.

## 4. Pay the ordinary fluctuation on the true original Gibbs state

Use a nonnegative smooth cutoff \(\chi(r)\) equal to one for \(r\ge1/8\) and zero for \(r\le1/16\), and let \(J=\chi(r)D\). On its support \(|\nabla J|^2\le C D\) **including the exterior derivatives**: the active gradient obeys \(r^2-(u\cdot S)^2\le 8D\), and in an exterior direction \(\partial D=(\widehat S-u)\cdot\partial S\), with \(|\widehat S-u|^2=2D/r\). The cutoff derivative costs at most \(C D^2\le C'D\). Then the short weight \(\phi(t)=\epsilon\kappa t J\), \(0\le t\le b=\min(1,\mathcal B/2)\), has \(\partial_t\phi+a|\nabla\phi|^2\le\frac12\kappa D\), for a fixed small \(\epsilon>0\). The [weighted Gram and Schatten proof](2026-12-18-wilson-short-slab-thermal-excess.md) can therefore keep **this** \(H_*\) as comparator. It gives
\[
 {\rm Tr}(\rho_{\mathcal B}e^{2\epsilon\kappa bJ})
 \le (Z_*(\mathcal B)/Z_H(\mathcal B))^{2b/\mathcal B}
 \le C_{\mathcal B_0}' .
\]
On \(r\ge1/8\) this pays \(D\); on \(Q\), \(D\le8\) and the actual original exponential rarity pays \(e^{c\kappa D}\) for \(c\le c_0/16\). Use also \(c\le2\epsilon\min(1,\mathcal B_0/2)\). This proves the uniform exponential moment. In particular \(\kappa|\nabla_e W|^2\le 8\kappa D\) inherits it. The estimate holds at all fixed finite-volume cold limits; no exchange of limits is required.

The result is an ordinary **one-link** nonflat control in the interacting law, not a uniform joint theorem after simultaneously deleting many link degrees. The exterior curvature survives even if all such local deviations are small. Maxwell, log-soft, coherent flux and hidden-state controls are unaffected. There is no source-relative continuum or mass-gap inference. A next meaningful step is an actual spatial inequality for the exterior-controlled stress, possibly comparing overlapping regular charts with their shared Gauss data preserved. Pointwise conditioning on that exterior would not supply such an inequality.

[Verification fixture](verify-wilson-ordinary-link-angular-scale-2026-12-18.mjs): 802 finite checks on rotor tilt, the synchronized gauge-twist Jensen calculation with moving exterior fields, and force normalization. These support but do not prove the full operator and heat path statements; internal review only.

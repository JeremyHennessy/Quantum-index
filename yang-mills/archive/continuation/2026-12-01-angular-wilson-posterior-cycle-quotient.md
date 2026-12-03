# The angular Wilson posterior carries physical information only through cycles

**2026-12-01. Exact gauge quotient of the Gaussian auxiliary channel. No estimate on cycle transport.**

The [small-block radial estimate](2026-12-01-radial-information-wilson-posterior.md) leaves the latent directions. Their gauge redundancy can be removed exactly. This reduction uses the true stationary law and its gauge invariance, not typical flatness or replacement by a free vector field.

## Forest observations and physical sufficiency

For an observed subset \(D\) of spatial links write \(g_e=R_e n_e\) with \(n_e\) a unit quaternion. Under simultaneous vertex gauge changes, \(R_e\) stays fixed and \(n_{xy}\mapsto h_x n_{xy}h_y^{-1}\). For a forest \(D\), the action on its unit-link arrays is transitive, and its invariant probability is independent Haar on its edges: draw independent vertex gauges and eliminate them from leaves or along rooted paths. The conditional law of \(n_D\) given \(R_D\) and the entire **physical orbit** \([X]\) must be this same invariant probability, by covariance of the true joint law and uniqueness on that compact transitive space. Thus for any bounded gauge-invariant \(f(X)\),
\[
 \mathbb E[f\mid(g_e)_{e\in D}]=\mathbb E[f\mid R_D]
 \quad\text{for a forest }D.
\]
The radial conditional product argument in the preceding note also applies after observing only \(n_D\), since the omitted Gaussian link variables integrate independently given \(X,Y\). It gives \(I(X;R_D\mid n_D)\le C|D|/\beta\). Moreover \(n_D\) is independent of \(([X],R_D)\) by the preceding invariance, so
\[
 \mathbb E\left|\mathbb E[f\mid g_D]-\mathbb Ef\right|^2
       \le C\|f\|_\infty^2 |D|/\beta .
\]
This is about observing the forest **alone**. Conditioning additionally on outside directions can fix the vertex frames; a seemingly tree-like local extension can then complete an observable cycle. No repeated deletion based on this bound is justified.

For arbitrary \(D\), fix a maximal forest in each connected component and tree-gauge its angles to identity. The remaining directions are the link holonomies of the fundamental cycles, up to simultaneous conjugation in each component. Gauge invariance makes a physical posterior test depend on the angular data only via this finite gauge quotient, together with the radii. This lossless elimination of pure gauge angles neither removes the cycles nor implies their independence.

## Weighted gradient can use only physical posterior covariance

In the notation of the [latent factorization](2026-12-01-gaussian-latent-physical-transfer.md), condition \(\xi_g\) further on a physical orbit \(O\) and put \(m_O(g)=\mathbb E_{\xi_g}[X\mid O]\). The total covariance \(C(g)\) decomposes as within-orbit covariance plus \(C_{\rm phys}(g)=\operatorname{Cov}_{O\mid g}(m_O(g))\). A gauge-invariant \(f\) is constant on each orbit, so
\[
 \nabla Kf=\sqrt\beta\,\operatorname{Cov}_{O\mid g}(m_O,f),\qquad
 (\nabla Kf)^\top(\beta C_{\rm phys})^{+}\nabla Kf
       \le \operatorname{Var}_{\xi_g}f .
\]
Here \(+\) denotes the support inverse; the gradient is in its range by the block covariance inequality. For every infinitesimal vertex gauge generator \(A\) acting skew-symmetrically on link quaternions, \(m_O(g)\cdot A g=0\), by differentiating the invariant orbit partition function. Thus \(C_{\rm phys}\) kills the vertical gauge space pointwise. In contrast the full mean \(m(g)=\mathbb E_{\xi_g}X\) is equivariant and differentiation gives \(\sqrt\beta C(g) A g=A m(g)\), so the within-orbit part can be nontrivial. A weighted inequality on the physical angular quotient would not need to control that irrelevant part of the original covariance.

## Exact weak-source loop test, not a typical weak-coupling expansion

For an orbit representative \(X\), the orbit function \(Z_O(g)=\int\exp[\sqrt\beta\,g\cdot(hX)]\,dh\) has no orbit-dependent term below degree four on a simple spatial cubic torus of side at least four. Single-edge repeated terms and terms supported on a forest integrate independently of its connection; a center flip at any vertex kills monomials incident there an odd number of times. At degree four the only possible remaining orbit-dependent monomials are four-cycles (including applicable winding cycles). For a simple oriented cycle of length \(\ell\), the exact coefficient integral for its distinct-link product is
\[
 \int\prod_{e\in C} g_e\cdot(hX)_e\,dh
  =4^{1-\ell}\operatorname{Re}\!\prod_{e\in C}g_e^{\mathrm{or}}
                   \ \operatorname{Re}\!\prod_{e\in C}X_e^{\mathrm{or}},
\]
where reversal means quaternion conjugation, including for nonunit \(g\). This follows by integrating degree two at each vertex using fundamental matrix orthogonality; equivalently the real quaternion dot product has a factor \(1/4\) at each successive contraction, leaving one closed trace factor. Four independent four-cycle cubatures, exact on second moments at each vertex, matched the formula to \(10^{-15}\). This is a Taylor check at the zero auxiliary field, far from typical radii \(2\sqrt\beta\); it is not a convergent physical-scale loop estimate.

These identities reduce the unknown angular mixing to actual cycle degrees rather than merely to the ambient link covariance. They provide no uniform scaled inequality for those cycles, no estimate for the calibrated stress source and no continuum gap.

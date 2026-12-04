# Exterior loop energy survives the Wilson projection and the massless control

December 4, 2026 UTC • Track A C/D1 • base `5a06883d2ba1bb9556cdd642310114cc42584a5a`. The [actual retained-score variance floor](2026-12-04-actual-wilson-retained-score-variance-floor.md) separates local innovations from their shared exterior. The four side faces contain a particular exterior loop energy with **exact** coefficient before any chart. A separate response is driven by a covariant divergence. In the gauge-independent exact-curl Maxwell control the first term dominates the separated covariance: even allowing the mixed terms, it cannot be canceled by controlling the divergence-driven response. This establishes what a divergence-only proof cannot do, not the actual Wilson decay rate.

## 1. Exact original compact observable

At a selected spatial link X_t take its four spatial staples, written as unit quaternion targets A_j in the endpoints' frames, and define S=Σ_j A_j, h=|S|, C=S/h if h>0. With W_j=X_t·A_j, the original four-side thermal score is exactly
```
 β Σ_j(1−W_j) = L_ext + β h(1−X_t·C),
 L_ext = β(4−h) = β Σ_(j<k) |A_j−A_k|²/(4+h).
```
The second term is zero when h=0; the equality for L_ext then still holds. The coefficient follows from 16−h²=Σ_(j<k)|A_j−A_k|². Each of the six squared chords is twice the defect (one minus the real half-trace) of the relative holonomy A_j A_k*. This uses the two genuine three-link staples and is a contractible six-link exterior loop in the nonaliasing geometry, up to orientation/conjugation. No loop contains the active link. Consequently L_ext survives any conditional averaging over the whole active trajectory with its full coefficient. Its covariance with a remote exterior source is an ambient Wilson covariance, not an innovation.

The analogous separation in the [actual quadratic closure](2026-12-04-actual-wilson-retained-score-gaussian-closure.md) is explicit. In that moving-reference chart put a_j=√β Im(A_ref* A_j), u_i=Σ_j a_(ij)/4, use the exact transports R_i in D x_i=x_i−R_i x_(i+1), set K=4I+D*D, and write b for the imaginary connector offset. The leading four-face conditional score is the sum
```
 2 Tr[(K⁻¹)_(tt)] + (1/2) Σ_j |a_(tj)−u_t|²
             + 2 |[K⁻¹D*(b−D u)]_t|² .
```
Complete the square in the four spatial costs and solve K μ=4u+D*b. The constant matrix trace does not fluctuate on an open chain: rotate each site frame sequentially to remove the R_i from K only. The middle term differs from the exact L_ext by O(β⁻¹) in fixed Lᵖ in the actual law. Indeed it is (1/8)Σ_(j<k)|a_j−a_k|², and each relative chord |1−A_ref* A_j| costs O(β⁻¹/²) in every fixed Lᵖ by the same two-face triangle as in the closure proof. The difference of real components costs the squares of these chords because 1−Re U=|1−U|²/2. Finally 1/(4+h)−1/8=(4−h)/[8(4+h)] costs another O(β⁻¹). All comparisons use fixed polynomial moments at the actual thermal scale, not an unverified power-normalized limit.

There is an exact counterpart for the force before expansion: in the unit sum frames C_i wherever all involved h_i are nonzero, write P_i=L_(g_i) T_i for the actual temporal isometry and R_i for the imaginary part of T_i. At the aligned trial path z_i=1 the on-site terms have zero tangent derivative; the tangent log-weight derivative divided by β is
```
 Im g_i − R_(i−1)^T Im g_(i−1).
```
The preceding edge contributes Im P_(i−1)^T(1) and temporal transport of the inverse quaternion supplies the minus sign. Thus divergence-free forces make this particular aligned path stationary but do not eliminate L_ext. For example at every time choose four side targets exp(±ε₁ I), exp(±ε₂ I) with a common unit imaginary quaternion I and identity temporal connectors. The side energy is 2β[(1−cos ε₁)+(1−cos ε₂)] at zero connector force, including its nonzero quadratic symbol. This is a prescribed actual Wilson exterior, not a probability claim. Known signed source-section contracts give only smooth-symbol calibration, not equality of the selected full stress stencil to these four faces.

## 2. Exact curl projection in massless Maxwell

Take one color of the massless real lattice Maxwell curvature on infinite Z⁴ in unit lattice spacing. Define it gauge-independently as the isonormal Gaussian on the closed ℓ² subspace of exact curls (closure of curls of finitely supported link fields). Its covariance is the orthogonal projector onto this space; equivalently the curl of the Fourier scalar potential covariance G=1/[Σ_μ 4 sin²(p_μ/2)] independently in each component. The latter is only a device for computing curvature covariances, not a prescription to condition gauge-fixed potentials.

Let B be the exact curl of link variations supported on the active x-link trajectory, indexed by temporal position. Orient its four spatial incidences f_j so a variation z_t changes every spatial incidence by +z_t; its temporal incidence T changes by D z where D is the ordinary forward-oriented difference x_i−x_(i+1). Then B*B=K=4I+D*D≥4I, so the range of B is closed. Conditional on the retained orthogonal subspace, the active Gaussian is independent with covariance K⁻¹ in the link chart. This is a gauge-independent notion of retained exterior field, with no extra gauge-fixing action on the selected trajectory. Define f_bar=Σ_j f_j/4 and d=D f_bar−T. Both f_j−f_bar and d annihilate the active variations and are exact retained observables. Since B*F=4 f_bar+D*T, the retained mean of the four f_j's is
```
 V=f_bar−K⁻¹(4 f_bar+D*T)=K⁻¹D*d .
```
The exact projected four-face score, originally Σ f_j²/2, is therefore the constant 2(K⁻¹)_(tt) plus
```
 L+2 V²,     L=(1/2)Σ_j(f_j−f_bar)² .
```
No coarse-mesh approximation is used here. Three colors are independent copies.

## 3. The mixed terms cannot cancel the Maxwell leading tail

For spatial directions y,z transverse to x, f_(±j) are opposite signed F_(xj) at fixed neighboring displacements. Therefore f_bar has zero constant-curvature symbol, and the leading long-wavelength symbol of L is F_xy²+F_xz². Meanwhile V carries at least one extra temporal difference on a linear combination of curvatures because of D* and the analytic inverse of 4+D*D. Thus the linear cross-correlations of an ordinary curvature and V decay at least as O(t⁻⁵) at separation t along the time direction; those of V and V at least as O(t⁻⁶). The plain curl covariance is O(t⁻⁴).

For clarity the lattice derivative rates follow directly by the small-momentum expansion, the same principle as the [lattice Green function asymptotic method](https://epubs.siam.org/doi/full/10.1137/23M1573872). Near zero the covariance symbol with m total differences has derivative bounds C_k |p|^(m−2−k) of every fixed order. Decompose into smooth dyadic annuli of radius r and integrate by parts: each contributes at most C r^(m+2)(1+r t)^(-k); choosing k>m+2 and summing gives O(t^(-m−2)). Away from zero all periodic symbols are smooth. For the leading curl symbol, replace the lattice difference by the linear term and the lattice denominator by |p|²; the remainder raises symbol order at least one and gives O(t⁻⁵). The inverse transform of the leading homogeneous kernel is derivatives of the continuum fundamental solution 1/(4π²|x|²). Cutting it off smoothly near zero does not change this far-field leading coefficient: derivatives of the omitted high-frequency homogeneous multiplier become integrable at sufficiently high order, by distributional integration by parts.

At time-axis separation each of the two spatial diagonal covariances F_xj→F_xj has coefficient
```
 (−∂_x²−∂_j²)[1/(4π² |x|²)] = 1/(π² t⁴),
```
and the crossed y,z coefficient is zero. Wick contraction of L with L gives 4/(π⁴ t⁸)+O(t⁻⁹) per color. Its two mixed covariance terms with V² are O(t⁻¹⁰), and the covariance V² with V² is O(t⁻¹²), by the two cross-pairings of the stated linear estimates. Consequently the complete retained Maxwell score has the strictly nonzero leading algebraic tail **4/(π⁴ t⁸)** per color (12/(π⁴ t⁸) for three colors). No sign assumption on individual compact Wilson mixed pairings is needed, and none is asserted.

## Decision

This falsifies obtaining long-distance suppression of the retained score by suppressing its conditional path fluctuations or the connector divergence alone, even if one hopes mixed terms will cancel the remainder. The ordinary, undifferentiated loop sector is the missing target. The Maxwell power is a gapless negative control, **not** an extrapolation to the actual Wilson ensemble, the full native scalar, or the physical stress spectral moment. Next seek a Wilson-specific comparison for the exact exterior loop contribution with the whole signed source at separated physical supports, rather than another auxiliary path gap.

Independent internal mathematical review checked the gauge-independent curl projection, temporal difference count, and leading Wick coefficient. [Executable exact fixture](verify-wilson-exterior-loop-energy-maxwell-covariance.mjs) checks 63,232 compact-chord and active-shift invariance assertions; it does not perform a Wilson expectation or estimate an empirical far-field power. No change to the frozen manuscript.

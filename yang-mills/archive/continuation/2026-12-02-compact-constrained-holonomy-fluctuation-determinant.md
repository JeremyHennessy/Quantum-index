# Integrating the actual Wilson fluctuations changes a flat holonomy weight

2026-12-02 UTC. The [imposed finite soft-bank action](2026-12-02-compact-wilson-action-on-finitely-many-soft-modes.md) does not include the integration over omitted modes. Here that integration can be evaluated in the fixed-geometry weak limit for a **different, genuinely gauge-invariant constrained coordinate**: prescribed thermal Wilson-line conjugacy angles. A nontrivial determinant appears although every classical minimum is flat and has zero action. This is a thermal control, not a vacuum mass-gap argument.

## Actual gauge-fixed conditional partition density

Take a fixed connected open cubical spatial section with V sites and E links, and a periodic time circle of T≥3 steps. Use the genuine compact SU(2) Wilson measure. Fix a temporal axial gauge at each spatial site z, putting the first T−1 temporal links to identity. The last link H_z is the site's full winding holonomy in its time-zero frame. In the Haar reference the remaining H_z are product Haar; for fixed old temporal links the gauge acts on the spatial links by fixed left/right Haar translations. The action remains the exact ordinary Wilson sum, with a seam conjugation. Local gauge invariance at time zero makes the spatial-link integral separately a class function of each H_z.

Write (	heta_z\in[0,\pi]) for its conjugacy angle, so the normalized Haar radial density is ((2/\pi)\sin²\theta_z). Study the actual continuous joint class density **relative to that product radial measure**, evaluated at the homogeneous noncentral assignments (	heta_z=\theta) and (	heta_z=\theta'), for fixed θ,θ′ in (0,π). At either assignment use residual time-constant site gauges to diagonalize each H_z to (g=e^{i\theta}) in the same prescribed Lie axis. This is a comparison of pointwise densities, not a claim that all continuous angles agree with positive probability.

The remaining site gauge group commuting with g is a circle. Fix it using the phases on a spatial tree in one time slice: in unit quaternion coordinates (U=z_1+z_2\mathbf j) with (z_1,z_2\in\mathbb C), impose positive real z₁ on the tree links. Under Cartan left and right gauges the phase of z₁ changes by the site phase difference. Its zero-amplitude set is Haar-null, and conditional on the old tree phases the other links retain Haar by translation. The tree links have a common remaining disk reference in z₂, independent of θ. This compact chart only removes the actual surviving abelian gauge degeneracy; it does not discard the charged fluctuations on those edges.

At either fixed noncentral angle every zero-action field in this gauge is identity on all spatial links. Away from the seam, zero temporal faces force time-constant spatial links. At the seam they must commute with g; zero spatial faces then make them a flat Cartan connection on the contractible spatial box, removed by the tree phase gauge. The zero thus has no other local or remote minima of equal action in the reduced spatial variables.

## The true fixed-geometry weak-coupling determinant

The rescaled Hessian splits into a neutral Cartan part and the two real charged color directions, combined as one complex coordinate per spatial link. The neutral Cartan quadratic action is the same for both θ and θ′; its only flat time-constant gradients have been removed by the tree phases. Let κ_m≥0 be the eigenvalues of the spatial discrete curl stiffness (d_s^*d_s) on all spatial edge one-forms. The charged part is diagonal in this spatial basis: for each κ it is the temporal cyclic difference with phase (e^{2i\theta}) at the seam, plus spatial diagonal κ. Its T complex eigenvalues are

    λ_j(κ,θ)=κ+2−2cos((2πj+2θ)/T),             0≤j<T.

They are strictly positive for θ∈(0,π), including κ=0. Therefore the full reduced Hessian is positive definite at the unique flat configuration. Taylor expansion, coercivity in a fixed local chart and compact positive energy gap outside that chart give ordinary finite-dimensional Laplace asymptotics at both angles. The constant-dimensional powers of β and Haar Jacobians cancel in the ratio. A charged complex Gaussian contributes the inverse of its complex determinant (two real coordinates per complex component). From the roots of unity or Chebyshev product,

    ∏_j λ_j(κ,θ)=2[cosh(Tω)−cos(2θ)],       cosh ω=1+κ/2.

If (Z_\beta(\theta)) denotes the spatial integral at the fixed homogeneous angles, this proves the exact limit

    Z_β(θ)/Z_β(θ′)
      → ∏_(m=1)^E [cosh(Tω_m)−cos(2θ′)]/[cosh(Tω_m)−cos(2θ)].        (1)

There was no θ-dependent classical action term: the influence comes from integrating the actual field fluctuations. Formula (1) is **relative to product radial Haar**. For the density relative to ordinary angle Lebesgue measure one multiplies by ([sin²\theta/\sin²\theta']^V). The closed spatial one-forms on an open contractible box are exact gradients, so κ=0 has multiplicity V−1. Their charged factors are ([\sin²\theta'/\sin²\theta]^{V-1}), leaving exactly one net Haar ratio (sin²\theta/\sin²\theta'), and the product over transverse positive κ. Nothing here permits taking θ to a central angle uniformly: there the residual gauge group and Hessian kernel change.

## Subsequent thermal Gaussian comparison and its frequency scale

In the iterated comparison only, set lattice spacing a, physical time circumference P=aT and physical spatial side L, and take the continuum and large spatial size limits of those **already obtained Gaussian determinants**. The open spatial tensor eigenmodes have momenta asymptotic to (pi k_i/L) in the positive octant and two transverse polarizations for all three active coordinates; modes with a coordinate zero have only surface-order density. This follows from the [open cubical cycle decomposition](2026-12-01-open-cubic-wilson-tube-soft-singlets.md). Also (omega\sim a|k|) at fixed physical k and (omega\gtrsim a|k|) on the open Brillouin zone. Using

    log(cosh x−cos φ)=x−log 2−2Σ_(ℓ≥1) e^(-ℓx) cos(ℓφ)/ℓ,

the log ratio of the charged transverse factors per spatial physical volume, with the one remaining Haar term divided by L³, converges to

    L(P;θ,θ′) = [4/(π² P³)] Σ_(ℓ≥1)
                      [cos(2ℓθ)−cos(2ℓθ′)]/ℓ⁴.                       (2)

Indeed the full-dimensional mode-density limit in the ℓ-th coefficient is (2\int e^{-\ell P|k|}d^3k/(2\pi)^3=2/(\pi²(\ell P)^3)), the factor two counting transverse polarizations. The geometric sums over the positive octant, whose contributing points have at least two nonzero coordinates, are bounded by (C[(\ell P)^{-3}+L^{-1}(\ell P)^{-2}]) per volume, uniformly as L grows bounded below. This also justifies termwise passage of the ℓ series. Multiplication of (2) by −1/P is the thermal free-energy convention; it reproduces the familiar [Weiss one-loop holonomy comparison](https://doi.org/10.1103/PhysRevD.24.475). The purpose here is the direct finite compact conditioning, gradient Haar cancellation and transparent order of limits, not a novelty claim about (2).

For physical momentum |k|≥K with PK≥1, the total absolute determinant contribution in this Gaussian volume limit is at most
(C P^{-3}[1+(PK)^2]e^{-PK}), by summing (e^{-\ell P|k|}/\ell) and integrating the radial tail. Thus the finite compact determinant effect integrates the other fields, but the surviving **thermal** comparison is carried by frequencies of order 1/P, not uncontrollably large physical momenta. The density per volume is O(P^-3) at large P. The native Wilson construction takes β only logarithmically with refinement and uses its own source/volume order; the present finite-geometry Laplace result and subsequent Gaussian comparison do not establish its nonlinear finite-temperature limit, its vacuum, or any stress-trace inverse moment. Constraining an actual winding class is also not the same as translating the entire unconstrained Haar partition, which would be exactly invariant.

Independent internal review checked the gauge disintegration, the charged Hessian and determinant, radial cancellation and Gaussian thermal limit. The [fixture](2026-12-02-flat-holonomy-determinant-fixture.mjs) checks 869 determinants and radial factors. No mass-gap or priority claim.

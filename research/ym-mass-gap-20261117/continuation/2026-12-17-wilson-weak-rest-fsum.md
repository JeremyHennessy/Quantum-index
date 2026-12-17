# Actual weak-coupling Wilson first-moment bound at rest

Track A D1 · December 17 UTC · exact parent `8460fdb32abab42bd669661a2c23ea848d8f34be`. Ordered time, finite cubic spatial Wilson regulator, compact SU(2) Gauss subspace. An absolute bound for the entire fixed-frequency readout, uniform in spatial volume and weak coupling **in the stated lattice units**. It improves the ultraviolet control but leaves the small-frequency behavior and physical normalization unresolved.

## 1. Source and normalization

For magnetic coefficient κ≥1, put

    Hκ = κ^-1 K + κ ∑p h_p,    K = −(1/2)∑e Δ_e,
    h_p = 1 − Re Tr(U_p)/2,    W = ∑p h_p.

Use the same Wilson normalization as the unmodulated member of the [textured pressure result](2026-12-16-wilson-textured-pressure.md), based on the [Kogut–Susskind Hamiltonian](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395). Use link metric conventions in which SU(2) is the unit three-sphere (a fixed overall metric change changes constants). The complete homogeneous signed center source in these units is S=(κ W−κ^-1 K)/√V up to overall sign and scalar. At strictly positive physical energy differences, \(S_{ji}=(2κW/\sqrt V)_{ji}\) exactly, since S=(2κW−Hκ)/√V. This applies to all excited pairs as well as vacuum pairs and does not replace the accepted signed insertion away from spatial rest. Write M=2κW/√V. Let μ_ρ be the original oriented positive-frequency commutator measure at the finite-volume Gibbs state of Hκ or its ground state; the ground energy is not subtracted in estimates of Hκ's expectation.

## 2. A bounded local cost replaces the naive source norm

By the Laplacian product rule and since W commutes with M,
\[
 2\int_{(0,\infty)} w\,\mu_\rho(dw)
   = \langle [M,[H_\kappa,M]]\rangle_\rho
   = \kappa^{-1}\sum_e\langle|\nabla_e M|^2\rangle_\rho .
\]
These are equalities on the smooth finite compact core and in the state form, not an application of an inverse unbounded transfer. Multiplication by the smooth M maps the kinetic form domain to itself; its gradients and M are bounded at each finite box. Thus the first energy-form moment of M acting on a Gibbs summand is dominated by a finite-box factor times one plus its shifted energy. Finite positive-time energy-weighted heat traces justify the pairing and interchange at every κ,B. The summed squared gradient and M are gauge invariant; the product rule and identity restrict to the true Gauss trace.

Holding the other links fixed, the plaquette holonomy as a function of an incident link changes by an isometry of SU(2): left and right multiplication and possibly inversion. Each elementary plaquette uses a link at most once (side lengths at least three). Since the normalized trace is the first quaternion coordinate, the exact derivative cost is \( |\nabla_e h_p|^2=1-(1-h_p)^2=2h_p-h_p^2\le2h_p\). This includes coherently large fields and uses no Gaussian or pointwise-small-field assumption. At most four plaquettes meet an edge in three dimensions; each plaquette has four edges. Linkwise Cauchy–Schwarz, before any expectation or thermodynamic limit, gives

    κ^-1 ∑e |∇e M|²
       ≤ (128 κ/V)∑p h_p
       ≤ (128/V) Hκ                    (quadratic forms).

In particular, writing Fρ=∫w μρ(dw), \(F_\rho\le64\langle H_\kappa\rangle_\rho/V\). Taking supremum norms of the raw mark would instead pay its extensive spatial length and ignore the actual small average plaquette defect at weak coupling. This argument never replaces connected long-distance covariance by independent plaquettes; it bounds a first energy moment by a local derivative identity.

For completeness the [actual positive-energy bound](2026-12-16-wilson-textured-pressure.md#1-actual-wilson-family-and-energy-density-under-modulation) gives
\[
 \langle H_\kappa\rangle_{\rho_B}/V\le C[1+B^{-1}\log(2+\kappa/B)],
 \quad E_0/V\le C.
\]
The finite spatial box here still has infinite link Hilbert spaces. The energy proof uses a compact link product of bumps at geodesic width κ^-1/2 to bound the upstairs lowest energy by CV. Its positive unique eigenfunction is gauge invariant, so this bounds the physical vacuum. Since Hκ≥κ^-1K, min–max bounds the original positive heat trace by the full kinetic product trace; each link contributes at most C[1+(κ/t)^1.5]. Convexity of log Z in t between B/2 and B and Z(B)≥e^-BE0 give the stated upper bound. This does not assume physical cooling to the vacuum. In particular the first moment is uniform for \(B\ge c\log(2+\kappa)\) in these units and for the vacuum. Neither spectral positivity nor this convexity assumes the weak physical gap.

## 3. New absolute upper bound and what it does not buy

Use the [fixed-frequency positive readout](2026-12-17-wilson-fixed-frequency-local-certificate.md) at actual harmonic r, on the same state, coupling and period. Its odd kernel \(K_r(w)=w/[(w^2+r^2)(w^2+4r^2)(w^2+9r^2)]\) satisfies both \(K_r(w)\le w/(36r^6)\) and \(K_r(w)\le w^{-5}\) for w>0. Thus on the original unmodified spectrum:

    0 ≤ Dρ,r ≤ (64/(36r^6)) <Hκ>ρ/V,
    ∫_[Λ,∞) K_r(w) μρ(dw) ≤ 64 Λ^-6 <Hκ>ρ/V,
    ∫_[Λ,∞) w^-5 μρ(dw) ≤ 64 Λ^-6 <Hκ>ρ/V.

The second and third inequalities pay the ultraviolet *energy-difference* tail uniformly in volume and κ on the stated cold lattice regime, without a norm bound on the extensive source or a cutoff in common thermal energies. They also apply directly at zero temperature. In particular at fixed units and a fixed positive r the absolute D bound no longer needs any small thermal-vacuum state discrepancy. The price r^-6 is not summable as r decreases; no low-frequency or vacuum inverse-fifth bound follows. Under an energy rescaling c and source rescaling Z, the bound's first-moment factor becomes c|Z|² times the lattice factor, while D at physical frequency r is |Z|²c^-5 D at lattice frequency r/c. The actual continuum normalization cannot be suppressed. Do not extend this to arbitrary moving electric marks, native finite time spacing, or the full weak physical scaling limit without their separate comparisons.

A gapless comparator with spectral density proportional to w^4/log(1/w) near zero has finite first moment and this type of high-difference bound but still has divergent inverse fifth. Neutral common-energy lines, rare source-weighted exterior fluctuations and hidden states remain possible. Adding a decoupled extensive spectator does not change the source sum rule. This is an actual weak-Wilson absolute bound on the resolution-regularized response in lattice units, not a new mass-generation mechanism. Next estimate the **low** normalized moment using dynamics beyond a local first-moment budget, rather than increasing powers of this same coarse estimate.

[Scalar checks](verify-wilson-weak-rest-fsum-2026-12-17.mjs) verified 51,437 quaternion derivative and frequency-kernel identities/inequalities. The operator proof supplies the Wilson assertion; the fixture does not simulate the Wilson spectrum.

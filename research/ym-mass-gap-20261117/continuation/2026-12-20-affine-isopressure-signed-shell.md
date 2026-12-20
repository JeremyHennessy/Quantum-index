# Identical affine ground pressures can hide the complete signed infrared shell

Track A A1/D1 · December 20 UTC. This is a local comparison, not the compact Wilson theory. Even the **entire joint analytic ground-pressure function** of two positive, noncommuting, finite-range Hamiltonian terms does not distinguish a critical inverse-fifth shell from a strictly gapped one. This tests a possible upgrade of the [actual signed Wilson pressure-curvature bound](2026-12-19-wilson-full-native-anisotropy-curvature.md), which genuinely pays inverse first. It does not invalidate that bound and does not replace its source or period.

## Two exact local positive pairs

Take eight orbitals per site on a three-dimensional even cubic torus, with antiperiodic momentum mesh in all directions (or a distributed boundary twist), and work at fixed particle number four per cell. Let six Hermitian 8×8 Clifford matrices Γ_i anticommute, with Γ_i²=I. Write
    D_1(k)=Σ_(i=1)^3 sin(k_i) Γ_i,   D_2(k)=Σ_(i=1)^3 sin(k_i) Γ_(i+3),
    d(k)=(Σ_i sin²(k_i))^(1/2).
Thus D_1²=D_2²=d²I and their anticommutator vanishes. The mesh avoids all zeros at finite even side. Let K and W be number-conserving second quantizations of C I+D_1 and C I+D_2 with C=2>√3. They are positive, individually extensive, and strictly finite range (onsite and nearest neighbors). For the entire affine family H(a,b)=aK+bW, with a,b>0, the two bands are C(a+b)±r d(k), r=√(a²+b²), each with multiplicity four. The vacuum fills the lower band and is unique at finite volume.

For the second family replace D_1,D_2 by onsite constants d̄ Γ_1,d̄ Γ_4, where d̄ is the thermodynamic Brillouin average of d(k); one may take the exact mesh average d̄_L instead if requiring equality at every finite regulator. These are again positive local terms since 0<d̄≤√3. The onsite model has constant positive particle-hole gap 2r d̄, including in the thermodynamic limit. The ground energy per cell of **both** families is identically
    e(a,b)=4C(a+b)−4 d̄ √(a²+b²).
The identity includes all mixed partial derivatives of all orders. Both have real analytic extensions to the same complex neighborhood of any fixed (a,b)>0, including uniform neighborhoods of real compact subsets there (choose the positive square-root branch). For d̄_L their finite-volume ground pressure densities and all such derivatives are exactly equal. The comparison does not assert equality of finite-temperature free energies or of time-dependent source data.

## Original normalized signed source, not two separately positive pieces

Use the homogeneous mark S=(aK−bW)/√V. Centering changes only the zero-energy line. Off the vacuum the stationary H term drops exactly: S has the positive-frequency entries of −2bW/√V. At fixed k the off-diagonal one-particle matrix of D_2 is the perpendicular Clifford component
    D_perp=D_2−b(aD_1+bD_2)/r²,
    D_perp²=(a²/r²)d² I.
It anticommutes with aD_1+bD_2 and interchanges the two bands. Since the lower band has rank four, the sum over particle-hole channels of squared W entries is 4(a²/r²)d(k)². Therefore the **complete** signed vacuum measure is
    ν_S = [16 a² b²/r²] (1/V) Σ_k d(k)² δ_(2r d(k)).
This uses the V^(-1/2) homogeneous source on the actual vacuum; there is no independent process, filter subtraction, averaging over periods, or discarded positive transition. The same formula with d(k)=d̄ is a single positive atom above the gap in the onsite model. It is equally a check on the cross term: had one used the sum of the two affine terms instead, all positive-frequency entries would vanish exactly.

After the thermodynamic limit at a fixed energy window, small-energy cells of the nearest-neighbor model lie near the eight zeros of sin k. In each cell u_i=sin(k_i) is a smooth coordinate with uniformly bounded positive Jacobian from below and above, and d(k)=|u|. For fixed (a,b)>0 and η small, integration of d(k)² over η≤2r d(k)≤2η is therefore comparable to η⁵, with positive constants. The inverse fifth diverges logarithmically in this model and is finite in the onsite model even though the entire joint pressure is identical. On the other hand their inverse-first budgets agree exactly:
    ∫ ω^(−1) ν_S(dω) = 8 (a² b²/r³) d̄.
This is also −2 b²∂_b² e(a,b), including the signed-source coefficients. The curvature identity therefore correctly pays the lower moment and is still blind to the higher one.

## Decision

An argument using only joint analytic affine ground pressure, its derivative signs or all static Taylor coefficients, positivity of the two terms and general locality cannot distinguish these two neutral signed sources. The critical model has a physical dispersion and no hidden changes in normalization. The gapped one demonstrates why the test is not an argument for gaplessness. The original finite-period compact Wilson curvature estimate additionally uses contact positivity and real-time source structure; the comparison neither evaluates that term nor rules out new Wilson-specific dynamical estimates. Ignore no common high thermal energy on its basis. Do not create more pressure-derivative proxies without time-resolved or genuinely interacting information; the original inverse-5/2 stress moment, the dense threshold and continuum construction remain open.

[Independent replay](verify-affine-isopressure-signed-shell-2026-12-20.mjs) checks all Clifford identities and the projected signed transition moment using exact complex-integer matrix operations, with rational affine parameters. The infrared shell comparison is the analytic Jacobian calculation above.

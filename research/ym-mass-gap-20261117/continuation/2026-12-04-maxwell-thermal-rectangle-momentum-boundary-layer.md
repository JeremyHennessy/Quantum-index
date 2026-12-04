# Finite-period Maxwell rectangle: a shrinking-momentum scattering boundary layer

December 4, 2026 UTC · Track A / D1 negative control · base `f3473a7b09f4016a30131e11abd070b3734d7a08`. This is the exact free lattice Maxwell comparator with one color, infinite spatial volume at fixed mesh, and original temporal period N. No claim about the interacting Wilson low band or the literal normalized native trace. This supplement is not a new scheduled-cycle receipt.

## Position-space and momentum-space limits differ

The [vacuum rectangle](2026-12-04-maxwell-rectangle-retained-soft-spectrum.md) and [zero-momentum control](2026-12-04-maxwell-zero-momentum-rectangle-mixed-spectrum.md) concern vacuum measures. Use the same centered difference-square slice representative O=(L²−E L²)/2, where L is the x-difference of the xy curvature. Its Gaussian private-link piece is a contact by the exact curl projection. We compute the thermal measure directly by oscillator periodization, not by inferring a measure from finitely many separated samples.

For p in the spatial Brillouin torus write p̂_i=2 sin(p_i/2), r²=Σp̂_i², E=2 asinh(r/2), b=p̂_x²(p̂_x²+p̂_y²)/(2 sinh E), n_N(E)=(exp(NE)−1)⁻¹. The image sum of the free one-particle kernel b exp(−|t|E) at period N is b[(1+n_N)exp(−Et)+n_N exp(Et)] for 0≤t≤N. Wick's identity for O gives half the square of the L kernel. The two mixed terms are equal after relabeling; this cancels the half in the coefficient of its scattering measure. At positive frequency the local difference-density h_N(ω) is
    
    ∫ g(E+ω)g(E)[1+n_N(E+ω)]n_N(E) dE,

where g is the vacuum pushforward of b and g(E)=E⁵/(15π²)+O(E⁷). The lattice dispersion at nonzero energy has isolated nondegenerate critical points, since critical p_i are 0 or π and the cosines there are ±1; by local quadratic normal forms the three-dimensional pushforward of a smooth bounded weight is locally bounded. The signed factors g(1+n_N) and gn_N are compactly supported L² functions (at E=0 they vanish as E⁴). Translation continuity gives a strictly positive h_N(0+) at each N. Expanding g at zero and using n_N(1+n_N)=Σ_(j≥1)j exp(−jNE) gives

    h_N(0+) = [10! ζ(10)/(225π⁴)] N⁻¹¹ + O(N⁻¹³).

The coefficient is about 165.7344. Positive inverse-frequency moments with order at least one thus diverge for the local comparator at each fixed N; a small coefficient does not pay the moment. Balanced midpoint weighting is exp(−Nω/2) in this convention and leaves these zero-frequency leading values unchanged. This is a transfer-energy difference measure, not an invariant-mass measure.

At a fixed spatial momentum k, the mixed term instead pushes forward b(p)b(p+k)[1+n_N(E(p+k))]n_N(E(p)) d³p/(2π)³ by E(p+k)−E(p). At k=0 all of this scattering contribution is a zero-frequency atom. For k=q e_z, 0<q<π, the equality set has two planes p_z=−q/2 and p_z=π−q/2. By the identity cosh E=1+Σ(1−cos p_i), the normal derivative of the difference has magnitude 2sin(q/2)/sinh E on each plane. They are regular at fixed q>0. Coarea therefore gives

    h_(N,q)(0+) = Σ_planes ∫ dp_x dp_y/(2π)³ · b(p)² n_N(E)(1+n_N(E)) sinh E / [2sin(q/2)].

At fixed N, multiplying by q and taking q↓0 gives a strictly positive finite limit. Bounded convergence follows, including near the origin where the unscaled plane numerator is O(r⁵) at fixed N. The band is O(q) wide by Lipschitz continuity of E. An exact-zero-momentum atom removal is not uniform control of nearby positive frequencies.

## Joint original period and momentum

New quantitative comparison: for q=u/N and period N→∞ at each u>0, locally uniformly for u in bounded positive intervals (with continuous extension along q→0 of the scaled density),
    
    q N⁹ h_(N,q)(0+) → Φ(u)
    Φ(u) = [3/(128π²)] ∫_(u/2)^∞ (v²−u²/4)^4 exp(−v)/(1−exp(−v))² dv,
    Φ(0) = π⁶/10.

On the plane near π the energy is bounded below, so N⁹ times its term with q prefactor vanishes exponentially. On the other plane set p_x=x/N, p_y=y/N; NE→v=√(x²+y²+u²/4), N sinh E→v and N⁴p̂_x²(p̂_x²+p̂_y²)→x²(x²+y²). Also q/(2sin(q/2))→1. The rescaled integrand is thus x⁴(x²+y²)²/(4v) times the displayed Bose factor with normalization (2π)⁻³. Dominated convergence is uniform on compact u intervals: E≥c just outside a fixed origin neighborhood; inside use linear two-sided bounds on E and sinh E in the norm of (p_x,p_y,q/2); use the order v⁻² of the Bose factor for v≤1 and exponential decay at large v. A polynomial times exp(−c√(x²+y²)) controls the large radii over the growing square; the numerator vanishes fast enough at zero uniformly in u. Plane angular integration gives ∫cos⁴θ dθ=3π/4, and ρ dρ=v dv while the numerator's remaining radial power is ρ⁸=(v²−u²/4)^4. At u=0 the integral is 8! ζ(8), so the closed boundary coefficient follows. This u=0 value means the extension of the scaled positive-frequency density from nonzero momentum, not the density of the exact k=0 scattering atom.

[Reproducible consistency check](verify-maxwell-thermal-rectangle-momentum-boundary-layer.mjs): 20 approximate quadratures covering u=0.125, 1, 3, 6 and N=24, 48, 96, 192, 384; at N=384 the largest relative discrepancy from Φ is below 0.000370. The u=0 limiting integral agrees with π⁶/10 to approximately 4.3×10⁻¹² in absolute terms. The initial shorter sweep with N≤192 did not meet the stricter numerical tolerance and was extended instead of relabeled. The proof is the coarea and dominated limit above, not the mesh quadrature. The local and fixed-N comparison was independently reconstructed from the free forward/backward Wick factors; no external review.

## Relevance and limits

Use this as a specific falsification control: a zero-momentum test plus strong vacuum power cannot certify local original-period positive-frequency summability. In the interacting Wilson problem even the free k=0 collapse cannot be assumed: neutral states sharing total momentum can carry different physical energies. The proper test is a genuinely interacting source-weighted bound for shrinking frequencies with the required momentum or spatial smear kept explicit. The [actual Wilson contact calculation](2026-12-04-actual-wilson-packed-rectangle-contact-coercivity.md) still does not estimate the retained ambient covariance. No change to the current research receipt, frozen manuscript, main, or production.

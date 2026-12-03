# The local scalar jet does not inherit a macroscopic isolated harmonic mode

2026-12-02 UTC. This connects the [global harmonic bridge diagnostic](2026-12-02-compact-harmonic-neutral-bridge-covariance.md) to a **local** gauge-invariant scalar, using the actual fixed-section polynomial's quadratic jet, not a clover substitution. The ordered experiment is compact weak coupling at each **fixed** finite cylinder, then mesh and volume analysis in its Gaussian comparison. The native simultaneous weak-coupling and refinement problem and the actual running trace factor are not estimated.

## Exact local quadratic germ and one harmonic contribution

Let P be the actual selected bare section polynomial of the [pinned scalar energy direction](2026-11-30-pinned-scalar-terminal-projective-test.md), placed around one interior anchor. It has fixed local link support in an embedded stencil box; no explicit choice of its coefficients is assumed. In the fixed-cylinder compact experiment with identity cuts, (H_\beta=\beta[P(U)-P(1)]) has a limiting quadratic form Q in the rescaled link logarithms as β tends to infinity. The first derivative at identity vanishes under common SU(2) conjugation. Expanding a site gauge change to first order in the logarithms and using this vanished derivative gives (Q(x+\nabla g)=Q(x)). Since the stencil is contained in a contractible box, the difference of two linear fields with identical local curls is a gradient there. Thus Q is a fixed finite quadratic form in the linear face curvatures of that box. The color coefficient is proportional to the adjoint inner product, again by common conjugation. The earlier compact Laplace argument applies to Q and its moments by bounded derivatives on the quiet chart and exponentially small complement at fixed geometry.

For a single constant tangential harmonic direction j on an n³ section, the field has normalized mode coefficient n^(-3/2) times y_t on links of direction j. Its local normal curvatures are n^(-3/2) times the increments E_t=y_(t+1)−y_t. The restriction of Q therefore has form

    Q_h(t)=n^(-3) Σ_(u,v) c_uv E_(t+u)·E_(t+v),

for finitely many fixed steps and coefficients. The sum of the coefficients is determined by evaluating on a constant normal electric field in direction 1j, independently of the selected section. In the convention where the normalized quaternion log is the chosen color vector, the [matched radial jet](2026-11-30-pinned-su2-trace-canonical-jet.md) has (A_{1j}=\pm F_{1j}/2) and the raw label is Σ|A_ij|². Hence Σ c_uv=1/4 in this convention; an overall color metric factor can be carried instead if using another convention. This is a calculation of one aggregate of the actual quadratic section, not pointwise equality to another lattice polynomial.

With identity endpoints the harmonic bridge is independent of the other Gaussian modes, and conditioning the local quadratic on this harmonic mode leaves the displayed quadratic plus a constant. Across disjoint normal stencil intervals all the E cross covariance entries are (-I_3/T). Wick pairing in three colors then gives

    Cov(Q_h(t),Q_h(s))=6 n^(-6) T^(-2) (Σ c_uv)^2
                    =(3/8)n^(-6)T^(-2)                                  (1)

for the stated normalization. Under the canonical comparator (a^{-4}H_\beta), taking (n=L/a,T=\mathcal T/a) after the inner fixed-geometry compact limit converts (1) to (3/(8L^6\mathcal T^2)). It vanishes as the transverse physical period L grows. Moreover, any zero-total normal translate combination of the local mark cancels this **pure harmonic cross covariance exactly**, when all cross stencils are disjoint in normal steps: (1) does not depend on their positions. This is not a statement about cancellation of all mixed terms, nonzero modes, or the actual ordered stress difference in the native model.

## All low tangential modes in the same canonical comparison

One can control mixed low/high contributions as well in this fixed-geometry-first Gaussian calculation. Decompose the tangential linear one-form into gradients and transverse modes (including harmonic modes) on the periodic transverse section. With identity endpoints, the bottom normal variables span all tangential gradients (the anchor removes their constant). In the gradient sector one can change variables to the bottom electric gradient and each subsequent electric increment using the fixed upper slice; the bottom normal gradient supplies the independent missing variable. The resulting increments are independent standard Gaussian in their gradient coordinates, and there is no magnetic curvature. Thus their normal off-contact covariances vanish, in contrast to the transverse harmonic **bridge**. This assertion is in the axial linearized conditional model, not a freezing of gauge modes in the nonlinear law.

For a normalized transverse mode with (kappa=d_s^*d_s) eigenvalue and (omega=\operatorname{arcosh}(1+\kappa/2)), Dirichlet covariance of its y amplitudes is, for t≤s,

    G_κ(t,s)=sinh(tω)sinh((T−s)ω)/[sinhω sinh(Tω)].

The formula is obtained by solving the two homogeneous recurrences and matching the unit jump of the inverse tridiagonal operator. For separated electric steps (s>t+1) the cross increment kernel is

    K_κ(t,s)=−2 tanh(ω/2) cosh((t+1/2)ω) cosh((T−s−1/2)ω)/sinh(Tω).

It tends to −1/T as ω tends to zero. The magnetic cross kernel uses κG_κ and the mixed one √κ times one difference of G_κ. In all cases using κ=4sinh²(ω/2), the hyperbolic formulas give the common bound

    |curvature kernel| ≤ C(ω+1/T) exp(−c ω |s−t|)                         (2)

at separated steps; fixed stencil shifts can reduce the positive separation constant. To check the uniform small-(T\omega) regime use (1/\sinh(T\omega)≤C e^{-T\omega}(1+1/(T\omega))) and the at-most-linear prefactors ω. At κ=0 the only nonzero transverse harmonic curvature is the electric bridge already accounted for.

In the finite tangential Fourier sum each normalized mode contributes at most C n^-3 between fixed sites, including polarization factors, with discrete ω comparable to (a|k|) for physical Brillouin momentum k (the dimension is fixed). The canonical field-strength cross covariance has factor a^-4, so (2) gives at a fixed strictly positive physical normal gap r

    |C_all| ≤ C L^-3 Σ_k (|k|+𝒯^-1) exp(−c r|k|).
    |C_(|k|≤ε)| ≤ C(𝒯^-1+ε)(ε+L^-1)^3.                                 (3)

Here (mathcal T=aT) is the normal slab length and the second inequality uses the elementary lattice point count. The bounds apply entrywise to the finite curvature stencil, including mixed electric and magnetic components; constants are harmless when taking the mesh and then transverse volume limits of this Gaussian model with (mathcal T≥r>0). The full sum then bounds the canonical separated linear curvature covariance by (Cr^{-4}), from integrating ((|k|+\mathcal T^{-1})e^{-c r |k|}) in three tangential dimensions. The window (|k|≤ε) can be made negligible after the transverse volume limit at fixed positive separation.

Since the **genuine section's linear-curvature quadratic germ** is a fixed finite bilinear form, its canonical comparison covariance is a sum of products of two curvature cross contractions by Wick's rule. Removing a band of modes changes only terms with at least one contraction in the band, bounded by (C |C_{\rm low}|(|C_{\rm all}|+|C_{\rm low}|)), with the constants including the fixed stencil and section coefficients. This accounts for mixed low/high terms that are not included in (1). The complete canonical quadratic comparison has separated covariance at most (Cr^{-8}) after the Gaussian volume limit, with no inference of a gap. Such a bound suffices for the first r⁶ integral but is compatible with a continuous gapless pair spectrum.

## What remains interacting

This eliminates the isolated global harmonic bridge as an explanation of a nonvanishing *local* physical obstruction in this comparator; it also shows exactly how a continuum of low transverse modes replaces it. The actual pinned scalar has a running terminal multiplication and its full nonlinear fluctuations on the native pages. Neither the weak limiting jet at each fixed box nor the Gaussian low-band estimate provides the needed uniform estimate on that actual compensated source. Coherent non-Abelian curvature, rare weighted cap failures and perimeter effects are not controlled here. In particular this is not a proof that the actual trace sees or does not see any specified lower-energy family, and no common-state positivity or mass gap follows.

Independent internal review checked the local gradient quotient, harmonic cancellation, normal Fourier factors and fixed-order scope. The [20 Wick arithmetic cases](2026-12-02-local-harmonic-scalar-fixture.mjs) check disjoint local stencils and signed zero-total cancellation. No simulation or priority claim.

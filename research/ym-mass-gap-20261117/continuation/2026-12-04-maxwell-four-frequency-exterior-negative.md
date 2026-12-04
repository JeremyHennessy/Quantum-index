# Periodic Maxwell: the retained exterior four-frequency response can be strictly negative

December 4, 2026 UTC · Track A / D1 falsification control · base `37ed2155f40119198b1af45b6675a726ce8e9dbc` · separate internal mathematical review. The [actual Wilson column estimate](2026-12-04-native-four-frequency-column-innovation-bound.md) pays the conditional-innovation contribution and leaves the exterior-mean response. Does its time-translation-covariant conditional projection preserve positivity of the physical four-frequency test? **No, even for a genuine periodic Maxwell transfer, a real time-local curvature smear, and complete temporal columns.** The negative response is a third divided difference of ordinary covariances, not a negative variance or a claim about actual compact Wilson spectral weight.

## 1. A genuine transverse Maxwell sector and its exact exterior

Take a four-dimensional periodic unit-mesh Maxwell lattice with the x,z spatial sides positive even lengths ≥4 and N≥9 time slices. Work in one color and select the p_y=0 transverse y-polarization: the normalized sum over the y-direction of the y-link potential A_y. With p_y=0 this field is unchanged by periodic scalar gauge changes, and decouples exactly from the other polarizations in the quadratic Maxwell action. After taking the free quotient by its constant (flat harmonic) mode, call the scalar field A(x,z,t). Its exact probability is the Gaussian with quadratic form
    
    1/2 Σ_(x,z,t) [ (D_x A)²+(D_z A)²+(D_t A)² ].
    
One may fix a representative by setting A at a single reference vertex to zero; choose that vertex on an inactive column. This is a constant-Jacobian section of the quotient and does not add a mass, change N, or affect covariance of zero-sum source combinations. Differences of A from the reference are expressible by line integrals of the retained y-averaged Maxwell curvatures; the sigma-field below is formulated in this transverse chart. All other decoupled modes may be retained. This is not a claim that the projection is identical to every raw-link gauge-local Wilson exterior.

Condition on all inactive A coordinates, retaining as free the complete temporal columns whose spatial anchors have x and z both even. They constitute 1/4 of the x,z sites, and no two active anchors share a spatial edge. With the exterior fixed, the active laws are independent Gaussian time rings, each with covariance (4 I+Δ_t^+)⁻¹: the 4 comes from its four inactive spatial neighbors. The conditional linear force depends on the actual exterior, but the conditional covariance is deterministic. Pinning the reference outside these columns leaves this calculation unchanged.

Use the one-time even scalar mark
     
    F_t=(XZ)^(-1/2) Σ_(x,z) (−1)^(x+z) A(x,z,t),
    
where X,Z are the x,z side lengths. Since the checkerboard sum has zero total coefficient, it is independent of the harmonic representative. In forward x-difference convention it equals minus one half the same normalized checkerboard sum of D_x A, a genuine y-averaged F_xy curvature readout; allowing the projected line sum in y is the advertised spatial smear. There is no future time dependence in F_t. Its active coefficient square sum is exactly 1/4. In the full law the checkerboard is a normalized spatial eigenvector of eigenvalue 8. All these facts are exact at finite spatial size.

## 2. Four-frequency response before and after conditioning

Use the same first four nonzero temporal frequencies and sign as the [physical certificate](2026-12-04-native-four-frequency-inverse-seven-certificate.md), with dimensionless time b=1 and q_l=2(1−cos(2πl/N))∈(0,4]. A centered time-periodic Gaussian vector with inverse covariance mI+Δ_t^+ has combined normalized cosine/sine susceptibility 1/(m+q_l). Thus the unconditioned susceptibility of F is 1/(8+q_l); its conditional covariance part is 1/[4(4+q_l)] with arbitrary exterior. Both unconditioned and conditional quantities are computed with the **same period**. The true coincident covariance is included; no fictitious endpoint transfer inverse is used.

The negative third divided difference of 1/(m+q) at four distinct q is 1/Π_l(m+q_l). Hence the full, conditional and exterior-mean responses obey
    
    I = 1/Π_l (8+q_l)>0,
    I_cond = 1/[4Π_l (4+q_l)],
    I_E = I−I_cond.
    
The last equality is exactly the law of total covariance for the linear response combination. For the stated q interval (8+q)/(4+q)≥3/2, so I_cond/I≥81/64, and
    
    I_E ≤ −(17/64) I < 0.
    
The actual exterior covariance of the projected F is still positive semidefinite; in Fourier it has symbol 1/(8+q)−1/[4(4+q)]>0. It is the *signed four-frequency functional* that is negative. As N grows on these fixed unit-mesh marks, I_cond/I tends to 4 and I_E/I tends to −3. A mere conditional projection commuting with time translation/reflection therefore cannot justify a positive physical Lehmann representation of the exterior signal. In this example the exterior covariance has a negative residue at the slower conditional pole in that representation. No hidden low-energy extrapolation is needed for the sign test.

## 3. Relevance, verification, and limits

The [fixture](verify-maxwell-four-frequency-exterior-negative.mjs) checks 3,325 exact rational-ratio and incidence assertions, and 40 independent numerical checks by direct Cholesky solves of both the full pinned curvature-sector Laplacian and its true active-column compression. Pages (X,Z,N)=(4,4,9),(4,6,11),(6,4,16),(4,4,32) all give negative I_E. At (4,4,9) the full response is about 9.36242×10⁻⁵ and the exterior response about −8.58446×10⁻⁵. Numerical solves are not the proof; the spectral calculation and the rational factor bound already decide the sign. Separate internal review verified the quotient, curvature smear, active incidence, sign and same-period normalization.

This strengthens the abstract latent-variable countercontrol with an actual reflection-positive gauge comparator and a real time-local curvature mark. It uses a high spatial checkerboard mode, not a smooth physical-scale native packet, and is not an interacting Wilson upper bound or counterexample to Yang–Mills. For the actual complete signed source the original positive statistic is still the quantity to control; one may bound the exterior functional from above without assuming it individually nonnegative, or construct a new positive comparison only by paying additional source errors. Do not iterate a physical transfer argument on the retained mean by fiat. The inverse moment, literal native normalization and common threshold remain open. No production, frozen manuscript, main or scheduler changes.

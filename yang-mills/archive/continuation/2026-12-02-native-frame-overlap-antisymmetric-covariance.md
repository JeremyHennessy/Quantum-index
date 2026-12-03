# The remaining native frame overlap is a transported antisymmetric covariance, not a pure gauge

December 2, 2026 UTC. This continues the [leading diffusion split](2026-12-02-native-diffusion-frame-and-shared-route-cancellation.md). It separates exactly canceling coarse site rotations, explicit non-Abelian terms that need not cancel by connector algebra, and terms paid by actual offset dispersions. The identities apply to the true frame and straight shared-link derivatives in an admitted chart. The nonzero illustrative connector array is not asserted to arise as a derivative of the true Wilson prior.

## Quotient the coherent angle and its acceleration before differentiating

On the actual quiet best chart, number the four directed bonds of a simple plaquette cyclically. At common roll offset z let

    X_i(z)=h_i(z) C_i(z) h_(i+1)(z)^(-1),
    mu_i=E_w X_i=l_i m_i,    |m_i|=1,    v_i=E_w|X_i−mu_i|².

All l_i are bounded away from zero in the normalized best chart. A backward traversal uses the inverse directed transport; the same weights are used at all vertices. The actual scalar simple plaquette is F=Re Q with Q=m_1 m_2 m_3 m_4. Write P_i=m_1...m_(i−1).

Vary the actual frame route arrays affinely in a direction (such as the derivative of the true averaged routes with respect to one raw link). It induces actual normalized site-frame paths h_i(t,z). For real t near zero let a_i=h_i' h_i^(-1) be their left imaginary angular velocities and a_i' their angular accelerations at zero. Multiplying all frames at each site by one common **offset-independent** coarse gauge leaves F unchanged for all t and all straight arrays. By applying the gauge g_i(t)=exp(−t E_w a_i−t² E_w a_i'/2), we may take E_w a_i=E_w a_i'=0 in the new representatives at zero. Indeed the transformed acceleration adds a bracket with −E_w a_i, whose mean bracket is zero. This step removes true coarse gauge modes, not an assumed independence of the offset velocities. The gauge uses only the frame variation, so it is also allowed in a mixed frame/straight derivative.

For the frame-only derivative, X_i'=a_i X_i−X_i a_(i+1). Since the angular means are zero, mu_i' contains only X_i−mu_i in this formula. In particular

    |m_i'| <= C sqrt(v_i)(||a_i||_2+||a_(i+1)||_2)

by the normalized mean differential. All norms of velocities and accelerations below are over the actual common weight w.

## Pure frame Hessian

Differentiate again, with b=a_(i+1) just in this display:

    X_i''=(a_i'+a_i²)X_i−2 a_i X_i b+X_i(b²−b').

Replace X_i by its mean l_i m_i within this formula. The angular accelerations average to zero, a_i² and b² are real scalars, and the normalized-mean differential kills those radial terms. The remaining tangent contribution to m_i'' is exactly

    −2 E_w[a_i × Ad_(m_i) a_(i+1)] m_i .

The replacement error before normalization consists of terms with the actual centered X_i−mu_i. Their norm is at most C sqrt(v_i) times the sum of the two L4 velocity norms squared and the two L2 acceleration norms. The Hessian of the normalization itself is bounded and contributes at most C |mu_i'|². Cross products of first bond derivatives in the loop have the same dispersion factors. Finally Re(c Q)=−c·Im Q for imaginary c, so the scalar frame-frame second derivative is

    F_TT = 2 Im Q · sum_i Ad_(P_i) E_w[a_i × Ad_(m_i) a_(i+1)]
                 + E_TT.

For example if V=max_i sqrt(v_i), A_p²=sum_i||a_i||_p² and D_2=sum_i||a_i'||_2, then

    |E_TT| <= C [V (A_4² + D_2) + V² A_2²].

This bound retains the *actual* accelerations for the Hessian of F as a function of affine route arrays; it does not pretend the true frames follow exponential paths. When every offset connector is coherent (V=0), the displayed principal formula is exact despite those arbitrary accelerations. It vanishes for aligned commuting angular velocities after the indicated transports, and at an exactly flat coarse holonomy. It is not generally zero for noncommuting fluctuations.

For a direct algebraic test take coherent m_1=m_2=m_3=1, m_4=exp(theta k), and centered site velocities a_1=s(z)i,a_2=s(z)j with E_w s=0 and nonzero variance, other velocities zero. The only commutator pair is the first edge and F_TT=2 sin(theta) E_w s². Thus a principle that all such overlap corrections vanish solely because connector dispersion and coarse gauge means vanish is false. This example uses admissible unit quaternion connector arrays and velocities; it does not prove that the actual minimizing predictor and raw-link derivatives realize this particular array.

## Mixed frame/straight Hessian

Now vary frame and straight arrays independently, with true directed straight first variation Y_i=b_i(z) X_i(z) in the original frames (b_i imaginary because this is a true unit path tangent). The frames depend only on the frame arrays. Hence the mixed derivative of mu_i is exactly E_w[a_i Y_i−Y_i a_(i+1)]. Substituting X_i by l_i m_i and taking the tangent part of the normalized derivative gives

    E_w[(a_i+Ad_(m_i) a_(i+1)) × (b_i−E_w b_i)] m_i .

The subtraction of E_w b_i is exact since both frame means are zero. Substituting the centered connector residual yields an error at most C sqrt(v_i) times the L4 frame norms times ||b_i||_4. Normalization and loop mixed derivative products cost a factor of first frame variation (hence a dispersion factor) times first straight variation. With B_p²=sum_i||b_i||_p² this gives the actual scalar identity

    F_TC = −Im Q · sum_i Ad_(P_i)
              E_w[(a_i+Ad_(m_i)a_(i+1)) × (b_i−E_w b_i)] + E_TC,
    |E_TC| <= C V (A_4 B_4 + A_2 B_2).

In particular this is exact in coherent arrays. This denotes **one** mixed derivative; if both ordered T,C pairs are included in the full Laplacian overlap there are two copies.

## What the true shared-link sum asks for

Both formulas apply to the physical raw-link tangent directions that enter K_TT and K_TC at the same input, not to extra invented central rotations. For example for one raw link e the linear maps A_(i,e)(z):imaginary input direction → centered a_i collect its three true color directions. Summing a_i×Ad_(m_i)a_(i+1) over an orthonormal color basis uses only the antisymmetric part of

    E_w[A_(i,e) (Ad_(m_i) A_(i+1,e))^t] .

Indeed for vector columns u,v the axial matrix of u×v is v u^t−u v^t. Mixed covariances have the analogous transported centered straight maps, rather than a product of scalar positive variances. At flat the actual first frame and straight linearizations for a raw edge are scalar on the three color components by simultaneous SU(2) conjugation, which is consistent with absence of the commutators. Away from flat that scalar-on-colors reasoning cannot be applied to the conditional field. The residual terms explicitly include offset dispersion and angular acceleration. A bound on signed source-weighted transported antisymmetric covariances plus the actual weighted dispersion/acceleration error would now pay these parts of the leading conditional diffusion; neither follows from a positive radius or one-link absolute tail.

These formulas isolate a potentially physical non-Abelian mechanism after coarse gauge cancellation. They do not give its size under the actual nonflat prior, a summable source-weighted error, arbitrary stochastic depth, or the first missing stress trace moment. They are compatible with a commuting/Maxwell comparison, with coherent curvature and neutral hidden soft channels, and do not bypass perimeter or rare-event relative normalization. Independent internal mathematical checks and [321 coherent compact mixed and pure-frame checks](2026-12-02-verify-native-frame-overlap-commutators.mjs); no external/formal or novelty claim.

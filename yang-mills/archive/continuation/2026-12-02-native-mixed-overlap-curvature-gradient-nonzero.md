# A nonzero curvature-gradient coefficient in the actual native mixed frame/straight overlap

December 2, 2026 UTC. This computes one of the two undetermined coefficients left by the [native midpoint-affine symmetry](2026-12-02-native-affine-overlap-symmetry-and-remainder.md). It uses the true four-dimensional quiet minimizing chart and true centered roll at L=3, J=4, H=(J+3)L=21. It is a statement about the **principal mixed, positive directed-bond vector**, not the sum of all diffusion terms, the full plaquette, or the typical Wilson measure. The distinction matters: a symmetric affine cancellation cannot simply be extended to varying curvature, but the coefficient below is not yet a surviving physically normalized scalar.

## Exact first variation using the true stationary frame

Fix an imaginary unit T and the commuting background U_mu(x;t)=exp(t A_mu(x) T), with its link logarithms sampled by exact line integrals. A raw positive edge e varies by left multiplication exp(s xi), xi unit color. For an ordered route x→y, let S be its signed sum of A; j∈{−1,0,1} its signed incidence on e; and, if j≠0, P the background sum up to the location of the left tangent insertion. The insertion is before the positively traversed link and after its inverse on a negative crossing. The exact differentiated route quaternion is

    j exp(t P T) xi exp(t (S−P) T).

Its mixed imaginary coefficient is j(2P−S) T×xi. Let angle u_x=−E_(y,order) S and k_(x,e)=−E_(y,order) j be the first frame coordinates; they are mean zero by reversing the path. This follows directly from the normalized frame stationarity map in the [quiet chart](2026-12-02-quiet-analytic-predictor-growing-moment-match.md): at first order only the route perturbation affects the mean-centered coordinate. At mixed order normalizing a quaternion with zero scalar first derivatives contributes no imaginary cross term. Multiplying the frame h_y by the inverse averaged route contributes the two cross terms from the earlier first variations, so the mixed imaginary frame coefficient is

    c_(x,e)=−E_(y,order)[j(2P−S) + u_y j − k_(y,e) S].

The recentering subtracts its uniform x mean, which in this formula is already zero: the first integrand is antisymmetric under reversal, while E_x j=k_y and E_x S=u_y by reversal. In the actual left angular velocity h_s h^(-1) the mixed coefficient is l_(x,e)=c_(x,e)+k_(x,e)u_x, from multiplication by the inverse frame; the linear coefficient in s is k_(x,e)xi. Both k and l are then centered over the actual **roll**, not over the uniform full patch, to obtain the principal TT and TC vectors.

For the straight tangent b_e at bond tail X, write j_C for the actual connector's positive incidence, and P_C for the background along its prefix. The left straight angular tangent at t=0 is j_C xi and its t derivative is b'_e T×xi with b'_e=2j_C(P_C+u_X). The right suffix cancels in the left angular velocity and the remaining factor is conjugated by the tail frame. Only edges in direction d, the straight connector direction, can contribute to TC. Let m^A be the initial imaginary T-angle of the normalized bond mean, so its adjoint adds 2m^A T× at first order.

The prior [mixed principal vector](2026-12-02-native-frame-overlap-antisymmetric-covariance.md) is the contraction of (a_X+Ad_m a_Y)×(b−E_w b). Using the same orthonormal basis of raw colors at both ends, Σ_i xi_i×(T×xi_i)=2T and Σ_i (T×xi_i)×xi_i=−2T. Therefore its t derivative is the following exact scalar times T, with Cov_w over the true native roll and Y the head:

    2 Σ_e [Cov_w(k_X+k_Y, b'_e)
                − Cov_w(l_X+l_Y+2m^A k_Y, j_C)].

This derives the desired coefficient directly from the **real matrix/route rule**. In particular the aggregate color sum does not rule out this term. For completeness the analogous TT derivative is 2Σ_e[Cov_w(k_X,l_Y+2m^A k_Y)−Cov_w(l_X,k_Y)]T, with directions for all raw links; this note does not evaluate it.

## Exact evaluation at native cutoff

Use d=0, distinguished transverse c=1, A_d(x)=x_c²/2 and the others zero; take the target bond tail at zero and the head at L e_d. Its midpoint has zero transverse coordinates. This is precisely the probe with Σ_(c≠d) ∂_c F_(c,d)=1. It is admitted for sufficiently small |t| on this fixed finite patch by expansion about the flat point. Write f(x)=x²/2, and fbar the uniform mean of f over [−H,H]. The simple order average is Sbar_xy=(y_d−x_d)(f(x_c)+f(y_c))/2. For a center at p e_d,

    u_x=(x_d−p)(f(x_c)+fbar)/2,
    m^A=L E_w f(z_c).

The equality of tail and head u at common offset proves the second formula, rather than setting either frame response to zero.

The [reproducible fixture](2026-12-02-verify-native-mixed-overlap-curvature-gradient.mjs) computes the displayed contraction without replacing the actual routes with a smaller geometry. Before axis d the route has moved exactly the predecessor subset M of the three transverse axes. Its exact probability is |M|!(3−|M|)!/4!. An axis in M has y_i=e_i, contributing uniform mass 1/(2H+1); an axis not in M has x_i=e_i and contributes the Kronecker indicator. The signed d-incidence is +1 for x_d≤e_d<y_d, −1 for y_d≤e_d<x_d and zero otherwise. For such an insertion, 2P−S=(2e_d−x_d−y_d) f(e_c), for either traversal. The y means in c_x use these factors. In E_y k_y Sbar_xy, both y and the endpoint used in k_y are averaged, so each spare axis contributes its uniform mass regardless of M. The two spare coordinates are otherwise independent in the roll. For a product with the straight indicator, a spare later axis incurs factor one in the joint expectation, and collision probability Σ w_1(z)² in the product of means. A spare earlier axis contributes only uniform patch mass in either. The residue arithmetic does not use floating point tolerances to exclude zero.

For L=3, J=4 and H=21 the coefficient has rational residue **376969 modulo 1000003**. None of the rational denominators vanish there; the modulus is prime (trial division through 1000 suffices). Numerically the scalar is **1230.4358835254804** in the conventions above. An independent direct 4D enumeration of point pairs, all 24 ordered paths, insertions and roll sums on a reduced patch (L=3, J=1, H=2, **not** a native claim) agrees with the factored algorithm to approximately 6.4e−15 on the nonzero value 0.90021399176954. Internal independent review checked the derivative, signs, projection and contraction. This does not constitute external review or a Lean replay.

## Effect on obligation B

Exact transverse symmetry removes constant-curvature principal vector terms through degree two, but does not remove the first allowable curvature-derivative term: at an actual native cutoff that term is present even when the background itself is Cartan-valued. The three-dimensional color directions of the derivatives are **not** restricted to the background direction, which is why this result does not claim an Abelian self-interaction. No uniform bound in L,J follows from this one exact coefficient, and no full-plaquette scalar noncancellation follows: the holonomy factor, transport and opposite traversal, TT, full TC dispersion residuals, and the other diffusion terms must still be combined. No typical rough-field law, rare-event relative control, arbitrary-depth physical limit, trace bound or mass gap follows. The useful next step on this route is to combine the leading derivatives at the full plaquette or source level before attempting physical estimates; do not spend further batches computing isolated coefficients without such relevance.

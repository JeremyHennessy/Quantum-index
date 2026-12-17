# Exact transverse stiffness of the checkerboard-retained compact Wilson action

Track A, C. Base 9ad045480482263da1891727893e9b267d3d6810. This is a periodic, original-action computation of the Hessian of the retained exterior log density on specified coherent transverse fields. The newly induced transverse stiffness is order beta, gapless at the level of this Hessian, and the signed pair-even transverse plaquette source sees it. This is not a lower bound on true Wilson ambient covariance, or an identification of a physical energy.

## 1. Exact wrapping-line marginal on coherent retained fields

Use the [checkerboard line factorization](2026-12-17-wilson-retained-line-finite-response.md), but integrate complete wrapping direction-2 lines of direction-1 links, with x_3+x_4 even and fixed x_1. The same plaquette incidence guarantees conditional factorization. The exterior fields in the test are: the direction-2, -3 and -4 links are identity; odd-parity direction-1 links are arbitrary unit quaternions s_u constant in x_2, and all can be chosen independently in each x_1 layer. This freezes the actual off-line edges rather than altering the coupling. Wrap even side L>=6 for all directions. Each line sees a constant four-staple vector h_v=sum_{u~v}s_u from its four neighboring odd sites in the transverse square torus. Every direction-1 plaquette wholly in the exterior is constant on these settings: the odd-to-odd direction-2 bonds compare identical s_u, and the remaining transverse direction-1 faces cross parity. Faces with no direction-1 edge are identity. Up to constants the retained exterior log density per x_1 layer is therefore
    sum_{v even} F_beta(|h_v|), where
    F_beta(r) = log integral prod_{i=1}^L dx_i
               exp(beta sum_i x_i dot x_(i+1) + beta r sum_i x_i^0).
Haar on SU(2) is uniform on S^3. Global simultaneous quaternion-coordinate rotation of the integrated spin variables preserves both Haar and the nearest-neighbor Euclidean dot, so the radial reduction is exact. No Gaussian, mean-field substitution, or fixed sign of generic spin-network transitions is assumed.

Write m_beta=F_beta'(4)/(beta L)=E_(field 4) x_i^0. It is positive by pairing x->-x in the all-sites field, and m_beta<=1. Uniformly in L it tends to one at least as fast as C log(beta)/beta: convexity gives
    m_beta >= (F_beta(4)-F_beta(3))/(beta L).
The trivial upper bound F_beta(3)<=4 beta L follows from normalized reference Haar. At field 4, restrict each spin to a geodesic beta^-1/2 cap about the north pole. Its Haar measure is >=c beta^-3/2; the field and nearest-neighbor dot each lose only a universal bounded amount per site in the exponent. Thus F_beta(4)>=5 beta L -(3/2)L log(beta)-C L. The estimate has no stationary-phase limit exchange or omitted volume factor.

## 2. Exact transverse Hessian

Take s_u=(cos(theta_u),sin(theta_u),0,0) in one common quaternion plane; theta are dimensionless coherent angles. Since the following quadratic is rotation covariant and identical in each tangent color, one color suffices. At an even site v,
    |h_v| = 4 - (1/2) sum_{u~v}(theta_u - bar_theta_v)^2 + O(||theta||^4),
    bar_theta_v=(1/4) sum_{u~v} theta_u.
For example square |sum exp(i theta_u)|, expand the pair differences, and take the positive square root near four. Dividing the negative log marginal by L, its Hessian on odd sites is exactly
    beta m_beta (4 I - (1/4) B^* B),
where B is the even-by-odd incidence operator (B theta)_v=sum_{u~v} theta_u. The exterior-only terms have zero derivative on the declared coherent submanifold. The row sums vanish exactly, not by dropping a mass term. The off-diagonals are negative entries of the stiffness of size beta m_beta/4 per common eliminated neighbor. In particular odd sites two steps apart along one transverse axis share an even site, so for L>=6 their Hessian entry is exactly -beta m_beta/4. Longitudinal locality of the eliminated chain did not make neighboring retained columns weakly coupled.

For transverse Fourier wave e^{i(k_3 x_3+k_4 x_4)} restricted to the odd sites the Hessian eigenvalue per unit x_2 length is
    beta m_beta [4-(cos k_3+cos k_4)^2],
with the usual bipartite identification k~k+(pi,pi). For k tending to zero this is beta m_beta [2(k_3^2+k_4^2)+O(|k|^4)]. Thus the exact local transverse quadratic penalty is a stiffness, not a uniform mass. This computation is about actual compact link data near one coherent retained background. It does not imply long physical wavelengths in the bulk follow this Hessian, nor does it specify a vacuum-relative transfer spectrum.

## 3. The original pair-even signed source responds

At even v use M_v=beta[(D_(3,+)+D_(3,-))-(D_(4,+)+D_(4,-))], with the two opposite faces per transverse axis and actual Wilson plaquette deficit. For a frozen constant h_v, the integrated spin mean is m_beta(|h_v|) h_v/|h_v| by global rotations fixing its pole, with m_beta(r)=F_beta'(r)/(beta L). It is not a one-plaquette independent replacement. The exact normalized exterior mean of each D is 1-m_beta(|h|) s_u dot h/|h|. Since the signed coefficients sum to zero, the common variation of m_beta(|h|) contributes no quadratic term. Expanding the angle of h gives the exact quadratic part of the conditional mean
    (beta m_beta/2) [sum_{u=v±e3}(theta_u-bar_theta_v)^2
                        -sum_{u=v±e4}(theta_u-bar_theta_v)^2].
For real wave theta_u=t cos(k dot u+phi), exclude the alias where the second harmonic is constant on the even sublattice. Spatially averaging the coefficient of t² gives beta m_beta c_k (cos k_4-cos k_3) with c_k=(cos k_3+cos k_4)/2. This follows by averaging cos² to 1/2 and cos(k dot v+phi) cos(k dot (v±e_j)+phi) to cos k_j/2. For a nonzero small axial wave in direction 3 it is strictly positive and of order beta k_3²; direction 4 gives the opposite sign. The zero mode vanishes, as required by the common rotation. The linear response and the signed response on a body diagonal cannot be substituted for this quadratic axial statistic. This source is a real original pair-even magnetic mark, not the full scalar kinetic-plus-magnetic stress.

## 4. Interpretation and controls

This calculation identifies a specific Wilson interaction across transverse cuts that is not paid by locality of the induced longitudinal log-odds. An attempt to iterate checkerboard line integrations using a uniformly small transverse interaction has a concrete counterexample at the level of the exact retained Hessian. Locality, spectral stiffness, favorable conditional line bounds, and a source that sees small nonzero wavevectors remain compatible with masslessness. The [signed Maxwell control](2026-12-17-maxwell-signed-staple-neutral-tail.md) is an ambient power-law example; this is different because all Hessian entries and marked coefficients above come from the actual interacting compact marginal. It is not an ambient lower bound in Yang–Mills or a physical inverse-moment result. A curvature Hessian at a fixed coherent exterior is not its probability law. Target next the nonlinear transverse fluctuations or the genuine magnetic dynamics of the retained neutral sector, not another precision gain in the same longitudinal argument.

[Independent fixture](verify-wilson-retained-transverse-stiffness-2026-12-17.mjs) compares literal neighbor incidence to 423,440 transverse Fourier Hessian entries and unit-quaternion finite differences across 414,976 stars and 2,080 spatially averaged signed-source cases. The radial and Hessian identities are analytic; the checks are bounded internal verification, not external review or a claim of scientific priority.

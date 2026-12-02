# Periodic Wilson equipartition controls the ambient harmonic mean at the thermal scale

December 2, 2026 UTC. This advances C beyond the [thermal curvature differences](2026-12-02-actual-ambient-wilson-curvature-high-pass-covariance.md). For the actual isotropic periodic SU(2) law the weak-coupling scaled action per site tends to 9/2. Comparing that energy with the exact conditional Gaussian fluctuation rank makes the actual boundary-induced harmonic curvature mean vanish in central-window thermal RMS. Thus the **ordinary undifferenced** bounded plaquette-angle covariance is controlled at growing lattice distances within these windows. The physical window still shrinks, and the physically normalized signed scalar stress is not controlled.

The Gaussian box bracketing method has clear prior art in [Chatterjee's weak-coupling lattice Yang–Mills free energy](https://arxiv.org/abs/1602.01222). We use the actual SU(2) periodic normalization and the conditioned harmonic decomposition in the present project. No priority or claim of new general free-energy asymptotics is made.

## Uniform partition bracketing on the actual periodic page

Let n be the equal side of a 4D lattice torus, V=n⁴, and S=Σ_p(1−Re U_p) count each of its 6V plaquettes once (unoriented pairs of positive directions). Write Z(b)=∫ exp(−bS) against probability Haar. Fix an actual β→∞, take H=floor(β^η) for a fixed 0<η<1/120, and assume n≥H². Native periods on the logarithmic β clock qualify without a divisibility restriction. All estimates below are uniform at b=tβ, 1/2≤t≤2, using the **same tiling and reference matrices** during this variation. This is a finite-regulator comparison, not a change to the native clock or to limit order.

Partition each cyclic coordinate into consecutive vertex intervals of H or H+1 vertices. With floor(n/H) intervals the remainder is below H, so there are enough intervals to absorb it. Per box use the union of its boundary tree and bottom-rooted interior vertical forest from the [actual conditional chart](2026-12-02-actual-periodic-conditioned-wilson-gaussian-chart.md). This is a single spanning tree of each open vertex box. Transforms at vertices are anchored at the box's own root. The internal non-tree variables are independent Haar in the reference; all links between boxes remain independent Haar, because conditional on the tree variables their transformations are just fixed left and right rotations. Thus integrating the tree variables changes no factor in a gauge-invariant integrand. There are O(V/H) boundary non-tree and interbox links, and O(V/H) crossing plaquettes. Every edge of a crossing plaquette is either an interbox link or an internal boundary link: its transverse edges both lie on the corresponding boundary planes, including at intersections of seams.

For each box let Q_o=d_o*d_o be the positive real curl precision of one color on its full tree-zero non-tree log coordinates, and q_o their number. The strip gauge comparison in the prior chart includes all tree-zero logs on the open box with free boundary: first the bottom and lateral/top boundary gauge, then the interior vertical forest. When tree coordinates are already zero, vanishing curl forces every other coordinate to vanish. Quantitatively max |A|≤C H² max|d_o A|, giving λ_min(Q_o)≥cH^(-8) after summing the coordinate bounds, and λ_max(Q_o)≤C by the bounded face incidence. These bounds also apply to boxes with side lengths differing by one. Write G_o(b) for the Gaussian integral including the actual per-link SU(2) Haar log-density constant j_0^q_o (all three colors):
    
    G_o(b) = j_0^q_o (2π/b)^(3q_o/2) (det Q_o)^(-3/2).

For the upper bound drop all crossing faces and integrate the open boxes independently. At log cap r=b^(-2/5), compact face expansion and Haar Jacobian bound the relative density error by exp(±C H⁴ b^(-1/5)). An open configuration outside this cap pays action exponent c b^(1/5)/H⁴ by the same global strip chord argument with boundary also tree-gauged. The true open partition and Gaussian normalization each have a lower cap bound exp(−C H⁴ log b) from variables of size c/√b. The Gaussian complement has the same exponential decay up to a polynomial factor by its coordinate variance bound from the strip inequality. These remainders are negligible in the selected regime. Thus the upper log bound per box is log G_o(b)+C H⁴ b^(-1/5), including the true tails. No fit of the entire periodic law to a single Gaussian is made.

For the lower bound, cap all boundary non-tree and interbox variables at chord c/√b, leaving internal free variables to be integrated. This costs at most C(V/H) log b in log reference mass. All crossing plaquettes then cost at most C V/H in action exponent, by compact chord triangle; their internal tree links are identity. For each fixed permitted boundary assignment use the actual fixed-boundary chart retaining its forcing b_∂. Its linear vector b_∂ is supported on O(H³) touching faces and b||b_∂||₂²≤C H³. Shifting the free Gaussian mean costs exactly exp[−b||(I−P_I)b_∂||₂²/2]≥exp(−C H³). Its precision Q_I is the principal submatrix of Q_o obtained by deleting the boundary non-tree coordinates, since both share the identical forest and same all-face energy. Hence det Q_o/det Q_I is the determinant of its boundary Schur complement. Its eigenvalues also lie in [cH^(-8),C], because its inverse is the boundary principal block of Q_o^(-1). Therefore the log determinant comparison costs only O(H³ log H). Haar prefactors and the different number of Gaussian power factors cost O(H³ log b). The conditional chart density lower bound on the truncated Gaussian integral pays the same C H⁴ b^(-1/5) per box and exponentially small Gaussian tail. This yields the lower against **the same** product G_o(b); no postselection of actual typical exteriors is needed for this partition lower.

In summary, with q_tot the sum of q_o over this tiling,

    |V^(-1) log Z(b) − [c_tiling − (3 q_tot/(2V)) log b]|
       ≤ C [(log β)/H + β^(-1/5)] =: ρ_β.

The tiling constant includes the reference determinants and is independent of b over the whole comparison interval. Counting E−V+1 in each open box gives q_tot/V=3+O(H^(-1)) irrespective of the permitted residual interval sizes. No limiting value of c_tiling is needed.

## Pointwise energy at the exact isotropic coupling

The true periodic finite pressure f(b)=V^(-1)log Z(b) is differentiable and convex, and −f′(β)=E_β S/V. With b=β(1±s), its two secants squeeze the derivative. The tiling constants cancel on each secant, and the comparison error contributes O(ρ_β/s). Since log(1±s)=±s+O(s²),

    β E_β S / V = 9/2 + O(H^(-1)+s+ρ_β/s)
                = 9/2 + O(H^(-1)+sqrt(ρ_β)),

taking s=sqrt(ρ_β) up to a fixed harmless constant. This does not use convergence of derivatives of a limiting pressure or almost-everywhere statements about β. By periodic translation and hypercubic permutation symmetry all faces have the same price mean, giving the genuine exact-coupling limit β E_β h_p→3/4. Both results are uniform in the selected qualifying periodic sizes.

## The actual boundary-induced harmonic **value** vanishes centrally

Now take the actual ambient exterior-conditioned box of the prior chart of side H in lattice edges (changing compared H by one has no effect). On its good exterior E retain all the true fixed boundary data. Write r_I for the free one-color curl rank and B_I=√β(I−P_I)b_∂ for its harmonic mean curvature. The exact conditional Gaussian total scaled curvature energy is

    E_G[ β||d_int A+b_∂||₂² | exterior ] = 3 r_I + ||B_I||₂²,

with r_I=3H⁴+O(H³) by the interior forest count. We may not directly compare this unbounded test by TV. First remove the Gaussian outside-chart contribution by its uniform exponential tail and polynomial fourth-moment bound. On chart use the uniform **relative conditional density lower** from the actual compact chart, and the expansion of the true compact action. The scaled quadratic energy is at most twice the original β times the sum of closed-cube face prices plus C H⁴β^(-1/5). Integrate over the actual good exterior, using positivity to bound the energy by its unconditioned actual expectation. Writing Δ=C H⁴β^(-1/5), this gives

    3 r_I P(E)+ E[1_E||B_I||₂²]
       ≤ (1+CΔ) E_actual[2β Σ_box h_p] + CΔ + negligible tails.

The actual expectation on the right is (9+O(H^(-1)+sqrt(ρ_β)))H⁴, since there are 6H⁴+O(H³) box faces and each has the periodic exact-coupling expectation just established. The actual native bad exterior probability is exponentially small from the prior chart. Subtract the exact rank part to obtain

    H^(-4) E_actual[1_E||B_I||₂²]
       ≤ C[H^(-1)+sqrt(ρ_β)+Δ+exponential tails] =: e_β →0.

This is a bound on the actual forcing averaged in its actual Wilson exterior, not a pointwise assertion under all good exteriors. B_I is componentwise discrete harmonic in the central interior by the prior closed/co-closed proof. Its L² mean-value estimate now bounds the RMS of its **value** at every central face by C sqrt(e_β). The previous energy bound alone only bought H^(-1) on its derivative and did not remove a nearly constant value.

## Complete ordinary bounded thermal plaquette covariance

For each orientation and bounded Lipschitz φ take the gauge-invariant readout F_p(U)=φ(√β θ(U_p)), with compact principal angle θ∈[0,π]. The nonlinearity is globally bounded; only its evaluation in the chart is compared to φ of the norm of the linear Gaussian curvature. The scaled group-to-curl error there is O(β^(-3/10)). The conditional Gaussian cross covariance of two central face curvatures at lattice separation d is O((1+d)^(-4)+H^(-4)) by the actual Dirichlet projection argument in the preceding high-pass note, now with **no** two difference multipliers. Interpolation for bounded Lipschitz detectors costs that cross block uniformly in the exterior-dependent Gaussian means. The covariance of the two actual outside-conditioned expectations is at most C(e_β+Δ²+tails), using the just-proved mean RMS, the conditional approximation and total covariance. Thus on a growing native admissible window the actual ambient law satisfies

    |Cov(F_p,G_q)| ≤ C[(1+d)^(-4)+H^(-4)+e_β+Δ+exponential tails]

for the ordinary bounded thermal-angle class. Both conditional and exterior-induced parts are accounted for. For a single central plaquette the limiting Gaussian angle is the radius of N(0,I_3/2): full-lattice rotation symmetry and rank 3 of the curl projection among six orientations give each diagonal covariance 1/2, with the finite chart correction vanishing. These are thermal weak-coupling, microscopic statements, not physical continuum fields at a fixed separation. In particular the Gaussian limit of a bare plaquette on this scale does not contradict an interacting continuum theory.

## Scientific limit

This iteration controls the approximately constant exterior harmonic channel for ordinary bounded thermal plaquettes in an expanding **lattice** window. It does not pay the physically normalized stress trace, fourth-dimension operator renormalization, windows of fixed physical side, accumulated nonlinear deep fields, or the missing large-distance scalar inverse moment. The finite-period error is not asserted to be summable over macroscopic distances. Maxwell and logarithmically improved gapless comparisons can have these same thermal laws; hidden light and neutral channels at physical scales remain possible. The proof uses neither scalar prediction of a gap nor new authorization.

Both partition bracketing and harmonic inference were independently reviewed internally. The [fixture](2026-12-02-verify-native-ambient-equipartition.mjs) checks box geometry/ranks and convex secant signs; it is not a numerical measurement of the actual Wilson law or a formal proof replay.

# Evaluate the direct second variation on one compact Wilson square and sum its local factors on all planar widths

**Scope:** coefficients of the actual compact weak-coupling transfer at fixed planar b. This evaluates the [direct formula](./2026-12-01-even-kernel-second-variation.md) on the exactly reduced one-square model, and treats the local potential/Haar/heat terms for all square widths. The geometry-dependent regauging terms remain unevaluated beyond one square.

## One square: exact coefficient including the compact geometry

The [single-square transfer](./2026-12-01-isotropic-wilson-single-plaquette-spectrum.md) has kinetic law exactly the convolution of four independent central SU(2) increments. At fixed initial holonomy exp(qx), this is equivalently the product exp(qx) exp(qζ₁)…exp(qζ₄). Thus there is no need for an approximate chord or a gauge-sector truncation in this fixture. Expand the **actual** product through third order in signed q=β^(-1/2), obtaining scaled log y=x+Σζ+qR+q²S+o(q²). Use I₂=R and S=I₃+|y|²y/6 from its imaginary parts (where y denotes the linear output). The power series jets multiplied by factorials are integer polynomials.

In the ground-weighted Gaussian law, X,Y each have one-color variance s=1/sqrt(2) and cross covariance ρs, with ρ=3−2sqrt(2). Given X,Y, the increments have mean (Y−X)/4 and scalar conditional covariance I−11ᵀ/4. Equivalently the per-color covariance of (X,ζ₁,…,ζ₄), multiplied by eight, is 4sqrt(2) at (X,X), −4+2sqrt(2) at each mixed X/increment entry, and 8δ_ij−sqrt(2) on the increment block. Different colors are independent. This determines an exact finite Wick evaluation in Q(sqrt(2)). The normalized diagonal difference uses W=e(X)e(Y)/ρ²−1 for the unit centered radial quadratic e.

Using the output integration-by-parts formula of the preceding note, the contributions to that difference are:

| Part | Exact coefficient |
| --- | ---: |
| Spatial weights V(X)+V(Y) | 5/4 |
| Coordinate Haar, −A(X)+A(Y) | 0 |
| Four normalized heat densities | (15−8sqrt(2))/48 |
| Output drift S | −4sqrt(2)/3 |
| Output diffusion RR/2 | sqrt(2) |

The [exact Wick checker](2026-12-01-direct-variation-square-and-local-terms-exact.js) multiplies integer factorial jets and uses BigInt for each moment in Q(sqrt(2)); polynomial coefficients are checked as safe integers. There are 506 cached single-color moments. The Gaussian moments can be generated directly by removing one factor and pairing it with each remaining factor of that color. No floating input enters the field-valued final coefficient. Since on one holonomy the invariant space has no odd vectors, the virtual contribution is zero. The actual single-square excited/vacuum log ratio is thus

    log(λ_exc/λ_vac) = 2 log ρ + (25−8sqrt(2))/(16β) + o(β⁻¹).

The positive coefficient is about .8553932. It decreases the dimensionless lattice energy at this order for the **fixed square only**. The independent [numerical compact spectral check](2026-12-01-direct-variation-square-and-local-terms-spectrum-check.js) uses the exact central kinetic character eigenvalues approximated by quadrature in the radial Haar coordinate. At β=16,64,256,512 the coefficient inferred from the full compact transfer was .92456,.87136,.85931,.85735, consistent with the formula. The latter numbers are diagnostics, not a truncation error certificate; the field calculation and the fixed-graph expansion establish the coefficient.

## All b: exactly dispose of three parts of the direct coefficient

Let φ be the normalized smallest face eigenmode, s its one-color modal ground variance, ρ its ratio, and let σ_p² be the one-color face variance under the actual Gaussian ground law. These are comparator quantities. In this notation the sum of the direct potential terms after vacuum subtraction is exactly

    (5/6) s² Σ_p φ(p)^4 + (5/3) s Σ_p σ_p² φ(p)^2.

To obtain this, expand |X_p|⁴ into Wick degrees zero, two and four with its own variance. Only degrees two and four pair with W. Its correlations with the standardized mode-one pair are sqrt(s)φ(p) and ρ sqrt(s)φ(p), respectively. The second output term has the same expectation by symmetry. This is positive and O(1/b), since σ_p²≤1 and s≈1/b. The Haar term is **exactly zero** for any b: it is antisymmetric under swapping the two times, while W and the ground-weighted Gaussian joint density are symmetric.

For each heat link e let ζ_e be its increment, v_e its one-color variance in the same joint ground-weighted law, and a_e=Cov(ζ_e,Z_X)=sqrt(s)(ρ−1)(D*φ)_e/λ, where Z_X is standard mode one and λ its face eigenvalue. The covariance with Z_Y is −a_e. The centered heat polynomial has Wick quartic coefficient 1/24 and quadratic coefficient (5v_e−4)/12 (its remaining constant cannot pair with W). Thus its contribution is

    [5 a_e^4 − 2ρ(5v_e−4) a_e²] / (6ρ²).

For example the degree-four contraction uses Σ_(i,j)∂_i²∂_j²|ζ|⁴=120, while the degree-two term uses Σ_i two cross pairings with the two times. In every Gaussian mode 2s_i(1−ρ_i)/λ_i=2ρ_i/(1+ρ_i)≤1. The conditional mean and covariance formula for the increments then gives 0≤v_e≤1. Also Σ_e a_e²=sρ by (1−ρ)²=λρ and ||D*φ||²=λ. It follows that the summed heat correction is O(1/b) in absolute value (ρ remains bounded away from zero along growing squares). These three direct terms do not accumulate a volume factor after projecting to the mode of interest.

**Next:** on larger patches the two geometric output terms S and RR, and their cancellation or reinforcement with the attached odd virtual sum, are the real open coefficients. The one-square exact check gives no sign or bound for their growing-width combination and no mass gap.
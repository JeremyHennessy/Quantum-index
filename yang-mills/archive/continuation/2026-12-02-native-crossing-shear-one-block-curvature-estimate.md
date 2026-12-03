# A crossing native patch pays a one-site seam by transported curvature, not raw likelihood

December 2, 2026 UTC. This follows the [bare shear obstruction](2026-12-02-wilson-local-grid-shear-raw-obstruction.md) and [off-seam descendant test](2026-12-02-wilson-shear-off-seam-actual-fixed-output.md). It bounds a true simple plaquette reading of **one** actual native block crossing a specified one-site shear. The actual bare-law part controls a raw output with a physically normalized remote source; a physically scaled output estimate requires the stated deterministic curvature cap or the controlled curved/noisy benchmark.

## Gauge-aligned compact comparison across the seam

Use the same piecewise shift s_n in {0,1}; all coordinates below are in fine lattice units. Compare Phi(U) to U by the site gauge g(x)=1 when s_n=0 and g(x)=U_y(x) when s_n=1, with the convention g(x)Phi(U)_e g(x+e)^(-1). On a plateau shifted by one, each non-y edge discrepancy is exactly the chord of its ordinary y–e plaquette (multiply by the inverse original edge); y-edges cancel identically. At a normal 0→1 seam edge, its added upper y-link cancels g(x+n)^(-1) exactly, leaving the original normal link. At a normal 1→0 edge, the compared transported value is U_y(x) U_n(x+y) U_y(x+n)^(-1), whose discrepancy is again one ordinary y–n face chord. On the unshifted plateau there is no change. All computations use ordered compact products and are valid for arbitrary noncommuting U. The maximum relative aligned edge discrepancy is thus at most delta, the maximum ordinary face chord in a padded box containing all compared patches, thin strips and shear support.

In a common axial rooted gauge, the original fine edge chords in that box are at most C H delta by a width-one order-H plaquette strip, where H is comparable to (J+3)L for ratio L and native roll count J. The aligned comparison field has the same bound after the common gauge. Products on actual routes and straight connectors of length O(H) then have absolute displacement O(H² delta) from identity and relative displacement O(H delta) by telescoping. This is local gauge alignment; there is no global small raw change of measure. Require the usual embedded torus geometry and H² delta inside the [uniform native quiet route ball](2026-12-02-quiet-analytic-predictor-growing-moment-match.md) where the actual minimizing frames and normalized best bonds agree with the analytic recipe. Within its smaller fixed radius their quaternion outputs in separately centered site gauges are uniformly Lipschitz in route and connector sup norm. Consequently for the two actual rooted coarse plaquettes Q,Q' in the corresponding centered representatives,

    |Q−1|<=C H² delta,      |Q'−Q|<=C H delta.

Real traces do not depend on those allowed coarse gauges; stationarity of the selected frame in each field is not assumed in the other's gauge. The exact squared-distance formula for the real trace gives

    |price(Q')−price(Q)| <= C H³ delta².

This proves a one-block comparison for arbitrary non-Abelian fields with the deterministic physical curvature cap delta<=K a_f² at fine spacing a_f and output spacing a_m=L a_f:

    a_m^(-4) |price(Q')−price(Q)| <= C K² (J+3)³/L.

The right side vanishes in the growing-stage native clock J^3/L→0; the quiet requirement also holds there. With a common fresh **output** noise penalty, the corresponding difference of conditional real plaquette means is multiplied by the exact native fundamental factor r^4 (four distinct unoriented output edges), not by a pathwise factor. The deterministic curvature cap is not a typical bare Wilson event at this physical normalization.

## The actual bare prior gives a remote signed but raw one-block estimate

Apply the same first block to actual bare U and its pullback Phi(U), and let D(U) be the difference of the actual conditional real output plaquette means, with all native tags and fresh noise integrated. For H² delta small the proved estimate holds. On the complement |D|<=2 without any assumptions on tags or quality of the chart. The [actual native scaled plaquette-energy moments](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) and a union bound over O(H^4) padded faces give E delta^4<=C log²(2+H)/beta² and Pr[H² delta>c]<=C H^4 exp(−c' beta/H^4) on the qualifying native pages. Hence

    ||D||_(L²(mu)) <= C[H³ log(2+H)/beta + H² exp(−c beta/H^4)].

No assumption of independent bare plaquettes or of typical curvature at physical scale is made. Let A be a physical normalized real signed bare source pair with genuine separated reflected four-point M_4, all on the opposite half of an orthogonal bare reflection from the **entire padded changed ancestry**, including transport faces. Then actual reflection Cauchy gives

    |E_mu[A D]| <= sqrt(M_4) ||D||_L²(mu).

The constants use the same genuine bare law on both branches of this paired calculation. The Ward/native ordered limits bound M_4 for fixed separated source shapes; the raw right side vanishes as the single block is taken deeper, but the information does not pay a_m^(-4) in the output. This is not a full-likelihood estimate and survives the raw shear disjointness precisely because it uses the actual local predictor contrast. It does not apply to an already blocked input law just because that law is itself smooth.

## A physically scaled crossing signal in a controlled concrete Landau example

On an embedded lifted patch take the ordinary commuting curved field U_t(x)=exp(i b y), other links identity. Its one-site sheared field is U'_t(x)=exp(i b(y+s_n)), other links identity because U_y=1. Consider the actual oriented coarse (n,t) face at X. For small |b|H² both fields use the actual minimizing/best branches. By commuting subgroup invariance and frame uniqueness all deterministic predictions are in the same quaternion circle, so their face has a signed phase theta(b). At b=0 the derivative of the best bond angle is the weighted average of its straight path derivative plus the source frame derivative minus the target frame derivative. In the plaquette these frame terms telescope **pointwise at common offset before averaging**. Reversing traversal takes the negative angle. Thus

    theta'(0) = L E_w [s_(L X_n+L+x_n)−s_(L X_n+x_n)],

for +n then +t orientation. The ordinary unshifted field has the same phase identically zero on the (n,t) face, by the [exact ordinary Landau benchmark](2026-12-02-actual-relative-noisy-uniform-flux-predictor.md). The weight w is the actual common native roll law. On a patch crossing one seam the mean difference is the corresponding signed probability of straddling it, not a cutoff-boundary singularity assigned to every offset. Its absolute value is at most one. Conjugation taking the Cartan generator to its negative gives an odd phase; the actual quiet analytic map on the complex radius c/H² gives a cubic remainder C |b|³ H⁶ by Cauchy. With b=B a_f² and signed physical field magnitude B fixed,

    |theta(b)|/a_m² <= |B|/L + C |B|³ a_m⁴ (J+3)^6.

Thus the normalized price of this **seam-induced** curvature on the different-oriented coarse face is at most half the square of the right side.

The same comparison extends through one genuine independent incoming central vMF noise layer on these **prescribed** backgrounds. Take the parameter varphi=b L², use the same physical stencil and compare the sheared and unshifted means of the (n,t) output. The relative density-derivative argument in the [previous noisy curved benchmark](2026-12-02-actual-relative-noisy-uniform-flux-predictor.md) applies to each of the two curves: after centering the transverse coordinate both link angle derivatives are O(H/L²), their route perturbations are O(H² varphi/L²) on the same complex disk, and the analytic quiet map and all-branch cutoff are identical. More explicitly the cap event max chord(W)<=c/H bounds the difference of the two Hessians (each noisy curve versus its deterministic counterpart) by C(H²/L²)² H sqrt(log(2+H)/lambda); the complement is bounded by C(1+lambda²)H^K exp(−c lambda/H²) by differentiating the **true translated native likelihood at fixed field variables**, not the fallback readout. Here lambda is the actual incoming penalty of this experiment and K is a fixed derivative-order power. Both noisy curves and their deterministic counterparts are even as scalar traces; the two noisy means agree at varphi=0. Integrating the Hessian bounds twice leaves an error O(epsilon varphi²) in their difference with the same epsilon→0 on the previously qualified growing clock. Dividing by a_m⁴ gives O(epsilon B²), not a cutoff-amplified absolute probability. This is a controlled prescribed-curvature experiment with one incoming noise layer, not a replacement of the actual conditional prior on later blocks.

No bound on arbitrary depths of interacting noises, the actual positive source-tilted probability of the physical curvature cap, or the ordinary physically scaled fixed-output correlation is obtained. The simple plaquette is not identified as the full stress trace. The shear calculation is compatible with Maxwell and coherent/neutral slow sectors and excludes no hidden spectral weight. The next connected target is to control real curvature transport or its source-weighted quadratic effects at the physical normalization, not to optimize the raw one-block logarithmic factors. Independent internal checks and [1,024 compact shear and frame-cancellation checks](2026-12-02-verify-crossing-shear-predictor.mjs); no mass gap, priority or formal verification claim.

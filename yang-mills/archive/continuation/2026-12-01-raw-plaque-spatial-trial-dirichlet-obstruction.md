# The bare spatial plaquette packet fails the physical Dirichlet trial gate

**December 1. Actual stationary isotropic SU(2) Wilson vacuum, dyadic spatial torus first at each regulator.** This tests the simplest actual candidate for the [physical source-resolvent criterion](2026-12-01-positive-resolvent-physical-source-test.md). The lower bound is for the **raw** one-slice packet; it is an ultraviolet obstruction, not evidence for a Yang–Mills mass gap.

## Independent-link test in the true physical bridge

Let (g=sum_p w_p(1-Re U_p)) on spatial 12 faces at slice 0, with real deterministic weights. The physical reversible one-step transfer P gives

    E Var(g|X_−1) = ⟨g,(1−P²)g⟩ ≤ 2 ⟨g,(1−P)g⟩.

One may use a compatible temporal-gauge raw lift of the two-neighbor Markov bridge; invariance of g preserves this identity on the physical sector. Condition further on X_+1 and the current exterior of all direction-1 links with y+z even. In the actual two-neighbor bridge the ground factors cancel. The selected links are independent one-link tilted Haar laws because no spatial plaquette contains two of them. Each spatial 12 face meets exactly one selected link, and each such link has two incident 12 faces with weights w_+,w_−. The tilt norm is at most 6β (four spatial faces and two temporal pins). The minimum S³ covariance eigenvalue is ≥c β⁻² for β≥1, by the established [spherical heat-bath estimate](2026-12-01-balanced-star-projected-variance.md). Total conditional variance therefore gives

    D(g)=⟨g,(1−P)g⟩ ≥ c β⁻² Σ_e E |w_+ B_+ + w_− B_−|².

Here B_± are the orientation-correct unit staples. Summing the same-link terms into one vector matters: treating the two faces as separate innovations would be wrong.

## The actual Wilson law prevents smooth-weight cancellation

The [uniform actual Wilson defect moments](2026-12-01-vacuum-chessboard-latent-failures.md) imply E||B_+−B_−||²≤C/β. Indeed each is within squared distance 2(1−Re U_p) of the same actual selected link, and the inequality follows by triangle and the first defect moment. Exactly

    |w_+ B_+ + w_− B_−|²=(w_++w_−)²−w_+w_−|B_+−B_−|².

When w_p=Z(a) a⁻¹ f(a x_p) for a fixed nonzero smooth real spatial profile f (periodic or supported in the interior), sum over pairs. The squared pair sums equal (2sum_p w_p²-sum_e(w_+-w_-)²), and the subtracted deterministic sum is O(a² Σw_p²) by smoothness and the nonzero Riemann norm. The mismatch term costs at most Cβ⁻¹Σw_p² without requiring w_+w_−≥0. At large β the lower bound is therefore

    D(g) ≥ c β⁻² Σ_p w_p² ≥ c_f Z(a)² a⁻⁵ β⁻².

The coefficient (a^{-1}) is the spatial integral weight (a^3) times bare dimension-four (a^{-4}); normalization beyond it is explicitly in Z. The required O(a) physical trial Dirichlet cost would force |Z(a)|≤C a³β. A nonzero logarithmic-only normalization on logarithmic coupling does not meet that gate. Nor can this trial have bounded norm at such scaling, since D≤variance for positive P. This does not rule out a different normalization and a constructive nonzero overlap, or a separated time-dressed source.

For any **nonnegative** weights the pair bound works without smoothness, because (w_++w_−)²≥w_+²+w_−². The uniform second defect moment also gives Var(g)≤Cβ⁻²(Σ w_p)² by the L² triangle inequality. Thus an L²-normalized nonnegative raw packet supported on N faces has D≥c/N. If N=o(a⁻¹), even normalization to unit variance cannot meet the O(a) gate. This does not decide unit-variance normalization of a packet on N≈a⁻³ faces, or arbitrary signed mesoscopic packets.

## Same ultraviolet failure in the transverse Maxwell control

For the actual compactly supported spatial smear of the [local Maxwell Wick square](2026-12-01-local-plaquette-time-smear-calibration.md), use a sharp spatial momentum cutoff |k|,|p|≤1/a. Its one-step Dirichlet cost is C_a(0)−C_a(a). Let (m(k)=(k₁²+k₂²)/(2|k|)). Changing from p to K=k+p and k to u=ak, dominated convergence gives the strictly positive constant

    lim a⁵ [C_a(0)−C_a(a)]
     = 2 ||f||₂² ∫_(|u|≤1) m(u)² (1−e^(−2|u|)) d³u/(2π)³.

Both cutoff indicators give |u|≤1 almost everywhere in the limit and the remaining K integral is Parseval. The angular/radial value per ||f||₂² is about 0.0021684. Thus this ultraviolet failure of the raw trial occurs even in the massless comparator; it is not the interaction effect sought.

[Fixtures](2026-12-01-raw-spatial-trial-fixtures.mjs) checked the geometry and exact squared-weight identity on 1,792 faces and evaluated the free coefficient. Separate internal review checked the true bridge, variance and scale assumptions. **Decision:** abandon the bare one-slice physical-dimension plaquette average for the resolvent gate. A time-dressed/contact-free or otherwise collective trial has to be assessed in the separated physical norm, not by this local variance lower bound. No continuum mass-gap statement.

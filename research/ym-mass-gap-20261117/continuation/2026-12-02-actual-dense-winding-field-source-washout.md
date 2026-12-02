# The entire raw winding field loses separated source information in actual Wilson measure

2026-12-02 UTC. This is a fixed-isotropic-coupling estimate on a **dense collective variable**: all straight winding products, even at neighboring transverse sites. It is a joint perimeter effect, not a bound on the genuine local neutral stress channel. It extends the [finite sparse straight-lift bound](2026-12-02-actual-bare-straight-lift-conditional-haar-washout.md) without assuming separation between columns. The one-loop perimeter mechanism is classical ([Simon–Yaffe](https://doi.org/10.1016/0370-2693(82)90815-2)).

## One source-free corridor for a whole array

Work on the finite actual four-dimensional periodic SU(2) Wilson torus, at the original isotropic β≥1, with all sides ≥3. Choose a normal direction (time, or any one axis by lattice symmetry), a common integer origin for the windings, and an interval of n distinct normal layers. At every transverse vertex z consider the raw once-around product W_z of the positive normal links of its column. Let M be the number of columns used; they can be **all** transverse vertices. Let F be an integrable signed source whose **entire** raw dependence misses the selected interval of normal links; it may depend on other links, including arbitrarily many links in the different columns. For the actual localized native trace sources use an interval away from their full finite-cutoff stencils and pads. If their support has no such corridor, this estimate is not asserted. No sign or coincident L² norm of F is assumed.

Color the induced transverse nearest-neighbor graph with seven colors, using greedy coloring and degree ≤6 (no bipartiteness assumption). In column z activate the normal links in its color's residue class of positions mod seven in the interval. Every active column has at least k=floor(n/7) active links. Spatial faces contain none. Each mixed face has only two normal links: they have the same layer and neighboring transverse sites. Different colors exclude simultaneous activation. Conditioning on all inactive links therefore produces *exactly* independent active full-strength Wilson single-link laws, not independence of the proposed contour variables before conditioning. Their central concentrations satisfy 0≤κ≤6β for every exterior. Nonflat, coherent or adversarial exterior configurations cost no exceptional set.

## A joint likelihood bound on the actual compact law

Given the inactive links, the winding W_z is a translate of a convolution of at least k independent central SU(2) weights with those concentrations. Move deterministic inactive factors and conditional means to the end; conjugating a central draw does not change its law. The columns are independent conditional on the exterior after this integration. This does not entail independence of omitted local plaquettes, which use inactive links and active links jointly.

For k≥2 the same radial and Peter–Weyl estimates as in the [straight-lift note](2026-12-02-actual-bare-straight-lift-conditional-haar-washout.md) bound the single-column ratio to probability Haar in L∞:

    ||p_z−1||∞ ≤ ε := C(1+β)^(3/2) exp[−c(k−2)/(1+β)].

Indeed use the centered L² norms of the first and last factors, individually ≤C(1+β)^(3/4), and the mean-zero convolution L² contraction ≤1−c/(1+β) on every intervening factor. Translates preserve the bound. If ε≤1/2, the complete conditional density p relative to M independent Haar variables satisfies

    exp(−2Mε) ≤ p(w | inactive) ≤ exp(2Mε).

This is relative control of the entire dense joint field, not just first moments of individual loops or absolute estimates for a finite list of contours. Pushing forward to class angles gives the same inequalities relative to product (2/π) sin² θ dθ. The bound also transfers to *any* bounded nonlinear function of the array of angles, with no cardinality cost beyond the displayed M. Independent open-cluster data or a factored posterior on the earlier links are not assumed.

## Exact consequence for normalized signed remote probes

Since F is inactive-measurable, center it by its true finite Wilson mean. Put d=2Mε. For any winding statistic G bounded by one under both laws,

    |E[F G(W)]| ≤ (exp(d)−1) E|F|,
    ess sup_w |E[F | W=w]| ≤ exp(d)(exp(d)−1) E|F|.

The first is subtraction of the fixed product-Haar G mean under the true conditional density. For the second write the joint numerator with p−1 and divide by the actual marginal density, which is ≥exp(−d). The conditional winding law under **any** positive inactive-measurable normalized tilt also has the same likelihood envelope. Thus there is no independence approximation inside the first expectation, finite-range mass assumption, or missing physical source prefactor. For a bounded normalized bare trace with a known polynomial envelope the bounds are still smaller than any cutoff power at logarithmic β when n is a fixed positive physical length in lattice steps, and M is at most the polynomial number of columns on a fixed physical page. In fact a sufficiently large O((log(1/a))²) corridor suffices for any prescribed power, depending on that power, the β slope and M. One can take a later physical-volume limit after this fixed-page cutoff limit, not a uniform claim over superpolynomial simultaneous M.

## What this rules out and what it leaves open

In particular a homogeneous winding-angle Gaussian calculation, or an average over a collective statistic of actual **raw** winding angles, cannot represent the physically normalized separated neutral trace signal by itself through such a corridor. At finite cutoff the actual raw angle array is uniformly near product Haar conditional on its outside, not naturally a homogeneous noncentral boundary profile. Raw products can forget their source even though nearby small-loop curvature and neutral relative labels built from **short** paths do not. This is compatible with the retained Gaussian magnetic tail, Maxwell, hidden light states, logarithmically soft gaplessness, and normalized relative perimeter obstructions. Deattenuated loops, collective curvature, and the local low-electric contribution of the actual native trace are not controlled. No stronger physical Ward bound or mass gap follows.

Independent internal review checked simultaneous active-link geometry, uniform likelihood control and the signed source step. [1,397,544 finite checks](2026-12-02-verify-dense-winding-field.mjs) cover incidence and arithmetic, not an interacting numerical simulation.

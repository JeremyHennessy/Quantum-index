# A polynomial covariance lower bound in the true compact open Wilson control

December 2, 2026 UTC. This follows up the single-link neutral reduction on a geometry where a quantitative comparison can be independently justified. It proves a lower bound for distant neutral stars in **actual compact SU(2)** with all plaquette interactions retained on an **isolated free-boundary four-dimensional box**, not only in a Gaussian comparator. It is an obstruction to a cutoff-independent lattice decay estimate in this open geometry, not a physical-scale lower bound or a result for conditional windows of the periodic law.

## Boundary error for the open Maxwell covariance

Use the ordinary signed cubical coboundaries in the unit lattice. Let P_n be the curvature covariance projection onto exact two-forms in an open n-vertex-per-side box. Let P_∞ be the infinite-volume orthogonal projection onto the ℓ² closure of the exact two-forms, for a single Gaussian color with action (1/2)||dA||². Write Q_∞=I−P_∞. The finite orthogonal complement Q_n is the projection onto finite two-forms that are co-closed as finite cochains; extend these forms by zero to the full lattice. Every edge entering their codifferential belongs to the finite box, so the extension is still co-closed, and Q_n on this embedded subspace is an orthogonal subprojection of Q_∞. It is the **co-closed**, not the closed finite form, that has this convenient exact extension.

For a unit face f a fixed fraction of n from the boundary, write

    Q_∞ f = d* B,        B=Δ^(-1) d f.

The Hodge identity holds by Fourier on all nonzero modes; there is no ℓ² harmonic sector. B is a finite linear combination of first differences of the four-dimensional lattice Green function. It has pointwise bound C(1+dist)^(-3), and its first lattice differences have bound C(1+dist)^(-4). For example these follow by a small-momentum cutoff and dyadic shells: the Green symbol has order −2, one difference raises it to −1, and another to order zero; repeated integration by parts in each shell gives these two powers after summing. Its principal term is the continuum G(x)=1/(4π²|x|²) for the counting Laplacian. This uses the same normalization as the [existing exact coefficient calculation](2026-12-01-balanced-star-free-correlation-benchmark.md); see also [lattice Green function asymptotics](https://arxiv.org/abs/2101.04717).

Choose a lattice cutoff χ equal to one within cn of f and supported strictly inside the box with first differences at most C/n. Then d*(χB) is in the range of Q_n by (d*)²=0. The difference from d*B in ℓ² is at most C n^(-2): the squared tail sum of (1+r)^(-8) in four dimensions is O(n^(-4)), and the gradient of χ times B has pointwise O(n^(-4)) on O(n⁴) sites. Because Q_n is nested in Q_∞, the difference Q_∞−Q_n is itself a projection, and for deep local unit faces f,g,

    |⟨f,(Q_∞−Q_n)g⟩|
       ≤ ||(Q_∞−Q_n)f||₂ ||(Q_∞−Q_n)g||₂
       ≤ C n^(-4).

For these faces this is also the matrix bound for P_n−P_∞ with the finite inner product embedded. No base subtraction or thermodynamic limit is required for the estimate.

Take two parallel stars at distance r along a coordinate axis, and a parallel incident face from each, with the same relative offset, all well inside n=ceil(Kr). In infinite volume the chosen single-color curl entry has magnitude 1/(π²r⁴)+O(r^(-5)), by the two-derivative Fourier coefficient of the massless Green function (any common incident plane gives this magnitude along the axis). Take fixed K large enough and r≥r_0. The n^(-4) correction leaves an entry of magnitude ≥c r^(-4) in the open Gaussian. The bounded local quadratic star energies are understood here in moment norm: they are polynomials of six local curls and three independent colors and not pointwise bounded. Their connected covariance is a sum of nonnegative Wick squares; the single entry just isolated proves an actual open Gaussian lower ≥c r^(-8). All fixed joint local moments of these polynomials are bounded independently of n because the curvature covariance is an orthogonal projection.

## Compact comparison uniform on these growing open boxes

Strengthen the [prior open chart comparison](2026-12-02-growing-open4d-wilson-gaussian-chart.md) just enough to transfer this covariance. On the true open compact Wilson box choose the coordinate-ordered axial tree. The fundamental loop of a non-tree edge peels across at most 3(n−1) **distinct** faces of the unit strip obtained by commuting that single step through the later coordinate legs. Bi-invariance, the chord triangle inequality and Cauchy give

    max fixed-gauge link chord² ≤ C n S,

where S is the sum of all Wilson face prices. Product Haar after removing the tree is exact. Restrict all retained links to radius c/√β for the normalizer lower exp(−C n⁴ log(2+β)). Thus the probability that βS>K_0 n⁴ log(2+β) is bounded by exp(−c K_0 n⁴ log(2+β)) for a sufficiently large fixed K_0. On its complement the scaled link logs x=√β log U satisfy

    max |x_e| ≤ R=C_0 n^(5/2) sqrt(log(2+β)).

The Gaussian comparison uses the same tree-zero coordinates at scale x; their linear strip reconstruction has marginal variance O(n) since the sum has at most 3n distinct unit curl coefficients and the curl covariance is a projection. A Gaussian union bound shows the same box complement is ≤C n⁴ exp(−c R²/n). Constants can be fixed to beat β² and all local moments on the omitted sets. This argument does not assume typical compact fields are independently small; it uses the exact total-action tail on an explicitly isolated box.

Inside the chart, SU(2) plaquette multiplication gives β h_p=(1/2)|(dx)_p|²+O(R³/√β) uniformly, including noncommuting fields. Haar in the same scaled coordinates contributes a log Jacobian of O(n⁴R²/β) beyond the constant. Thus the chart-conditioned normalized density ratio lies in e^(±C Δ) with

    Δ = n⁴ R³/√β + n⁴ R²/β.

On this chart each true normalized star X_e=βΣ_(p∋e) h_p differs from its Gaussian star jet by O(R³/√β). Transfer expectations and products using the **bounded Gaussian first and second local moments**, not a bound growing with the chart radius. The true omitted part has |X_e|≤12β on the full group and hence negligibly small contributions even for products; Gaussian omitted moments use Cauchy and the uniform higher moments of the local Gaussian energies. In particular the two measured covariances differ by O(Δ) plus the stated negligible tails whenever Δ is small. That the Gaussian local covariances are compared in absolute units, rather than conditional on paired Wilson fields, is essential to this inference.

Since n≈Kr, the first term of Δ divided by r^(-8) is at most C r^(39/2) log(2+β)^(3/2)/√β, and the second term is smaller in the chosen range. Thus for every fixed η<1/39 (η>0), large β, r_0≤r≤β^η and the indicated central placement,

    Cov_true open Wilson(X_e,X_f) ≥ c r^(-8).

The sites can be separated enough that their central link heat baths factor and neither uses the other active link. The [exact same-star conditional identity](2026-12-02-actual-neutral-star-collective-variance-lower.md) then gives the identical lower for Cov(Z_e,Z_f). This is a genuine compact ambient interaction check with no substitutions on the Wilson side. It excludes a bound C r^(-8−ε) uniform in β and these boxes for any ε>0, and in particular a uniform positive lattice exponential rate with fixed prefactor. If an exponential upper with a fixed prefactor is proposed on this same family, its rate must be at most C_η log(2+β)/β^η by testing the largest indicated r.

## Scope and strategy

The lower transfers a prescribed weak-coupling window, not the interacting physical limit. Under β growing logarithmically with 1/a, r≤β^η means a r→0. The proof has no conditioned periodic bridges, continuum stress normalization, or long-distance upper. None of the estimates says that the compact model is massless. This settles a possible shortcut for C: local neutral suppression with a fixed lattice rate (or a cutoff-uniform extra lattice power) cannot hold on this compact open control even after the exact central-link averaging. A proof on the requested physical scales must depend on what occurs beyond the weak-coupling open comparison and on the true ambient law. Do not optimize the small power bound unless doing so reaches a relevant physical scale. No Phase 15, main merge, production change, external review or novelty claim.

Internal independent check covered the finite/global projection subspace, cutoff estimate, covariance lower and product moment transfer. The [finite geometry fixture](2026-12-02-verify-open-neutral-projection.mjs) checks cubical incidences and nested co-closed projections, not a simulation or verification of the asymptotic physical theory.

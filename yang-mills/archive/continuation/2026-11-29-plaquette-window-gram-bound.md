# Volume-uniform plaquette Gram bound for the discrete Wilson window

Research only. Use the fixed-spacing open-box model and the window J=(6−η,6+η), 0<η<1, of [the single-probe leading-weight estimate](2026-11-29-uniform-higher-spin-leading-weight.md). Let a_(j,p) be the exact vacuum-centered twice-spin-j plaquette source at face p, and let P=1_J(E). For each fixed j≥2, uniformly in t large, small nonzero g and finite open spatial box,
     
    || P Σ_p c_p a_(j,p) ||²
      = |g|^(2j−2) ( [A(j,t)/t^(j−1)]² + O_(j,η)(|g| (1+log(1/|g|))^(2j+3)) ) Σ_p |c_p|²
     
for every coefficient array c; the big O may depend on c only through the indicated uniform bound. For sufficiently small g the window thus has dimension at least the number of elementary plaquettes in the box. There is no upper dimension bound and no assertion of an isolated band.

## Two-face moment bounds

With X=U^floor(t/10), q its free plaquette multiplier, and W the zero-free-on-J polynomial from the single-probe result, set b_p=W(X)a_(j,p) and d_p=(X−q)b_p. Compare stationary centered moments of χ_j at two faces p,s, separated by a fixed multiple of floor(t/10) in time. All constants in the [slab coefficient proof](2026-11-29-uniform-higher-spin-window.md) still apply uniformly, with a source factor supported on at most eight edge paths. The maximum overlap degree can be bounded by 33, independently of separation. The real endpoint comparison for the product uses the sum of its at most eight bounded coordinate oscillations. It follows that both Gram matrices have a uniform, entrywise expansion through any fixed order, with remainder O(|g|^m(1+log(1/|g|))^m) after degree m−1.

They also have uniform exponential off-diagonal decay in spatial distance for real g in the same admitted region. Indeed condition on all time paths of the four edges of s. For any two fixed assignments of those paths, the remaining columns have the same temporal kernels with the fixed paths acting as external fields. Compare by the [spatially weighted column influence bound](2026-11-29-column-block-uniform-temporal-scaling.md). The forcing is supported on columns sharing a plaquette with a fixed edge, is bounded in the supremum over times by the block row estimate, and each spatial column step has uniformly bounded length. The weighted contraction has row norm <1 for a sufficiently small positive spatial exponent. Hence the range of the conditional expectation of χ_j at p is O_j(exp(−κ dist(p,s))), uniformly in fixed paths and lag. The observable at s is measurable with respect to those paths; subtracting its mean bounds the covariance by the same exponential. The argument can first be run in finite time with fixed outside endpoints and then in the stationary law; temporal convergence of local expectations is uniform under the same admissible perturbations. Overlapping face supports are handled by the bounded covariance. Applying this bound termwise to the polynomials for the two Gram matrices gives uniform exponential spatial decay for both.

## From entrywise estimates to a bound for every array

As in the single-probe calculation, the first nonzero jet of b_p is its order-(j−1) coefficient [A(j,t)/t^(j−1)] χ₁(U_p), while d_p starts at order j or higher. Free plaquettes at distinct faces are orthogonal by Haar integration on a nonshared edge. Thus G_b−|g|^(2j−2)[A(j,t)/t^(j−1)]² I has each entry O(|g|^(2j−1)(1+log(1/|g|))^(2j−1)); G_d has entries O(|g|^(2j)(1+log(1/|g|))^(2j)). Their off-diagonal entries also obey the exponential bound just proved.

For either matrix sum the entrywise bound out to R=C log(1/|g|) and the exponential bound beyond R. There are O((1+R)^3) faces inside this radius, uniformly in the box. The tail is O(exp(−κR/2)), which can be made O(|g|^(2j+1)) by choosing C sufficiently large. The resulting row sums bound the Hermitian matrix operator norms by the Schur test:
     
    ||G_b−|g|^(2j−2)[A(j,t)/t^(j−1)]² I|| = O(|g|^(2j−1) ℓ^(2j+2)),
    ||G_d|| = O(|g|^(2j) ℓ^(2j+3)),   ℓ=1+log(1/|g|).

Apply the spectral unweighting argument to Σ c_p a_(j,p). The weighted mass outside J is at most constant times the squared norm of Σ c_p d_p. Inside J, removing W changes the mass by at most constant times ||Σ c_p b_p|| ||Σ c_p d_p||. This is O(|g|^(2j−1)ℓ^((2j+3)/2))||c||², bounded by the displayed error in the claim. The positive leading coefficient is bounded away from zero as t grows, proving the rank lower bound.

This bound rules out a purely subextensive collection of window states supporting all local plaquette signals in growing boxes in this regime. Extra states, a physically isolated band, an upper multiplicity bound, and the spatial continuum limit all remain open.

# Weak-coupling curvature modes in a connected rectangular Wilson patch

**Scope:** actual compact isotropic Wilson on an open fixed m-by-n **planar spatial** patch with Euclidean time. Limit order is β→∞ at each fixed graph. This extends the [one-square benchmark](./2026-12-01-isotropic-wilson-single-plaquette-spectrum.md), not a growing-volume or four-dimensional result. Its Gaussian limit then allows a separate growing-rectangle diagnostic.

## Fixed connected compact patch: a controlled Gaussian operator limit

Gauge-fix the spatial comb tree: all horizontal edges in each row and the leftmost vertical column. There are d=mn non-tree vertical chords. Haar disintegration on tree-gauged chord holonomies is product SU(2) Haar, with common residual conjugation. The temporal kinetic operator is a Markov integral kernel on these coordinates: draw all spatial-link increments independently with central density proportional to exp(β Re g), then tree-gauge the new spatial field. This is precisely the local projected Wilson kinetic transfer on gauge-invariant functions. Conditional on the new tree increments, each chord output is its own independent increment multiplied on both sides by group elements fixed by the initial state and tree. Hence its chord density is bounded by (Cβ^(3/2))^d. In bounded rescaled angle coordinates the Lie linearization is exact to first order: the new chord fluctuation is the old chord fluctuation plus the fundamental-cycle map on the independent Gaussian link increments. The local convergence of the conditional density follows by integrating the tree increments in their exp-map coordinates: each rescaled increment has a β-independent Gaussian envelope, the chord density after dividing out its scaling is bounded, and on compact arguments the group products linearize. Dominated convergence gives the local limit, not only convergence in distribution.

The spatial potential split is M=exp[−βΣ_p(1−Re U_p)/2]. Each chord loop in this comb encloses a one-row strip of width ≤m. Exact transported face multiplication and the geodesic triangle inequality give Σ_chords θ_j²≤m² Σ_faces θ_p² by Cauchy–Schwarz and counting. Since 1−cosθ≥2θ²/π², the rescaled M is dominated by exp(−c Σ|x_j|²/m²). Together with the scaled kinetic bound and Haar Jacobians, this yields a Gaussian HS envelope for every fixed m,n, even after fixed polynomial weights. Thus the full operator converges in weighted Hilbert–Schmidt norm. Dependence on m,n is not uniform: the kinetic bound includes C^d, and this simple comb domination has width-dependent confinement in chord coordinates.

In linear face-flux coordinates z the potential becomes exp(−Σ|z_p|²/4). The Gaussian temporal increment covariance is L=D Dᵀ per color, for the oriented face-edge incidence D: the face flux of the fundamental-cycle linearization of the link increments is exactly D applied to those increments. L is the Dirichlet nearest-neighbor rectangle matrix with diagonal 4 and off-diagonal −1 for neighboring faces. The linear transformation from chord to face flux is invertible because the faces form the full cycle basis. Residual common conjugation acts as the same real rotation on all three-color flux variables.

## Exact limiting mode and an actual curvature source

For any eigenmode of L with λ>0, its three independent OU kernels in the limiting ground-state law have

    cosh(ω_λ)=1+λ/2,   ρ_λ=exp(−ω_λ),
    stationary variance per color = sqrt[λ/(λ+4)].

Indeed the symmetric Gaussian transfer per color has exponent −(1/4+1/(2λ))(x²+y²)+xy/λ. Completing the square gives ground coefficient (1/4)sqrt(1+4/λ), and ground-state change of measure yields these OU parameters. On the physical rotation-invariant Hilbert subspace no degree-one color vector is invariant; the centered squared length in a single λ mode is invariant and has eigenvalue ρ_λ². The first nonvacuum ratio in this limiting subspace is therefore ρ_(λ_min)².

For fixed normalized real face eigenvector φ_λ, use the actual compact mark (β/2)|Σ_p φ_λ(p) Im H_p|², with H_p the face holonomies transported to the common comb root. It is gauge invariant. In the rescaled window it tends to |z_λ|²/2. For fixed graph it is bounded above by a constant times the squared rescaled chord norm, because each face word has finite length and the chord angles control its imaginary part. Weighted HS convergence and the isolated positive ground eigenfunction give convergence of its centered physical vector as in the one-square case. At each fixed time step j its actual compact stationary correlation has limiting value

    C_λ(j) = [3λ/(2(λ+4))] exp(−2ω_λ j).

The common normalization remains nonzero at fixed graph. Its small-λ variance vanishes linearly in λ, so in a subsequent growing Gaussian comparison the mark must be rescaled by λ^(-1/2) to retain a nontrivial norm.

## Width matters and the required joint limit is missing

The sine basis gives λ_min=4−2cos[π/(m+1)]−2cos[π/(n+1)]. Independently checked 28,475 discrete sine eigenvector entries across 24 rectangles, max residual 1.16×10⁻¹⁴. A strip n=1 has λ_min≥2 however long m becomes, so it cannot calibrate a surviving positive physical time signal under a→0. In the Gaussian b-by-b comparison, λ_min∼2π²/b²: the invariant curvature-mode lattice rate 2ω is genuinely order 1/b. With b of order 1/a this is a finite physical rate **in the ordered comparator**. It is not a conclusion about the compact joint trajectory β∝log(1/a), because the fixed-graph convergence estimate above degenerates long before that support size. Nor is it a four-dimensional mass gap; even the Gaussian rate decreases as the physical patch size grows.

**Next:** quantify the compact-vs-Gaussian comparison on a minimally growing connected patch or give a concrete obstruction, including the λ^(-1/2) source normalization and the time horizon. Do not substitute the ordered Gaussian scaling for the simultaneous Wilson limit.
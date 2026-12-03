# Direct finite-step vacuum gap uniform in rescaled temporal time

The one-step chain comparison in [the previous note](2026-11-29-temporal-column-spatial-limit.md) allowed arbitrary fixed temporal coupling t, but required spatial coupling exponentially small in t. A length-proportional temporal block removes that loss. For all sufficiently large t≥1, let L=ceil(6t). If

    |v| ≤ 1/(720 L),

then on every finite open spatial box the vacuum-normalized Wilson transfer has nonvacuum spectrum at most exp(−1/(40 L)). In particular its rescaled generator −t log(T/λ₀) has a volume- and t-independent gap at least 1/280. The condition includes v=g/t at any fixed |g|≤1/5040. The same comparison gives a fixed-spacing spatial thermodynamic limit there (uniform in spatial distance for fixed t), but not yet a temporal limit of the interacting process. This is vacuum isolation, not width or isolation of the first excited island.

## Free length-L kernel, without a spin cutoff

Let P_t(x,dy) be the normalized one-edge transition with density proportional to exp(t tr(yx⁻¹)/2) with respect to Haar. Its SU(2) characters give eigenvalues r_n=I_{n+1}(t)/I₁(t) on the representation of dimension n+1. The consecutive ratios I_{k+1}/I_k decrease with integer k≥1. A direct proof uses the [Bessel integral representation](https://dlmf.nist.gov/10.32): I_{k+1}/I_k is E_k[x] on (−1,1) with density proportional to exp(tx)(1−x²)^(k−1/2), by differentiating the formula for I_k and subtracting k/t. Conditional on u=|x| the expectation is u tanh(tu), increasing in u. The |x| density at k+1 is obtained by reweighting that at k by the decreasing factor 1−u². Their covariance sign, or the elementary two-copy proof of that sign, gives the decreasing ratios. Thus r_n≤r_1^n. By [fixed-order asymptotics](https://dlmf.nist.gov/10.40) r_1=1−3/(2t)+O(t⁻²), so r_1≤exp(−1/t) for all sufficiently large t. The central convolution after L steps is then an absolutely uniformly convergent Fourier series, with nonconstant remainder bounded by

    Σ_(n≥1) (n+1)^2 r_n^L ≤ Σ_(n≥1) 4^n exp(−6n) < 1/2.

In particular the free L-step density lies between 1/2 and 3/2 for all pairs of endpoints. The absolute bound also justifies identifying the series with the transition by uniqueness of its Fourier coefficients.

## External fields and path coupling on length-L blocks

In the single-edge column conditioned on other columns, at most four spatial plaquettes give an external one-site potential of size at most 4|v| at each time. This is independent of the values of the other columns. A conditional L-step endpoint transition from x has weight Q(x,y)h(y), where Q integrates the L temporal transitions and at most L−1 intermediate one-site weights. The nonnegative h contains any remaining potential at the endpoint and the future partition function; it is common for all starting x. Endpoints of a fixed slab are included in h or not traversed. Pointwise

    (1/2) exp(−4L|v|) ≤ Q(x,y) ≤ (3/2) exp(4L|v|).

After normalizing, every endpoint law dominates (1/3) exp(−8L|v|) times the common probability h(y)dy/∫h. This is at least 1/10 under the asserted |v| bound. The backward direction is identical using the other end message. Use a common-component coupling at each full block endpoint, then sample interiors conditional on the endpoints, using identical bridges if both endpoints agree. Once chains agree at a block endpoint they can be kept equal for the future half-path. At a coordinate at distance k from the initial midpoint, a mismatch therefore has probability at most δ^floor(k/L), δ=9/10: for an interior coordinate this bounds the chance of mismatch at its preceding block endpoint, and a short final block uses the same bound. A one-site perturbation of log oscillation a first couples its midpoint marginals with error ≤tanh(a/4), then uses the same conditional half-path rules. This gives an entire-column coupling with that prefactor times the block-tail bound, not just separate marginal optima. The same gluing proof as before handles several changed sites.

For γ=1/(40 L), the time-weighted row sum of the new tail kernel satisfies

    Σ_(k∈Z) δ^floor(|k|/L) exp(γ|k|)
        ≤ 2L exp(1/40)/(1−δ exp(1/40)) < 30 L.

Every external spatial disagreement affects a given conditional chain only through shared plaquettes and uses prefactor tanh|v| per shared term. The total count of such incidences at each time is at most 12. The resulting weighted influence is at most 360 L tanh|v|≤1/2. A fixed temporal endpoint changes the one-site weight at the neighboring interior slice; its forcing retains the same new block decay with a bounded weighted sup norm. The random-scan marginal comparison, averaging over arbitrary far temporal endpoints, and the positive spectral-measure argument in [the column proof](2026-11-29-temporal-column-transfer-gap.md) now give the claimed e^(−γ) spectral cut. Since L≤7t for t≥1, tγ≥1/280. The spatial weighting argument can also be repeated with any κ>0 with e^κ/2<1; the lateral forcing is bounded by the same geometric row estimate, with support on crossing plaquettes. This gives exhaustion independence for local observables, as in the preceding spatial-limit result.

The positive gap in rescaled temporal units is for weak spatial anisotropy at fixed spatial lattice spacing. It does not control the isotropic Wilson scaling, higher-spin overlap at finite step, or the first excited band's separation from the rest. In particular nothing here establishes the four-dimensional continuum mass gap.

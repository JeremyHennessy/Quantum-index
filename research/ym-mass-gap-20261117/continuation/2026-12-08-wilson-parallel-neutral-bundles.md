# Shared-endpoint neutral corridor bundles: a sharp polynomial obstruction

December 8 UTC · Track A C/D1. This is an extension of the [exact cycle law](2026-12-08-wilson-washed-corridor-cycle-law.md) on its actual guarded compact Wilson geometry, not the [separate growing-theta physical operator](2026-12-06-wilson-growing-theta-odd-singlet-clock.md). For any number of internally disjoint paths between the same two retained corridor vertices, the source-weighted gain is polynomial in the number of paths, with extra exponential suppression only for extra edges per path. A fully specified positive neutral term attains the polynomial power. This disproves a volume-independent exponential bound based merely on the number of short parallel channels or the cycle rank.

## 1. Exact exterior-conditioned law and endpoint integration

Use the same marked-link and staple exclusion, separated from the full native source support, as in the cycle law. Conditional on the actual exterior H, the m corridor holonomies have density within epsilon in sup norm of independent normalized Haar, epsilon ≤ (1+delta)^m−1 with delta ≤ C exp[−c/(a(1+beta))]. No endpoint or exterior-law replacement other than this relative error is asserted. We may include m=O(1/a) in the previously qualified fixed physical guarded geometry. The actual endpoint retained by the abstract network below is distinct from the physical half-transfer kernel endpoints.

On the corridor-overlap graph choose k≥2 paths, each of length L_r≥2, with common endpoints and disjoint internal vertices. Give each edge a real centered L² SU(2) class function, possibly depending on H, with the gauge-invariant normalization of the previous report. Set B(H) equal to the product of all edge L² norms. Put e = Σ_r (L_r−2), and let d_*≥2 be the least dimension allowed for every nontrivial contributing label (d_*=3 if every factor is center-even). Integrating the internal Haar vertices gives a central effective function K_r of the single relative endpoint word g. Orientation is harmless for SU(2) class functions, which are inverse-invariant. For edge characters with coefficients a_(ri,n), normalized Schur convolution gives
```
K_r(g) = Σ_(n≥1) d_n^(2−L_r) [Π_i a_(ri,n)] chi_n(g)/d_n.
c(H) = ∫ Π_r K_r(g) dg.
```
The sums are absolutely uniform: bound two sequences in ℓ² and the others in ℓ∞; the normalized character has absolute value ≤1. For edge L² classes continuity of the integrated formula follows also by telescoping the product and using the absolute estimate below. Centering is essential to remove n=0. This is a full product, **not** its joint cumulant: a proper subset can already contain a short cycle.

## 2. Uniform endpoint bound, independent of degree

Diagonalize g with eigenvalues exp(±iθ). For d≥2 the normalized character is the mean of d consecutive phases at spacing 2θ, with an irrelevant common phase. Partition those phases into contiguous blocks of two and three (possible for each integer d≥2). A block mean has modulus |cos θ| or |1−4 sin²θ/3|, respectively; both are at most w(θ)=1−sin²θ/2. The triangle inequality for the block means gives |chi_n(g)/d_n|≤w(θ) simultaneously for all n≥1, including the center by continuity. This leading estimate uses standard compact representation theory, not a new Wilson positivity theorem; the reference transfer is [Lüscher's positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349).

It follows that |K_r(g)|≤w(θ) d_*^(2−L_r) Π_i ||f_(ri)||₂, so
```
|c(H)| ≤ C k^(-3/2) d_*^(-e) B(H),   C = pi^(5/2)/2^(3/2).
```
Indeed radial Haar has density (2/pi) sin²θ. Reflect θ to [0,pi/2], bound w^k≤exp(−k sin²θ/2), use 2θ/pi≤sinθ≤θ, and extend the resulting Gaussian radial integral to ∞. For k=2 the previous sharp single-cycle constant is usually better. A branch with a trivial label in its product, internal vertices shared by paths, or a numerator not of this form is not covered. Neither Ising-type marginal mixing nor clipping enters.

For the conditional Wilson error, convolve absolute values down each path. The first two factors have absolute convolution L∞ norm at most their L² product; all remaining factors have L¹≤L². Thus the absolute full graph expectation in independent Haar is ≤B(H), even with common endpoints. If bar Q is the original conditional mean of the product Q, then |bar Q−c(H)|≤epsilon B(H). Do not place the power k or d_* suppression in front of this unsigned error.

## 3. Original-period complete signed-source consequence

For the unchanged complete native marker F but **dressed** on the guarded side by Q, equality of the original half kernels H_(FQ)=H_(F bar Q) follows from actual conditional integration against all endpoint functions, just as in the earlier cycle law. For a bounded forward 0<omega≤Omega filter f, use the earlier physical pad a h, repacked complete-source M4, and norm W_f. The same four-factor separated-source estimate gives
```
sqrt(W_f(H_(FQ)−H_(F c))) ≤ ||f||_inf^(1/2) exp(a h Omega/2) M4^(1/4) epsilon ||B||_4,
sqrt(W_f(H_(FQ))) ≤ ||f||_inf^(1/2) exp(a h Omega/2) M4^(1/4)
    [C k^(-3/2) d_*^(-e) + epsilon] ||B||_4.
```
This retains the original physical period, exact signed source and every shared thermal energy, with explicit envelope costs. At logarithmic coupling and polynomial m, epsilon is superpolynomial, but the leading term is not unless e or other qualified suppression pays for it. If k∼a^-1 and every path has length 2, the graph estimate supplies only a^(3/2) with O(1) B(H); it does not absorb an unspecified source normalization. No bound on the unedited source follows.

## 4. Sharp failure of exponential suppression by adding short channels

Take L_r=2 and all edges the real fundamental Haar L²-unit character chi_1, so K_r=chi_1/2. For k=2b even the independent-Haar value is C_b/4^b, C_b=(2b choose b)/(b+1). Two checks: radial Haar integrates (2cosθ)^(2b) to C_b by the beta integral, and the spin-1/2 tensor recursion counts paths on the nonnegative integers returning to 0, giving the same expression via reflection. Stirling gives C_b/4^b∼1/(sqrt(pi) b^(3/2)). Within the actual guarded Wilson law the conditional product differs by at most epsilon uniformly in H; for polynomial k the relative error for this conditional scalar tends to zero at logarithmic coupling. There is no claim of a relative error in a vanishing physical source norm. Nor is the conclusion center-odd: with all edges chi_2, K_r=chi_2/3=1−4 sin²θ/3. For even k the integrand is nonnegative; on 0≤θ≤1/(2√k) it is at least (1−1/(3k))^k≥2/3, and the interval has Haar mass ≥c k^(−3/2). Both saturate the exponent e=0 with fixed edge norms.

The graph has cycle rank k−1, yet all elementary cycles have length four. This is surviving common relative-holonomy information, not a soft physical eigenvalue, a counterexample to the gap, or a bound on undressed stress. Maxwell, logarithmic and hidden-state controls were not paid by this estimate. It rules out the specific proposed strategy of obtaining physical suppression simply by multiplying many short parallel conditions. The next investigation must either pay the *actual* native overlap near a common endpoint or identify a native cancellation there, rather than add more parallel corridors.

[Exact verification fixture](verify-wilson-parallel-neutral-bundles.mjs): 50 Catalan/fusion comparisons, 9,324 Weyl polynomial integral versus fusion checks for mixed endpoint labels, and 655,700 rational checks of the degree-independent envelope. The rigorous pointwise bound and asymptotic are analytic, not inferred from finite checks. Separate internal referee pending; no scientific, manuscript, or release gate changes.

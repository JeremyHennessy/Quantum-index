# The deleted Wilson seam pays a thermal clock, not a coherent period square

December 4, 2026 UTC • Track A / C,D1 • base `7b822bea2b4a74198b9bdbfa6dc31dffc4a8a21f`. The [existing square-budget bound](2026-12-03-actual-wilson-interface-quadratic-mark-stability.md) correctly aggregates repeated face masks before estimating absolute coefficients. If the same activation runs throughout the period, its sufficient bound uses N² per face. This note uses the actual crossing kinetic law inside each same-face history and replaces N² by N/(1−κ₁²) ≤ C Nβ, uniformly in the interacting internal histories. It is not a claim about the filled action. Reconciled against concurrent head `ae4d379ecb01522754022832fdd2459fcc1dc0d9` and its [source-projected reflected-shell comparison](2026-12-04-source-projected-seam-root-stability.md); that uses a different conditional projection and does not establish this time-clock estimate.

## Model, statement, and normalization

Use the same compact SU(2) zero-magnetic-interface model and its [conditional twisted crossing paths](2026-12-03-wilson-neutral-seam-rectangle-hessian.md). Keep the full Wilson action in the blocks, keep all temporal faces, and omit only the spatial crossing plaquettes at the reference point. Use a flat nonaliasing interface (or disjoint such interfaces); aggregate repeated geometric masks if present, and in the theorem below use one geometric face for each distinct unordered pair of crossing links. The connector graph admits K matching colors, e.g. K=4 for a rectangular even transverse torus. Orientations have no effect on a real SU(2) plaquette trace. Write Y for all internal histories, N for the original compatible time period, κ₁=I₂(β)/I₁(β), ρ=κ₁² and τ=(1−ρ)⁻¹, and assume β≥1 and the uniform wrapped-kernel error at floor(N/2) is at most 1/4. The known bound κ₁≤(1+3/(2β))⁻¹ gives τ≤Cβ. Let
```
S_e = Σ_(t=0)^(N−1) W_e(t),      W_e=Re Tr(U_e)/2,
V = Σ_e w_e S_e,                R_θ(Y)=E₀[exp(θ V) | Y].
```
Use real fixed face weights w_e and the true same-period Gibbs normalization. The Wilson restoration strength on face e is θ w_e; e.g. w_e=1 and θ=β restores isotropic coupling. For some absolute c,C and ξ=CK θ² Nτ Σ_e w_e², whenever K θ² Nτ Σ_e w_e²≤c,
```
1 ≤ R_θ(Y) ≤ 1+ξ   for every internal history,
1/(1+ξ) ≤ dμ_θ^internal/dμ₀^internal ≤ 1+ξ,
|E_θ M−E₀ M| ≤ ξ E₀|M|                         (fixed internal signed test).
```
Thus the physical-period quadratic cost is O(Nβ), not O(N²), per squared face coefficient. Neither the signed insertion nor its physical normalization is changed. The condition is not satisfied at full seam strength on the fine logarithmic-coupling pages.

## 1. Conditional time moment on a single face

Conditional on Y at zero magnetic activation, the two crossing link trajectories on a face are independent central-convolution rings with endpoint twists. Deterministic changes of frames put the transitions inside a run in untwisted form; they only alter the deterministic internal matrices defining W at each time. Split the N times into two consecutive runs of size at most ceil(N/2). For either run, integrate its outside trajectory: the true endpoint factor is a twisted K^m with m≥floor(N/2), divided by its twisted period normalizer. Pointwise Haar comparison |K^m−1|≤1/4 (and the same or better bound for K^N) puts each path density relative to the stationary untwisted open run below 5/3. The two-path density is therefore bounded by an absolute constant. This step is at fixed arbitrary internal histories and applies to even powers; it is not an approximation of the whole interacting page by a product.

For 2q sorted times in an open run, write the moment as multiplications by W at those times, between powers of the product convolution on the two crossing links, with the constant vector at both ends. Every multiplication has norm at most one and toggles center parity in each crossing variable, even at coincident times (zero-duration transitions). The product kinetic convolution has norm at most ρ on the odd-odd subspace: both crossing links there have odd highest weight. The absolute pairing is therefore bounded by
```
ρ^Σ_i(t_(2i)−t_(2i−1)).
```
This does not require any positivity of the signed pairing. Overcount the first time of each pair by all weakly increasing lists of q starts, and independently sum all nonnegative pair lengths. Allowing (2q)! permutations gives
```
E_open |Σ_run W(t)|^(2q) ≤ (2q)! binom(N+q−1,q) τ^q.
```
For q≤N this is ≤(C Nτ q)^q by binomial/factorial bounds; for q>N use the deterministic N bound on the sum. Relative half-run domination and Minkowski in L^(2q) combine the two runs without claiming they are independent. We obtain E₀[|S_e|^(2q)|Y]≤(C Nτ q)^q for all q≥1. Monotone summation, using q!≥(q/e)^q, gives E₀[exp(u S_e²)|Y]≤1+C u Nτ when 0≤uNτ≤c.

## 2. Average the exact Wilson center orbit before taking absolute costs

The conditional reference law is invariant under changing the sign of any crossing link trajectory simultaneously at every time. All actual temporal faces are unchanged, including the closing time wrap. For independent uniform vertex signs σ, this replaces S_e by σ_iσ_j S_e for connector e={i,j}. For every realization (all S_e may be correlated), Jensen gives a lower bound one on the sign-averaged weight. Hölder across K matchings and independence of pair signs within a matching give the upper bound exp[(K θ²/2) Σ_e w_e² S_e²], by cosh(x)≤exp(x²/2). Now use ordinary convexity with probability weights w_e²/Σ w² to bound the conditional expectation of this exponential by the same weighted average of single-edge square exponential moments at u=(K θ²/2)Σ w². The zero-weight case is identity. This proves the uniform R bounds; the normalized marginal reweighting is exactly R_θ/E₀R_θ. We did not replace the clock square by its mean inside an exponential, which would have had the wrong Jensen direction. Neither a volume Gibbs ratio nor independence between different interface faces enters.

## 3. Original signed relative spectral use and precise limitation

Every admissible original-period [Laurent moment](2026-12-04-native-relative-bohr-laurent-moment-certificates.md) formed from a fixed native packet and its adjoint with no crossing links is an internal signed test M_k at its actual shifted strip positions. Consequently
```
|m_k(θ)−m_k(0)| ≤ ξ E₀|M_k|.
```
The same comparison applies to the two paid exponential endpoint tilts used in a fixed-resolution relative-axis certificate. For any fixed bracketing polynomial, add the explicit error ξ Σ_k |c_k| E₀|M_k|; for a weighted uniform approximation add its actual endpoint-budget error. This includes all common energies through the genuine separated traces; it does not assert a uniform shrinking-frequency rate or extend to a source that uses crossing variables or gets redefined on the deformed page. It complements the [nonzero-seam all-endpoint Fourier comparison](2026-12-04-actual-wilson-centered-seam-bohr.md), which does not rely on a deleted-reference sign average.

The result extends a genuine weak window and removes the false coherent cost of treating all times on one face as identical. It does not remove neutral short returns or make the signed projected source small. The [actual neutral rectangle response](2026-12-03-wilson-thermal-neutral-interface-covariance-hessian.md) explicitly remains at second order. The extensive spectator and log-soft controls remain compatible with such a bounded-window comparison; it does not imply the singular inverse moment in D1. At full restored coupling the sign law is not unbiased, and this proof provides no small error. A decisive next target is to address the neutral short-return/rectangle coupling itself (e.g. a source-weighted connected bound at the filled interface), not extend the weak Taylor window by optimizing prefactors. No Track B manuscript edits in this cycle.

Independent internal referee checked the parity, repeated times, twisted conditioning, norm inequalities, and normalization. [Executable fixture](verify-wilson-seam-thermal-clock-square.mjs): 226,846 exact checks of sorted repeated-time moments/upper bounds on a rational stationary sign chain and the even-torus matching geometry. These are algebraic checks, not Wilson numerical values, peer review, proof of originality or mass-gap evidence.

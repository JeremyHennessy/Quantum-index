# A source-weighted second Wilson decimation with the retained exterior term kept

December 7 UTC · Track A C/D1 · following the [packed conditional separation result](2026-12-07-wilson-packed-star-pair-separation.md). This calculation bounds a localized **linear response against the full physically normalized signed trace test** without comparing complete measures in variation. It computes the first retained-marginal counterterm rather than dropping it. It does not bound the connected trace response itself.

## Local exact factor to be tested

Keep the same three-link Wilson cell, integrate its center X, and then integrate both retained opposite links B_1,B_2. Before the latter integration put D=∑_(i<j)(1−B_i·B_j), h=√(36−2D), and use the auxiliary normalized slope-matched pair law q_E of the preceding proof with c_E=0. In the cell the exact and auxiliary weights have the same exterior terms. Their integrated exterior **log-weight** difference, up to the common deterministic log Z(6β) added to the pair weight, is exactly

    J_E=log E_qE exp r,   r=log Z(βh)−log Z(6β)+βD/6.

This is not a counterterm chosen by fitting. Leaving the true exterior marginal fixed while changing only the normalized cell law deletes J_E by definition, rather than bounds it. Both J_E and the coefficient below depend only on the fixed local targets in E. No globally normalized surrogate law is used in the final pairing.

## Leading retained interaction, with full actual-law moment error

Use B_3 as the unit pole and let u_3,…,u_6 be the scaled imaginary coordinates of the four fixed staples, and v_(i,k) those of the five exterior targets of B_i for i=1,2. Let x,y denote the two integrated tangent variables. With U=∑u_j,
    d=(1/2)∑_(i<j)|u_i−u_j|²
     = (5/2)(|x|²+|y|²)−x·y−U·(x+y)+3∑_(j≥3)|u_j|²−|U|²/2,
where u_1=x,u_2=y. At leading order q_E in the tangent chart has exact Gaussian reference proportional to
    exp[−(1/2)∑_k(|x−v_(1,k)|²+|y−v_(2,k)|²)−d/6].
Per color its precision and d Hessian are respectively
    H=(1/6)[[35,−1],[−1,35]], L=[[5,−1],[−1,5]].
With three colors use their tensor products with the 3×3 identity. The covariance Σ=H⁻¹, and the mean m=Σ(∑_k v_(1,k)+U/6, ∑_k v_(2,k)+U/6). With ℓ=(U,U) the exact Gaussian identities give
    m_d=d(m)+(1/2)Tr(LΣ),
    v_d=(Lm−ℓ)ᵀΣ(Lm−ℓ)+(1/2)Tr[(LΣ)²].
The required counterterm is the real gauge-invariant polynomial
    P(E)=m_d/24−(m_d²+v_d)/432.

For each fixed finite p, in the genuine Wilson exterior marginal on the original compatible periodic pages,
    ||J_E−P(E)/β||_p ≤ C_p β⁻²,   ||P(E)||_p ≤ C_p.
Here is the uniform exceptional-event justification. Let M_E≥1 control the largest scaled chord of the fixed targets to B_3. The same local triangle argument as the preceding result, now using the [original exponential marked moment](2026-12-07-wilson-paired-retained-commutator-expansion.md), gives tail C exp(−c m²) for M_E>m. For M_E≤β^δ, δ=1/100, all fixed targets lie in the positive cap and their positive real parts are exact square roots. Restrict the two integrated coordinates to a tangent cap of radius Aβ^δ with a sufficiently large fixed A. The omitted integral, including the far hemisphere, is exponentially small relative to the q_E normalizer: each of its independent exterior fields has length at least four; compared to its axial maximum it charges c β times squared chord from its axis, the pair factor is ≤1 globally, and integrating over unit tangent boxes near the pole costs at worst exp(−C M_E²) times the fixed powers of β. The Gaussian obeys the same cap control since its eigenvalues are between 17/3 and 6 and |m|=O(M_E). The numerator with exp r inherits the same cutoff: concavity of log Z(β√A0) as a function of A0, at A0=36, gives r≤(β/6)(1−Z'(6β)/Z(6β))D≤C globally.

On this cap expand the exact real coordinates and the Haar factor. The exterior exponent after its constant and the Gaussian exponent differ by O(β⁻¹(1+|x|+|y|+M_E)^4); the exponent error is uniformly o(1) on the cap. The one-link Laplace ratio, as in the preceding proof, gives r=β⁻¹(d/24−d²/432)+O(β⁻² times a fixed polynomial of |x|+|y|+M_E). Thus the Gaussian cap expansion of numerator and denominator, or direct expansion of exp r−1, pays β⁻² times a polynomial in M_E, with Gaussian moments of translated coordinates bounded independently of E. The logarithm has the same error (its argument differs from one by O(β⁻¹(1+M_E)^4) on this event). On the complementary E-event use |J_E|≤Cβ from |(log Z)'|≤1 and compactness, and note that even there each scaled coordinate is bounded by √β. The tail absorbs these polynomial bounds. This proves the asserted genuine-law norm, not a uniform deterministic arbitrary exterior estimate.

## A nonzero coherent retained term and a signed physical pairing

The leading correction is not constant. Choose center-link axis one and opposite links at +e_2 and −e_2. Start with all fixed links identity; vary the parallel link at +2e_2 in a fixed color direction with tangent coordinate s, leaving all transverse links unchanged. On transverse sides at least five this link contributes to exactly one of the five external targets of the +e_2 variable, not to the −e_2 variable or the four unaffected center staples. Then all u_j=0, and one color has m=s Σ(1,0). Because L is positive, d(m) has strictly positive s² coefficient; v_d depends on s² at most. P therefore has strictly negative s⁴ coefficient, independently of lower-order terms. This is an attainable near-flat family of configurations, not a statement about its abundance or about correlations across cells.

For the physical test use the [original two-reflection separated-source geometry](2026-12-02-orthogonal-reflection-source-weighted-cut-tails.md), except that this cell can be off the primary cut θ. Put its entire fixed support in the positive half of the *other* reflection π and put both F and θF in the π-negative half with fixed clearance. F is the real signed physically normalized native source; retain the original period and the same fixed separated normalization giving M_4=E[(F θF)π(F θF)]. For any such real local insertion B, the original π site reflection inequality gives
    |E[(B−EB) F θF]| ≤ ||B−EB||_2 √M_4.
The proof is reflection Cauchy–Schwarz followed by ordinary Cauchy–Schwarz on the two copies of B. This is not an off-cut probability under the positive primary-cut source tilt. It is the directional derivative at zero of the actual signed E[F θF] under a true density tilt exp(εB). The absolute error for replacing a localized J_E insertion by P(E)/β is therefore at most C β⁻²√M_4, with a genuine physically normalized source partner and without a pointwise source norm. By triangle inequality the same estimate holds for any signed sum in that same separated half with bounded sum of absolute weights, including a lattice volume average of arbitrarily many local cells; no independence of their exteriors is used. Do not apply it outside the separated supports or to full unweighted decimation of a volume, and do not infer a fixed physical long-distance rate from the separation-specific M_4.

## Decision

This keeps the part of the first-order signed response that actually changes the exterior marginal, with quantitative error that survives pairing against this fixed physical trace test. It does not estimate the surviving pairing with P, handle a finite tilt of a whole region, establish the missing spectral moment, or demonstrate a mass gap. The natural next test is a Wilson-specific cancellation or propagator bound for the new polynomial under the ambient correlated exterior law, not another global pair surrogate. Standard Gaussian/Maxwell, coherent neutral, gapless and source-normalization controls remain compatible. No external review or novelty claim.

[Fixture](verify-wilson-second-star-source-counterterm.mjs): 5,790 exact rational checks of precision inversion, fourth moments, mean and variance against an independent raw-polynomial expansion, and the nonzero coherent coefficient. This corroborates the algebra; original-law locality, remainders and reflection were checked separately in the derivation.

# Exponential coefficient loss in the naive staple-loop power reduction

**Scope.** Exact scalar approximation obstruction for the actual six-staple Wilson exterior coordinate. It does not rule out a signed, orthogonal or group-reduced representation. This is a follow-up to the [uniform Chebyshev representation](./2026-12-01-balanced-star-uniform-loop-polynomial.md), not another proposed physical decay bound.

Let s=|Σ_i B_i|²/36 and M_β(s)=6β−κm(κ), κ=6β√s. As a function of all exteriors s attains [0,1]: assign three distinct far edges to exp(θu), three to exp(−θu), all transverse edges identity, and vary θ from 0 to π/2. The exterior assignments are permitted in actual finite periodic boxes with no short wraparound. This does not assert typicality.

## Test: can cutoff-accurate approximants use a tame absolute power norm?

Fix η>0. For any polynomial P(s)=Σ_k p_k s^k, of arbitrary degree, with

    sup_{0≤s≤1} |P(s)−M_β(s)| ≤ exp(−ηβ),

one must have Σ_k |p_k|≥exp(c_η β²) for sufficiently large β and some c_η>0. In particular, first bounding each power by expanding it into products of normalized loop traces and then paying Σ_k |p_k| cannot give an error exp(−ηβ) at merely single-exponential coefficient cost. This is a barrier for that specific triangle-inequality method, not a lower bound on the cost of every possible loop representation.

## Proof

Work only on s∈[0,R], R=1/2, with y=2s/R−1. Denote the usual nth Chebyshev coefficient on this interval by [f]_n (n≥1), so |[f]_n|≤2||f||∞. With y=cosθ, the coefficient of s^k=R^k cos^(2k)(θ/2) vanishes for k<n, and its absolute value for k≥n is at most 2R^k. Therefore

    |[P]_n| ≤ 2 R^n Σ_k |p_k|.

On the same interval, write a_l=j_l²/(36Rβ²) and q_l=(sqrt(1+a_l)−sqrt(a_l))², with j_l the positive J₁ zeros. By the [Bessel product](https://dlmf.nist.gov/10.21.E15) and the cosine expansion in the preceding note, the nth coefficient of M_β is a sum of terms all of sign (−1)^n and magnitudes

    (4 sqrt(a_l)/sqrt(1+a_l)) q_l^n.

In particular there is no cancellation of the first pole contribution. As asinh x≤x, it gives, for large β,

    |[M_β]_n| ≥ (c/β) exp[−j_1 n/(3√R β)].

Choose n=floor(3√R η β²/(2j_1)). Then this exceeds (c/β)exp(−ηβ/2), whereas the error in the nth coefficient is at most 2exp(−ηβ). For sufficiently large β, |[P]_n|≥(c/(2β))exp(−ηβ/2). The displayed power bound now gives Σ|p_k|≥(c/(4β)) exp(n log 2−ηβ/2), proving the assertion. The proof imposes no upper bound on the degree of P.

## Check and next choice

The finite binomial fixture for s^k gives its coefficient explicitly as 2R^k 4^(−k) binomial(2k,k−n) for n≥1. Direct recurrence checked 1,031 coefficients (k in {1,2,3,4,5,8,16,32,64,128,256,512}), including normalization of the unscaled full cosine expansion to one at θ=0. The largest observed ratio to 2R^n was .25. The analytic lower bound uses the true exterior source, not the numerical fixture.

Although s itself is a convex linear combination of normalized loop traces (including the constant), its monomial approximation is an inefficient way of preserving sign cancellations at a physically useful error. At logarithmic tuning with β comparable to log(1/a), the obstruction is superpolynomial in 1/a. The small Chebyshev coefficient mass is unaffected. Next test a coherent bounded auxiliary representation of the Chebyshev polynomial, or work directly with signed Chebyshev marks. An analytic estimate restricted to typical exteriors could evade this particular uniform barrier but would have to account for the off-typical error after physical normalization. No implication for exponential clustering or mass gap follows.
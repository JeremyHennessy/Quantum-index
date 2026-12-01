# Coherent local rotation for the projected Wilson scalar

**Scope:** exact representation and auxiliary length bounds. This bypasses the [monomial coefficient obstruction](./2026-12-01-loop-power-norm-obstruction.md) without claiming it bounds any physical correlation. The construction is a local instance of a [two-reflection walk](https://arxiv.org/abs/quant-ph/0401053).

For the six actual SU(2) staples, define the isometries Jv=(v,…,v)/√6, Vv=(B_i v)_i/√6 on C² into six copies of C². Put P=JJ*, Q=VV*, W=(I−2Q)(2P−I). Then Q has blocks B_i B_j*/6, built out of the original closed staple-pair matrices; under a gauge transformation W is conjugated by the common gauge at the starting endpoint on each slot (the end gauge cancels). The quaternion mean obeys (J*V)(V*J)=s I. Thus PQP=sP and QPQ=sQ. For 0<s<1 the span of the two ranges is invariant and (P−Q)²=(1−s)I there, by checking on each range. Expanding yields W+W*=2(1−2s)I there. With J*WJ=(1−2s)I, the second-order recurrence gives

    J*W^nJ = T_n(1−2s) I₂.

At s=0 the ranges are orthogonal, giving +I on ran P, and at s=1 they coincide, giving −I. The matrix has unit norm for every exterior and remains on the same six slots regardless of n. An independent deterministic quaternion check used 40 exterior fixtures including the endpoints, four basis directions, and powers 0 through 64: 10,400 comparisons against the scalar recurrence, maximum discrepancy 1.69×10⁻¹⁴.

## Exact normalized mixture and its actual length cost

Reverse the sign of the [Chebyshev coordinate](./2026-12-01-balanced-star-uniform-loop-polynomial.md). With a_l=j_{1,l}²/(36β²), q_l=(√(1+a_l)−√a_l)², the coefficients at n≥1 are c_n=Σ_l 4√a_l q_l^n/√(1+a_l)≥0. The constant is the average of a nonnegative Mβ and is also nonnegative. Evaluating the uniformly convergent series at s=0 yields Σ_n c_n=6β. Draw an auxiliary integer N with probabilities c_n/(6β), independently of the Wilson field. Then

    Mβ(s) I₂ = 6β J* E_N[W^N] J.

There is no word expansion and no approximation. To quantify optional truncation, summing from n>d gives the exact tail

    P(N>d) = (1/(6β)) Σ_l [2√q_l/√(1+a_l)] q_l^d,   d≥0.

The index bound j_{1,l} comparable to l follows from the [Bessel zero asymptotics](https://dlmf.nist.gov/10.21.vi). Since q_l=(√(1+a_l)+√a_l)^−2≤(1+c l/β)^−2, the decreasing integral bound on the sum gives P(N>d)≤C/d for all integer d≥1. Conversely, for 1≤d≤β, taking indices through floor(β/d) yields P(N>d)≥c/d: these indices have √a_l≤C/d, q_l^d≥exp(−2d√a_l)≥exp(−2C), and the prefactor is bounded below. Adjust constants for noninteger β≥2. After floor(β), the remaining tail is at most (C/β) q_1^(d−floor(β)), since all q_l≤q_1. Thus E N is of order log(2+β), and E N²=O(β). A short mean does **not** imply a uniformly short accepted maximum length: omitting all n>d incurs error 6β P(N>d) at the realizable endpoint s=0. The geometric bound from the earlier polynomial still gives arbitrary fixed powers of cutoff accuracy with deterministic d of order β log(1/a) at logarithmic tuning.

## Exact separation interface

For disjoint projected stars the covariance is a double mixture of the centered scalar compressions, with independent N copies and prefactor (6β)²; terms with a zero power vanish. For a candidate absolute separation estimate with a loss (1+n)(1+m), the mixture pays at most O(β² log²(2+β)) times that estimate, rather than the monomial norm loss. A quadratic loss in each length costs O(β⁴). Any smeared source still has its own physical packet factors. No such physical separation estimate is proved here. A useful follow-up is to seek one directly for the intact bounded local rotation, or to establish a cutoff-stable physical probe before trying to interpret its covariance as a continuum stress quantity.
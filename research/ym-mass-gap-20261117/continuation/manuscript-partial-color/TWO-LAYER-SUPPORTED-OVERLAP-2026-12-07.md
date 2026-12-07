# Exact support-constrained overlap for two consecutive residual layers

December 7 UTC · Track B, additive. Resolves one coupled-family rank slice of the [rational-prefactor problem](COUPLED-FAMILY-RATIONAL-OVERLAP-2026-12-07.md), using the [shifted triangle supports](SHIFTED-COUPLED-FAMILY-SEPARATION-2026-12-07.md) exactly. It does not modify the frozen manuscript.

## Subspace and result

Keep a common residual t and just j=0,1, and d+1 consecutive shifts. Absorb the initial W shift and the nonzero common A^t. Treat d=0 separately in the same formula (zero kernel). After indexing k=0,…,d, the actual opposite-triangle supports are
```
S_k = S_low(q) ∪ [(a−k,c+k) − S_low(q)],
S_low(q) = {(u,v) in Z² : u,v≥0, u+v≤q}.
```
The initial shift is absorbed into a,c. The actual construction has a−d>2q+2, c>2q+2. Take q≥1, 0≤s≤q, and jet order L=q+s+1, with s≥1 when both j levels are part of the original family. Denote by V_k the Q-vector space of polynomials supported in S_k vanishing to order ≥L at (1,1). The map is the **top t0 coefficient map** in the rational chart:
```
(P_k,R_k) ↦ ∑_(k=0)^d W^k [P_k(X,Y)+B R_k(X,Y)],
P_k,R_k ∈ V_k,     B=(1+CW)^−1, C=(1−Y)/(1−X).
```
Let h=(q−s+1)(q−s+2)/2 and h'=(q−s)(q−s+1)/2. Then its kernel has dimension **d h'**, and its rank is **2(d+1)h−d h'**. In particular some rational relations really survive exact polynomial supports and high-jet restrictions, but paying ordinary triangular support changes the count.

## Determine the entire kernel

Multiply a zero relation by 1+CW and compare W coefficients over Q(X,Y); W is transcendental on this chart. The top equation gives C P_d=0, hence P_d=0. The remaining equations are
```
R_k = −P_k−C P_(k−1),       P_(-1)=0 .
```
Because 1−X and 1−Y are coprime in Q[X,Y], polynomiality implies P_k=(1−X)Q_k for every k<d. Then
```
R_k=−(1−X)Q_k−(1−Y)Q_(k−1),     Q_(-1)=Q_d=0.
```
There are no hidden rational denominators in Q_k.

The support of Q_k is exactly restricted to the lower triangle of radius q−1 and its reflection at (a−k−1,c+k). To see the restriction without assuming generic coefficients, fix each v and divide the row of P_k by 1−X. The lower and upper tails never occur in the same row because c+k>2q. Each nonzero P row lives in a single interval [l,r]. The smallest X exponent of its quotient is still the smallest P exponent; the largest decreases by one, because the extreme terms in (1−X) times the quotient cannot cancel. In the lower row the new max is q−v−1. In the upper row the condition is u+v≥a+c−q, with u≤a−k−1 and v≤c+k. These are the claimed reflected bounds. Any row absent from P is absent from the quotient. This also proves the converse support for (1−X)Q_k.

For these exact Q_k supports, (1−Y)Q_k is automatically in S_(k+1): the lower triangle expands only back to radius q, and in the upper triangle the horizontal max is a−k−1 and the vertical max can increase by one to c+k+1. The minimum total degree is unchanged or increases. This is why the shifted edge of the second triangle matters. No cross-term cancellation is required to satisfy support. Finally multiplication by 1−X or 1−Y increases order of vanishing at (1,1) by exactly one for a nonzero polynomial; this follows from nonzero products in the associated graded polynomial ring. Thus Q_k belongs exactly to the two-tail order ≥L−1 space, and arbitrary choices at distinct k give valid, independent kernel parameters (recover from P_k). The [two-tail filtration theorem](EXACT-OPPOSING-TRIANGLE-JET-RANKS-2026-12-07.md) gives h and h' using q and q−1 respectively. If q=s, the new jet space is zero, as the lower-order filtration saturates; the displayed formula still applies.

## Verification and scope

[Independent finite rank fixture](verify-two-layer-supported-overlap.mjs) built the **raw** Taylor and image equations (without inserting the analytic kernel generators) and recovered the exact predicted nullity in 68 systems across 9,840 columns with varied q,s and d, including no shifts and zero allowed kernel. Modular rank is a cross-check; the support/divisibility argument above proves the characteristic-zero result.

Top-coefficient cancellation may leave nonzero lower t0 terms. This does not compute the full polynomial mixed rank or the quotient rank modulo direct-cut spaces. Additional j layers permit propagation of divisibility conditions, while coupled t layers introduce the second pole 1+W; imposing both without treating arbitrary rational multiples as actual vectors is the next decisive calculation. Classical polynomial division, interpolation and Plücker relations are not originality claims. Readiness B, frozen proof, and physical scope are unchanged.

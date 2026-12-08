# One extra Taylor order imposes a two-boundary rank obstruction

December 8 UTC · Track B · additive. For s≥1, the [minimal-order exact correction](JOINT-RANK-EXACT-UNEXTRA-JET-FORMULA-2026-12-08.md) loses directions, for a structural reason rather than a finite-grade extrapolation. Set m=a+c−2q−2, A₀=T−m, B₀=J−2m−2, d=q−m. When all three are positive, the interior rank correction is at most
```
A₀ B₀ d − (A₀+B₀−1).
```
Outside those positive ranges the earlier theorem already shows correction zero. At the maximal eligible gap m=q−1 this rules out correction for **all** s≥1 whenever T=m+1 or J=2m+3, including the entire first window at every grade.

## Explicit dual detection of the gap top

Write U₀=a−1,V₀*=c for the coordinate caps of c_B (the star distinguishes this cap from the section space V₀). A Taylor coefficient of total order q+1 pairs the polynomial coefficient at (i,j) with a linear combination of binomial polynomials on exponents. Use the functional given by the exponent polynomial
```
F(i,j) = Σ_(h=0)^q (−1)^h binom(q,h)
         binom(i,h) binom(j,q+1−h) /
         [binom(U₀,h) binom(V₀*,q+1−h)] .
```
The denominators are positive under the original corner margins. F vanishes on T_q by total binomial degree. Its upper-corner backwards differences of order r+s′ multiply the summands, prior to summing, by (h)_r(q+1−h)_(s′)/[(U₀)_r(V₀*)_(s′)]. Hence F vanishes on the reflected high T_(q−1) by finite differences of order q. On the adjacent boundary r+s′=q the only nonzero term in corner-to-site inversion is the full difference, so
```
F(U₀−r,V₀*−s′) = (−1)^s′ q! / [(U₀)_r(V₀*)_(s′)] .
```
Indeed the polynomial in h in the numerator has degree q and leading term (−1)^s′h^q; the alternating qth sum of h^q is (−1)^q q!, and the boundary backward-to-site sign is (−1)^q. This uses the same normalized binomial idea as the [opposing triangle theorem](EXACT-OPPOSING-TRIANGLE-JET-RANKS-2026-12-07.md) but its nonzero evaluation on the next layer is essential here.

## Two independent boundary restrictions on all candidate lifts

In the [diagonal parameterization](JOINT-RANK-DIAGONAL-LIFT-OBSTRUCTION-2026-12-08.md) the possible gap coefficients are c_(q+1+k)=D^(m−k)H^kP, P=b(X−Y)X^(a−q−1)Y^(c−q)Q. At A=0 and at b=−1, D vanishes identically, so only the top gap degree g−1 survives. On these two divisors H is respectively b(X−Y) and −(X−Y). The remaining low/high coefficients are killed by F. Since a lift at s≥1 must have *all* Taylor coefficients of degree q+1 zero, the following nonzero linear functional on the d-dimensional XY residual space obeys ℓ(Q(0,b))=ℓ(Q(A,−1))=0:
```
ℓ(Z) = ⟨F, (X−Y)^(m+1) X^(a−q−1) Y^(c−q) Z⟩ .
```
Nonzero follows without a rank sample: on each allowed monomial Z, all resulting exponents lie in the adjacent boundary, and the alternating binomial signs of (X−Y)^(m+1) match the alternating signs of F there up to a common overall sign. No term cancels. Nonzero parameter factors b^(m+1) or a sign at b=−1 cancel in the corresponding polynomial identities. Thus the scalar polynomial ℓ(Q) is divisible by A(b+1). Split the residual vector space into ker ℓ and any one-dimensional complementary direction. The former contributes at most (d−1)A₀B₀ dimensions; the latter at most (A₀−1)(B₀−1). The injection from actual new lifts into Q proves the bound. Additional Taylor and full lift restrictions can only lower the correction, and a zero ℓ(Q) does not certify lift existence.

Verification: 102,816 exact low/high/boundary exponent tests and 2,380 nonzero residual monomial pairings. These corroborate the symbolic proof. This does not solve arbitrary positive s or full 25-cut rank. [Classical invariant geometry](https://arxiv.org/abs/math/0607372) remains background, not a novelty certificate. Frozen manuscript and readiness B unchanged. Next test higher jet functionals and whether they constrain the remaining kernel rather than just this scalar direction.

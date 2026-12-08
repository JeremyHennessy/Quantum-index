# The coupled quartet span is independent modulo four genuine outside cuts

December 8 UTC · Track B · additive. The [full polynomial lift](ALL-J-LAYERS-EXACT-FULL-LIFT-2026-12-07.md) identified the internal identities of the actual coupled family, but did not justify reducing by other cut spaces. For the complete shifted two-tail family of [the original cubic construction](COUPLED-QUARTETS-POSITIVE-VOLUME-2026-12-07.md) and its [shifted range](SHIFTED-COUPLED-FAMILY-SEPARATION-2026-12-07.md), an exact simultaneous three-vertex collision separates its entire image from the **sum** of four outside soft cut spaces. This is genuine subspace independence, not merely a choice of distinct single-graph leading terms. It does not cover the other outside cuts.

## 1. Setup and external vanishing lemma

Use the same actual graph factors, all admissible shifts −m≤δ≤m, residual indices 0≤t,j≤s, X,Y supported opposing triangles and every given jet condition. The parameters are q a positive multiple of ten, m=20q, s=q/10, six equal highest weights n=32m and inclusive soft cutoff K=8m. The two construction reserves are the pairs {0,2} and {1,2}. Here the outside cuts are the three pairs {0,1}, {0,3}, {1,3}, and the triple {0,1,3} (or its complement, not both).

Freeze generic outside affine coordinates and coalesce `t_i=z+epsilon v_i` for i∈{0,1,3}. For any soft cut contained entirely in this cluster, with k carriers, **every** cut vector vanishes to order at least `ceil((kn-K)/2)`. Proof: homogenize in each carrier's binary spinor of degree n. The common translation by z on just that cut is a diagonal SL(2) element, so preserves its highest-weight-≤K sum. In the resulting chart a monomial with total degree d in the second spinor coordinates on the cut has diagonal weight kn−2d. Such a weight cannot occur below d=(kn−K)/2 on these irreducibles. Setting the second coordinates to epsilon v_i proves the uniform vanish, with the other coalescing variables substituted afterward and no denominator. This direct weight argument is independent of any monomial generation of the cut space. Thus the three outside pair spaces vanish to order at least 28m, and the triple space to at least 44m. Their **sum** still vanishes to order at least 28m. All calculations use ordinary algebraic coalescence in the full spinors; no L² or orthogonality projection is substituted.

## 2. A valuation bound for every element of the coupled span

From the full chart retain `X=X_*,Y=Y_*,W`, and factor the nonzero full base bracket product at δ=t=j=u=v=0. Along this collision its exact order is `21m−s`: its internal factors are `[01]^(4m−q−s)` and `[13]^(17m+q)`, all other factors have order zero. The remaining rational combination is
```
R = sum_(δ,t,j) W^δ A^t B^j P_(δ,t,j)(X,Y);
a_δ=17m+q−δ, c_δ=8m+δ.
```
Every coefficient P has lower support u+v≤q and upper support (a_δ,c_δ)−T_q. In particular no argument below requires weakening its original imposed vanishing at (1,1).

Put `tau=1/W, rho=(1−Y)W, U=1−X`. The exact chart identities now become
```
Y=1−rho*tau,
A=(X−Y)/[(1+tau)(U+rho)],
B=U/(U+rho).
```
The true collision has tau of order one, while X and rho have order zero and algebraically independent leading values. To see independence, the full brackets give
```
X0=(v0−v3)/(v1−v3),
rho0=(X0−1)(t2−t5)(z−t4)/[(z−t2)(t4−t5)].
```
The first fraction can be varied in the coalescing directions; with X0 fixed and distinct z,t2,t5, variation of t4 changes the second by a nonconstant fractional-linear function. These formulas follow by `1−Y_*=[01][25]/([15][02])` and the literal W ratio. Thus every nonzero coefficient in Q[X,rho] has a generically nonzero first value on the exceptional collision face. A nonzero polynomial in tau with coefficients in Q[X,rho] has actual collision order given by its first nonzero tau coefficient. In particular (1+tau) and (U+rho) are units there. No specialization can erase a higher supported rank because this is the generic divisor valuation of the complete bracket polynomial, not its top t0 coefficient.

Multiply R by `tau^m (1+tau)^s (U+rho)^(2s)`. Each term of the resulting polynomial before its P factor is
```
tau^(m−δ) (X−Y)^t U^j (1+tau)^(s−t)
  (U+rho)^(2s−t−j).
```
Apart from tau^(m−δ) this has X degree at most 2s and tau degree at most s, with coefficients polynomial in X,rho. Consequently the **lower** P contributions have X degree at most q+2s, whereas the **upper** contributions have no X power below 16m. They cannot cancel each other's leading tau coefficients. The lower part has total tau degree at most `2m+s+q`. In the upper part take out the common unit `Y^(7m−q)=(1−rho*tau)^(7m−q)`: its remaining Y powers are between 0 and 2m+q, giving tau degree at most `4m+s+q` for the remaining polynomial. This bound treats the whole shifted support, not a finite sample or one preferred summand.

Hence if the coupled image is nonzero, at least one of the separated lower and upper polynomials is nonzero, and the original full bracket polynomial has collision order at most
```
(21m−s) - m + (4m+s+q) = 24m+q < 28m .
```
All denominator factors used above are units except tau^m, whose order has been subtracted exactly. The conclusion holds for arbitrary coefficient cancellation **within** either part. Therefore the coupled image intersects the sum of the four outside soft spaces trivially. Composing its original image map with the quotient by those four spaces retains exactly its internal rank (and kernel); it does not prove the same for quotienting by all 23 outside cuts. No new state-energy or mass-gap implication follows.

## 3. Checks and limits

[Exact fixtures](verify-outside-four-cut-coalescence-separation.mjs) check 600 full rational bracket identities, 400 first collision expansions, 397 variations of the second leading coordinate, 31,212 separated supports and 2,985,618 residual parameter cap tests. The generic valuation and cut-weight proof, not these fixtures, give the characteristic-zero conclusion. Classical invariant bracket and weight ingredients are not new; compare [Howard–Millson–Snowden–Vakil](https://arxiv.org/abs/math/0505096). The proof does not assert scientific priority, change the frozen manuscript/readiness B, or treat the unrelated remaining outside cuts as independent. Next use a *compatible combined* family of collision filtrations or obtain a real mixed obstruction for the remaining outside span; separate pairwise quotients cannot just be added.

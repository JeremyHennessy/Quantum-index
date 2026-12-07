# Full polynomial lifting and exact overlap of all fixed-t residual layers

December 7 UTC · Track B, additive. Extends the [two-layer top coefficient result](TWO-LAYER-SUPPORTED-OVERLAP-2026-12-07.md) to arbitrary j layers and establishes that **top projection is injective on the image of the entire shifted coupled family**, even when t also varies. This distinction matters: cancelling leading coefficients in this family cannot leave a lower t0 polynomial. The full 25-cut rank and originality remain open.

## 1. The full bracket chart, before taking its top coefficient

Use the literal bracket coordinates [ij]=t_i−t_j from the [two-tail graph construction](COUPLED-QUARTETS-POSITIVE-VOLUME-2026-12-07.md) and its [actual δ shifts](SHIFTED-COUPLED-FAMILY-SEPARATION-2026-12-07.md). Factor the common nonzero graph product at t=j=δ=u=v=0; near t0 infinity it has leading degree exactly n. For the full, untruncated product the two exponent variables are
```
X_*=[12][03]/([13][02]),  Y_*=[12][05]/([15][02]).
```
The prefactors W^δ A^t B^j are exactly the same rational functions of t1,…,t5 as for the [top-coefficient chart](COUPLED-FAMILY-RATIONAL-OVERLAP-2026-12-07.md), since none of these residual exchanges involves vertex 0. At t0 infinity the variables tend respectively to X=[12]/[13] and Y=[12]/[15], and W is unchanged.

The key exact identity, not a leading comparison, follows by subtracting one and using bracket exchange:
```
1−X_* = λ(1−X),    1−Y_* = λ(1−Y),    λ=[01]/[02].
```
In particular C=(1−Y)/(1−X) and D=(X−Y)/(1−X) are both unchanged when X,Y are replaced by X_*,Y_*. Therefore
```
B=(1+C W)^−1,      A=D W/[(1+W)(1+CW)]
```
are literally the same functions in the **full** coordinate chart. The triples (X,Y,W) and (X_*,Y_*,W) are each algebraically independent: the first was proved by freely varying t1,…,t5; a hypothetical polynomial relation for the second would persist under specialization at t0 infinity, contradicting the first. A sum over arbitrary shifts and residual layers with the real supported coefficients is thus zero in the full bracket polynomial ring if and only if its top t0^n coefficient is zero. In both cases, after division by the corresponding nonzero common factor, it is the same rational identity in three independent indeterminates. This holds even before imposing the vanishing-order constraints. It closes the lower-coefficient lifting question for this whole graph family, not for a relation with a different outside span.

## 2. Complete rank for a fixed t, all j layers, all consecutive shifts

Divide out the common A^t and first W power. Take k=0,…,d and j=0,…,J, and use the exact shifted pair of exponent triangles S_k with the order ≥L=q+s+1 coefficient spaces V_k from the two-layer result. Put U=1−X, V=1−Y (the letter V here is a scalar, not V_k), D_W=U+VW, and B=U/D_W. The linear map is `Σ W^k B^j P_(k,j)`, with P_(k,j)∈V_k. Write h=(q−s+1)(q−s+2)/2 and h'=(q−s)(q−s+1)/2. Its **full polynomial rank** is
```
(J+1)(d+1)h − J d h'.
```

For a zero relation and J≥1, clear D_W^J. In the term with j=0 the W degree can reach d+J while all other j are lower. The coefficient at d+J is V^J P_(d,0), hence P_(d,0)=0. Reducing the cleared relation modulo U instead gives `V^J W^J Σ W^k P_(k,0)|_(X=1)=0`; polynomial coefficients in W yield P_(k,0)=U Q_k. The row interval argument of the two-layer proof shows that the support of Q_k shrinks to the two opposing q−1 triangles, reflected at (a−k−1,c+k), and its order of vanishing is ≥L−1. Conversely all such Q_k give UQ_k∈V_k and VQ_k∈V_(k+1). Subtract the elementary relation with coefficient slots (k,0),(k,1),(k+1,1)
```
W^k UQ_k − W^k B UQ_k − W^(k+1) B VQ_k = 0 .
```
This removes the entire j=0 layer without leaving the exact allowed support or Taylor order. Divide the remaining expression by the nonzero B and repeat. The base J=0 has no relations because W is transcendental over Q(X,Y). At every reduction the d choices of Q_k are recovered uniquely from the lowest surviving layer, each from a space of dimension h' by the exact opposing-triangle filtration. This proves both completeness and independence of the parameterized elementary relations. It includes d=0, J=0 and h'=0 without exceptions.

## What remains

The full lifting statement already covers t varying simultaneously. The explicit exact **count** does not: varying t introduces the independent denominator 1+W, and quotienting by all direct-cut graph spaces cannot be achieved by subtracting this internal kernel dimension. Next decisive step is the joint two-pole support-constrained kernel (or one honest overlap with an outside direct-cut space). Do not add this rank to earlier lower certificates unless independence modulo those spans is proved. The algebra uses classical bracket relations, division and the proved triangle filtration, not a priority claim; the manuscript freeze and readiness B are unchanged.

[Independent fixture](verify-all-j-layers-exact-full-lift.mjs) checked 224 raw image/jet rank systems with 32,400 columns and 4,792 exact full-chart identities. The characteristic-zero proof, not modular sampling, gives the lifting and all-grade rank.

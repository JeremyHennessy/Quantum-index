# A simultaneous two-cluster degeneration separates seven actual outside cuts

December 8 UTC · Track B additive · exact branch basis `2e4888b091c3c5d9caa67b8166a043e56ccf5afd`. The [earlier four-cut quotient](OUTSIDE-FOUR-CUT-COALESCENCE-SEPARATION-2026-12-08.md) paid a single three-carrier cluster. Here the **same full shifted two-tail coupled family**, with both residual indices allowed to vary and arbitrary internal cancellations, is independent modulo a single sum of **six pairs and one triple**. This is a joint quotient using two compatible clusters, not addition of separate independence results. It does not control all outside cuts or assert novelty.

## 1. Choose two disjoint low-internal-weight clusters

Use the original full graph coordinates and the actual allowed support of the [full lift](ALL-J-LAYERS-EXACT-FULL-LIFT-2026-12-07.md) and [shifted construction](SHIFTED-COUPLED-FAMILY-SEPARATION-2026-12-07.md). Write m=20q, h=q/10, n=32m, K=8m with positive q divisible by ten. The residual indices t,j range from 0 to h, and shift δ from −m to m. This h is the earlier slack s, not a spectral parameter. Formation of the coupled vectors may require the previous jets; the upper valuation below even holds without their vanishing constraints.

Cluster I={0,1,4} about z and II={2,3,5} about w≠z, at the **same** rate ε. Use t_i=z+εv_i for I and t_i=w+εv_i for II. All six pair cuts contained in these parts, and the one triple cut represented by I or II, are outside the two construction reserves {0,2},{1,2}. They vanish to order at least 28m simultaneously: exactly the [individual soft cut weight bound](OUTSIDE-FOUR-CUT-COALESCENCE-SEPARATION-2026-12-08.md#1-setup-and-external-vanishing-lemma) applies with each cut's own common translation. The two clusters have independent direction variables and distinct centers, so substitution on the other carriers cannot reduce that order. For the triple the lower bound is 44m; a triple and its complement describe the same cut. The entire sum of these **seven** spaces is thus contained in order ≥28m.

Factor the literal base graph at zero shift and residual indices u=v=t=j=0. The internal edges in the first cluster are 01,04,14, of total exponent 4m−q+h. In the second cluster only 35 has nonzero base exponent, also 4m−q+h. Hence the actual base product has order 8m−2q+2h.

## 2. The common chart now degenerates at three independent double zeros

Retain the full (not leading truncated) X=X_*, Y=Y_*, W. Set U=1−X,V=1−Y,L=1+W. The literal bracket identities are
```
U=[01][23]/([13][02]),    V=[01][25]/([15][02]),
L=[14][35]/([45][13]).
```
All denominators have leading coefficient (z−w)^2. Write a=v0−v1, b=v2−v3, c=v2−v5, d=v1−v4. The first nonzero coefficients at order two are ab, ac, d(c−b), divided by (z−w)^2. They are algebraically independent: with a≠0 fixed, b and c can be varied independently, then d freely where c≠b. Thus **every** nonzero polynomial in U,V,L has actual order twice its first nonzero ordinary total degree there. In particular U+VW has order two (leading U−V); W is a unit with leading value −1.

The actual full ratio after dividing the graph base, not an auxiliary polynomial with unequal vertex degrees, is
```
R = Σ_(δ,t,j) W^δ A^t B^j P_(δ,t,j)(X,Y),
A=(X−Y)W/[L(U+VW)],     B=U/(U+VW).
```
Clear it by N=W^m L^h (U+VW)^(2h) R. This is a polynomial, whose constituent prefactors before P are
```
W^(m+δ+t) L^(h−t) (U+VW)^(2h−t−j) (X−Y)^t U^j .
```
Their W degrees are at most 2m+3h; their total XY degrees are at most 2h. The clearing multiplier has collision order exactly 6h.

## 3. A degree-independent cap on cancellation near (X,Y,W)=(1,1,−1)

For nonzero N choose the earliest nonzero coefficient in W+1. Its order index is at most 2m+3h. That coefficient is a nonzero XY polynomial with the following support constraints, which survive taking an arbitrary Taylor coefficient in W:
- The base lower tail has u+v∈[0,q]; the upper reflected tail has u+v∈[25m,25m+q] for **every** δ, since a_δ+c_δ=25m+q. Multiplying by the prefactors enlarges each right endpoint only by 2h.
- At a fixed total ℓ=u+v within the lower band, u lies in [0,q+2h]. Within the upper band it lies in [16m,18m+q+2h] (the lower bound uses a_min−q=16m). The two total bands do not overlap.

In formal coordinates X=exp(x+y),Y=exp(y), a monomial becomes exp(ux+ℓ y). For a polynomial with D distinct ℓ values and at most E different u values for each ℓ, vanishing of all derivatives with y-order <D and x-order <E first gives zero separately at each ℓ by Vandermonde and then zero for each u by a second Vandermonde. Thus a nonzero coefficient at the chosen W Taylor index has some nonzero derivative of total XY order at most D+E−2. The log coordinate change has invertible linear part, so this is also a cap on its ordinary U,V vanishing order. Here
```
D ≤ 2(q+2h+1),     E ≤ 2m+q+2h+1,
ord_(U,V,L)(N) ≤ (2m+3h)+(D+E−2) ≤ 4m+3q+9h+1.
```
No nonsingularity of the internal coefficient representation is assumed. If N≠0, so is R, and the generic independent leading chart bounds the true **full** coupled polynomial's collision order by
```
(8m−2q+2h) + 2(4m+3q+9h+1) − 6h
   = 16m+4q+14h+2 < 28m.
```
Therefore the full coupled image intersects the sum of these seven actual cut spaces trivially. Its quotient by that sum preserves **all** its internal rank and kernel, not only one opening per shift. Do not combine this result with the earlier four-cut modulus to claim independence modulo their union: that union was not controlled by this degeneration. No extraction of an additional numerical rank decrement is needed for this result, and the full 25-cut rank remains open.

## Verification and scope

Exact compact-bracket fixtures check 1,440 leading polynomial identities, 1,920 denominator/extra-unit facts, 489,744 admissible support/cap corners, 36 equal-degree identities, and the six representative numerical margins. The characteristic-zero generic-divisor and Vandermonde argument, not fixed fixtures, proves the evaluated rank-preserving statement. Classical ordered-point invariant groundwork: [Howard, Millson, Snowden and Vakil](https://arxiv.org/abs/math/0505096). Separate internal referee pending; scientific priority remains unresolved and frozen manuscript/readiness B unchanged. This is dimensions of cut subspaces, not a physical transfer-gap statement. Next: extend one truly compatible simultaneous quotient, or examine an actual intersection with a remaining crossing cut rather than adding independent moduli.

# One simultaneous quotient separates four previously crossing soft cuts

December 8 UTC · Track B additive. The [first two-cluster quotient](TWO-CLUSTER-SEVEN-CUT-DIRECTNESS-2026-12-08.md) separates the whole shifted coupled image from six pairs and one triple at the split 014|235. Change the split to **015|234** and preserve the full support and all internal cancellations. This proves separation from a different single sum of seven spaces, including **05,15,24,34**, which all crossed the previous split. The proof uses the quantitative dependence of the exponent on the shift before taking degrees. It does not take a union of the old and new quotients.

## Actual representation and cut vanishing

As before q is a positive multiple of ten, m=20q, h=q/10, n=32m and the inclusive highest-weight cutoff is K=8m. Use the [full bracket lift](ALL-J-LAYERS-EXACT-FULL-LIFT-2026-12-07.md) of the actual six equal carriers, with residual indices 0≤t,j≤h and shift −m≤δ≤m. The six carrier degrees are identical n; no smaller cut carrier or top coefficient is substituted. Let [ij]=t_i−t_j in affine coordinates. The terms in each coefficient polynomial P_(δ,t,j)(X,Y) come from the lower triangle u,v≥0, u+v≤q and the upper triangle
```
u=17m+q−δ−alpha,   v=8m+δ−gamma,   alpha,gamma≥0, alpha+gamma≤q.
```
The actual family has the earlier jet conditions, which we do not need to strengthen; the following upper cap even holds without them.

Coalesce I={0,1,5} about z and II={2,3,4} about w≠z at the same rate ε, using independent directional coordinates v_i. Every vector in a soft cut entirely contained in one cluster vanishes to order ≥(kn−K)/2 on this path, for k carriers in that cut. In the symmetric-power realization, translate the k binary variables by their common center; their diagonal weights at degree d in the translated affine variables are kn−2d. No weight greater than K occurs in the soft representation. Hence the six internal pair spaces 01,05,15,23,24,34 have simultaneous order ≥28m, and the triple 015 (or, equivalently, 234) has order ≥44m. Summing them retains order ≥28m. Both construction pair reserves 02 and 12 cross this new split and are **not** included. The literal base graph (δ=t=j=u=v=0) has internal exponent 12m−q−h in each cluster: I uses 01 and 15, II uses 24 and 34. Its total order is exactly 24m−2q−2h generically.

## Regular residues of the degeneration

Retain exact X=X_*, Y=Y_*, W. Write U=1−X, V=1−Y, L=1+W and D=U+VW. The bracket identities give
```
W=[34][15]/([45][13]),    U=[01][23]/([13][02]),
zeta=U/W=[01][23][45]/([02][34][15]),
X=1−zeta W,      D=W(zeta+V).
```
Here W has order two, while L and zeta+V are units. To check that cancellation in the remaining variables cannot change the first nonzero W coefficient, set a=v0−v1, c=v1−v5, b=v2−v3, d=v3−v4. The residues are
```
Y_0=1+a/c,     zeta_0=−ab/(dc),     lead(W)=−dc/(z−w)^2.
```
The two residues are algebraically independent: fix c=d=1, vary a, and for a≠0 vary b. Thus any nonzero polynomial Q(W) with coefficients in characteristic-zero polynomials in Y,zeta has actual collision order twice its first nonzero W coefficient index. The same argument establishes the generic nonvanishing of the unit factors. These are identities in the six polynomial-carrier coordinates, not an extrapolation from finite-rank fixtures.

## Bound every combination at once, preserving the coupled support

Divide out the literal base graph. The full ratio and its exact translated factors are
```
R = Σ W^δ A^t B^j P_(δ,t,j)(X,Y),
A=(X−Y)W/(L D)=(X−Y)/(L(zeta+V)),
B=U/D=zeta/(zeta+V).
```
Clear by setting N=W^m L^h (zeta+V)^(2h) R. Its summands become
```
W^(m+δ) (X−Y)^t zeta^j L^(h−t) (zeta+V)^(2h−t−j) P_(δ,t,j)(X,Y),
```
with X=1−zeta W. In a summand the factors apart from W^(m+δ) and P have W degree ≤h and Y degree ≤2h. The lower-tail part N_low has Y powers in [0,q+2h] and W degree ≤2m+q+h.

For the upper-tail part, every u≥16m, so take out the common factor X^(16m). This is a unit independent of Y. In the reduced upper part the smallest Y power is at least 7m−q, so it cannot cancel any low-tail coefficient, including the first nonzero coefficient in W. The decisive bound is **not** the sum of uncoupled maxima of δ and u. After removal of X^(16m), the contribution of any upper monomial has W degree bounded by
```
(m+δ) + (u−16m) + h = 2m+q+h−alpha ≤ 2m+q+h .
```
Thus each of the nonzero pieces (lower and reduced upper) has first W coefficient index ≤2m+q+h. The disjoint Y bands ensure the same cap on the sum even when one piece or many earlier coefficients cancel. The factor removed from the upper piece is a unit, the other denominator factors have order 0, and the clearing W^m has order 2m. Consequently **each nonzero full graph combination** in the image has order at most
```
(24m−2q−2h) − 2m + 2(2m+q+h) = 26m < 28m .
```
This proves the asserted directness modulo one sum of seven cuts, with a gap of 2m in the proved valuation cap. It does not assume faithfulness of the internal coefficients: the assertion is on the actual image, allowing all internal polynomial identities.

## Exact limits on the conclusion

Four of the previously paid pairs (04,14,25,35) now cross the two clusters. For each one choose a perfect matching of the new bipartition containing that edge. The product of its three bracket powers n has the right grade, a singlet on that pair, and order **zero** at this degeneration. The new test cannot simply be applied to the sum with the old paid spaces. In particular, two separate injection statements do not imply injection modulo their sum. This gives a precise remaining algebraic problem: compare the retained W-leading residue space against the image of those crossing-pair matchings and their full soft multiples, or derive a new filtration that controls the union in one argument. No full 25-cut rank, frozen manuscript change, or originality claim follows, and this is a dimension result, not a physical-energy result.

The [independent exact fixture](verify-crossing-two-cluster-quotient.mjs) checked 2,000 bracket identities, 4,000 leading values/orders, 800 unit checks, 1,387,608 support/degree corners, 36 equal-grade identities, six cap margins, and 24 crossing singlet witnesses. The proof uses the generic residue argument and correlated symbolic degree bound, not finite-degree rank extrapolation. Classical bracket groundwork: [Howard, Millson, Snowden and Vakil](https://arxiv.org/abs/math/0505096). Separate internal referee pending; manuscript readiness B and physical obligations unchanged.

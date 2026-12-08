# Opposite nested pairs can be joined with the same four triple cuts

December 8 UTC · Track B additive. The preceding [nested collision](NESTED-FOUR-PLUS-TWO-COLLISION-2026-12-08.md) controlled the quotient by the four triple cuts inside 0145 together with pairs 05,14,23. That filtration left the crossing old pair 04 at order 64m; adding it by citing the [first split](TWO-CLUSTER-SEVEN-CUT-DIRECTNESS-2026-12-08.md) would not be sound. Here change the deep pairing to 04 and 15. A Laurent pole in a full-image coordinate now meets a coupled support exponent. Controlling its low/high tails in one polynomial proves directness modulo the **single sum** of 04, 15, 23 and 014, 015, 045, 145. In particular 04 and 15, from different old splits, are paid simultaneously with the four triples. Neither an estimate for the full union nor a new all-cut rank is claimed.

## Collisions and cut floor

Use the actual full shifted bracket image of the [full lift](ALL-J-LAYERS-EXACT-FULL-LIFT-2026-12-07.md), with q a positive multiple of ten, m=20q, h=q/10, n=32m and inclusive K=8m. Write [ij]=x_i−x_j. Set
```
x_i=z+ε² a+ε³ a_i    (i=0,4),
x_i=z+ε² b+ε³ b_i    (i=1,5),
x_i=w+ε² c_i          (i=2,3),
```
with distinct generic z,w and a,b, all differences in the remaining parameters variable. By the diagonal weight proof in the earlier nested collision, the soft factors for pairs 04 and 15 vanish to order ≥3(2n−K)/2=84m, and those for each triple contained in 0145 to order ≥2(3n−K)/2=88m. For 23, invariance matches the same diagonal irrep label across both clusters and its being ≤K gives a combined order ≥2[(2n−K)/2+(4n−K)/2]=176m. Separate, possibly ε-dependent cluster translations preserve the relevant isotypes. Complementary triples are counted once. Thus every sum of these seven spaces has order ≥84m.

## Residues with the pole retained

Use the exact chart X=X_*, Y=Y_*, W as before. Put U=1−X, ρ=(1−Y)W, E=ρ−X, L=1+W. Then D=U+ρ=1+E and
```
U=[01][23]/([13][02]),       W=[34][15]/([45][13]),
ρ=[01][25][34]/([02][45][13]),
E=([01][25][34]−[12][03][45])/([02][45][13]),
Y=(W−X−E)/W .
```
The orders of (U,W,E) are (4,1,1). For algebraic independence of the leading coefficients: U has nonzero linear coefficient in c_2−c_3, W has nonzero linear coefficient in b_1−b_5, independent of a_0−a_4 at leading order. When x_5=x_1, E simplifies exactly to [12][04]/([02][41]), so its linear dependence on a_0−a_4 at leading order is nonzero. The first-order coefficient of E after dividing clustered brackets by ε² depends linearly on the subleading perturbations in those brackets, and does not use the independently varying c_2−c_3 at order one. These three linear coordinates are independent. The actual order of a nonzero polynomial in U,W,E is thus its least weighted degree, with weights (4,1,1); potential ties cannot cancel unless the corresponding polynomial coefficient vanishes. X and W−X−E are units (limits 1 and −1). So are L and D. The exact base bracket product has order 72m+h: the first cluster contributes 64m from the order-two total, plus the additional 8m and h on pair 15 and pair 04 respectively.

## Genuine simultaneous cap, not a sum of separate valuations

After dividing by the base, the image is R=Σ W^δ A^t B^j P_(δ,t,j)(X,Y), where A=(X−Y)W/(LD), B=U/D, |δ|≤m, 0≤t,j≤h and P has its original two opposing supported triangles. Multiply R by W^(8m)L^hD^(2h). For any supported monomial the result is
```
W^(8m+δ−v) (W−X−E)^v X^u (XW−W+X+E)^t U^j
 × L^(h−t) D^(2h−t−j).
```
For the upper tail u=17m+q−δ−α, v=8m+δ−γ with α,γ≥0 and α+γ≤q. In particular 8m+δ−v=γ≥0. On the lower tail u,v≥0 and u+v≤q, so its **W-adic** floor is ≥7m−q. No specialization of a leading term or hypothesized absence of internal cancellations is involved.

Write N=N_low + X^(16m)(W−X−E)^(7m−q) N_up, where in the upper polynomial both common factors are removed. The lower part has weighted degree ≤9m+4q+9h. For the reduced upper part the residual exponent budgets support
```
deg_W N_up ≤2m+q+h <7m−q,
weighted deg_(U,W,E) N_up ≤8m+8q+9h .
```
For the first bound D is independent of W, and (XW−W+X+E)^t contributes at most t; the other W factors total at most m+δ+q+h. For the second, X and W−X−E have weighted degrees 4, and XW−W+X+E has degree 5. The upper weighted bound before t,j≤h is 8m+8q+3h+3t+3j−4α−3γ; here the shifted u,v balance cancels δ exactly. For the lower, the corresponding sum before replacing u+v and δ is 8m+δ+4u+3v+3h+3t+3j.

If N_up≠0, take its first nonzero coefficient in W. Its W index is below the entire lower floor, so the first coefficient of full N is that same coefficient times X^(16m)(−X−E)^(7m−q) at W=0. These factors are units also in U,E, hence preserve the weighted order of that coefficient. The existence of that term bounds the total least weighted degree of N by the upper weighted cap (even if other monomials cancel). If N_up=0, use the lower cap directly. With the base order added and the W^(8m) clearing order removed, every nonzero image vector has order at most
```
64m+h + max(9m+4q+9h,8m+8q+9h) = 73m+4q+10h <84m .
```
Thus the actual full image is injective under the quotient by the seven-space sum, with all internal ranks and relations preserved. A termwise balance in a regular chart would not control this pole: it is the separated W-adic layer *after* the common upper units are factored that prevents cancellation with the lower tail.

## Check and limit

The other deep matching 05,14 cannot be appended to this argument: [05]^n[12]^n[34]^n is an exact 05-pair singlet of order 64m here, and [14]^n[02]^n[35]^n gives the corresponding 14 witness. These omitted spaces are not paid for by the 84m floor. The earlier nested quotient independently pays those two, but no claim about quotienting by the union follows. The actual remaining question is the mixed span across the two deep matchings after their common seven-space evidence, not a lack of an isolated test on each pair. Classical bracket/invariant degeneration background: [Howard–Millson–Snowden–Vakil](https://arxiv.org/abs/math/0505096). No new originality or physical-energy conclusion is asserted.

[Exact fixture](verify-alternate-nested-pair-quotient.mjs): 5,184 residue-order identities, 3,456 independent-direction checks, 25,920 bracket orders and 1,752,000 exact support-degree assertions. The valuation proof, not rank extrapolation, establishes the all-grade progression. Separate internal referee pending; the frozen manuscript and readiness B remain unchanged.

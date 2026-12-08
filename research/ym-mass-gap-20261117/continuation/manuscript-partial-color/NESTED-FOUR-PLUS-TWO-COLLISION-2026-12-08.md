# One nested collision jointly pays four triple cuts and three pair cuts

December 8 UTC · Track B additive. Use the entire actual shifted two-tail bracket image, not the chosen independent leading openings. The two prior single-scale quotients [014|235](TWO-CLUSTER-SEVEN-CUT-DIRECTNESS-2026-12-08.md) and [015|234](CROSSING-TWO-CLUSTER-QUOTIENT-2026-12-08.md) cannot be added. A new **nested** collision proves directness modulo the **one sum** of the four triple ranges 014, 015, 045, 145 and the three pair ranges 05, 14, 23. This pays both previously tested triples together, with two new ones, and joins pair channels that crossed different old splits. It does not pay the full union or all 25 ranges.

## Parameters and cut orders

Use the actual full bracket image in [the full lift](ALL-J-LAYERS-EXACT-FULL-LIFT-2026-12-07.md) and its [shifted support](SHIFTED-COUPLED-FAMILY-SEPARATION-2026-12-07.md), in characteristic zero. Put q a positive multiple of ten, m=20q, h=q/10, n=32m, inclusive K=8m, residual indices 0≤t,j≤h and −m≤δ≤m. In affine spinors let [ij]=x_i−x_j. Set
```
x_i=z+ε²a+ε³a_i    for i∈{0,5},
x_i=z+ε²b+ε³b_i    for i∈{1,4},
x_i=w+ε²c_i        for i∈{2,3}.
```
Take distinct generic cluster centers z,w and a,b. The first four carriers form one cluster I={0,1,4,5}, and J={2,3} the other. Each of the four specified triples is contained in I; their complements are not counted again.

For a soft k-carrier row with diagonal highest weight ≤K, after a common translation the total degree in the k translated coordinates is ≥(kn−K)/2. Indeed the diagonal weight at total degree d is kn−2d; independent translating of just those carriers preserves their diagonal isotype. Therefore the two nested soft pairs 05,14 have order ≥3(2n−K)/2=84m (the translation centers may depend polynomially on ε). Every listed soft triple has order ≥2(3n−K)/2=88m. For the soft pair 23 use *both* clusters: global invariance pairs isomorphic SU(2) irreducibles across J|I, so both factors have weight ≤K. The independent translations by z and w preserve these two restrictions. The combined order is ≥2[(2n−K)/2+(4n−K)/2]=176m. This argument applies to arbitrary cut vectors, not just bracket-monomial generators. Their entire seven-space sum has order ≥84m.

## Full-image cap even after arbitrary coefficient cancellations

Using X=X_*, Y=Y_*, W as in the full lift, set U=1−X, L=1+W and D=U+(1−Y)W. Exact bracket identities give
```
U=[01][23]/([13][02]),    Y=[12][05]/([15][02]),
L=[14][35]/([45][13]),    W=[34][15]/([45][13]).
```
The orders of (U,Y,L) are (4,1,1). The leading coefficients are respectively
```
(a−b)(c_2−c_3)/(z−w)^2,    (a_0−a_5)/(b−a),    −(b_1−b_4)/(b−a).
```
They are algebraically independent: hold z,w,a,b fixed and vary the three numerators independently. In particular any nonzero polynomial in U,Y,L has actual order equal to its *least weighted total degree*, including cancellation at ties. W and D tend to −1; X tends to 1. For the unshifted base graph at t=j=u=v=0 the internal weights of I sum to 32m (edges 01,04,14,15,45); J contributes nothing. Edge 14 contributes one extra order per factor in the nested scale, giving base order 64m+h.

After dividing by that exact base graph, write the full ratio as R=Σ W^δ A^t B^j P_(δ,t,j)(X,Y), where A=(X−Y)W/(LD), B=U/D. Clear using N=W^m L^h D^(2h) R (order correction h), with each algebraic prefactor now
```
W^(m+δ+t) L^(h−t) D^(2h−t−j) (X−Y)^t U^j .
```
Viewed as a polynomial in U,Y,L its three separate degree caps are 2h, 2h, 2m+3h: expand W=L−1, X=1−U, and count the degree of D separately in each variable. The *lower* tail has u,v≥0, u+v≤q. Its product with the prefactor has Y degree ≤q+2h and, by separate degree envelopes, maximum weighted degree ≤2m+5q+13h. For the *upper* tail u=17m+q−δ−α, v=8m+δ−γ, with α,γ≥0, α+γ≤q; u≥16m and v≥7m−q. For the entire upper polynomial factor out common X^(16m) Y^(7m−q). The X power is a unit independent of Y, and the Y power contributes exactly 7m−q to the order. The reduced U and Y degrees are each ≤2m+q+2h, and the L degree bound is unchanged. Thus if that upper polynomial is nonzero, its order is ≤19m+4q+13h. Its Y powers are still ≥7m−q in the unreduced polynomial, so its leading terms cannot cancel those of the lower polynomial, whose Y degree is ≤q+2h. The independence of the three leading chart coefficients proves this even at equal weighted orders. This estimates the full image after all internal linear relations, not the order of a single input coefficient.

A nonzero original vector consequently has actual order ≤64m+19m+4q+13h = 83m+4q+13h = (16653/200)m <84m after adding the base and removing the clearing multiplier. It cannot equal any nonzero vector in the seven-cut sum. The quotient preserves the rank and kernel of the specified full image exactly, without any generic nonintersection assumption between those seven soft ranges themselves.

## Falsification and scope

The other old pair spaces are not paid by this degree argument. For example 04 is internal to I at speed only ε²; the graph [04]^n[13]^n[25]^n lies in that omitted pair's singlet range and has order **64m**, below the quotient's 84m floor. Thus the new claim cannot be extended to the full union by the same vanishing argument. This does not itself give a mixed-rank relation. The full outside rank, the next physical trace estimate and originality remain open. Classical invariant methods are credited in the [prior quotient](TWO-CLUSTER-SEVEN-CUT-DIRECTNESS-2026-12-08.md). A physical lower-energy conclusion does not follow from the dimensional result.

The [exact fixture](verify-nested-four-plus-two-collision.mjs) corroborates 3,000 leading-value/order checks, 2,000 bracket identities, 15,000 bracket orders, 1,000 independent residue triples, 4,359,663 support/cap cases and six base/cut margins. The symbolic weight and degree argument, not these finite fixtures, yields the all-grade claim in the stated progression. Separate internal referee review is pending. The frozen manuscript and readiness B are unchanged.

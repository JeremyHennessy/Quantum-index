# One two-diagonal quotient preserves the full image against eleven soft cuts

December 8, 2026 UTC · Track B additive, characteristic zero. The [nine-cut quotient](JOINT-NESTED-HIGH-PAIR-QUOTIENT-2026-12-08.md) keeps the **entire** actual two-tail shifted image. It does not treat its own common factor [45] as an additional soft range. Here we add both 01 and 45 simultaneously. The first is covered by the existing two lines. The second requires a two-variable Taylor truncation at the 23 and 45 diagonals, rather than counting a new direction from either projection separately. Result:
```
F ∩ (P_01 + P_04 + P_05 + P_14 + P_15 + P_45 + P_23
     + T_014 + T_015 + T_045 + T_145) = 0.
```
Each P or T denotes its actual range in the six-carrier invariant space, not a sum of operators. This is one quotient, not eleven independent pairwise comparisons.

## 1. Six-carrier representation and the two different losses

Use the [whole bracket image](ALL-J-LAYERS-EXACT-FULL-LIFT-2026-12-07.md) and [literal shifted graph](SHIFTED-COUPLED-FAMILY-SEPARATION-2026-12-07.md). Keep q a positive multiple of ten, m=20q, h=q/10, n=32m, the inclusive soft threshold K=8m, p=n−K/2=28m, I={0,1,4,5}, J={2,3}. Put
```
R0=2m+q+2h,     L0=19m+q−h,     s*=2n−2R0.
```
Let P_hi retain the actual pair-23 highest weights s≥s*. The pair Clebsch–Gordan filtration gives ker P_hi exactly the invariants divisible by [23]^(R0+1). The soft range P_45 consists exactly of invariants divisible by [45]^p. These criteria apply to arbitrary linear combinations: in two degree-n binary forms, the CG decomposition into V_(2n−2r) is the bracket-power filtration, obtained by factoring the invariant bracket and then taking the top diagonal label of the remaining two degree-(n−r) carriers. Taking spectator tensors and invariants preserves the filtration by semisimplicity. In particular the two cuts are disjoint coordinate pairs and the corresponding projections commute. The common divisor [45]^L0 of F is preserved by P_hi, which acts only on J.

Claim: no nonzero F-vector lies in ker P_hi + P_45. This demands more than separate caps on the orders of F along 23 and 45; a sum U^r f+V^k g can survive both individual tests yet vanish in the rectangle below.

## 2. A joint rectangle that detects the complete image

Write X,Y for the *full*, not specialized, ratios X_*,Y_* in the lifted graph. Let U=1−X and V=1/W. In the open local chart where the bracket denominators are nonzero after taking V instead of W,
```
U=[01][23]/([13][02]),   V=[45][13]/([34][15]).
```
These give independent local parameters transverse to the two pair diagonals. A direct verification uses the projective chart x_0=∞, x_1=0, x_2=1 with generic distinct other coordinates away from the designated diagonals. It gives
```
x_3=1/(1−U),    x_5=1/Y,
V=x_3(x_4−x_5)/(x_5(x_3−x_4)),
x_4=x_3 x_5(1+V)/(x_3+V x_5).
```
The last denominator is a unit at the joint divisor U=V=0. Y remains a free coordinate there. A generic affine-to-projective change and its homogeneous factors do not erase a nonzero invariant or change the two bracket orders at this generic locus.

In the exact graph quotient use D=U+(1−Y)W and L=1+W. The t,j factors are A=(X−Y)W/(LD) and B=U/D. In the new chart put D'=1−Y+UV. Thus A=(X−Y)V/[(1+V)D'], B=UV/D'. Clear each ratio to the fixed base graph using V^m(1+V)^h(D')^(2h). An individual image term becomes
```
V^(m−δ+t+j) (1+V)^(h−t) (D')^(2h−t−j)
                 (X−Y)^t U^j X^uY^v .
```
All exponents displayed are nonnegative. The V degree is ≤2m+3h; the non-tail U,Y degrees are each ≤2h. The constant graph had 45 exponent 20m+q−h and no 23 factor; all its other factors are units at the generic double diagonal. The cleared image N' is therefore the full F-vector divided by V^L0 and multiplied by a unit of the local ring (including (1+V)^h(D')^(2h)). This uses the actual shift δ on [45] and does not replace division by a leading approximation.

Split N' by its lower and upper tails. The lower has U,Y degrees ≤q+2h. The upper has the common factor X^(16m)Y^(7m−q); after removing that factor its U degree is at most R0. Both tails have V degree ≤2m+3h, and their original Y support intervals are disjoint even coefficient-by-coefficient in U,V. Reduce modulo
```
(U^(R0+1), V^(p−L0)).
```
Here 2m+3h < p−L0=9m−q+h. If the reduction is zero, the Y bands cannot cancel. The lower tail, with no omitted U,V exponents, is zero. For the upper tail X^(16m)=(1−U)^(16m) is an invertible truncated series and Y^(7m−q) is nonzero in the generic coefficient field. Removing these two factors leaves a polynomial supported entirely inside the same rectangle. It too must vanish. This proves injectivity of the rectangle on the actual image, including across arbitrary internal slot relations.

If F lies in ker P_hi+P_45, both summands in that decomposition are divisible by [45]^L0 (the [45]^p summand by definition and the other by subtraction). Dividing by that common factor puts their germs in the two summand ideals of the rectangle. Multiplication by the preceding local unit does not change membership in the ideal. The just-proved injectivity makes F zero. Equivalently P_hi followed by projection away from the soft 45 range is injective on F. This does **not** assert that the full high 23 projection preserves each 45 bracket order without an argument.

## 3. The additional 01 cut is free only after using the right lines

On each retained isotype s the four triples contained in I vanish: a soft triple couples to the fourth spin n only up to n+K=40m<s*. The soft pair 23 also vanishes. All six I-pair ranges project to the usual degree d=(4n−s)/2 ternary bracket model, and each is contained in ℓ_ij^p S_(d−p) with ℓ_ij=z_i−z_j. A projected F-vector retains ℓ_45^L0, as before. These unrestricted spaces are only used for separation, not as substitutes for the individual spin caps in an actual rank count.

The line through [ℓ_04],[ℓ_14] is the 014 triangle line; it contains [ℓ_01]. The line through [ℓ_05],[ℓ_15] is the 015 triangle line; it too contains [ℓ_01]. Both avoid [ℓ_45]. Thus the old annihilating product of the two line equations each to the r=d−p+1 power now vanishes to the required order at **five** selected dual points. In fact it vanishes to order 2r at the new point 01. At 45 it is a unit. Since L0≥2r (the same positive old margin), its multiples interpolate every (d−L0)-jet at 45 in degree d after dehomogenization. By the characteristic-zero differential pairing, ℓ_45^L0 S_(d−L0) is disjoint from the sum of those five enlarged pair spaces.

If an image vector lies in the full proposed eleven-range sum, subtract its projected 45-range component at each high s. Both that component and the image lie in ℓ_45^L0, so the difference lies in the fifth-jet-disjoint sum and is zero. Consequently P_hi of the image is in P_45. Section 2 closes the argument with the actual two-variable rectangle. Separating at an ambient jet at 45 alone would not have paid the range 45 itself.

## 4. Exact admitted upper-band rank for all six I pairs

The six dual points form the standard four-line arrangement: the four triangle lines meet pairwise at the six points, and each line contains three. For any chosen point, the two triangle lines avoiding it cover all the other five. At equal jet length r the product of those lines to r-th powers realizes every local (r−1)-jet at the chosen point once d≥3r−1. Sum the six independent interpolants. Conversely, restriction to any line containing three points would have to realize arbitrary restrictions of their length-r jets, requiring d+1≥3r, so this threshold is necessary for the *unrestricted* jet map. For the power problem this gives directness for d≤(3p−2)/2 (or zero cut ranges if d<p). Below that color band, unrestricted relations do not automatically survive the physical spin caps.

On the stated progression s≥44m+2 is exactly the band meeting this criterion, and the four triples and pair 23 vanish there. Each actual I pair has multiplicity Σ_(j=0)^k(1+j+min(j,δ)), where k=n−p=4m and δ=(2n−s)/2. This is the [actual capped four-spin count](JOINT-NESTED-HIGH-PAIR-QUOTIENT-2026-12-08.md#4-exact-overlap-information-for-the-two-matchings-above-the-triple-window), not the dimension of an enlarged power space. Sum the six contributions over δ=0,…,10m−1. Subtracting k(k+1)(k+2)/6 from (5k/2)(k+1)^2 and multiplying by six gives exactly
```
k(k+1)(14k+13).
```
There is no extra factor s+1: the J pair contains each type once and the invariant contracts its carrier. This proves the eleven-range projected rank in this upper band, not its rank in every band.

## Attribution, verification and remaining work

Inverse-system duality is classical: [Emsalem–Iarrobino as stated in Harbourne–Schenck–Seceleanu, Theorem 2.1.1, p. 2](https://arxiv.org/pdf/1008.2377#page=2). The incidence geometry is the ordinary codimension-two star configuration of four lines; [Geramita–Harbourne–Migliore, Definition 2.1 and Theorem 3.1](https://arxiv.org/pdf/1203.5685) analyze such ideals and their symbolic powers. Neither that geometry nor the elementary jet interpolation is asserted original. The specific added content here is the combined diagonal rectangle for the complete cut-commuting SU(2) lift, not priority for the underlying algebra. Priority and separate independent referee review remain open.

[Verification fixture](verify-eleven-cut-two-diagonal-quotient.mjs): 312 modular ranks with 10,950 explicit inserted rows, 1,716 exact affine inverse cases, 23,778 support-bound checks, 3,024 independent spin-count comparisons, 1,092 finite truncated unit divisions, and six dual-line incidence tests. These supplement the characteristic-zero proof; modular ranks do not replace it. The next test is a cut with one carrier in J and one in I, for which projection can change its bracket factor and may require tracking a transvectant or actual quotient intersection. The other fourteen cuts, full mixed rank, manuscript readiness B, frozen text, and the physical mass-gap programme remain unchanged.

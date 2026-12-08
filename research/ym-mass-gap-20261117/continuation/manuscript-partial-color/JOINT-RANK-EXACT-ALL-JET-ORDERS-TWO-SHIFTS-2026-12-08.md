# Exact two-shift rank at every Taylor vanishing order

December 8 UTC · Track B · additive. The [boundary-stripping theorem](JOINT-RANK-POSITIVE-JET-BOUNDARY-STRIPPING-2026-12-08.md) gave an upper on the interior correction. The [first-order proof](JOINT-RANK-EXACT-ONE-EXTRA-JET-ALL-GAPS-2026-12-08.md) attained it at s=1. This note proves **exact attainment for all Taylor orders**, including s greater than the gap. The construction is not an extrapolation of the low-order dual formulas: a short scalar interpolation gives actual upper-support compensators, and an exact polynomial divisibility argument makes all nominally negative powers disappear.

## Theorem and reduction

In the original supported two-consecutive-shift family with q≥1, 0≤s≤q, a≥q+2, c≥q+1, T≥0, J≥1 and the previous full bracket-lift admissibility hypotheses, put
```
m=a+c−2q−2,    d=q−m,
h=binom(q−s+2,2),     h′=binom(q−s+1,2).
```
Its exact rank over Q is
```
2(T+1)(J+1)h − J(2T+1)h′
− (T−m)₊ (J−2m−2)₊ (d−s)₊ .
```
The known support, boundary-stripping, and minimal-order results settle zero-width or zero-correction cases, and give the upper on the correction in all cases. We construct the full missing space when s≥1 and d>s. The s=0 lift is also recovered by the same construction with no added upper monomials.

Write E=a−1,F=c for the coordinate caps, A=E−q,B=F−q for their margins, and M=A+B=m+1. To avoid ambiguity call the outer relation variable A_par. With U=1−X,V=1−Y, D_par=α+γ=A_par(1+b)², λ=α/D_par, and L=λX+(1−λ)Y, write H=X−Y. The [exact gap recurrence and diagonal factor](JOINT-RANK-DIAGONAL-LIFT-OBSTRUCTION-2026-12-08.md) force, for W=X^A Y^B Q of degree q,
```
c_gap = b D_par^(M−1) H W (1+L+…+L^(M−1)),
k_gap = b D_par^M W (1+L+…+L^M).
```
Here k is the syzygy in v₀=γ c_B+U k, v₁=α c_B−V k. The fixed c gap is degree q+1 through q+M; k has degree q through q+M. Away from these gaps, c may use the low triangle T_q, k may use T_(q−1), and both may use the upper cap (E,F)−T_(q−1), i.e. degrees at least q+M+1 within the coordinate caps. They need respective Taylor orders q+s+1 and q+s at (1,1). With precisely these orders, caps and gap equations, the displayed split has the two actual supports and both pieces vanish to order q+s+1. This is the same exact split as in the earlier s=1 argument; it does not assume membership simply from gaps of the sum.

We construct such lifts for every W in the image
```
W = (∂_X+∂_Y)^s Z,
Z homogeneous of degree q+s, divisible by X^(A+s) Y^(B+s).
```
In particular the coordinate exponent of Z is at most E−M and F−M, respectively; its derivatives can only lower those caps. The space of Z has dimension (q−M−s)+1=d−s. The derivative is injective there: in coordinates X,Y−X, a polynomial killed by the s-th derivative in X has degree less than s in X, and cannot be divisible by X^(A+s) unless zero. Differentiation retains the required factors X^A Y^B in W.

## Scalar interpolation with exact divisibility

The following construction holds for every integer M₀≥0, s≥1. Use (z)_j for falling and z^(overline j) for rising factorials. For each l=0,…,s−1 assign at z_l=M₀+s−l the polynomial in n
```
R_l(n) = −(z_l)_s ∏_(1≤j≤s, j≠l+1)(n+j).
```
Interpolate in the falling basis (z)_(s−1−r), r=0,…,s−1, at these s distinct nodes, writing the coefficients as B_r(n). This gives polynomials of degree at most s−1 in n. We claim
```
A_r(n)=B_r(n)/(n+M₀+2)^(overline r)
```
is polynomial of degree at most s−1−r. At n=−M₀−2−k with 0≤k<r, write z_*=s−1−k. If (n+s)_s is nonzero, the interpolation data are values of
```
(n+s)_s (z)_s/(z−z_*).
```
This is a polynomial of degree s−1 and divisible by (z)_(z_*), because z_* is one of the factorial's roots and all smaller integer roots remain. Hence its expansion has no falling-basis terms of degree less than z_* (evaluate successively at 0,1,…,z_*−1). It only uses indices r′≤k. If instead (n+s)_s=0, every sampled R_l vanishes except potentially the sample with l+1=−n, which also vanishes since z_l=z_*∈[0,s−1]. So B_r has all the distinct claimed roots in either case. This proves divisibility in Q[n] and the degree bound.

There is also an **extra vanishing** precisely where a high monomial would have a negative exponent. Put e_r=max(0,s−M₀−1−r). For n=−s,…,−s+e_r−1, the data R_l(n) all vanish: any omitted zero at l+1=−n has z_l=M₀+s+1+n≤s−1. None of these n are roots of (n+M₀+2)^(overline r), since they are at most −M₀−2−r. Thus A_r(n) vanishes there and is divisible by (n+s)_(e_r). Its expansion in the falling basis (n+s)_i therefore contains only i≥e_r (and i≤s−1−r), including when s>M₀+1. No division by L in the actual Laurent-free lift will be needed.

For n≥0 the interpolation equation is equivalently
```
Σ_r A_r(n) binom(n+M₀+1+r,n+l)
 = −(n+s)_s binom(n+M₀+1,n+l+1),      0≤l<s.       (1)
```
Indeed divide this equation by binom(n+M₀+s,n+l) and multiply by (n+M₀+s)_(s−1). The left becomes Σ_r B_r(n)(z_l)_(s−1−r), and the right is exactly R_l. Zero binomials where the derivative order exceeds the exponent agree with the zero falling factors. The identity extends polynomially in n: rewrite the left binomial with lower index M₀+1+r−l, and the right with lower index M₀−l (identically zero when that fixed lower index is negative). In particular when −s≤n<0 and n+l≥0, the expression is a genuine equality of the Taylor coefficients with those nonnegative derivative indices. Terms with negative proposed exponents are absent by the extra vanishing, and the right side is zero.

## Supported polynomial compensation

For any proposed Z, express it temporarily in the linear coordinates L,H:
```
Z = Σ_j z_j H^j L^(q+s−j).
```
Here ∂_X+∂_Y is exactly ∂/∂L with H held fixed. For n=q−j≥0 the coefficient of H^j in W G_(M₀)(L), where G_r(L)=1+⋯+L^r, is (z_j(n+s)_s sum_{i=0}^{M₀} L^{n+i}). At Taylor index n+l in L−1 its coefficient is z_j(n+s)_s binom(n+M₀+1,n+l+1), by telescoping the ordinary binomial differences. The low Taylor terms through total degree q−1 will be canceled separately. Thus (1) exactly cancels all remaining terms up to total degree q+s−1. If j>q the gap contribution is identically zero because the s-th derivative of the nonnegative exponent q+s−j<s vanishes. For those j, the second part of (1) makes the upper monomials cancel every requisite Taylor term, not just the terms on the older positive-n strip.

More explicitly write (A_r(n)=sum_i a_{ri}(n+s)_i) with (e_r≤i≤s−1−r). The actual upper compensation is the polynomial
```
High_(M₀,s)(Z)=
 Σ_(r=0)^(s−1) Σ_(i=e_r)^(s−1−r)
     a_ri L^(M₀+1+r−s+i) (∂_X+∂_Y)^i Z .
```
All displayed powers of L are **nonnegative and at most M₀**. Every summand has total degree q+M₀+1+r. Thus even if s is much larger than M₀, the construction does not force a larger coordinate cap, create a pole, or consume extra parameter powers. Let
```
K_(M₀,s)(Z)= W G_(M₀)(L) + High_(M₀,s)(Z)
             − its Taylor polynomial of total degree ≤q−1 at (1,1),
```
where the subtraction is the Taylor polynomial of the sum of the first two terms. This ordinary two-variable polynomial is supported on the low triangle, independently of the auxiliary choice of λ. The calculation proves its vanishing order is at least q+s, using all Taylor indices and both edges.

Now set
```
k = b D_par^M K_(M,s)(Z),
c_B = b D_par^(M−1) H K_(M−1,s)(Z).
```
The previous support identities are automatic. For k, powers of L cost at most M beyond Z (or W). For c, powers at most M−1 are multiplied by one H, again preserving the same caps. The c upper part starts at q+M+1, exactly as required, and its Taylor order gains one from H. Taylor compensation keeps the lower triangles and the cap. The same construction with s=0 simply omits High and still fits these supports and orders. The fact that every dependence on λ is of degree at most M, respectively M−1 for c before H, makes both expressions polynomials after restoring their D_par factors. Thus the c coefficients still have the required parameter caps and zero b endpoints: every term carries b, uses at most m additional A_par powers and 2m additional b powers before the residual Q, and consequently has b degree at most J−2. Neither the interpolation nor low Taylor subtraction adds parameter degrees. This yields one actual admissible relation for every coefficientwise primitive, not just a formal lift over a fraction field.

## Exact dimension and residual space

With the independent A_par,b cutoffs, we obtain (T−m)₊(J−2m−2)₊ copies of the d−s dimensional injective derivative space. The original gap quotient distinguishes the residual coefficients, and the existing upper gives equality, proving the stated rank for all orders.

The exact residual space has a second useful description. On the segment (X,Y)=(-t,1−t), the Z values vanish to order at least s at both endpoints. Integrating by parts s times shows that the first s moments
```
∫₀¹ t^j W(−t,1−t) dt = 0,   j=0,…,s−1,
```
hold. These are independent: restriction of the homogeneous residual Q is the whole polynomial space of degree ≤q−M, and the resulting weight t^A(1−t)^B is strictly positive on (0,1). The moment annihilator has dimension d−s, so this describes the exact primitive image, coefficientwise, including arbitrary mixtures in either parameter. No orthogonality of the original cut subspaces is being assumed.

[Exact verifier](verify-joint-rank-exact-all-jet-orders-two-shifts.mjs) independently constructs the interpolation using consecutive-node finite differences and checks 10,608 polynomial divisions, 3,861 negative-power cancellations, and 48,399 actual Taylor identities (including 10,608 with negative n). It constructs 88 supported splits over characteristic zero, including 32 at s>M, checking 56,259 coefficient slots and 53,098 Taylor coefficients. An independent direct-support finite-field calculation also gets the expected rank in 33 cap classes (19 with s>M), using 66 projected support systems and 2,088 raw residual columns without using the high-compensator formula. These fixtures support, but do not replace, the all-order algebraic proof. Separate mathematical referee review pending. The result closes the supported two-shift count, not the overlap with outside direct cuts, three or more jointly varying shifts, the complete mixed-cut rank, or scientific priority. The frozen manuscript and readiness B are unchanged; no physical-energy or mass-gap claim follows.

# Exact minimum number of positions needed by the supported gap relations

December 8 UTC · Track B · additive. The [exact three-position example](JOINT-RANK-GENUINE-THREE-POSITION-GAP-2026-12-08.md) is not exceptional. At the first parameter degree that permits a homogeneous gap, a graph restriction reduces support to coverage by integer intervals. This proves the exact generator arity for the whole supported consecutive family, and a higher-diagonal-jet obstruction for arbitrary prescribed subsets. It is not the rank modulo all outside direct cuts.

## 1. Statement and exact scope

Use all notation, admissibility hypotheses and actual full-bracket lift of [the consecutive-family theorem](JOINT-RANK-ALL-CONSECUTIVE-SHIFTS-ALL-JETS-AND-WIDTHS-2026-12-08.md). In particular `d>=1,m>=d,w=m-d+2>=2`, positions k=0,...,d, two parameter caps T,J, upper floor `g=q+d+w`, and Clebsch–Gordan chart margins `I=a-q-d,K=c-q,I+K=w`. Work in characteristic zero. A relation is a tuple of the literal p_k in the original supported domain with `I_clear=sum U^k(Vb)^(d-k)p_k=G C` and a primitive polynomial quotient C. “Supported on S” means all p_k outside S vanish.

Assume **T=w**, `q>=w+s` and `J>=d+2w`. The smallest r such that the entire relation space is spanned by relations each supported on at most r positions is exactly
```
r = 1 + ceil(d/(w+1)).
```
Equivalently, any genuine gap seed with a nonzero diagonal value after extracting its fixed H^d factor requires intervals `[k,k+w]`, k in its support, to cover every integer in `[0,d+w]`. If a specified subset covers the interval, it realizes **every** allowed seed. In the minimal spatial case `q=w+s`, every nonzero gap seed has nonzero diagonal value, so this is an if-and-only-if test for arbitrary subsets and all allowed J at the stated T. At `J=d+2w,q=w+s` the gap contribution is one-dimensional. Larger T has a different upper test below; no extrapolation of the exact minimal formula to wider A caps.

## 2. Necessary interval coverage from the exact graph

Write H=X-Y, `alpha=A(1+b)+b`, `B=A(1+b)-1`, `gamma=bB`, `D=alpha+gamma`, `H1=alpha X+gamma Y`, `G=D-H1`. The prior gap recurrence gives a seed P=H^d W with separately bounded A-degree <=T−w and b slots d,...,J−2w, and
```
G C_gap = D^w P - H1^w P.
```
The entire lower quotient has degree <=q+d−1, so its product by G does not touch the upper image. The entire higher quotient starts at g. Consequently on the **true graph** G=0 the upper image is exactly `-D^w H^d W`, regardless of the unknown upper quotient or any cancellations in it. For the specified upper parts of p_k let f_k(t) be their value on X=1+gamma t,Y=1−alpha t. Let `W=H^h W_0` where h is the exact diagonal multiplicity of the homogeneous W over Q(A,b), so `W_0(A,b,1,1)` is nonzero. Factoring H^h preserves each parameter cap and b-divisibility, since H is parameter-independent and monic in X. On the graph U=−bBt,Vb=b alpha t,H=D t. Divide by the common b^d t^d, and take coefficient t^h. This gives the required identity
```
sum_(k in S) (-B)^k alpha^(d-k) [t^h] f_k(t)
  = - D^(d+w+h) b^(-d) W_0(A,b,1,1).
```
There is no assumption on lower coefficients of the individual f_k. The cap of `[t^h] f_k(t)` in A is at most T+h, because each t-bearing factor has A-degree at most one.

Over the field Q(b) use the coordinate u=B/alpha. Then `alpha(1-u)=1+b`, `D/alpha=1+bu`, and `A=1/(1-u)-b/(1+b)`. For any nonnegative L the linear substitution `f(A) -> alpha^(-L) f(A(u))` identifies all A-polynomials of degree <=L with all u-polynomials of degree <=L over Q(b): in powers of A+b/(1+b) the output is a nonzero common scalar times successive powers of (1-u). Dividing the displayed graph identity by `alpha^(d+T+h)` therefore shows
```
(1+bu)^(d+w+h) K_0(u) in span {u^j : j in union_(k in S)[k,k+T+h]},
deg K_0<=T-w,      K_0 != 0 .
```
The factor b^(-d) only applies to the seed coefficient and is allowed over Q(b); any actual lift over Q[A,b] still has to satisfy separate original degree caps.

This also gives a quantitative upper test at **arbitrary T>=w** on the possible diagonal jet alone: write L_S for the number of exponents in that union. At u0=−1/b, the jet constraints of orders 0,...,d+w+h−1 on these monomials have rank `min(L_S,d+w+h)`. For any n distinct exponents and the first n rows, factor u0^j from each monomial column, u0^(-i) from derivative row i, and use the determinant of the degree-i monic falling factorial tests, a nonzero ordinary Vandermonde. Hence the space of candidate residual K_0 has dimension at most `(L_S-d-w-h)_+` over Q(b). This is an obstruction, not an automatic lifting theorem at higher T.

When T=w, K_0 is a nonzero constant in u. Every coefficient of `(1+bu)^(d+w+h)` is nonzero in the parameter field, so support must contain both endpoints and all consecutive sorted position spacings must be <=w+h+1. In particular h=0 requires complete coverage by the stated intervals. More generally if both endpoints are present but the largest spacing is Delta, every realized W has `H^(max(0,Delta-w-1))` as a factor. This conclusion is stable under sums with the specified lower support restriction, since vanishing of each prescribed diagonal jet is linear.

## 3. Exact arity and attainment

The previous seed classification gives `W=(partial_X+partial_Y)^s Z`, with `Z=X^(I+s)Y^(K+s) Z_res`, and Z_res homogeneous of degree `q-w-s`. In the minimal spatial case this is a monomial times a parameter scalar and its derivative on the diagonal is nonzero. In every admitted wider spatial case a monomial residual gives some nonzero diagonal value. More generally diagonal order is preserved as Z goes to W: derivative along the diagonal does not touch H, and the leading transverse coefficient of Z is a nonzero constant times a power in the diagonal coordinate of exponent at least s, because its H multiplicity is at most the residual degree. This also gives the support-gap dimension upper bound `(J-d-2w+1)_+ (q-w-s-max(0,Delta-w-1)+1)_+` at T=w when both endpoints are used. No sufficiency for the higher-vanishing exceptional seeds is claimed when the width-w intervals fail to cover.

To attain every seed, use the exact polynomial compensation and high-part polarization of the [all-consecutive theorem](JOINT-RANK-ALL-CONSECUTIVE-SHIFTS-ALL-JETS-AND-WIDTHS-2026-12-08.md#5-literal-general-lift-with-separate-taylor-jets). The polarized degree is n=d+w. A term whose lambda exponent is i can be assigned to a position k exactly when `d-k<=i<=n-k`, or equivalently `k<=n-i<=k+w`. Full interval coverage precisely allows choosing all its terms within S. Its unchanged proof verifies literal polynomial A,b caps, both triangle caps, every separate Taylor completion and the primitive gap quotient. No placement on just generic parameter points is substituted for those checks.

Thus choose S by stepping from 0 by w+1, including d as the last endpoint. This takes `1+ceil(d/(w+1))` positions. Every gap can then be lifted with this S; subtracting the lift makes the relation gap-free, and the previously proved neighboring pairs generate all gap-free relations. Conversely any smaller support violates coverage with h=0, so it cannot have a nonzero diagonal seed. Linear combinations of such relations still vanish on the diagonal while an admitted monomial seed does not. This proves the claimed **generator** arity, not merely the minimum for one favorite explicit lift. For d=4,w=2 it recovers three positions; for d=10,w=2 it gives five; with w fixed it can grow without bound in the admitted parameter family. If there is no gap (T<w, J<d+2w, or q<w+s), the old gap-free description still controls and this arity lower claim is not made.

## 4. Attribution, checks and next step

The primary [Bernal Guillén–Maclagan Theorem 1.1](https://arxiv.org/pdf/1712.08193#page=1) describes the full Cox ideal by 225 generators in five classes. It computes ideal equality in an unrestricted Cox polynomial ring, whereas the present arity is for unaltered bounded coefficient supports in a specific shifted family after the chart. Unrestricted ideal generation by itself does not bound this arity; the present result does not supply a new Cox presentation. The ordinary Vandermonde fact is classical; compare the separate literature on [binary ideals generated by linear-form powers](https://doi.org/10.1006/jabr.1997.3610). Here the uniform degree count comes from the actual graph reduction, followed by a monomial interval constraint and the established bracket lift, not a new generic-jet lemma. Specific priority for the constrained statement remains unresolved.

[Exact fixtures](verify-joint-rank-minimal-shift-support.mjs): 20 minimal-support lifts through 13 available positions and five required positions, with 48,107 actual source coefficients, 12,474 separate Taylor checks, 40,274 primitive divisions, and all 7,135 exact gap coefficients matched. Enumerated 16,328 nonempty position subsets checking interval coverage and minimum support. These are reproductions in addition to the characteristic-zero analytic proof. Separate mathematical referee pending. Independence from outside direct cuts, full/growing 25-cut rank, readiness beyond B, publication priority and all physical gap claims remain open. Next use the leading-diagonal projection to test elimination of the outside direct-cut families rather than growing the local finite rank tables.

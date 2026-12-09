# Exact proper-interval quotient for the supported consecutive-shift family

December 9 UTC · Track B · additive. The [all-consecutive-shift rank theorem](JOINT-RANK-ALL-CONSECUTIVE-SHIFTS-ALL-JETS-AND-WIDTHS-2026-12-08.md) computes the homogeneous-gap quotient by gap-free relations for one full-bracket family. Here we compute its **image from sums of all relations supported in strictly shorter consecutive intervals**. This resolves an overlap in a single global coefficient space, not via unrelated lower bounds. It separates the remaining outer-pair question from arbitrary proper-range relations. The result uses the cited theorem for existence of all admitted shorter-band seeds; it does not pose as a separate referee verdict for that theorem in full.

## 1. Statement in the exact bracket lift

Keep the preceding theorem's admissible parameters, in particular shifts `0,…,d`, `d≥2`, `q≥1`, `0≤s≤q`, `J≥1` and `m=a+c−2q−2≥d`. Set `g=q+m+2`, `w=m−d+2`, `I=a−q−d≥1` and `K=c−q≥1`, so `I+K=w`. Write
`u=T−w, v=J−2w−d, r=q−w−s`,
and use `x_+=max(x,0)`, including empty ranges. The full homogeneous-gap quotient has dimension `(u+1)_+(v+1)_+(r+1)_+`. The sum of images from **all** properly contained intervals has dimension exactly
`2 u_+ v_+ r_+ − (u−1)_+(v−1)_+(r−1)_+`.                 (1)

In particular if all `u,v,r≥1`, the remaining codimension in the full gap quotient is exactly `2(u+v+r)`. If one of them is zero and none negative, shorter intervals contribute nothing at all, even if the other two caps grow. This is an exact result in the earlier literal graph family; neither the full 25-cut invariant-space rank nor a leading cubic gain for that problem follows. Every two-position relation except the extreme pair `{0,d}` already lies in a proper interval. Thus after (1) the entire pair-generation question reduces to how much of this exact residual the extreme pair supplies.

## 2. Derive the embedding, including parameter degrees

Use the literal polynomial equation of the previous theorem,
`Σ_{j=0}^d U^j(Vb)^(d−j) p_j=G C`,
with `U=1−X,V=1−Y,H=X−Y`, `α=A(1+b)+b`, `γ_0=A(1+b)−1`, `γ=bγ_0`, `D=α+γ=A(1+b)²`, `Z=α X+γ Y`, `G=D−Z`. Independently note the Bézout identity `Aα−(A+1)γ_0=1`, and `α mod b=A`, so the linear equation is primitive. Nor can `G` share any factor with `U,V,b`: at `U=0` it is `γ V`, at `V=0` it is `α U`, and at `b=0` it is `A U`. Also `D` and `Z` are coprime by reducing `Z` at `A=0` and at `b=−1`, yielding respectively `bH,−H`. These checks avoid implicit divisions inside an inadmissibly enlarged coefficient space.

For a relation supported on `[k,l]` put `e=l−k≥1`, `z=d−e=k+d−l` and `w_e=m−e+2=w+z`. The full cleared image is exactly `U^k(Vb)^(d−l)` times the locally reindexed width-`e` image with caps `a'=a−k,c'=c+k`. As the factor is coprime to `G`, its quotient must be `C=U^k(Vb)^(d−l) C'` with the shorter band's quotient `C'` polynomial. Its seed `W'` has degree `q`, margins `I'=I+d−l,K'=K+k`, and the inherited gap profile
`C'_{q+e+j}= D^(w_e−1−j) Z^j H^e W'` for `0≤j<w_e`.
When taking the degree `q+d+j` coefficient of the full quotient, all needed degrees of `C'` are inside precisely this shorter gap. Convolve with the degree components of the common factor and use the two exact identities `Z−DX=−γ H` and `Z−DY=α H`. The resulting coefficient for every `0≤j<w` is exactly
`C_{q+d+j}= D^(w−1−j) Z^j H^d · [ (−γ)^k (bα)^(d−l) W' ]`.                 (2)
This can be done without rational division: expand the finite binomial product, so every term contains nonnegative powers of `D,Z` before summing, and the common final factors have nonnegative exponents. It shows, in particular, that a gap-free shorter relation always maps to a gap-free full relation. Single-position relations are contained in an interval of length `d−1` and need no width-zero identification.

## 3. Compute the two overlapping maximal proper images

Every properly contained interval is a subinterval of `[0,d−1]` or `[1,d]`. These two maximal intervals suffice for the sum. Let `C_{i,j}` be the polynomials in `A,b` of separate degrees at most `i,j` (zero for a negative cap). Let `E_0` be the constant rational homogeneous seed space
`(∂_X+∂_Y)^s (X^(I+s)Y^(K+s) Q[X,Y]_r)`
where the subscript means homogeneous degree. Let `E_X,E_Y` use one extra power of the designated variable and residue degree `r−1`. The seed identifies the full gap space with `b^d C_{u,v}⊗ E_0`, not with a localized space in which `b`, `α` or `γ_0` are arbitrary units. By (2) and the shorter-band existence theorem the two maximal proper images are exactly
`b^d α C_{u−1,v−1}⊗ E_X` and `b^d γ_0 C_{u−1,v−1}⊗ E_Y`
(up to sign). Here the **factor b** of `γ` or `bα` raises the shorter minimum b slot `d−1` to `d`, and after removing that common factor the correct remaining b cap is `v−1`. Both multipliers have degree exactly one in each parameter.

The derivative is injective on the whole original source of `E_0`: keeping `H=X−Y` fixed, `∂_X+∂_Y` becomes the derivative in `Y`, and a nonzero input divisible by `Y^(K+s)` cannot have `Y`-degree below `s`. Thus the intersection of the two marginal images is the derivative of the intersection of their source monomial subspaces. That intersection has both additional margins and dimension `(r−1)_+`, while each single margin has dimension `r_+`. By the parameter Bézout identity an equality `α f=γ_0 h` of vector-valued polynomial coefficients implies `f=γ_0 v_0,h=α v_0`. Projecting the equality into the quotients by `E_X` and `E_Y` shows that every coefficient of `v_0` is in their intersection. Separate exact parameter degree addition gives caps `u−2,v−2`. Conversely all such `v_0` yield an intersection. This proves (1) by two-subspace inclusion–exclusion, and does not assume that the original projectors commute.

## 4. A smaller guaranteed support for every gap lift

The prior all-shift polarization assigns coefficient index `i∈{0,…,n}`, `n=m+2=d+w`, to a genuine supported source slot `k` if and only if the stated cap envelope `d≤i+k≤n` holds. Hence *every* gap class has a lift supported on any chosen shift set containing 0 and `d` whose successive differences are at most `w+1`. For all such choices the earlier construction pays the individual Taylor tests, the nonnegative parameter powers, and the same final exact primitive quotient; only the assignment of individual coefficients has changed. An explicit set is `0,w+1,2(w+1),…<d,d`, of size `ceil(d/(w+1))+1`. No smaller set covers every admissible coefficient **position** because the outer two are forced and each step is at most `w+1`. This is **not** a lower bound on the number of actual nonzero source components in alternative lifts: some coefficients vanish, or a different compensator could work. At `m≥2d−3` the count is two, recovering the outer construction. Below that threshold (1) identifies the remaining quotient, but does not say that it defeats the extreme pair.

The ambient Segre/Cox presentation is classical: see [Howard–Millson–Snowden–Vakil, Theorem 1.2, p. 3](https://arxiv.org/pdf/0909.3230#page=3) and the project's [Cox priority audit](COX-RING-PRIORITY-AUDIT-2026-12-03.md). The present statement is about degree-sensitive subspaces of that lift, not a new result about generators or the ambient ideal. Priority for the coefficient-support claim and the other manuscript theorems remains unresolved; frozen manuscript and readiness B unchanged. No claim of low physical energy or mass-gap progress.

[Independent fixture](verify-proper-interval-gap-quotient.mjs): 153,765 exact integer quotient-coefficient embeddings, 68,340 exact primitive parameter identities, 3,030 exact differentiated columns, 304 direct prime-field rank systems (6,060 raw columns across two primes), 55,328 admissible coefficient assignments and 38,874 exhaustive shift-cover masks. The two-field systems independently test the overlapping bilinear polynomial ranges, not approximate ranks. An initial assertion mistakenly used the undifferentiated residual degree for a homogeneous column margin; the corrected bound includes the `s` term. These tests support the stated characteristic-zero argument; they do not establish the full preceding theorem's originality or replace a separate referee.

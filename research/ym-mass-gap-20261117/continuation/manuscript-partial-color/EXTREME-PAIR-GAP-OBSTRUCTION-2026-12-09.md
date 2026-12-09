# A genuine three-or-more-position obstruction in the narrow supported family

December 9 UTC · Track B · additive algebraic result, not a physical estimate. The [all-consecutive-shift theorem](JOINT-RANK-ALL-CONSECUTIVE-SHIFTS-ALL-JETS-AND-WIDTHS-2026-12-08.md) attains the entire homogeneous gap, and the [proper-interval quotient](PROPER-INTERVAL-GAP-QUOTIENT-2026-12-09.md) pays every pair except the farthest endpoints. A missing assignment in one polarization was not evidence of non-generation. Here a different, necessary endpoint condition gives **exact non-generation by all pairs** for a specified infinite parameter regime in the supported chart. The argument even allows coefficients rational in the two external parameters before proving that endpoint help is zero.

## 1. Literal reduction and theorem

Keep the previous chart and graph-admissibility hypotheses where invoking a bracket realization. Write `a=q+d+I, c=q+K, I+K=w, d≥2, w≥2`, `r=q−w≥0`, and use `s` for Taylor depth. Retain `alpha=A(1+b)+b, gamma=b[A(1+b)−1], D=alpha+gamma, Z=alpha X+gamma Y, G=D−Z, H=X−Y`. A gap seed is `H^d W` with `W=X^I Y^K F_h(X,Y)`, `F_h` homogeneous of degree `r`. Here `W` may have coefficients in the exterior parameter variables and the admitted Taylor-depth constraint. Use `x_+=max(x,0)`.

**Endpoint statement.** Over the parameter field `k=Q(A,b)`, put `h=2q` and suppose `d≥r+1`. The univariate space into which the gap contribution of the two outer slots must map has exact dimension
\[
  \delta=(h-d+r+2)_+-(h-d+1)_+ .
\]
For the Taylor order `s=0`, this is exactly the attainable gap dimension in the **parameter-field** problem. It is an upper bound, not a sufficiency claim, for arbitrary `s` and the original polynomial parameter caps. In particular if `d≥2q+r+2`, the two outer slots have **zero** homogeneous-gap contribution in the original problem as well.

To see the necessary condition, write the cleared upper piece of a true relation as `Y_hi=G C_hi−Z^w H^d W`. This is the literal support split and gap recurrence (not a Taylor surrogate): the upper image starts at `g=q+d+w`, and multiplying the last gap coefficient by `−Z` is the only gap product reaching that degree. For the two outer slots the high supports give
\[
 p_{0,\mathrm{hi}}=X^I Y^K X^d R_0,\qquad
 p_{d,\mathrm{hi}}=X^I Y^K Y^d R_d,\qquad
 R_i\in\operatorname{span}_k\{X^{q-u}Y^{q-v}:u,v\ge0,\ u+v\le q\}.
\]
Now restrict to `G=0`. After dividing the two source factors by their common `H^d`, they are `(b\alpha/D)^d` and `(-\gamma/D)^d`, respectively. Put `t=\alpha X/D, 1-t=\gamma Y/D`. Cancel the common `X^IY^K`, and absorb the sign, `b^d` and `D^w` into nonzero parameter scalars. The target becomes the actual restriction `F(t)=F_h(Dt/\alpha,D(1-t)/\gamma)`, which is a linear isomorphism from homogeneous forms of degree `r` to one-variable polynomials of degree at most `r`. Thus necessarily
\[
 F(t)=t^d R(t)+(1-t)^d S(t),\qquad \deg R,\deg S\le h.                 \tag{1}
\]
In particular there is no loss of the target through restriction. Working over `k` above is only a relaxation, so impossibility there transfers to the capped real slots.

When `s=0`, the high supports on the line supply every polynomial through degree `2q`: the degree-`q` Bernstein basis gives all degrees through `q`, and `t^q(1-t)^j`, `1≤j≤q`, supplies each successive top degree. Lift `R,S` accordingly, restore the scalar factors, and subtract each high piece's own Taylor polynomial through `q`. After dividing the restricted cleared relation by `H^d`, the subtraction cancels its entire restricted upper expression, since it was `−D^w W` of degree at most `q` on that line. Therefore the relation is divisible by `G` over the field. To check that the specified gap actually results, `(Y_hi+Z^w H^d W)/G` starts at degree `g` (the divisor's constant term in `X,Y` is nonzero). After also subtracting the prescribed gap polynomial from the full quotient, the remaining `G` product is supported through degree `q+d`, so the remainder has degree through `q+d−1`. This neither proves polynomial parameter control nor extends to extra Taylor orders.

## 2. Exact rank, including intersections

Differentiate (1) `r+1` times. For `k_0=d-r-1≥0`, the two derivatives range independently and bijectively over `t^{k_0}k[t]_{\le h}` and `(1-t)^{k_0}k[t]_{\le h}`: in the monomial bases centered at their respective endpoints their coefficient maps are diagonal, with nonzero falling factorials `(d+i)_{r+1}` (and a common sign on the second). Their cancellation therefore imposes exactly that the common degree-bounded derivative has both factors. Its dimension is `(h-k_0+1)_+` by coprimeness. The freedom yielding `F=0` before differentiation has dimension `(h-d+1)_+`, by the same coprimeness with the original exponents. Subtracting gives the displayed `delta` without any genericity, interpolation sampling or rank extrapolation.

As an independent check when `r=0`, the coefficient of degree `d−1` in the residue of `(1-t)^{-d}` modulo `t^d` is the positive integer `binom(2d−2,d−1)`. A nonzero constant target is therefore impossible for outer multiplier degree `h<d−1`. This is the familiar Hermite–Bézout mechanism, not a novelty claim: compare Fricain, Hartmann, Ross and Timotin, [Lemma 2.12 and Corollary 2.13, p. 8](https://arxiv.org/pdf/2205.00740#page=8), for the inverse-jet characterization at the two roots. The program-specific step is identifying these powers and the upper degree **from both literal endpoint triangles** and combining them with the previously verified proper-interval image. The cited result does not give that graph restriction or settle original parameter caps. No manuscript priority is asserted.

## 3. Consequence for generation by all pairs

Put `u=T−w,\ v=J−2w−d,\ r_s=q−w−s`. Where `d≥2q+r+2`, no gap direction comes from the outer pair. Every other pair lies in a proper interval, and every gap-free relation already comes from neighboring pairs. In the quotient by the span of all pair relations, at least
\[
 (u+1)_+(v+1)_+(r_s+1)_+ -
 2u_+v_+(r_s)_+ + (u-1)_+(v-1)_+(r_s-1)_+
\]
dimensions remain by the proper-interval theorem. This is a lower bound: proper intervals may contain non-pair relations, and their full images were used as an **upper** bound on what their pairs supply. If `r_s=0` and `u,v≥0`, every proper-interval gap image is itself zero, so the pair-generation defect is **exactly** `(u+1)(v+1)`. For example, `q=w=2, I=K=1, d=6, s=0, T=2, J=10` gives `a=9,c=3`: one gap class and a zero gap from every pair in this algebraic support chart. The all-shift theorem supplies an actual lifted class; the earlier coverage construction uses at most three positions, so this example has a genuinely three-position relation. More generally for `q=w,\ s=0,\ d≥2w+2,\ T≥w,\ J≥2w+d`, the exact defect is `(T−w+1)(J−2w−d+1)`. This does **not** establish that these narrow parameters occur in the separately certified large-margin positive-volume or 25-cut families. It changes neither their occupation bounds nor any physical claim.

For intermediate widths with `d≥r+1`, the original extreme-pair contribution is at most `delta (u+1)_+(v+1)_+`. Indeed a coordinate subset of size at most `delta` in a constant admitted seed basis injects on its parameter-field span; the chosen coordinates still have the original polynomial caps after removing the common `b^d`. If `delta>0`, determining the **exact** capped increment modulo the proper images remains open here. Do not infer it from the local field rank.

[Reproducible independent fixture](verify-extreme-pair-gap-obstruction.mjs): 4,200 raw monomial/projection ranks over two prime fields (82,880 input columns); 378 exact inverse-series coefficients, 864 sharp constant-target boundary checks and 9,558 BigInt original-chart identities. The proof is characteristic zero, and the fixture reproduces the field obstruction independently of the derivative proof. Separate mathematical referee and originality assessment still open; frozen paper, readiness B, and the primary stress moment and mass gap are unchanged.

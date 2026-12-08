# Exact two-shift rank with one extra Taylor order at every gap

December 8 UTC · Track B · additive. The [minimal-gap theorem](JOINT-RANK-EXACT-ONE-EXTRA-JET-MINIMAL-GAP-2026-12-08.md) attained the correction cap only at m=1. We now prove attainment for **every admissible gap**, without extrapolating finite windows. The new identity is an adjacent-cap recurrence for the one syzygy Taylor dual. It simultaneously determines its nonzero scalar multiplier and implies both preliminary lift duals by differentiation.

## Exact statement and reduction

For s=1, q≥1, a≥q+2, c≥q+1, T≥0, J≥1 and the prior supported two-shift and bracket-admissibility hypotheses, put m=a+c−2q−2, h=binom(q+1,2), h′=binom(q,2). The exact rank over Q is
```
2(T+1)(J+1)h − J(2T+1)h′
− (T−m)₊(J−2m−2)₊(q−m−1)₊.
```
If q≤m+1 or a parameter side has zero width this follows from [boundary stripping](JOINT-RANK-POSITIVE-JET-BOUNDARY-STRIPPING-2026-12-08.md). Consider the other cases.

Write E=a−1, F=c for the coordinate caps; put A=E−q≥1, B=F−q≥1, M=A+B=m+1. These A,B refer to cap margins, not the relation's parameter variable (denote the latter A_par). Let U=1−X, V=1−Y, D=α+γ and L=λX+(1−λ)Y, λ=α/D, using the [lift conventions](JOINT-RANK-DIAGONAL-LIFT-OBSTRUCTION-2026-12-08.md). Every candidate non-common lift c_B has prescribed gap from degree q+1 through q+M:
```
W = X^A Y^B Q,       deg_XY Q=q−M,
c_gap = b D^(M−1) (X−Y) W G_(M−1)(L), 
k_gap = b D^M W G_M(L),        G_j(L)=1+L+…+L^j.
```
Here k is the syzygy variable in v₀=γ c_B+U k, v₁=α c_B−V k. The exact gap equations give D c_e=(X−Y)k_(e−1) and k_e=D L c_e/(X−Y) for q+1≤e≤q+M. This includes the entire k gap q through q+M. The support bounds on v₀,v₁ force the same coordinate caps (E,F) for k, by comparison in the two factors U,V, and its Taylor order is at least q+1. Conversely if c_B and k meet their caps and respective orders q+2,q+1, and the displayed gaps, the two pieces from the split meet their separate supports and vanish to order q+2. Their higher terms start at g=q+M+1. We may compensate c on the low T_q and high (E,F)−T_(q−1), and k on the low T_(q−1) and the same high triangle. These exhaust all gaps and do not disturb the prescribed split equations.

The full compensation cokernels have dimensions two for c and one for k, regardless of gap. Specifically, a c dual annihilating T_q tests only Taylor terms of order q+1, and the k dual only order q. Normalize their nth-order derivatives by (E)_i(F)_(N−i), with (·)_j falling. Upper backward differences of total ≤q−1 impose annihilation of polynomials in i through degree q−1: the resulting normalized factors are (i)_u(N−i)_v/[(E)_u(F)_v], and the u-only factors span all such polynomials. This gives the normalized qth differences in i, with start h=0,1 for N=q+1 (c), and only h=0 for N=q (k). Denote the centered Taylor functional of order p with start zero and p differences by
```
D_p^{E,F}(f)=Σ_(i=0)^p (−1)^(p−i) binom(p,i)
   [∂_X^i ∂_Y^(p−i) f](1,1) / [(E)_i (F)_(p−i)] .
```

## The all-gap syzygy functional

For a monomial W=X^xY^y of degree q with backwards offsets u=E−x,v=F−y, put
```
G=(-1)^u q! x! y!/(E! F!).
```
First allow A,B≥0 with A+B=M, and x,y≥M; then u,v≥M for every split A=0,…,M. Set K_A=D_q^{q+A,q+M−A}(W G_M(L))/G. For any A≥1 apply the order q+1 functional at caps (E,F+1) to
```
(1−L) W G_M(L)=W−W L^(M+1).
```
The first term has degree q, and the second lies at the enlarged upper offsets of total q inside the enlarged coordinate caps: x+M+1≤E since y≥M and A≥1, while y+M+1≤F+1 since x≥M. At upper offsets (r,s) of total q, the two normalized monomial Taylor factors are binom(E−i,r)/binom(E,r) and binom((F+1)−(q+1−i),s)/binom(F+1,s), a polynomial of degree at most q in i. Thus both terms are annihilated by the (q+1)st difference.

Differentiating the left side gives the **exact adjacent-cap recurrence**: at any caps E,F′,
```
D_(q+1)^{E,F′}((1−L) f)
 = (q+1)[ (1−λ)/F′ D_q^{E,F′−1}(f)
              − λ/E D_q^{E−1,F′}(f)] .
```
The signs follow by separating (1−X) and (1−Y) and using i binom(q+1,i)=(q+1)binom(q,i−1). The ratio of G at (E−1,F+1) to G at (E,F) is −E/(F+1). Hence (1−λ)K_A=−λ K_(A−1). Each K_A has degree at most M in λ. Coprimeness of λ and 1−λ applied to the full chain gives K_0=C(1−λ)^M and K_A=C(−λ)^A(1−λ)^(M−A). To identify C, take the λ^M term, W(X−Y)^M. Its upper offsets have sum q after each shift, so the normalized dual at shift (i,M−i), divided by G, is (−1)^i(x+1)^(overline i)(y+1)^(overline M−i). Binomial expansion and the rising-factorial Vandermonde convolution give the top coefficient (−1)^M(q+2)^(overline M). Thus
```
K_A = (−1)^A(q+2)^(overline M) λ^A(1−λ)^B.             (1)
```

The restriction x,y≥M is removed analytically, without a finite-m assumption. Expand the upper backward dual for the monomial W X^iY^j: it is the coefficient at offsets (u−i,v−j) in
```
(1+z)^A (1+w)^B (w−z)^q / [binom(E,u−i) binom(F,v−j)] .
```
After dividing by G, each term indexed by r+s=M−i−j is
```
(−1)^(i+r) binom(A,r)binom(B,s)
 (x+1)^(overline i)(y+1)^(overline j) (u−i)_r (v−j)_s.
```
The product of the two rising and two falling factorials follows by canceling the two binomial normalizers against the coefficient of (w−z)^q. Thus both sides of (1) are polynomials in u,v, coefficientwise in λ, for fixed A,B, with q=u+v−M, x=v−B and y=u−A. The identity proved on the infinite product grid u≥M+A, v≥M+B extends identically, since a nonzero polynomial in either variable cannot vanish at infinitely many arguments with the other fixed. In particular it holds at **all** u,v≥M needed in the actual lift, and at A=0 or B=0 for the following reductions. This is an all-gap proof, not a computation bounded in m or q.

## The two c duals follow from the same identity

The c dual with start h=0 equals F⁻¹D_q^{E,F−1} after applying ∂_Y; the one with h=1 equals E⁻¹D_q^{E−1,F} after applying ∂_X. Here F⁻¹,E⁻¹ denote ordinary scalar reciprocals of the caps. This is immediate from the same normalized Taylor denominators and the shifted derivative indices. Apply to W(X−Y)G_(M−1)(L). For example
```
∂_Y [W(X−Y)G_(M−1)(L)]
= [y X^(x+1)Y^(y−1)−(y+1)W] G_(M−1)(L)
  +(1−λ) ∂_λ [W G_(M−1)(L)].
```
The two G-values at reduced cap (E,F−1), divided by F times the original G, are −(x+1)/y and 1. Their weighted sum is −(q+2). For the ∂_X version the two factors at (E−1,F), divided by E G, are −1 for W and (y+1)/x for X^(x−1)Y^(y+1). The coefficients (x+1),−x give again −(q+2), while the derivative in λ has normalized multiplier −λ. Validity of the reduced offsets follows from u,v≥M. Consequently the two c duals, divided by G, equal the following common factor multiplied by the respective linear polynomial:
```
(−1)^A (q+2)^(overline M−1) λ^(A−1)(1−λ)^(B−1)
times
A(1−λ) − (q+B+1)λ,   (q+A+1)(1−λ) − Bλ.
```
For monomial W the same signed factorial G is therefore the only residual direction detected by any Taylor dual. The nonzero scalar in (1) over the parameter fraction field makes its annihilation necessary, and the full cokernel descriptions make it sufficient. Specializing λ to 0 or 1 may lose a constraint; the theorem uses the exact polynomial parameter relations, not only those boundary specializations.

## Construct the actual lifts and count

The residual Q has homogeneous degree q−M=d−1, d=q−m. For W=X^A Y^B Q the single functional is the linear extension of G, equivalently a nonzero constant times ∫₀¹ W(−t,1−t)dt by the elementary beta integral. Thus the residual kernel has dimension d−1. It can also be written as a characteristic-zero derivative image: W=(∂_X+∂_Y)Z with Z homogeneous of degree q+1 divisible by X^(A+1)Y^(B+1). Integrate W along Y−X constant starting at X=0 to get a homogeneous primitive divisible by X^(A+1). The beta functional is zero precisely when this primitive vanishes at Y=0; integrating instead from that endpoint gives divisibility by Y^(B+1). The derivative is injective on the resulting subspace since its degree-q+1 kernel is spanned by (Y−X)^(q+1).

Choose fixed linear sections over Q of the two finite Taylor image maps, to cancel the prescribed gap jets coefficientwise whenever this one functional vanishes. This is an actual supported piece v₀,v₁, not only a bound on the dual dimension. Degree and endpoint conditions of c_B are unchanged: each prescribed c term contains b and has degrees at most T−1 and J−2, respectively in A_par and b, since Q has exact caps T−m−1 and J−2m−3. Its compensator uses no new parameter powers. Its endpoint coefficients are zero. The syzygy compensation only certifies M-membership and does not modify those conditions. The [exact lift quotient](JOINT-RANK-SUPPORT-GAP-THRESHOLD-2026-12-08.md) now counts the full rectangle of these independent residuals, giving the rank formula.

[Reproducible verification](verify-joint-rank-exact-one-extra-jet-all-gaps.mjs) includes 354,993 exact characteristic-zero identities and direct Taylor substitutions, 126 independently solved supported lifts checking 66,486 split slots over a finite field, and 5,700 finite-field recurrence, formula and boundary checks through gap 22. The all-gap conclusion rests on the analytic recurrence and infinite-grid polynomial argument, not on modular samples, nor on joint finite-window extrapolation. Separate mathematical referee review is pending. This closes s=1 only; higher intermediate s, all coupled families, the complete mixed-cut rank and scientific priority remain open. Frozen manuscript and readiness B are unchanged and there is no physical spectrum or gap implication.

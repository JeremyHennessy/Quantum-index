# Positive Taylor orders remove an entire residual direction per jet layer

December 8 UTC · Track B · additive. The [single dual obstruction](JOINT-RANK-POSITIVE-JET-DUAL-OBSTRUCTION-2026-12-08.md) excluded one scalar residual coefficient on two parameter boundaries. An independent family of mixed finite differences, followed by stripping those boundaries, upgrades that loss to the entire parameter rectangle. This closes the two-shift rank for all sufficiently high positive jet orders, without asserting a result for all cuts.

## Statement

Use q≥1, 0≤s≤q, a≥q+2, c≥q+1, T≥0, J≥1 and all prior bracket-admissibility conditions. Write m=a+c−2q−2, d=q−m, A₀=(T−m)₊ and B₀=(J−2m−2)₊, and h=(q−s+1)(q−s+2)/2, h′=(q−s)(q−s+1)/2. The interior correction r to the baseline rank obeys
```
0 <= r <= A₀ B₀ (d-s)₊,
rank = 2(T+1)(J+1)h − J(2T+1)h′ − r.
```
Thus **for every** T,J the baseline is exact whenever s≥q−m. For s=0 the [minimal-jet construction](JOINT-RANK-EXACT-UNEXTRA-JET-FORMULA-2026-12-08.md) already attains the bound. For 0<s<d the new upper bound does not claim attainment.

## An independent family of Taylor duals

It suffices to prove the case A₀,B₀,d>0. Put U₀=a−1 and V₀*=c (the star distinguishes the exponent cap from the coefficient space V₀). Thus U₀,V₀*≥q+1. For 0≤r₀<k=min(s,d), use the following polynomial of the X,Y exponents x,y:
```
F_(r₀)(x,y) = Δ_i^(q−r₀) Δ_D^r₀
  [ binom(x,i) binom(y,D−i) / (binom(U₀,i) binom(V₀*,D−i)) ]
  evaluated at i=r₀, D=q+1.
```
The forward finite differences act on i and D, not on x,y. Their grid uses r₀≤i≤q and q+1≤D≤q+1+r₀, so 1≤D−i≤q+1 and no denominator vanishes. The Taylor polynomial in exponents has degree at most q+1+r₀≤q+s; all its binomial terms have total lower index at least q+1, so it vanishes on the low T_q. At the upper corner, u backward X differences and v backward Y differences replace the bracket by (i)_u(D−i)_v/[(U₀)_u(V₀*)_v]. The q total differences annihilate it for u+v<q. Therefore F vanishes on the high (U₀,V₀*)−T_(q−1). At u+v=q the corner-to-site inversion has just the top surviving term. The coefficient of i^(q−r₀)D^r₀ in i^u(D−i)^v is (−1)^(v−r₀) binom(v,r₀), giving
```
F_(r₀)(U₀−u,V₀*−v)
 = (−1)^(q+v−r₀) (q−r₀)! r₀! binom(v,r₀) / [(U₀)_u (V₀*)_v].
```
This is a Taylor coefficient combination that all admissible c_B must annihilate, including at parameter specializations.

Recall the exact [diagonal recurrence](JOINT-RANK-DIAGONAL-LIFT-OBSTRUCTION-2026-12-08.md), with D_parameter=A(1+b)², H_parameter=αX+γY, and
```
c_(q+1+j)=D_parameter^(m−j) H_parameter^j P,
P=b (X−Y) X^(a−q−1) Y^(c−q) Q,    0≤j≤m.
```
The Fourier-free algebra is over Q; Q is homogeneous of XY degree d−1 with A and b degree caps A₀−1 and B₀−1. At A=0 or b=−1 only the last gap layer survives; H_parameter is b(X−Y) or −(X−Y), respectively. After discarding the nonzero scalar parameter factors, all F_(r₀) force Q on each of the two boundaries into the common kernel K of the functionals
```
ℓ_(r₀)(Z) = ⟨F_(r₀), (X−Y)^(m+1) X^(a−q−1) Y^(c−q) Z⟩.
```

## Rank of the boundary constraints

Take Z=X^(d−1−t)Y^t with 0≤t≤d−1. In the binomial expansion above, the Y backwards offset is v=q−t−j for 0≤j≤m+1, so all contributing points are on the adjacent boundary u+v=q. The sign of the jth coefficient cancels the alternating v dependence up to a common row/column sign. After removing those signs and positive row constants, the matrix of the ℓ is the product of three matrices:
```
[binom(v,r₀)]_(r₀,v) · diag(1/[(U₀)_(q−v)(V₀*)_v]) · [binom(m+1,w−v)]_(v,w),
0≤v≤q,    w=q−t.
```
Order the columns w increasingly. All k-column Vandermonde minors of the first matrix are positive since the consecutive rows have degrees 0,…,k−1 and positive leading coefficients. All minors of the last matrix are nonnegative: it is (I+S)^(m+1) restricted to the indicated columns, S the finite upper shift. Any minor of the bidiagonal I+S has at most its order-preserving matching; its determinant is zero or one. Cauchy–Binet preserves nonnegativity under products. For any k chosen w's the term with those same v's is strictly positive, since the last minor is upper triangular with unit diagonal. Hence the k functionals are independent over Q and dim K=d−k.

## Strip the parameter boundaries, not just the first layer

Let ℛ(A₀,B₀) be the image of the actual relation quotient in the Q-space. The [exact two-shift lift and common kernel](JOINT-RANK-SUPPORT-GAP-THRESHOLD-2026-12-08.md) identify its dimension with r. The simultaneous restriction Q↦(Q(0,b),Q(A,−1)) takes values in K-valued polynomial pairs agreeing at their crossing. This target has dimension (d−k)(A₀+B₀−1).

Its kernel is **exactly A(b+1)ℛ(A₀−1,B₀−1)**. Here the reverse inclusion follows by multiplying an actual c_B by A(b+1); the shifted b endpoints remain in V₀∩V₁. For the forward inclusion, suppose both boundary restrictions of Q vanish. The recurrence makes every gap coefficient of c_B vanish on either separate boundary. Its cap, two remaining supports and Taylor order then put c_B(0,b) and c_B(A,−1) coefficientwise in the common space V₀∩V₁. Subtract the explicit polynomial with the same two boundary values,
```
c_common = c_B(0,b)+c_B(A,−1)−c_B(0,−1).
```
It is baseline common-space valued and does not change Q. The difference ḉ=c_B−c_common is divisible by A(b+1). For the quotient ḉ/[A(b+1)], the cap and jet restrictions persist by coefficientwise linearity. Membership of (αU+γV) times the quotient in M[A,b] persists because quotienting the finite coefficient space by M gives a free polynomial module, hence no scalar torsion. Here U=1−X and V=1−Y, as in the earlier lift. Its b=0 coefficient comes from dividing ḉ's constant b coefficient by A and its new top b coefficient from dividing ḉ's old top coefficient by A; both remain common-space valued. This also covers a zero leading coefficient. The quotient therefore has all constraints of the smaller window, including the actual M-membership and endpoints. Its residual polynomial is Q/[A(b+1)] by the exact recurrence. This proves the kernel identity, not merely a necessary divisibility of one linear functional.

With a zero-dimensional side the earlier structural bound gives r=0. Otherwise the dimension inequality iterates:
```
dim ℛ(A₀,B₀) <= (d−k)(A₀+B₀−1) + dim ℛ(A₀−1,B₀−1).
```
The summed boundary lengths are A₀B₀. This proves the asserted improvement, including exact baseline for s≥d even arbitrarily far from the first parameter window. In the maximal-gap case m=q−1 it removes every s≥1 correction, not just a thin window.

Verification: 185,354 independently evaluated low/high and boundary values, 1,105 modular pivots, and 1,400 exact rectangle decompositions. The all-parameter characteristic-zero proof is via positivity and polynomial division, not modular extrapolation. [Howard, Millson, Snowden and Vakil](https://arxiv.org/abs/math/0607372) give the supporting ambient invariant algebra; this comparison alone does not settle priority for the bounded rank result. No full mixed-cut rank, spectral energy estimate, frozen text or readiness change. The remaining algebraic test is to characterize which boundary values in K actually lift when 0<s<d.

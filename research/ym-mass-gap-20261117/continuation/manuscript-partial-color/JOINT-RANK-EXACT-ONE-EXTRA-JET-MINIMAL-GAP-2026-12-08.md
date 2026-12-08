# The first positive jet bound is exactly attained at the minimal gap

December 8 UTC · Track B · additive. The [boundary-stripping theorem](JOINT-RANK-POSITIVE-JET-BOUNDARY-STRIPPING-2026-12-08.md) bounded the correction at all parameter sizes but did not construct lifts for an intermediate extra order. For minimal gap m=1 and s=1 it is sharp for **all** q,T,J in the original admissible two-shift family. In particular the first residual q=3 is present, not an accidental upper bound from the boundary test.

## Statement

Take a=q+2, c=q+1 (equivalently m=1), q≥1, s=1≤q, T≥0, J≥1. With h=binom(q+1,2), h′=binom(q,2), the exact rank is
```
2(T+1)(J+1)h − J(2T+1)h′
− (T−1)₊(J−4)₊(q−2)₊ .
```
This addresses only the supported two-shift family, with the prior exact bracket lift under its stated admissibility conditions. The zero sides and q≤2 were already covered by boundary stripping. Assume the other ranges below.

## Two Taylor compensation problems, not just one

Use U=1−X,V=1−Y, D=α+γ=A(1+b)², H=αX+γY. The [exact lift](JOINT-RANK-FIRST-INTERIOR-CORRECTION-2026-12-08.md) asks for a c_B with the degree/end-point caps and (αU+γV)c_B in M=VV₀+UV₁, where both V_i vanish to order q+2. Write c_B as c temporarily in the algebra below, distinct from the exponent cap. The [diagonal argument](JOINT-RANK-DIAGONAL-LIFT-OBSTRUCTION-2026-12-08.md) expresses the latter membership as
```
v₁=αc−V k,   v₀=γc+U k
```
for a polynomial k, using coprimeness of U,V. Both c and k have coordinate cap (q+1,q+1); k has required Taylor order at least q+1, while c needs order at least q+2. The required gap levels of c are q+1,q+2, and those of k are q,q+1,q+2. In terms of a homogeneous Q of XY degree q−2, put W=XYQ and P=b(X−Y)W. Over the parameter fraction field use λ=α/D and L=H/D=λX+(1−λ)Y. The two prescribed gap polynomials are exactly
```
c_gap=bD (X−Y)(1+L)W,     k_gap=bD² (1+L+L²)W.
```
These are polynomials before division since powers of D clear the displayed L denominators. The k coefficients follow by (D c_e=(X−Y)k_(e−1)) and (k_e=Hc_e/(X−Y)) at e=q+1,q+2.

Away from those gap levels choose the compensators of c on the lower T_q and the upper reflected T_(q−1) based at (q+1,q+1). For k choose lower T_(q−1) and the same upper triangle. For any such compensators the canceled gap equations for v_i remain unchanged: multiplying the lower k piece by U or V only goes up through degree q, and upper k starts at q+3. Coordinate caps give the exact two separate upper supports of v_i, and if the c and k Taylor requirements are met both v_i vanish to order q+2. Thus there is no other lifting restriction except compensating these two prescribed jets, plus the c parameter caps and endpoints. This gives an actual decomposition in M, not merely vanishing in selected homogeneous degrees.

## Exact remaining Taylor duals and their evaluation

Put n=q+1. An exponent-side dual for c, which must test Taylor degrees through q+1, must annihilate T_q; hence it consists only of the binomial basis terms of total lower index q+1. Divide the coefficient for each i,j=q+1−i by the nonzero corner values binom(n,i)binom(n,j). The upper backward differences of totals ≤q−1 then ask precisely for annihilation of all polynomials in i up to degree q−1: the falling factorials (i)_u with v=0 span these, and every mixed product of the same total order is also such a polynomial. There are q+2 possible indices i, so the c dual space has dimension two. Its basis is qth forward differences at i=0 and i=1, on the normalized binomial evaluations of total index q+1. Likewise for k the lower T_(q−1) leaves total index q, so the same upper test gives the single qth forward difference at i=0. These are full cokernel dimensions, not just selected necessary tests.

At an upper backward offset u,v, the three dual evaluations can be read as coefficients of
```
(1+z)(w−z)^q,     (1+w)(w−z)^q,     (1+z)(1+w)(w−z)^q
```
respectively, at z^u w^v, divided by binom(n,u)binom(n,v). Indeed the corner-normalized binomial at total index N becomes [z^u w^v](1+z)^(n−i)(1+w)^(n−N+i) / [binom(n,u)binom(n,v)]. Taking its qth forward difference gives the three generating polynomials by direct binomial expansion.

For a residual monomial Q=X^(q−2−t)Y^t, the offset of W=XYQ is u=2+t, v=q−t, so u+v=q+2. Put
```
G_t = (−1)^u q! u! v! / (n!)²,     ℓ_t = G_t (1/u+1/v).
```
Apply the c duals to (X−Y)(1+L)W and the k dual to (1+L+L²)W, with the scalar factors bD, bD² removed. The three exact results are
```
[(q+3)λ−1] ℓ_t,     [(q+3)λ−(q+2)] ℓ_t,     (q+3)λ(λ−1) ℓ_t .
```
For explicit verification of the offset algebra, the base coefficient of (w−z)^q after shifts (2,0),(1,1),(0,2), divided by its corner binomials and by G_t, is respectively (v+1)/u, −1, (u+1)/v. The z-prefactor after shifts (1,0),(0,1) gives (u−1)/u, −u/v; the w-prefactor gives −v/u, (v−1)/v. The zw prefactor without shifts gives −1. Substituting these six degree pieces and the base coefficient in the displayed gap polynomials yields the three scalar factors. The identities are over Q(λ) and become polynomial after restoring bD, bD².

Consequently exactly the single constant functional ℓ(Q)=Σ_t ℓ_t Q_t vanishes, coefficientwise in A,b. Necessity follows from the exact dual tests and the first two scalar factors, which cannot both vanish; sufficiency follows from their full cokernel descriptions. Every ℓ_t is nonzero, so the residual space has dimension q−2.

## Constructing the real polynomial lifts

Choose fixed rational linear sections of the two Taylor image maps on the allowed low and high supports. For Q in ker ℓ with coefficients polynomial in A,b, use them coefficientwise to cancel the prescribed c and k gap jets. This neither adds parameter powers nor changes any gap component. For c the gap terms are bD(X−Y)W and bH(X−Y)W; they have A degree at most T−1, b degree at most J−2, and no b⁰ coefficient. Thus the completed c_B also has both endpoint coefficients zero and meets the exact relation's degree caps. For k, its role only supplies M membership, with parameter degrees at most those of αc,γc. Form v₀,v₁ as above to certify membership. The earlier exact lift now gives the relation for each such Q; distinct Q remain distinct modulo baseline. This constructs a full rectangle of dimensions (T−1)₊(J−4)₊ tensored with ker ℓ, proving the rank formula rather than extrapolating a finite sample.

Verification: 3,240 normalized polynomial-dual checks and 140 independently solved supported finite-field lifts, checking 17,360 actual split-piece coefficient slots as well as both Taylor cokernels. The proof above is characteristic zero; modular verification supports but does not prove it. [Howard, Millson, Snowden and Vakil](https://arxiv.org/abs/math/0607372) provide the supporting classical invariant algebra, not a scientific priority verdict for the bounded rank. Larger gaps and other intermediate orders, full mixed-cut rank and originality remain open. Frozen manuscript and readiness B unchanged; no statement about physical energy or the mass gap.

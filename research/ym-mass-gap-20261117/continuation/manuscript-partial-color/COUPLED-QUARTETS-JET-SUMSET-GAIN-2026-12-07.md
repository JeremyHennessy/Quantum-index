# Two-tail interpolation and jet sumsets strengthen the coupled-quartet rank certificate

December 7 UTC · Track B additive custodian derivation · reviewed research base `5336ca75bc1913672a93eb9f6a95047edb5d5655`. This is not a Calvin cycle receipt. The previous [coupled-tail construction](COUPLED-QUARTETS-POSITIVE-VOLUME-2026-12-07.md) selected only one leading direction per nonempty jet order. The following characteristic-zero argument uses all independent homogeneous jet directions, with an exact sumset count that prevents double counting across translated residual factors. It also gives a shorter interpolation proof of a better jet-order cap. A separate mathematical referee has not yet reviewed this additive derivation.

## Statement

Keep exactly the prior support, bracket polynomials, residual factors, and parameters: q a positive multiple of 10, m=20q, s=q/10, n=640q=32m, T=28m, a=17m+q, c=8m, L=q+s+1. The two support triangles in (u,v) are the integer simplex u,v≥0, u+v≤q and its reflection through (a/2,c/2). They are disjoint. The same two pair certificates admit every monomial in the respective tails, and the previous all-25-cut rejection argument applies to the openings of every nonzero jet at orders L through 3q+1.

We prove an upper cap 2q+1 for the nonzero Taylor order, and at least 79q³/1000 additional distinct leading openings beyond the direct regions. With the already certified direct polyhedral volume and [actual neighboring-rank stability](NEIGHBORING-MIXED-RANK-STABILITY-2026-12-05.md), the resulting additive candidate is

    limsup survivor(N, floor(N/4))/D_N ≤ 101/128 − 79/131072000000.

This is 79 times the explicit strict decrement in the earlier [all-grade transfer](COUPLED-QUARTETS-ALL-GRADE-RANK-GAIN-2026-12-07.md), not 79 times the rank or the size of the project. Numerically it remains tiny. The structural gain is using the entire homogeneous filtration with controlled overlaps, not only one vector per order.

## 1. Interpolation gives the sharper jet-order cap

On the low exponent triangle the polynomials binom(u,i) binom(v,j), i+j≤q, are a basis for polynomial functions of degree at most q and interpolate arbitrary values on that triangle. Their evaluation matrix, ordered by total degree and then by index, is triangular with diagonal one: a nonzero entry requires i≤u and j≤v, and equality of the total degrees then forces (i,j)=(u,v). Reflection proves the same unisolvence on the high triangle.

Given arbitrary values on the union, first interpolate on the low triangle by a degree-q polynomial A(u,v). Let B(u,v)=product_{k=0}^q(u+v−k). This vanishes on the low triangle and is nonzero at all high-triangle points because a+c−q>q. Interpolate on the high triangle the remaining values divided by B, by a polynomial C of degree at most q. Then A+BC has degree at most 2q+1 and takes all prescribed values on the union.

Taylor derivatives at (1,1) of X^uY^v are the corresponding falling factorial polynomials in (u,v), which span the polynomials of the same total-degree bound. If a supported polynomial vanishes to order greater than 2q+1, its coefficient vector annihilates the evaluations of every polynomial of degree ≤2q+1. Surjectivity just proved forces that vector to be zero. This improves the previous 3q+1 cap without any finite-size inference.

## 2. Count the complete high-order homogeneous filtration

Let H_r be the subspace of supported polynomials with Taylor order at least r, and d_r=dim(H_r/H_(r+1)). The high-order subspace has dimension

    dim H_L ≥ (q+1)(q+2) − L(L+1)/2
             = (79/200)q²+(27/20)q+1.

By the cap, sum_{r=L}^{2q+1} d_r=dim H_L. The leading homogeneous jet map on H_r/H_(r+1) is injective. As in the original construction, substituting the linear forms (t3−t2,t5−t2) preserves the first nonzero homogeneous jet. Setting t5=0 on that homogeneous translation-invariant polynomial gives an invertible change of its two variables, and the leading lexicographic monomial is t2^e t3^(r−e). Indeed each monomial of the specialized polynomial lifts by replacing t2,t3 with t2−t5,t3−t5; its original monomial is its leading term, and terms containing t5 are strictly lower. Row echelon elimination over characteristic zero therefore gives a set E_r of d_r distinct exponents e, each with an attainable leading opening. No extrapolation from modular rank is used.

For each e in E_r, every 0≤t,j≤s gives the actual leading opening from the previous bracket calculation:

    (n, T+q+s−r, m−q−t+e, 15m−q−j+r−e, 20m+q−s+t+j, 0).

Use the previous all-cut rejection proof unchanged; the new cap lies inside its original permitted order range. Its pair reserve and two-color triple margin inequalities hold for all these e, t, j, since they use only e+(r−e)=r and the original bounds. Thus all the openings here are outside every direct pair or triple region.

## 3. Exact overlap-aware count

For a fixed r, group the residual choices by k=t+j. Distinct k give different fifth opening coordinates. At fixed k, allowed t form a consecutive integer interval I_k of length ell_k, where ell_k=k+1 for k≤s and 2s−k+1 otherwise. The third opening coordinate varies by exactly the integer sumset E_r−I_k; the fourth coordinate is then determined by r,k and that third coordinate.

For any nonempty finite integer set E and a consecutive interval I of length ell, |E−I|≥|E|+ell−1: ordering E increasingly, its translated intervals each add at least one new endpoint after the first interval. Thus for each nonempty order the count is at least

    sum_{k=0}^{2s} (d_r+ell_k−1)
      = (2s+1)d_r+s².

Distinct orders have distinct second opening coordinates, so their counts add. Dropping the nonnegative s² term and using 2s+1≥q/5 gives at least

    (2s+1)dim H_L ≥ (q/5)(79q²/200) = 79q³/1000.

Distinct leading monomials of actual removed-span vectors prove their linear independence, including independence from one direct witness per distinct direct opening. The [direct volume](MIXED-LEADING-EXACT-VOLUME-2026-12-06.md) gives 54(n/8)^3+O(n²) direct openings. Since D_n~n³/2, the additional fraction along n=640q is at least 2·79/(1000·640³). The progression has bounded gap 6400, and the actual-rank stability theorem transfers the asymptotic ceiling to all grades with o(1) normalized error. No individual-witness transport is presumed. This proves the stated candidate conditional only on the cited, previously established mathematical construction and stability theorem.

## Executed independent fixture

Run `python verify-coupled-jet-sumset.py 10 20 30` with NumPy. It uses exact integer binomial coefficients and modular row elimination (p=65521), followed by exact forward two-color minimum-crossing checks against all 25 cuts. It constructs the entire finite-field homogeneous filtration in the substituted coordinates, not only one order representative. The field calculation is corroboration, not a characteristic-zero upper-rank certificate or a replacement for the analytic proof.

| q | support dimension | last nonzero jet order | high-jet dimension | distinct constructed openings | exact cut checks |
|---:|---:|---:|---:|---:|---:|
| 10 | 132 | 21 | 55 | 175 | 4,375 |
| 20 | 462 | 41 | 190 | 1,026 | 25,650 |
| 30 | 992 | 61 | 406 | 3,094 | 77,350 |

Executed terminal result: PASS 107375 exact cut checks. Executed script Git blob `cfece37cd3ddcae5954396577b80a86c94fce214`. Observed full row rank by order 2q+1 on all three finite fixtures. We make no general sharpness claim for the cap, nor any exact high-jet dimension formula.

## Scope and next decision

Classical Newton interpolation, polynomial jet duality, and integer interval sumsets are standard. This is an additive proof candidate exploiting them in the actual coupled construction; scientific priority is unresolved. It neither computes the exact mixed-cut rank nor establishes existence of a survivor limit. The frozen paper, readiness B, previously independently reviewed bounds and Calvin receipt must remain intact. The next useful structural question is the rank/overlap of multiple distinct coupled families or the leading trivial-isotype rank, not optimization of this tiny decrement alone. Track A remains primary; no physical energy, normalized trace or mass-gap estimate follows.

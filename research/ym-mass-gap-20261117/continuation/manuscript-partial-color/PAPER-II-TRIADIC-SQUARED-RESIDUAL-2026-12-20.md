# Fifteen independently detected matching-square classes at the next triadic residual degree

Track B · additive Paper II · exact base `85e03d51ee06a6137a1b164f7b2991c430b77681`. Put A=Z_(3), m=3^ℓ≥729 and n=m+2. Let N_(m,n) be the original six-label equal-degree invariant lattice modulo all fifteen literal pair cuts [ij]^m times their residual bracket lattices. Set Θ_m=Pf(([ij]^m))/27 and let M_Q be the bracket product of a perfect matching Q. The actual span of the fifteen classes **Θ_m M_Q²** in N_(m,m+2) has a quotient **(A/3)^15**, so requires exactly fifteen generators. All are killed by nine and every named class is nonzero. The result distinguishes neither the order-three and order-nine slots in their span nor whether the span splits in the full quotient. It is fixed residual +2, not n=m+m/9. It makes no new claim about the physical Yang–Mills theorem.

The [previous +1 result](PAPER-II-TRIADIC-FIRST-POSITIVE-RESIDUAL-2026-12-20.md) proved exact order nine for its fifteen named products, with five minimal generators at large m. The quadratic products behave differently: the detector drops one 3-adic digit, but all fifteen directions now separate.

## 1. Exact descent into the equal-degree detector

Let Ω_ij=∂_(x_i)∂_(y_j)−∂_(y_i)∂_(x_j), and let
```
D_P = ∏_(ij∈P) Ω_ij²/2!
```
for each matching P. This is an A-linear simultaneous SL₂ intertwiner lowering the degree at each label by two, by the alternating tensor construction of classical transvectants (see [Olver, Chapter 5](https://www.cambridge.org/core/books/abs/classical-invariant-theory/transvectants/F2AEF478F284CE3C389DF7AC2BC4BB14)). In fact each pair factor is integral as an operator on integer polynomials: its three monomial coefficients after applying the matching derivative have factorial denominators dividing two, canceled by the corresponding even falling factorials. Only 2 is inverted in the operator expression, a unit over A.

For any one original cut [ij]^m U, the Leibniz terms where at least one derivative falls on [ij]^m have coefficient divisible by m, hence are zero mod 81. Each such term contains a falling factorial starting with m, since the bracket is one polynomial raised to m; subsequent differentiation and the factors 1/2 cannot cancel a power of 3. The term with no derivative on [ij]^m is precisely [ij]^m D_P U; its residual degrees are 0 at i,j and m at the other labels. Negative degrees need not be introduced. Thus every D_P descends after composition with the [all-scale sparse equal-degree functional ℓ_m](PAPER-II-TRIADIC-ALL-SCALE-CARTIER-DUAL-2026-12-20.md) to a functional on the full literal quotient N_(m,m+2) with values in A/81. This does not just test the plaquette-support matrix or a selected subset of cuts.

## 2. Match the low derivative masks before any division

The same sparse functional has evaluation η_m=ℓ_m(Θ_m) with 3η_m=54 mod 81, so η_m lies in {18,45,72} mod 81. Its sampled x-exponents t_i are multiples of q=m/9≥81. Consider a fixed term of D_P with x-derivative count δ_i∈{0,1,2} at each label; the y count is 2−δ_i. An input monomial of M_Q² with x-exponent ε_i contributes to the sampled output only through the exponent t_i+δ_i−ε_i of Θ_m. If δ_i≠ε_i anywhere, this exponent is either outside [0,m] or nonzero mod 3. By the [integral Pfaffian content argument](PAPER-II-ODD-PRIME-PFAFFIAN-CONTENT-2026-12-20.md), the affected alternating block has valuation ℓ, and its two other distinct block coefficients have combined valuation at least one (only one block coefficient is a unit). The affected coefficient of the already integral Θ_m is therefore divisible by 3^(ℓ−2)≥81. The derivatives in A cannot lower that valuation.

For matched masks, each label's derivative multiplier in the product is
```
(t_i+δ_i)_δ_i · (m−t_i+2−δ_i)_(2−δ_i)
   ≡ δ_i! (2−δ_i)! mod 81
```
with falling factorial notation. This is exactly the derivative multiplier obtained by applying the corresponding word to the degree-two residual monomial alone. The bound q≥81 is used precisely here; no lower triadic base is inferred. It follows that, for every P,Q,
```
ℓ_m(D_P(Θ_m M_Q²)) = η_m G_(P,Q) mod 81,
G_(P,Q) = D_P(M_Q²).
```
No Frobenius or differentiation of the original rational Pfaffian expression modulo 81 is used; it is the integral coefficient of Θ_m that is evaluated after the known valuation estimate.

## 3. All fifteen directions survive the one-digit loss

In the degree-two monomial basis, the invariant contraction Ω²/2! has antidiagonal entries (2,−1,2), while the bracket square couples the coefficients (1,−2,1). Multiplying these two matrices yields 2I. On the alternating cycle overlay of P and Q, the resulting contraction is one trace of a 3-dimensional identity for every component and one factor 2 per pair. Thus
```
G_(P,Q) = 8·3^(c(P,Q)),
```
where c counts alternating components, including a doubled common pair. Alternatively the exact replay expands all 225 polynomials and applies the derivative words coefficient by coefficient. Positive sign is independent of reversing an edge because the bracket power and derivative order are even.

Since η_m≡18 mod 27, dividing the coordinate values already known to lie in 27(A/81) by 27 gives a map into A/3 on the named span. Its evaluation matrix is exactly the adjacency B of disjoint perfect matchings: one overlay 6-cycle gives G=24 and a value 27 mod 81; two or three cycles give zero. For all ordered pairs the elementary enumeration of the fifteen matchings gives B²=4I+4J (each matching has eight disjoint matchings, and every two distinct ones have four common disjoint matchings). Over A/3 this is I+J, with J²=15J=0; thus B is invertible, independently verified by exact row reduction. This proves the announced surjection and minimal number of generators. The old integral cofactor proof gives 9Θ_m in the literal cut image, so multiplying by M_Q² keeps 9Θ_m M_Q² in that image. The detector vanishes on any threefold of the new named classes; it gives no proof that they actually have order three, and no claim of exact order nine at +2 is made.

The [exact Gram and adjacency replay](verify-paper-ii-triadic-squared-residual-2026-12-20.mjs) made 1,801 assertions. The all-scale part is the proof above plus the unchanged pinned equal-degree detector and old coefficient-valuation argument, not an extrapolation from the 15×15 table.

## 4. Attribution and decision

[HMSV, §2](https://arxiv.org/pdf/0909.3230#page=5) supplies the underlying bracket straightening; [Di Francesco](https://arxiv.org/abs/hep-th/9612026) treats Temperley–Lieb loop Gram determinants and provides precedent for loop evaluations, not the induced mod-81 maps on the unsaturated powered-cut quotient here. Neither basic Gram arithmetic nor transvectants are new. The result is an exact nontrivial extension of the matched residual calculation versus the audited precedents; global priority and independent external review remain open. Keep the frozen manuscript and readiness B. The next decisive Track B target is proportional residual descent or actual order-nine detection at +2; smaller input dimensions from another representation choice alone are not enough.

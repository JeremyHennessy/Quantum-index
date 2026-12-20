# Exact 7-local quotient in both audited sign sectors of the fifteen-pair cut

Track B · December 20 UTC · six equal degree-eight carriers, all fifteen literal seventh bracket powers. This closes two questions left open by the [all-pair survival calculation](PAPER-II-B2-FULL-PAIR-ORDER49-SURVIVAL-2026-12-20.md): the characteristic-zero rank and whether higher 7-primary factors are hidden above the modular precision. It gives the **complete localized quotient in the two tested characters**, not the two other characters, a theorem for moving degrees or a physics conclusion.

Let A=Z localized at 7, M the equal-degree invariant strand and J the sum of all fifteen literal bracket-power submodules. Let x be the character of (0 1) and y of (3 4), with x=−1. These are commuting involutions preserving the full pair sum. Since 4 is a unit, the projector (1−(0 1))(1+y(3 4))/4 commutes with the quotient. Then
```
(M/J)_(−,+) ≅ A^17 ⊕ A/(7)   ⊕ (A/(49))^3
(M/J)_(−,−) ≅ A^11 ⊕ (A/(7))² ⊕ (A/(49))^3.
```
These are noncanonical module isomorphisms; they do not assert an integral decomposition at primes other than 7. Each previously audited literal class remains a primitive generator of some order-49 direct summand in its own isotype: 7 times the class is nonzero, hence some order-49 coordinate is a unit modulo 7, and its free coordinates are zero because the class is torsion.

## Exact generic image rank, not a prime proxy

Use the same 369 integral target coordinates, based on the unimodular triangular ballot restriction in the preceding note. Reconstruct all 495 literal projected columns per character using the ambient bracket monomials and the residual degree-(1,1,8,8,8,8) ballot tableaux with depleted positions on the marked pair, with permutations of that degree vector across pairs. For the new exact rational calculation, process columns in order with one previously stored vector w per leading coordinate. If both v and w lead at i, set
`v ← (w_i/g)v − (v_i/g)w,    g=gcd(v_i,w_i),`
and divide out its common nonzero integer content. The update retains the residual rational direction modulo the accepted span and makes leading index strictly increase; no floating division or rank-from-one-prime inference is involved. A nonzero residual with unused lead was independent; each column reduced to zero lies in the preceding span. The two replays accept **73** independent columns each and reduce the remaining **422** to zero in each sector. They perform 11,875 and 12,787 primitive integer reductions for y=+ and y=− respectively.

## Local invariant factors and free part

The exact modulo-2401 reduction independently produces the following pivot counts:
| y | Valuation zero | Valuation one | Valuation two | Valuation three | Generic rank |
|---|---:|---:|---:|---:|---:|
| + | 69 | 1 | 3 | 0 | 73 |
| − | 68 | 2 | 3 | 0 | 73 |

At each stage reduce by unit pivots with invertible row/column operations, then divide the remaining block by 7 for the next stage. This is the usual local Smith valuation census: unit pivots remove valuation-zero invariant factors and dividing the remainder decreases every residual valuation by one. Because the counted factors already exhaust the now-proved rational rank, there can be no unseen nonzero factor of valuation four or higher. Working in ambient coordinates does not add any nonunit factor: the isotype is a direct summand and its complement is free over A. Casting rank and invariant factors in ambient coordinates therefore gives precisely the torsion of the projected quotient.

For the target dimensions, calculate the trace of each commuting carrier permutation on weight-zero minus weight-two; within an irreducible SU(2) summand of even highest weight >0 these weights each occur once and cancel, even on its multiplicity space. For a permutation with cycle lengths ℓ, its trace on a weight space is the coefficient counting constant-on-cycle occupation tuples: take coefficients of z^24 and z^23 in ∏_ℓ (1+z^ℓ+…+z^(8ℓ)). For identity, one transposition, and two disjoint transpositions, the resulting traces are 369, 21 and 9. The two isotypes here then have ranks (369−21+y·21−y·9)/4=90 or 84. Subtracting 73 gives free ranks 17 or 11.

## Prior work and significance

[HMSV, *The ideal of relations for the ring of invariants of n points on the line*, Theorems 2.1–2.2](https://arxiv.org/pdf/0909.3230#page=5) supply graphical generation and the integral straightening basis; their six-point presentation gives the classical Segre cubic. Those results provide the ambient ring, and the [marked factorization](PAPER-II-INTEGRAL-MARKED-KEMPE-FACTOR-2026-12-20.md) gives the interpretation by graded powers of collision ideals. Neither step by itself gives the Smith factors of the **sum of the fifteen powered cuts** in these particular characters. The contribution here is an exact finite calculation using those classical ingredients. It is not a claimed general new method or a certified first computation. The literature comparison does not establish absence from existing computations. Manuscript readiness remains B; no frozen material is changed.

[Exact replay](../verify-paper-ii-b2-full-pair-local-smith-2026-12-20.mjs) pins the earlier literal-source construction, verifies both exact ranks and both modular pivot sequences, and reconstructs the target dimensions independently by cycle traces. Computed signs do not imply a bound on the interacting Wilson transfer; no mass-gap obligation is advanced by this algebraic result.

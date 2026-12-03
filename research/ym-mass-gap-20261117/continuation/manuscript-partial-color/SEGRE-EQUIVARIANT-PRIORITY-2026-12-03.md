# Equivariant Segre denominator: direct prior-art consequence, not a survivor-rank theorem

December 3, 2026 • Track B, additive priority note. Frozen manuscript unchanged. Howard–Millson–Snowden–Vakil, [The relations among invariants of points on the projective line](https://math.stanford.edu/~vakil/files/0906.2437v1.pdf), §1, first page and Figure 1, give the classical equal-weight six-point hyperplane and symmetric cubic, with the two S6 actions related by the outer automorphism. Their [ideal of relations paper](https://ems.press/journals/jems/articles/4241) establishes the presentation. Thus not only the nonequivariant dimension but also the full ambient equal-label isotype dimensions follow from the classical presentation:

```
sum_n Tr(g | H_n) t^n =
 (1−sign(g) t³) (1−sign(g)t) /
 product_{cycles c of outer(g)} (1−(sign(g)t)^length(c)),
 H_n = Inv(V_n^tensor6).
```
Here the section-ring degree-one action is the outer pullback of the standard five-dimensional representation, twisted by sign. To distinguish projective from linear action, a transposition has trace +1 on H_1, directly by SU(2) weights; its outer image is three transpositions, with standard trace −1. A scalar difference between the projectively conjugate linear lifts is a character of S6, hence this fixes sign. The hyperplane removes the scalar direction of the six-permutation action; the invariant coordinate cubic transforms by sign under the twisted linear lift, giving the numerator. The inner ambiguity in the outer automorphism does not affect the cycle product. The transposition/three-transposition swap, the 3-cycle/two-3-cycle swap and the 6-cycle/(3,2,1) swap also follow by taking powers, using conjugacy class sizes, parity and order. Other types are fixed.

Independently, g commutes with SU(2), so its trace on the singlet is its trace on weight zero minus weight two (all nontrivial highest even weights occur once in each). In the product weight basis, permutations fix exactly the tuples constant on each cycle. Therefore it is [z^(3n)] minus [z^(3n+1)] of product_c (sum_(j=0)^n z^(length(c)j)); this recovers the same numbers without the invariant-ring presentation. [Exact fixture](../verify-ordinary-cut-gibbs-and-segre-character.mjs) agrees in all 770 cases (11 cycle types and 70 n values).

This proves an exact baseline denominator, including parity and nonidentity trace effects; do not claim that part as original. It does not compute the mixed moving-degree kernel/rank for the 15 pair and ten triple constraints, because the cubic presentation describes the ambient representation, not the overlaps in the sum of specified boundary-power subspaces. Those equivariant subspace inequalities require their own matching and relation arguments; the Cox ring comparison remains a reduction, not a completed originality determination. The genuinely interacting Wilson deletion remains a separate priority question. Readiness stays B.

# The first jointly varying three-parameter rank, with all t layers

December 8 UTC · Track B · additive. Solve the first mixed case in which all three parameters vary, with the j and shift intervals both of length two and *no cap on the number of t layers other than admissibility of the graph family*. It exhibits mixed relations that are invisible on all the previously solved coordinate faces.

## Exact statement

Use the [same full bracket lift](ALL-J-LAYERS-EXACT-FULL-LIFT-2026-12-07.md) and let k,j each range over 0,1 and 0≤t≤T. Denote by V_k the coefficient space with support T_q ∪ [(a−k,c+k)−T_q] and vanishing to order q+s+1 at (1,1). Assume q≥1, 0≤s≤q, a≥q+2, c≥q+1. In any admissible graph family with these supports, the full bracket rank is
```
4(T+1)h − (2T+1)h',   h=binom(q−s+2,2), h'=binom(q−s+1,2).
```
No total X,Y gap bound depending on T is used in the algebra below. For T=1 the rank is 8h−3h', compared to 8h−2h' if only the relations living on solved faces were used.

## The mixed generator and support-preserving decomposition

Treat A,B,W formally and write the arbitrary expression as P_0(A,B)+W P_1(A,B), with each coefficient of P_k in V_k and A/B degrees at most T/1. Put U=1−X, V=1−Y, L=V−U. After substituting the actual W=U(1−B)/(VB), clear the denominator VB. A relation then maps to
```
VB P_0(A,B)+U(1−B) P_1(A,B)=G C(A),
G=A(U+LB)−LB(1−B).
```
By the [primitive single-shift divisor proof](JOINT-SINGLE-SHIFT-TWO-POLE-RANK-2026-12-07.md) there are no other polynomial relations in the A,B chart. Degree B of the left side is ≤2, that of G is exactly 2 over Q[X,Y,A], and degree A is at most T. Thus C is a polynomial in X,Y,A, independent of B and of A degree ≤T−1. The case T=0 gives C=0 directly.

Evaluating this identity at B=0 gives P_1(A,0)=A C(A), and B=1 gives P_0(A,1)=A C(A); the factors U and V cancel as nonzero polynomials. Thus each coefficient of C is already in V_0∩V_1, with no denominators or coefficient-support erosion. Conversely the single **mixed** expression
```
S = (B−1)+A+W(B+A)
```
maps after denominator clearing to G, identically as a formal polynomial, so C S is always an admissible relation for any such C. Subtract it: the remaining identity after W substitution is identically zero in **formal** A,B, not merely on their rational graph. Its A coefficients split independently and satisfy the fixed-t, two-shift, two-j-layer problem already solved. Each contributes h', and these face relations have zero image under the cleared substitution. In contrast the mixed C S has image G C, nonzero for nonzero C. The two spaces of relations are therefore a direct sum. Nothing is inferred from pairwise independence alone.

## The exact mixed coefficient dimension

On the lower triangle the two supports agree. Their upper triangles intersect in (a−1,c)−T_(q−1): coordinate caps take minima, and the lower total degree a+c−q is shared. This upper triangle is disjoint from T_q by the stated margins. The [unequal opposing triangle calculation](JOINT-SINGLE-SHIFT-TWO-POLE-RANK-2026-12-07.md#unequal-triangle-evaluation-theorem) applies with q replaced by q+1, s unchanged and corner (a−1,c), giving the common coefficient dimension h' at vanishing order q+s+1. The full kernel thus has dimensions (T+1)h' from face relations plus Th' from the mixed generator. The [actual full lift](ALL-J-LAYERS-EXACT-FULL-LIFT-2026-12-07.md) is injective from the top coefficients for the whole family; no residual lower t0 polynomial survives the relation.

## Independent test and limitations

The fixture passed 88 raw matrix checks across 15,840 coefficient columns. It builds raw Taylor and cleared rational monomial matrices without using the solved decomposition. It includes zero-length t, minimal support corners, maximal vanishing and boundary cases where the extra term is nonzero. The argument is characteristic zero; finite-field rank computations are cross-checks. The case of more than two j layers or shifts simultaneously, the outside direct cuts, the entire 25-cut rank and priority remain unresolved. The next targeted extension is d=1 and arbitrary J; in that case the cleared quotient can carry B powers and the endpoint arguments alone no longer certify support for every coefficient. This is an additive counting proof, not a physical-energy result, external review or grounds to change readiness B or the frozen manuscript.

# The joint two-pole count at a single true shift

December 7 UTC · Track B · additive characteristic-zero proof. The [all-layer lift](ALL-J-LAYERS-EXACT-FULL-LIFT-2026-12-07.md) already treats the full polynomial chart, but its rank formula kept t fixed. Here both t and j vary. The proof is for **one** shift, not the intersection of several shifted families or with the direct cuts.

## Statement and exact algebraic divisor

Let q≥1, 0≤s≤q, and let the two disjoint coefficient triangles be T_q and (a,c)−T_q, where a,c≥q+1. Write A,B for the prefactors in the full-lift result, U=1−X,V=1−Y,L=V−U=X−Y. Fix a single shift (absorb its common W power). Take 0≤t≤T, 0≤j≤J with coefficient space P_(t,j)(X,Y) supported in those two triangles and vanishing to order q+s+1 at (1,1). Assume a+c−2q−1≥T. Use the exact dimension h=binom(q−s+2,2) from the [equal opposing triangles](EXACT-OPPOSING-TRIANGLE-JET-RANKS-2026-12-07.md). The rank of the whole rectangular family, in the actual full bracket polynomial whenever the graph parameters are admissible, is

    (T+1)(J+1) h − T max(J−1,0) binom(q−s,2),

where the last binomial is zero for q−s=0 or 1.

Indeed B=U/(U+VW) is transcendental over Q(X,Y), W=U(1−B)/(VB), and
    A=L B(1−B)/(U+LB).
For independent *formal* coordinate symbols A,B the vanishing ideal of this rational graph in Q[X,Y,A,B] is the single primitive polynomial
    G=A(U+LB)−LB(1−B).
To see primitiveness in Q[X,Y,B][A], the coefficient U+LB has no common divisor with L, B, or 1−B: the first uses the distinct linear factors U and L, the other two use its values U,V at B=0,1. Division over Q(X,Y,B) and the primitive polynomial lemma give the claim. Thus every relation is GQ, with deg_A Q≤T−1 and deg_B Q≤J−2 by separate leading coefficient multiplication in the integral domain. If either bound is negative there is no relation. This eliminates both poles jointly rather than counting independent constraints on one pole.

## The exact quotient support and Taylor order

Regard G as A+G_1, where G_1 is homogeneous of degree one in X,Y and not divisible by A, since at A=0 it equals LB(B−1). Write Q_m for the total X,Y-degree m part. The support gap of GQ has g=a+c−2q−1 consecutive zero degrees q+1 through a+c−q−1. Therefore A Q_m=−G_1 Q_(m−1) in that gap. Iteration and coprimeness imply A^g divides Q_q in Q[X,Y,A,B]. Since g≥T>deg_A Q, Q_q and every part across the gap vanish. Consequently the quotient splits into a low part of degree ≤q−1 and a high part of degree ≥a+c−q. There is no cancellation between their products with G.

The high quotient is supported in exactly the **allowed envelope** (a−1,c−1)−T_(q−2), with the convention T_(−1)=empty. To prove necessity without relying on monomial cancellation, the maximal X and Y degrees of G are both one over the field Q(A,B); maximal degrees add under multiplication. Their separate caps a,c therefore shrink to a−1,c−1, and the above minimum total degree gives the reflected triangle. Sufficiency follows by adding any of the exponent steps 0,(1,0),(0,1) of G. The low part similarly has allowed envelope T_(q−1). This asymmetric erosion is why the previously counted h′ for a one-pole division gives the wrong answer here.

In the (U,V) chart the polynomial G is homogeneous of exact order one over Q[A,B]. Order adds under multiplication, so the exact Taylor requirement for each coefficient of Q is order at least q+s (equivalently, all lower Taylor coefficients of the whole polynomial vanish). No coupling between its A,B coefficient slots remains. It suffices to count the space on the unequal opposing triangles with this order.

## Unequal-triangle evaluation theorem

Put a′=a−1,c′=c−1. The exponent set T_(q−1) ∪ [(a′,c′)−T_(q−2)] has exactly q² points. For q≥2, obtain two polynomials of degree q vanishing on both triangles by using binomial basis terms
    binom(u,i) binom(v,q−i) / [binom(a′,i) binom(c′,q−i)].
In the first linear combination assign weights (−1)^i binom(q−1,i) for 0≤i≤q−1. In the second assign (−1)^i binom(q−1,i−1) for 1≤i≤q. They vanish on the low triangle by degree of the binomial indices. At the upper corner normalized backward differences of total order at most q−2 multiply each weight by a polynomial in i of degree at most q−2. Alternating differences of order q−1 therefore vanish for both shifted index intervals, and triangular inversion proves vanishing on the entire upper triangle.

To check coprimeness of the degree-q leading forms, let f(z) be the form of their sum at (z,1); the second form is zf′(z)/q, coefficient by coefficient. The literal coefficient recurrence is
    (i+1)(a′−i) f_(i+1)=(i−q)(c′−q+i+1) f_i.
It gives
    z(1+z)f'' + [(c′−2q+2)z−a′]f′ − q(c′−q+1)f=0.
A multiple root away from 0 and −1 would leave an uncanceled lowest-order term of the second derivative. There is no root at 0, and at −1 all signed terms contribute positively. At projective infinity the second form has nonzero top coefficient. Thus the two leading forms are coprime; q=1 is immediate on the singleton point.

The quotient of the graded two-variable ring by these two degree-q forms is a complete intersection of total dimension q², since the intersection of their multiplication ideals is the ideal generated by their product. The leading ideal of the vanishing ideal contains these forms. Its total quotient dimension is also q²: evaluation on the finite distinct set is onto, and the associated graded preserves total dimension. Hence these graded ideals coincide and the filtered evaluation rank in degree r is exactly B(r)−2B(r−q)+B(r−2q), with B(r)=binom(r+2,2) for r≥0 and zero otherwise. At r=q+s−1 subtracting the rank from q² gives binom(q−s,2). Taylor coefficient conditions in X,Y are precisely these evaluation ranks, since the falling-binomial polynomials span the degree-r test space. Multiply by the independent T max(J−1,0) quotient slots to finish.

## Interpretation

This removes the overcount for a full t,j rectangle at a fixed shift, using the genuine supports and the full polynomial lift. Multi-shift relations have an additional W denominator clearing problem: this one-shift result cannot add their ranks or those of the direct cuts. No change to readiness B, originality status, the frozen manuscript, or the mass-gap argument. The [verification script](verify-joint-single-shift-two-pole-rank.mjs) constructs raw Taylor and output coefficient matrices independently, without assuming the divisor or the predicted support. The analytic proofs establish the characteristic-zero rank; 187 independent raw rank systems (26,334 columns) and 297 unequal-triangle rank comparisons corroborate finite instances.

# Paper II B.2: the matroid specialization fails on a literal triangle, not just by hypothesis

December 18, 2026 UTC · Track B priority continuation. The [auxiliary binary star attribution](PAPER-II-B2-POWERED-STAR-ATTRIBUTION-2026-12-18.md) is valid because the slopes can be lifted to a regular projective configuration and reduced by a regular hyperplane. That argument cannot be applied to the *actual* simultaneous multigraded powers.

Use the triangle X,a,b of ten-cut graph G10 (Xa,Xb,ab all belong to it), hence also of G11. On the actual all-first-coordinates-invertible chart, the three spinor brackets, up to units, are u,v,v−u, setting u=t_a−t_X and v=t_b−t_X. Work over the fraction field of the other parameters; this keeps the normal two-plane as a polynomial ring. The normalized triple has height two, not three; even after raising each member to a positive power the radical is still (u,v). This is also visible before localization: the three minors of the corresponding 2×3 spinor matrix vanish on the rank-at-most-one locus of codimension two. Thus the c=2 regular-triples assumption of [Geramita–Harbourne–Migliore–Nagel, Theorem 3.3, Example 3.4 and Theorem 3.6](https://arxiv.org/pdf/1507.00380) genuinely fails at a chart of the exact graph.

More strongly, the theorem's specialization identity **would be false** for this triple. In the variable model J₀=(xy,xz,yz) in K[x,y,z], one has

    J₀^(2)=(x,y)²∩(x,z)²∩(y,z)²
          =(xyz,x²y²,x²z²,y²z²).

The displayed generators follow by testing the three pair exponent sums ≥2, distinguishing all exponents positive from at least one zero. Under x↦u,y↦v,z↦v−u, the image of J₀^(2) has no element in normal degree two, and its degree-three part is the line Kuv(v−u). However, the intersection of the three specialized pair squares is (u,v)², since each pair spans the same two-plane, so it contains the full three-dimensional degree-two strand. Meanwhile the specialized *unpowered* multiplicative star J'=(uv,u(v−u),v(v−u)) equals (u,v)², not the intersection (u,v) of specialized pair primes. In particular the three-way identity in Theorem 3.6 cannot be copied by assigning symbolic powers after this specialization; even the Theorem 3.3 reduced intersection identity is lost.

This does NOT contradict their theorem, and is not the same as the existing ordinary-vs-separate graph powers calculation: here both the variable-model operation and its claimed specialized intersection are written exactly, on an actual graph triple. It does not show that the auxiliary omit-one resolution breaks after every nonregular specialization, and it does not compute the actual eleven-cut invariant rank. The specific literal support and finite-grade cancellation therefore remain a nontrivial comparison with priority unresolved. Credit the known binary theorem, keep the original paper unchanged, and retain readiness B.

[Structural fixture](../verify-wilson-thermal-matched-triangle-2026-12-18.mjs) independently verifies the monomial classification and the normal degree-two determinant.

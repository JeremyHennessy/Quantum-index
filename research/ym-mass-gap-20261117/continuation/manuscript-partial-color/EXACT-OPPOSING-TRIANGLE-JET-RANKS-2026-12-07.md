# Exact jet ranks for the opposing exponent triangles

December 7 UTC · Track B · additive characteristic-zero proof with separate numerical-rank verification. The full mixed rank, originality and mass gap are not resolved.

## Statement

Set Q=q+1. For integral a,c≥Q+1 let S consist of the lattice simplex u,v≥0, u+v≤q and its reflection (u,v)↦(a−u,c−v). The triangles are disjoint. The evaluation rank of degree ≤d polynomials on S equals

    B(d) − B(d−Q) − B(d−Q−1) + B(d−2Q−1),
    B(k) = (k+1)(k+2)/2 for k≥0, zero otherwise.

This includes exactly the a=341q,c=160q supports of [the coupled-jet construction](COUPLED-QUARTETS-JET-SUMSET-GAIN-2026-12-07.md). In particular the Newton envelope of the [internal referee](COUPLED-JET-SUMSET-REFEREE-AND-ENVELOPE-2026-12-07.md) is attained in every degree.

## Two explicit vanishing equations

For h=0,1 use the degree Q+h polynomial

    F_h(u,v) = Σ_(i=0)^Q [(-1)^i binom(Q,i) / (binom(a,i) binom(c,Q+h−i))]
                           · binom(u,i) binom(v,Q+h−i).

Every term vanishes on the low triangle by total degree of its binomial indices. At the upper corner (a,c) take r backward differences in u and s in v, with r+s≤q; the backward difference is f(u,v)−f(u−1,v) and likewise in v. The differences of binom(u,i) are binom(u−r,i−r) (zero if i<r). After division by the original corner values each difference coefficient contributes the polynomial (i)_r (Q+h−i)_s divided by (a)_r (c)_s, with falling factorials. The alternating binomial weights annihilate it since its degree is ≤q<Q. For a function on the reflected simplex, these corner differences determine every point value by triangular inversion (the corner-to-point grid for each difference stays in the simplex). Thus both F_h vanish on S.

## No common leading factor

Write f(t),g(t) for the top homogeneous forms of F_0,F_1 evaluated at (t,1). Both have degree Q in t. For the coefficients, g_i=f_i/(c−Q+i); hence f=(c−Q)g+t g'. The two homogeneous forms would share a finite projective root only if g has a multiple root other than zero, since both constant terms are nonzero.

From the absolute factorial denominators of the leading coefficients,

    (i+1)(a−i) g_(i+1) = (i−Q)(c−Q+i) g_i.

The recurrence implies the polynomial differential equation

    t(1+t)g'' + [(1+c−2Q)t−a]g' − Q(c−Q)g = 0.

This is a finite polynomial instance of the familiar [Gauss differential equation](https://dlmf.nist.gov/15.10#E1) after t↦−t; the recurrence proof uses no special-function root theorem. If g and g' both vanish anywhere except 0 or −1, the lowest nonzero term of g at that point yields a nonzero lowest term of t(1+t)g'' and cannot be cancelled. At −1 all the terms have the same positive sign. At projective infinity the leading form of F_0 is nonzero, even though the leading form of F_1 contains a factor v. This proves coprimeness over the algebraic closure. The restriction a,c≥Q+1 is used for positive nonzero denominators; no generic-position assumption was made.

## Hilbert function comparison

The degree filtration of evaluations on S has associated graded quotient of the two-variable homogeneous polynomial ring. The ideal of leading forms contains the homogeneous top forms of F_0 and F_1. The quotient by these two forms has cumulative dimension given by the formula above: in each degree the intersection of their two multiplication images is the image of their product, by coprimeness and unique factorization. This gives the upper bound. The previously proved row-wise Newton family gives the identical lower bound: in exact degree it supplies the counts 1,2,…,q+1,q+1,q,…,1 and no further terms. Hence equality. In fact the associated graded ideal is exactly the two-generated ideal. Cancelling leading homogeneous parts successively also gives generation of the affine vanishing ideal by F_0,F_1.

At L=q+s+1 with s=q/10, coefficient vectors with Taylor vanishing to order ≥L have dimension exactly (q−s+1)(q−s+2)/2. This replaces the previous s² uncertainty, and shows the maximum nonzero jet order 2q+1 is attained. Substituting the exact count into the previously checked sumset argument, even dropping the positive interval-overlap correction, yields at least 81q³/1000 distinct additional openings. Under the existing stated two-tail admissibility, direct-volume and actual-rank-stability results the resulting survivor ceiling is 101/128−81/131072000000. The small numerical improvement is secondary to exact filtration. No cross-family independence follows; next use the explicit generators to analyze the intersection of two differently oriented coupled families, rather than further tune the tiny decrement.

## Independent computational check and limitations

The companion JS script computes exact integer-scaled values of both vanishing equations on both triangles, checks the coefficient recurrence, and independently eliminates the evaluation matrix over a prime at each degree. It returned PASS 3490 assertions, including the actual proportional supports, small near-minimal parameters, and asymmetric placements. Such modular checks would not prove the upper bound over characteristic zero; the forms and coprimeness above do. The underlying finite-difference and hypergeometric tools are standard; no priority is claimed. Manuscript readiness remains B. This is not a result on physical low energies, the native stress trace, the full mixed Cox quotient, or Yang–Mills mass gap.

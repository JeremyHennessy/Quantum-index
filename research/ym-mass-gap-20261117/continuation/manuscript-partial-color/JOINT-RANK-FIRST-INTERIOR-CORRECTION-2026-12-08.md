# Five-layer resolution and first exact interior correction for the joint bracket rank

December 8 UTC · Track B, additive. Continue the [first joint rank](FIRST-JOINT-THREE-PARAMETER-RANK-2026-12-08.md) with two consecutive shifts k=0,1, all t=0,…,T and j=0,…,J; assume J≥1. Use the same support triangles and admissibility hypotheses of that report (q≥1, 0≤s≤q, a≥q+2, c≥q+1). As usual h=binom(q−s+2,2), h′=binom(q−s+1,2). We resolve the rank for J≤4, and give an exact correction at J=5 and an explicit characteristic-zero instance where it is nonzero.

## Change of variable: separate known relations from new ones

Let R=Q[X,Y], U=1−X, V=1−Y, L=V−U, and use the earlier equations for P₀(A,B)+W P₁(A,B). Clear VB and write the result as G C, with G=A(U+LB)−LB(1−B). Primitivity gives the same divisibility even with larger J; degree gives deg_A C≤T−1 and deg_B C≤J−1. Use b=B/(1−B), p_k=(1+b)^J P_k and c_B=(1+b)^(J−1) C. This is an invertible degree-bounded coefficient change. The exact equation becomes
    V b p₀ + U p₁ = [A(U+V b)(1+b) − L b] c_B.                  (1)
The cleared image of the left, coefficient by coefficient in A, has V times a V₀ coefficient and U times a V₁ coefficient in each interior b slot. Its b=0 coefficient is U p₁, and b^(J+1) coefficient V times that of p₀. The endpoint equations, equivalently B=0,1 in the previous proof, show that the first and last coefficients of c_B belong to V₀∩V₁. The kernel of the left-side map with zero right side has dimension (T+1)J h′ by the [exact fixed-t full-lift theorem](ALL-J-LAYERS-EXACT-FULL-LIFT-2026-12-07.md). Whenever (1) is solvable, its lifts form a coset of that kernel.

Put M=V V₀+U V₁ as a finite-dimensional vector subspace of R, not an ideal. Write l(f)=[Uf] and r(f)=[Vf] in R/M; extend coefficientwise. All interior equations are exactly the requirement
    [A+(A+1)b] l(c_B) + b[(A−1)+A b] r(c_B) = 0               (2)
since the endpoints already vanish in the quotient. The two scalar factors in (2) are coprime: over Q(A) their potential shared root b=−A/(A+1) is neither zero nor the root of the other linear factor, and both are primitive over Q[A]. Thus componentwise in a vector-space basis,
    l(c_B)=b[(A−1)+A b] d,    r(c_B)=−[A+(A+1)b] d
with polynomial d in (R/M)[A,b]. It satisfies deg_A d≤T−2 and deg_b d≤J−3. In addition the zero images of both endpoint coefficients force d₀=0 (from r) and d_(J−3)=0 (from l). In particular d=0 for J≤4, or T≤1. These are statements about actual joint relations, not an assumption that relations on coordinate faces generate everything.

## Compute the common zero-image coefficient space exactly

If Uf,Vf∈M, then f lies in V₀∩V₁. To see this, M is supported on terms of total degree at most q+1 or at least g=a+c−q; there is a nonempty missing interval q+2,…,g−1. At each missing degree e, the homogeneous components satisfy f_e=X f_(e−1)=Y f_(e−1), so both neighboring f degrees vanish. Thus f is supported at total degrees ≤q or ≥g. Further, M has X-degree ≤a and Y-degree ≤c+1 by the two support boxes, so Uf,Vf force X-degree ≤a−1 and Y-degree ≤c. The high triangle is therefore precisely (a−1,c)−T_(q−1). Each element of M vanishes to order ≥q+s+2 at (1,1); multiplying by U increases the exact vanishing order of any nonzero polynomial by one, so f has the required order ≥q+s+1. This is exactly the common support and vanishing condition, and the converse is immediate. Its dimension h′ is the unequal-opposing-triangle computation in the earlier joint report.

It follows that for J≤4 or T≤1 all J coefficients of c_B (at each A degree) lie in the common h′ space. They lift, by the old mixed expression S=(B−1)+A+W(B+A) multiplied by C; its j degree is within J. With the known zero-image fiber this yields the exact full rank
    2(T+1)(J+1)h − J(2T+1)h′.
The full bracket lift, when the underlying graphs are admissible, is the one already proved, not a new degree extrapolation.

## First interior effect, J=5

Now d=b e(A), with deg_A e≤T−2. Let I=r(ker l)∩l(ker r)⊂R/M. Necessity of e having coefficients in I follows by inspecting the b¹ coefficient of r(c_B), equal to −A e, and the b³ coefficient of l(c_B), equal to A e; the complementary images at those coefficients are zero. Conversely choose f(A),g(A) with l(f)=0,r(f)=e and l(g)=e,r(g)=0 coefficientwise. Set the b¹,b²,b³ coefficients of c_B respectively to −A f, (A−1)g−(A+1)f, and A g, with endpoints zero. They give exactly the images required by (2). Each equation in (1) can now be lifted separately since all interior coefficients belong to M. Distinct unknown e values give independent quotient directions, and e=0 is the known common-kernel case. The rank at J=5 is therefore
    12(T+1)h − 5(2T+1)h′ − max(T−1,0) dim I.

This correction is genuinely nonzero in the supported coefficient problem. For (q,s,a,c)=(2,0,4,3), the exact integer linear system for Uf∈M,Vg∈M,Vf−Ug∈M has 112 columns and nullity 16. The multiplicity of witnesses and the two f,g nullspaces contribute exactly 5h′=15: each of the three representations in M has the known h′ syzygy, and both f,g in the zero class lie in V₀∩V₁. Hence dim I=1 in characteristic zero. For (2,0,5,5), 143 columns and nullity 15 give dim I=0. The monomial bounds used in these systems follow from Uf,Vg∈M: f has X-degree ≤a−1 and Y-degree ≤c+1, g has X-degree ≤a and Y-degree ≤c; both have total degree ≤a+c. The script builds the Taylor conditions for the M witnesses directly and uses exact fraction-free elimination. It also reproduces the first extra relation in the independent raw finite-prime rational-image test (J=5,T=2, nullity 76 rather than 75).

## Scope

The derivation uses the earlier bracket lift and the classical invariant-ring setting (see [Howard, Millson, Snowden and Vakil](https://arxiv.org/abs/math/0607372)); it does not claim new classical bracket identities. The correction concerns this supported coefficient family, not the full 25-cut rank or any physical energy statement. The raw modular cross-check covers 120 small rank systems and 20,736 columns; characteristic-zero corrections in the two stated cases also had the separate integer calculation. Next: identify a support-geometric formula for dim I, or establish a map from this correction to an actual outside-cut overlap before improving global bounds. Frozen manuscript, external priority and readiness B remain unchanged.

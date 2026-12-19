# A finite residue certificate for genuine highest-weight-two pair cuts

December 19 UTC · Track B / Paper II B.2 · additive. The preceding [mixed-cut theorem](PAPER-II-B2-MIXED-POSITIVE-TRIPLE-TOWERS-2026-12-19.md) includes positive triple cuts but only singlet pair cuts. The new reduction treats the **true saturated pair channel through highest weight two** for balanced six weights n=2p^e. For p=5 and p=7, at each ordered pair of complementary ports, all tower residues fit in a two-dimensional space if the ports are distinct or a one-dimensional space if they coincide. This is not an ambient four-variable envelope; paired endpoints remain coupled. The following formula also explains how to test the original five classes in the enlarged quotient.

## Genuine saturated channel

Fix the distinguished pair i,j. The characteristic-zero Clebsch–Gordan filtration of Sym^n⊗Sym^n gives the bottom two channels as the image of multiplication by [ij]^(n−1) on pair endpoint degrees (1,1). The input Sym¹⊗Sym¹ splits into weights zero and two, so this is exactly the claimed cutoff, not a fixed vector of the spin-1 channel. Dehomogenized division by [ij]^(n−1), monic in x_i, preserves coefficients over Z_(p) whenever the input is divisible in characteristic zero. The two endpoint degrees after division are at most one, since degree in x_i and x_j is additive in the polynomial ring. Rehomogenizing recovers the invariant. Thus using the saturated degree-(1,1,n,n,n,n) invariant lattice before multiplication gives precisely the saturated original pair cutoff.

Classical bracket products span the integral lattice. Specifically, [Howard–Millson–Snowden–Vakil, §§2.2 and 3.1, pp. 4 and 6–7](https://math.stanford.edu/~vakil/files/HMSVIfinal0228.pdf#page=6) identify the multidegree via the Plücker coordinates; the standard two-row tableaux form the characteristic-zero basis. For a fixed content the top-row multiset determines the complementary bottom row, hence each semistandard product has a distinct monic leading monomial under lexicographic ordering in x. Triangular subtraction proves integral spanning in the literal saturated coefficient lattice. Nothing requires characteristic-p semisimplicity.

For complementary labels (u,v,w,z), the residual pair ports may connect to each other, giving an old singlet column, or to two complementary labels a,b (possibly equal), giving

    [ij]^(n−1)[ia][jb] D_(a,b) P^m Q^(n−r−m),
    P=[uv][wz], Q=[uw][vz],
    r=1 (a≠b), r=2 (a=b), 0≤m≤n−r.

Here D_(a,b) is [cd] on the other two complement vertices when a≠b, and the product of three pairwise brackets on the complement of a when a=b. To check completeness, for any complementary edge-multiplicity array with degrees d_s=n−1_(s=a)−1_(s=b), each difference of opposite edge multiplicities is (d_l+d_m−d_f−d_g)/2. Subtract the required positive excess on its edge. The three opposite matchings then have nonnegative equal exponents on each matching; their products give the full remaining multigraph. The third matching is a signed linear combination of P,Q by Plücker, proving the finite generating formula. One can use unordered ports in the literal base computation: swapping the ports changes the bracket product by a multiple of [ij][ab] and therefore by an old singlet column. All label choices are included.

## Coarse extraction without a growing ambient box

For ℓ=p^(e−1)>1, Frobenius splits [ij]^(n−1) into [ij](y)^(2p−1)[ij](x)^(ℓ−1), y=x^ℓ. Only the two mixed terms of [ia][jb] have total degree ℓ in i,j after multiplying by the residual [ij]^(ℓ−1); zero or two attached endpoint variables would give totals ℓ−1 or ℓ+1. All binomial coefficients of [ij]^(ℓ−1) are +1 mod p after their signs, so the first extraction couples the two outputs exactly:

    −[ij](y)^(2p−1) P(y)^A Q(y)^B ( y_i H_b(y)+y_j H_a(y) ).

The two inputs are (x_b D_(a,b), x_a D_(a,b)). The high exponents A,B arise by dividing the two matching exponents by ℓ. Their sum is 2p−1−c, with c=0 or 1. To obtain both H components, apply successive maps
    L_(s,t)(H)=C_p(P^s Q^t H)
to the vector of two coefficients, using the matching exponent digits from least significant to most significant. Here C_p annihilates monomials unless all four exponents are divisible by p, in which case it divides the exponents by p. Frobenius proves this at each step; individual degrees of H never exceed two, since each matching is multi-affine and 2+2(p−1)=2p.

With preceding carry c_in and next carry c_out, digits s,t satisfy
    s+t+c_in=goal+p c_out.
The first goal is p−r and all remaining goals are p−1; initial carry is zero. This records precisely n−r=(2p−1)ℓ+(ℓ−r): neither dropping the carry nor uncoupling H_a,H_b is valid. Taking the least invariant span by carry after the first step gives an all-depth enclosure in only 2·3⁴ coordinates per ordered port pair. It retains at most two independent residual columns for distinct ports (both carry zero), and one for coincident ports (carry one only), for each p=5 and p=7. For distinct ports the full low support is paired squarefree degree two; for equal ports it is spanned by the original coupled degree-four seed (x_a D, x_a D). Dimensional closure is by exact modular transitions and basis reductions, not by comparing output ranks at a few tower depths.

## Separate checks and scope

The [independent coefficient replay](../verify-paper-ii-b2-positive-pair-digit-closure-2026-12-19.mjs) checks the finite carry closure for every ordered port assignment, and calculates 1,664 literal matching residuals by an independent direct coefficient formula with a single free edge index and Lucas binomials (6,250 exact assertions). The literal comparison is exhaustive for one and two residue digits and samples extreme and interior cases at three; the finite invariant span proof, not that sampling, supplies general depth. Hₐ,H_b are interpreted only as coefficient data, not as characteristic-p orthogonal projections.

## Decisive base-grade result: different answers at 5 and 7

At k=p we used the **complete invariant coefficient space**, not the old two-active projection. The [independent fixed-three-point replay](../verify-paper-ii-b2-positive-pair-base-chart-2026-12-19.mjs) evaluates the first three homogeneous carriers at (1:0), (0:1), (1:1), retaining all three other coordinate polynomials. This evaluation is injective on invariant reductions because any distinct first three projective points over the algebraic closure can be moved there by a projective transformation; the homogeneous scalar and determinant factors of bracket products are units on this open chart. Zero there would therefore imply the original polynomial is identically zero. The argument applies also over F_p, since the bracket covariance relations are integral. Injectivity modulo p and the saturation of the original invariant lattice also make this chart injective modulo p², by division and a second reduction. Thus a relation detected here is in the true finite residue quotient, not merely a failure of a coarse projection. Divided witnesses are computed from the exact relations at modulus p² before division to F_p, and at modulus p³ before division for the p² test.

| p | Singlet pairs + positive triples; then + witnesses | Positive pairs + singlet triples; then + witnesses | Positive pairs + positive triples; then + witnesses |
|---:|---:|---:|---:|
| 5 | 225 → 230 | 420 → 420 | 510 → 510 |
| 7 | 285 → 290 | 660 → 665 | 750 → 755 |

Both pivot orientations agree. At p=7 every one of the five classes still splits off at k=7 in the joint enlarged quotient, by the same reduction/retraction argument as the previous theorem. At p=5, k=5, every one of the images is zero **modulo p in the actual enlarged quotient** even without positive triple sectors. They cannot split as a copy of (Z/5)^5. The [modulus-25 lift](../verify-paper-ii-b2-positive-pair-mod25-chart-2026-12-19.mjs), also with two pivot orientations, shows that every witness is already in L+25V, where L is either tested enlarged sum containing positive pair cuts. After 420 or 510 unit pivots, respectively, there is no new nonunit pivot, before or after the witnesses are added. Thus each witness maps into 25 times its actual quotient; if one of the order-five images is nonzero, it is carried by elementary divisors of order at least 125. This is not proof of its exact integral vanishing, and it does not assert a result for every higher 5-tower grade.

In particular an extension of the old simultaneous splitting to both towers with positive pair channels is false already at its first 5-grade. The carry method makes the high-grade comparison finite but the actual joint ranks beyond the stated grades must be distinguished from any projected failure. The classical ingredients are credited above; the checked new point is the saturated selected-channel comparison and the prime dependence, not a theorem about the entire invariant-ring ideal. No change to external priority, readiness B, frozen manuscript, Wilson spectral energy or the mass gap.

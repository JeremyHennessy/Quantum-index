# Five torsion classes survive the first positive triple cutoff and all singlet pair cuts

December 19 UTC · Track B / Paper II B.2 · additive. For p=5 and p=7, at every k=p^e, e≥1, and balanced six carrier weights n=2k, all five p-primary classes from the ten singlet-triple columns split off after adding **all fifteen genuine spin-zero pair cuts and all ten saturated triple cuts through highest weight two**. Neither of the two earlier separate splitting statements implies this result. A new coefficient projection that stabilizes after at most one extra residue step at any fixed triple cutoff supplies the all-grade part. No positive pair cutoff is admitted.

## 1. A 7-coordinate projector for a triangle

Write [ij]=x_i−x_j, use A=Z_(p) and the literal associated polynomial box with its saturated invariant lattice. In an ordered triple of variables x,y,z set Δ=(x−y)(x−z)(y−z). Define C_p to keep only monomials with all exponents divisible by p, replacing each of those exponents by its quotient by p. Work in F_p. For a polynomial h with individual degrees ≤2 set

    L(h)=C_p(Δ^(p−1) h).

Because the total degree of Δ^(p−1) is 3(p−1), and the input triple degrees run from 0 to 6, only its degree-three terms survive when p≥5. Their seven exponent tuples are (1,1,1) and the six permutations α of (2,1,0). For an output exponent tuple α of the latter type, the zero coordinate forces the corresponding input coordinate to be zero, and the two coordinate forces the input coordinate to be two because Δ^(p−1) has individual degrees at most 2p−2. Thus the *only* input here is α itself. Its coefficient is +1: the extremal output of Δ^(p−1) is a product of three extreme bracket powers, with sign +1 since p−1 is even.

For the central output (1,1,1), symmetry of Δ^(p−1) reduces the calculation to a central input and one boundary input (2,1,0). For the central input expand in the x exponent i of the first bracket. To hit the desired exponent p−1 of x in Δ^(p−1), the second bracket contributes x^(p−1−i) and the third contributes y^i. Modulo p the product of three coefficients, including all signs, is 1 for each i=0,…,p−1 by binom(p−1,j)≡(−1)^j. The coefficient is 0. For the boundary input (2,1,0), the target exponents in Δ^(p−1) are (p−2,p−1,p). The second bracket now contributes x^(p−2−i), the third still contributes y^i, and the signs again cancel for every i=0,…,p−2. The result is −1. Consequently

    L(x^α) = x^α − xyz   for each boundary tuple α;
    L(xyz) = 0.

In particular L is an exact idempotent on the whole input box. This is literal coefficient arithmetic, **not** a reduction of a Clebsch–Gordan orthogonal projector. It does not require a characteristic-p invariant averaging operator.

## 2. Transport at all tower grades and any fixed triple cutoff

For complementary triples U,V put F=Δ_U Δ_V and P_U=L_U⊗L_V. By disjoint factorization this is exactly C_p(F^(p−1)·) on the six-variable box with individual degrees ≤2. Earlier [fixed triple-cut arithmetic](PAPER-II-B2-FIXED-TRIPLE-GROWING-2026-12-19.md) identifies the saturated channel through highest weight 2r with columns F^(k−r) G, where G ranges over the corresponding true saturated degree-(2r,…,2r) lattice. The six-variable coefficient maps here are taken after dehomogenization, keeping the exact homogeneous grade as a constraint.

Set ℓ=p^(e−1). For 1≤r≤ℓ and ℓ₀ any p-power in [r,ℓ], first extract at ℓ₀ from F^(ℓ₀−r)G. The output H is in the box of individual degrees ≤2. The remaining high powers are exact Frobenius factors modulo p. If ℓ>ℓ₀, every subsequent single-p step turns H into P_U H. Indeed F^(p^a−1)=F^(p·(p^(a−1)−1)) F^(p−1), so the first factor is in the p-subring and the residual map is P_U. Because P_U is idempotent, **one** such step stabilizes all future residual coefficients. The full coarse output at a fixed sufficiently large tower grade is therefore F(y)^(p−1) P_U H, independent of further refinement. This is a fixed finite reduction for every fixed r, not a conclusion about whether any given positive cutoff preserves torsion. When e=1 one uses the literal grade at k=p instead.

For r=1 and odd p the ten literal generators in each true saturated cut are F and the nine

    G_(i,a)=[jk]²[bc]²[ia]²,
    {i,j,k}=U,  {a,b,c}=V.

Their saturation at odd primes is supplied by the exact −64 full-rank minor in the prior fixed-cut result. P_U F=F. In G_(i,a), only the mixed term of [ia]² has degree three in each triple. Each factor x_i(x_j−x_k)² is fixed by L (two boundary coefficients +1 and central coefficient −2). Thus

    P_U G_(i,a)=−2 x_i x_a [jk]²[bc]².

This formula retains the coupled complementary coefficients and avoids the much larger arbitrary ambient envelope. It was checked against literal two-step residue extraction over every labeled cut. In the second projection retaining exactly two coarse exponents active mod p, the singlet F^p columns vanish. For the positive triple input one uses F^(p−1)G_(i,a) at e=1, or F^(p−1)P_U G_(i,a) for every e≥2.

## 3. Combined exact rank and splitting

The earlier [true spin-zero pair tower comparison](PAPER-II-B2-TRUE-PAIR-TOWERS-2026-12-19.md) gives the full set of pure pair columns at e=1, and the same plus an explicit four-cycle residual envelope at e≥2. Add **all** nine projected positive triple generators for **each** of the ten partitions to each set. Keep all 15 pair cuts, including couplings across different pairs of active coordinates. Add the five divided relation representatives W only afterwards. Their coefficients pass through the first tower projection by the prior p² congruence before division by p.

| p | Base joint rank | Base joint + W | Lifted joint envelope rank | Lifted joint + W |
|---:|---:|---:|---:|---:|
| 5 | 210 | 215 | 360 | 365 |
| 7 | 270 | 275 | 480 | 485 |

The [exact combined replay](../verify-paper-ii-b2-mixed-positive-triple-towers-2026-12-19.mjs) constructs the six-variable polynomials in literal exponent coordinates. It independently divides the coefficients modulo p² before reducing the five witnesses, checks the closed residual formula and its second extraction, and verifies the ranks with opposite monomial-pivot orders (175,358 assertions), plus 6,561 direct triangle-box checks. This is a rank statement about the projected separator, not the entire invariant quotient's Smith form. All five independent classes are already killed by p in the true quotient because their multiples lie in the original rank-one sum. Independence even modulo p in that quotient (shown by the projected enlarged rank) supplies a linear retraction to their span after reduction and hence a split (Z/p)^5 summand over A.

## Scope and priority

This extends the genuine zero-cut result to the complete saturated first positive **triple** cutoff. It does not admit positive pair sectors, classify the remaining torsion, or give a proportional cutoff result. Even with the stabilized algorithm, the joint rank needs a separate proof at further cutoffs and primes. [Howard–Millson–Snowden–Vakil, Theorems 1.1–1.2](https://arxiv.org/pdf/0909.3242#page=1) give invariant-ring relation ideals over a localization that inverts 5 and 7; that is neither the present selected integral fusion quotient nor evidence of priority. Frobenius, bracket relations and the binomial identity are standard; the precise simultaneous splitting is internally supported, external originality unresolved. Frozen manuscript unchanged, readiness B. No physical energy or mass-gap claim.

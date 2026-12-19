# Genuine pair cuts preserve triple-singlet torsion on the 5- and 7-towers

December 19 UTC · Track B / Paper II B.2 · additive. The [ambient pair obstruction](PAPER-II-B2-AMBIENT-PAIR-ERASURE-2026-12-19.md) does not survive restoring the true four-carrier invariant coefficients. For p=5 and p=7 and every e≥1, put k=p^e and n=2k. In the natural quotient map from the sum I of the ten spin-zero triple cuts to the sum I+L of those cuts and **all fifteen genuine spin-zero pair cuts**, all five order-p classes survive and split off. This is not an all-odd-prime assertion and does not admit positive cutoffs. The qualification "all fifteen" matters: it is one simultaneous calculation, not fifteen tests taken separately.

## 1. Actual integral pair channels

Use the balanced six-carrier lattice V in characteristic zero, saturated inside the dehomogenized individual-degree-n polynomial box M over A=Z_(p). A pure spin-zero pair i,j factors as [ij]^n times an invariant of the other four carriers, with [ij]=x_i−x_j after dehomogenizing. If the complementary labels are u<v<w<z, put P=[uv][wz], Q=[uw][vz]. The exact integral basis of the complement consists of P^aQ^(n−a), 0≤a≤n. To see this, the Clebsch–Gordan decomposition of two equal labels gives dimension n+1 over the rationals; the listed n+1 products have distinct lexicographic leading monomials x_u^n x_v^(n−a) x_w^a with coefficient 1. Repeated subtraction of the highest leading row proves primitivity over A in the actual polynomial box. The extra [ij]^n is monic in its leading monomial and supported on disjoint variables, so the same leading-coordinate test gives the full saturated pair lattice. No characteristic-p orthogonal projection is used.

## 2. Lift the residue comparison to every grade on a chosen tower

Put ℓ=p^(e−1). Select monomials with all six exponents divisible by ℓ and replace x_m^ℓ by y_m. On the resulting box select only those monomials for which **exactly two** y exponents are nonzero modulo p. These are linear coefficient maps over F_p, not equivariant operators. The tower [spin-zero theorem](PAPER-II-B2-SINGLET-PRIME-POWER-TOWER-2026-12-19.md) gives five integral divided relation representatives t_j=(F_extra^k−Σ_b c_jb F_b^k)/p. Its congruence at precision p² shows that the first coefficient map sends t_j modulo p to exactly the exponent-p representatives in y; it sends I to the pure Frobenius columns F_U(y)^p, which vanish under the second projection. Dividing a congruence only known modulo p would not justify this step.

For a true pair column write a=Aℓ+s with 0≤s<ℓ. Since the factor [ij]^n is in the x^ℓ subring modulo p, it passes unchanged after replacing its variables with y. For s=0 the first extraction gives precisely the exponent-p genuine pair column. For 0<s<ℓ, extract from the complementary factor

    P(x)^a Q(x)^(2k−a)
        ≡ P(y)^A Q(y)^(2p−1−A) P(x)^s Q(x)^(ℓ−s)  mod p.

In the last factor every complementary exponent lies in [0,ℓ]. For all four to be multiples of ℓ each vertex must take either every one of its incident powers or none. Both matching exponents are positive, and their union is a four-cycle, so the only choices give full exponent ℓ on {u,z} or {v,w}, and zero on the other two. Each coefficient is (−1)^ℓ=−1 for the stated ordering. Thus the extracted pair column differs only by sign from

    [ij](y)^(2p) P(y)^A Q(y)^(2p−1−A) (y_u y_z + y_v y_w),   0≤A≤2p−1.

This is an **upper enclosure**, not an assertion of invariance for the high coefficient. Its essential difference from the earlier ambient erasure is that there is only this controlled additional family, rather than all complementary polynomials. At e=1 the additional family is not needed. All projections respect individual exponent bounds 2p after the first step.

## 3. Exact finite certificates

The linked replay constructs literal bracket powers, exponent-one integral relations, their exact divisions before reduction, both families for all fifteen pairs and the common two-active-residue projection. The following ranks are over the indicated prime field; W comprises all five projected divided witnesses. The enlarged rows are the pure and extra families together. Both increasing and decreasing monomial-pivot eliminations give the same result. The main replay makes 925,081 exact assertions, plus a separate direct repeated-multiplication check of the four-cycle residue extraction.

| p | genuine pair rows | genuine pair rows + W | enlarged pair rows | enlarged pair rows + W |
|---:|---:|---:|---:|---:|
| 3 | 60 | 60 | 150 | 150 |
| 5 | 120 | 125 | 270 | 275 |
| 7 | 180 | 185 | 390 | 395 |

For p=5 and p=7 the five witnesses are therefore independent modulo the enlarged projected envelope, hence also modulo the true I+L at every tower grade. Each is killed by p in V/(I+L), because its exact p-multiple is an I relation combination. Since the five images remain independent even in (V/(I+L))/p(V/(I+L)), choose a linear map from that F_p vector space to the span of the five images acting as the identity on that span. Composing with reduction proves splitting over A. This distinguishes an order-p subgroup from order-p classes buried in p²-primary factors.

For p=3 the two-active projection does not separate the witnesses even in the pure configuration at the base tested grade; the report does not infer actual torsion vanishing from this failed separation. Positive pair cutoff and simultaneous positive triple cutoff are **not** included. In particular, the triple-only positive-cutoff splitting and the present mixed zero-cutoff splitting cannot be combined for free.

## 4. Literature and scientific scope

Howard–Millson–Snowden–Vakil's [integrality paper, Theorems 1.1–1.2](https://arxiv.org/pdf/0909.3242#page=1) studies the global invariant-ring relation ideal, and its stated integrality base inverts 12!. It supplies the conventional bracket/invariant setting, not the selected-channel 5- and 7-primary splitting here. Inverting 12! removes rather than detects the order-5 and order-7 classes, and the ideal presentation is not a basis comparison for these particular sums. The four-carrier invariant basis and Frobenius lifting are standard ingredients; what is proved here is the explicit combined selected-cut comparison for two towers. Scientific priority remains unresolved; internal exact checks are not external refereeing. The frozen manuscript remains unchanged and readiness stays B. This result does not concern a lower bound on Wilson energies or the physical mass gap.

[Exact replay](../verify-paper-ii-b2-true-pair-towers-2026-12-19.mjs).

# Exact mixed rank for two pair collisions and five triple cuts

December 6, 2026 UTC · Track B · base `1ad312d08fa228e3eeae5ef80622bdc1c8f55a70`. This is a new cut subfamily relative to the [two-pair, four-triple result](EXACT-TWO-PAIR-FOUR-TRIPLE-NODE-JET-RANK-2026-12-06.md). An exact local plane ideal, rather than its tangent alone, makes the extra cut possible. This is a kinematic result; no full 25-cut, originality, or physical-energy claim is made.

## Statement

For equal SU(2) highest weights n, use pair cuts 01,45 and triple cuts 024,025,034,035,014, each taken modulo complementary equivalence. Allow a pair cutoff K₂<n and a triple cutoff K₃<n. Write q=⌊K₂/2⌋, A=n−q, and k for the largest nonnegative integer at most K₃ with parity n (omit triple spaces if there is none). Set b=(n−k)/2, m₀=min(⌊b/2⌋,A−b), m₁=min(b,A−b). Assume
```
m₀+m₁ > 2k,   K₂+k < n,   A > k.
```
Then the sum of all seven ranges has rank exactly
```
2R₂ − J₂ + 5R₃,
R₂ = (n+1)(q+1)² − q(q+1)(q+2)/2,
J₂ = (q+1)² + q(q+1)(2q+1)/3,
R₃ = binom(k+3,3).
```
The surviving dimension is D_n=((n+1)³+n+1)/2 less this rank, because the common orthogonal kernel is the annihilator of the sum. The pair intersection has rank J₂ as before; the five triple ranges are direct and disjoint from the pair sum. When K₂=K₃=⌊n/4⌋, all conditions hold for n≥16. Indeed q≤k then, so A−b≥b and m₀+m₁≥3b/2−1/2≥9n/16−1/2>n/2≥2k. The other two bounds follow from k≤K₂≤n/4 and q≤n/8. This does not change the strongest existing full-family limits.

## 1. Two anchor jets and their exact ruling divisors

Take p=012 and p′=013 as anchors, with plus/minus split implicit. The pair planes 01 and 45 are incident to both, so both pair ranges vanish to order A at each anchor by the preceding proof. The nine other split nodes lie on the 3×3 ruling grid in the tangent quadric. The four outside nodes 024,025,034,035 are exactly the 2×2 rectangle left after removing the rows of these two common planes (one in each ruling). The extra node 014 is on 01 and not on 45. At p its other ruling plane is 35, which meets the outside rectangle at 024,035. At p′ its other ruling plane is 25, which meets that rectangle at 025,034. These incidences follow by checking which named carrier pair is internal to each split. The two outsiders not on the respective contaminating plane both lie on the other column with distinct rows. Every outside node is therefore in the good column at exactly one anchor.

Use the classical balanced local coordinates x₁,x₂ and y₁,y₂ from the [collision chart](SEGRE-COLLISION-IDEAL-IDENTIFICATION-2026-12-03.md). At each anchor the exact contaminating plane is one linear form l(x)=0 or l(y)=0, not just a ruling of the initial tangent form: it is the collision of two carriers in a collapsed block with affine coordinates pinned at 0, or in the reciprocal block pinned at ∞. After choosing a nonvanishing all-cross line-bundle trivialization, each section is a formal torus-invariant series with homogeneous bidegrees (d,d). Restricting the polarization Q_q to an incident original plane is identically zero by the [matching-plane formula](COMMON-QUADRATIC-NODE-PRESENTATION-2026-12-03.md). Its trivialized pullback is therefore divisible by the **exact** linear coordinate l in the formal x,y ring: the restriction vanishes for the stable dense collision locus and continues as an identity to the formal chart. Thus every homogeneous piece of Q_q^b g_q from the three contaminated nodes is divisible by l^b. No cancellation of first-order terms can undo this higher-order divisibility.

## 2. Separation after the quotient

For any relation between the selected ranges, the full 3×3 grid argument at either anchor forces all five pulled-back g_q to order at least m₀: at initial coefficient grade ℓ<m₀ the pair sum has order >b+ℓ, and independent Hermite spaces on both rulings forbid a relation. There is no owning triple at either anchor. Orders in this torus chart equal ordinary orders at the projected points, by the same associated-graded submersion argument as in [the ten-triple proof](ALL-TEN-TRIPLE-NODE-JET-DIRECTNESS-2026-12-06.md).

At an anchor now reduce the formal equation modulo l^b in the full x,y ring. All three contaminated triple terms are eliminated **in every degree**, while the pair sum still makes no contribution below degree A in the balanced grading. For a least remaining coefficient order ℓ<m₁, the good column has leading multiplier (l′)^b, l′ coprime to l, and coefficient degree ℓ<b in that ruling variable. Multiplication by (l′)^b is injective on these degree-ℓ coefficients modulo l^b: divisibility of the product by l^b would require the coefficient itself to be divisible, impossible except zero. The two distinct row terms are independent in the other ruling by the two-point Hermite inequality 2(ℓ+1)≤b+ℓ+1. Tensoring gives a contradiction. The two good coefficients consequently have ordinary order at least m₁ at the projected anchor. This quotient argument is necessary; a leading-grid calculation alone would not exclude spillover from lower-order relations in the other column.

For each outside q the projections of p,p′ lie on opposite rulings of the smooth target Q_q=0, since q belongs to neither common plane. Hence its projected coefficient g_q restricts to a bidegree (k,k) section with two opposite-coordinate vanishings of respective orders at least m₀,m₁. An allowed monomial would need total affine exponent between m₀ and 2k−m₁ (or the reversed assignment), impossible by hypothesis. Divide by Q_q; each ordinary order decreases by exactly one at the smooth target points, and degree falls by two. The strict margin increases by two at each division. Therefore g_q=0 for all four outside nodes.

## 3. The last triple and the two commuting pairs

For q*=014, a total triple weight ≤k requires weight of the internal pair 01 at least n−k by Clebsch–Gordan. This triple range is annihilated by the soft pair projector P_01 since K₂<n−k. If a vector from it lay in ran P_01+ran P_45, applying (I−P_01) would place it in ran P_45 because the disjoint pairs commute. Pair 45 crosses the splitting triple 014. The [mixed intersection formula](MIXED-SOFT-INTERSECTION-2026-12-03.md) then gives zero intersection: division by [45]^A lowers the allowed triple weight to k−A<0. Thus the last triple cannot contribute a relation. The unchanged pair ranks and intersection follow by coupling the three disjoint pairs and summing over their pair weights.

## Verification and attribution

Separate internal mathematical review checked the exact plane-coordinate divisibility, the quotient Hermite step, the complementary incidence and the last mixed intersection. The [independent exact arithmetic fixture](verify-exact-two-pair-five-triple-node-jets.mjs) uses actual bracket invariants at n=16,K₂=K₃=4; 862 witnesses reach ranks 263,298,333,368,403,438 modulo the prime 65519, hence certify characteristic-zero lower bounds meeting the formula. It also validates 1009 finite label inequalities, not used in the growing proof.

The local chart is due to [Howard–Millson–Snowden–Vakil, §4 and Lemma 4.3](https://math.umd.edu/~millson/papers/hmsvfinalversion.pdf#page=18); the classical Segre plane and node geometry is documented in [Dolgachev, §2](https://arxiv.org/pdf/1501.06432#page=3). Binary Hermite interpolation and Clebsch–Gordan are standard. The project result is the specific growing-degree mixed subfamily rank from the exact-divisor filtration; scientific priority is not established. Neither the frozen manuscript nor readiness B changes. The next structural test is whether a **second** triple from a removed ruling can be added without making an outside coefficient bad at both anchors, or whether the resulting kernel can be identified exactly instead of assumed absent.

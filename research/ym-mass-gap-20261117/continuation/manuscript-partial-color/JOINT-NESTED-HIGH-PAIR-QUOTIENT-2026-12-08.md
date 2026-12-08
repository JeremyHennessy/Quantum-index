# A single quotient now pays both nested matchings and all four common triples

December 8, 2026 UTC · Track B additive. In the same characteristic-zero progressing family, the **entire actual shifted two-tail image** is injective modulo the single sum of all nine soft ranges
```
04, 05, 14, 15, 23, 014, 015, 045, 145.
```
The [first nested quotient](NESTED-FOUR-PLUS-TWO-COLLISION-2026-12-08.md) and its [opposite matching](ALTERNATE-NESTED-PAIR-QUOTIENT-2026-12-08.md) each paid seven ranges, but neither could be added to the other by a valuation floor. Here a common *high pair-23 color projection* retains the entire image injectively. An exact multidegree factor on that projection then separates it from **both** pair matchings simultaneously by ternary interpolation. This counts no directions twice; it does not determine the rank of the nine-range sum in every color band or the full 25-cut rank.

## 1. Preserve the whole image by a common physical-group representation projection

Use the [full shifted bracket image](ALL-J-LAYERS-EXACT-FULL-LIFT-2026-12-07.md) without assuming independence of its input slots. Write q∈10ℤ_{>0}, m=20q, h=q/10, n=32m, and K=8m. Let I={0,1,4,5} and J={2,3}. On the original six carriers, the invariant splits by the diagonal SL₂ highest weight s of J, even between 0 and 2n. Across I|J the I representation has the same highest weight s; the J multiplicity is one. Denote its projection by P_s. This is an algebraic SU(2) label, not a physical transfer energy.

Set
```
R_0=2m+q+2h,     s_*=2n−2R_0,     L_0=19m+q−h.
```
A nonzero whole-image vector has order ≤R_0 along the generic J pair diagonal x_2=x_3. To check this with all cancellations allowed, start from the old exact rational ratios X,Y,W and set U=1−X, L=1+W, D=U+(1−Y)W. Here X,Y are the full X_*,Y_* coordinates, not the top-x_0 specialization. The identities give
```
U=[01][23]/([13][02]).
```
On the generic J diagonal U has order one, while Y,W restrict to algebraically independent coordinates. Indeed put x_0=∞, x_1=0, x_2=x_3=1, x_4=a, x_5=b by a projective coordinate change: Y=1/b and W=b(1−a)/(a−b), so a=b(1+W)/(W+b) generically. Constants used for clearing, W,L,D, are units on this diagonal. The full base bracket product does not contain [23] and is also a unit for this valuation.

Divide by the base, and clear as in the first nested calculation using W^m L^h D^(2h). In independent U,Y,W coordinates a monomial with indices δ,t,j,u,v becomes
```
W^(m+δ+t) L^(h−t) D^(2h−t−j) (X−Y)^t U^j X^u Y^v .
```
Its non-tail prefactor has U and Y degrees each at most 2h. The lower polynomial has U degree ≤q+2h and Y degree ≤q+2h. The upper polynomial has common factor X^(16m)Y^(7m−q); after removal its U degree is ≤2m+q+2h, since 16m≤u≤18m+q. X^(16m) and the displayed Y power are units in U-adic order. Before removal the upper has Y-valuation at least 7m−q. These two Y support intervals are disjoint, so **in each coefficient of U** the upper and lower cannot cancel one another. A nonzero cleared image thus has U-adic order ≤R_0. Because the residue coordinates Y,W are independent and U has order one this is its actual geometric order; denominators and the base do not change it.

Ordinary two-carrier Clebsch–Gordan diagonal filtration identifies order ≥r with the sum of J isotypes of s≤2n−2r. Equivalently the largest s present in a nonzero invariant is 2n minus twice its pair-diagonal order, with no assumed absence of cancellation across vectors of the same isotype. This is the same bracket-power criterion used in the [mixed soft intersection](MIXED-SOFT-INTERSECTION-2026-12-03.md). Therefore P_hi=Σ_{s≥s_*} P_s is injective on the entire image. Further, each full-image vector is divisible by [45]^(L_0): the literal exponent in the [shifted graph](SHIFTED-COUPLED-FAMILY-SEPARATION-2026-12-07.md) is 20m+q−h+t+j−δ≥L_0. This division commutes with projection on J because the factor uses only variables from I. Consequently every P_s image keeps this common factor in its polynomial model.

## 2. The other five outside cuts vanish in the high band

The pair 23 has s≤K and is thus zero under P_hi. The four listed triples are contained within I; a carrier of highest weight n and a soft triple of label ≤K couple only up to n+K by Clebsch–Gordan. But
```
s_* = 60m−2q−4h > n+K = 40m .
```
All four triple ranges vanish under P_hi, including their complements counted as the same test. The four remaining pair projections act entirely within I and commute with P_s on J.

At fixed s≥s_* the I-multiplicity space is identified with translation-invariant homogeneous polynomials of degree d=(4n−s)/2 in the affine coordinates of I, with caps given by the four labels. One construction is to contract the unique invariant against the J carrier V_s, fix that effective spinor at (0,1), and dehomogenize the four remaining factors at x_i=1; their common translations leave the fixed spinor unchanged, and weights give the stated d. Thus it sits in the space of ternary forms S_d on three independent differences. A soft pair ij within I gives only polynomials divisible by ℓ_ij^p, p=n−K/2=28m and ℓ_ij=z_i−z_j. The placed image lies in ℓ_45^(L_0) S_(d−L_0). Dropping the individual caps enlarges the respective spaces and is used only to prove their disjointness, not to count actual dimensions.

## 3. Separate the image from the joint sum by one unused jet

Let the four dual points be [ℓ_04],[ℓ_14],[ℓ_05],[ℓ_15] in the dual projective plane. They are in general position because any three edges of the four-cycle form a tree on I. Under the characteristic-zero perfect differential pairing on degree d, the annihilator of ℓ^p S_α, α=d−p, is exactly the homogeneous polynomials vanishing to order at least α+1 at [ℓ]. This follows in coordinates ℓ=x_0 by checking the paired monomials x_0^(d−a−b)x_1^a x_2^b for a+b≤α. This is classical inverse-system duality; compare [Harbourne–Schenck–Seceleanu, Theorem 2.1.1](https://arxiv.org/pdf/1008.2377#page=2) and [HMSV](https://arxiv.org/abs/math/0505096) for the bracket background.

The line through [ℓ_04],[ℓ_14] and the line through [ℓ_05],[ℓ_15] both avoid the fifth point [ℓ_45]: their spans omit, respectively, any z_5 and any z_4 coefficient, while ℓ_45 contains both. Let Q be the product of the equations of these lines, raised to α+1. It is in the annihilator of the four-space sum at degree 2(α+1) and is a unit in the local ring at the fifth point. Put γ=d−L_0. Since d≤n+R_0, the exact inequality
```
L_0 − 2(α+1) ≥ 7m−q−5h−2 > 0
```
allows Q times an arbitrary polynomial of local degree ≤γ at the fifth point to be homogenized to degree d. Use any linear form nonzero at the fifth point; in that affine chart, division by the unit Q modulo the maximal ideal to power γ+1 lets these polynomials realize **every** γ-jet at [ℓ_45]. Every such interpolant still kills all four crossing powers. Thus ℓ_45^(L_0) S_γ intersects the sum of the four enlarged degree-d power spaces only in 0.

If a whole-image vector were in the original nine-space sum, its P_s for every s≥s_* would both lie in that fifth power and in the four crossing-power sum, and hence be zero. P_hi injectivity from §1 forces the original vector to vanish. This proves
```
F ∩ (P_04+P_05+P_14+P_15+P_23+T_014+T_015+T_045+T_145)=0 .
```
Here P_ij,T denote their ranges, not addition of projectors. The theorem removes the obstruction from the omitted-crossing order-64m witnesses without denying those witnesses: all nine subspaces are treated at once by a different mechanism. It preserves all internal ranks and relations of F; it does not assume, or prove, independence of all nine throughout the original invariant.

## 4. Exact overlap information for the two matchings above the triple window

For a separate check, fix equal-jet order r=α+1 at the four general dual points. Two products of disjoint pairing lines provide conics F,G meeting transversely at all four points. At each point choose a degree-two selector H_i nonzero there and vanishing at the other three. The degree ≤2r expressions H_i F^aG^b for a+b<r interpolate the jets degree by degree: at each step a+b=k they have zero degree-k jet elsewhere, and F,G give local independent first coordinates at i. Homogenize by a form nonzero at all four points. Thus the four unrestricted spaces have direct sum when d≥2r, equivalently d≤2p−2. This holds for all even s≥16m+4 here, so it includes the larger upper band s>40m where the other five cuts vanish. At d=2p−1, unrestricted interpolation instead has deficiency p: a degree d form vanishing r=p at all four points must contain both lines of one pairing by restriction to those lines. Dividing their product lowers the degree by two and the multiplicities by one; descent shows the jet map is injective. The dimensions then give deficiency p. No constrained low-band overlap is inferred from this unrestricted boundary control.

In the upper band put k=n−p=4m and δ_s=(2n−s)/2. For each one of the four actual soft ranges the multiplicity is that of V_s in V_k⊗V_k⊗V_n⊗V_n. It is Σ_{j=0}^k(1+j+min(j,δ_s)) by coupling the first pair to 2j and counting the permitted labels of the second pair. The two matching sums have zero intersection here. The combined four-pair rank (hence the nine-range rank restricted to that band) summed over even s>n+K is exactly
```
4 Σ_{δ=0}^{3k−1} Σ_{j=0}^k (1+j+min(j,δ))
   = (2/3) k(k+1)(17k+16).
```
The identity follows by subtracting the deficit Σ_{δ=0}^{k−1}(k−δ)(k−δ+1)/2 from 3k(k+1)^2 before multiplying by four. One must not multiply each sector by (s+1): the J representation of type s occurs once and invariants contract its carrier.

**Verification and scope:** [Independent finite implementation](verify-joint-nested-high-pair-quotient.mjs) produced 326 prime-field matrix ranks over two primes, using 15,458 inserted monomial rows, including five-power tests and the four-power boundary. It also passed 1,975 explicit Clebsch–Gordan counts, 18,635 degree/factor checks and 272 exact coordinate inversions. The characteristic-zero proof above, not those finite checks, is the all-grade result. The next question is where additional outside triples or external pairs project in the same high band, and whether another exact retained factor can pay them without assuming generic directness. Scientific priority, broader all-cut rank and separate mathematical referee remain open. Frozen manuscript, readiness B and all Track A physical proof gates are unchanged.

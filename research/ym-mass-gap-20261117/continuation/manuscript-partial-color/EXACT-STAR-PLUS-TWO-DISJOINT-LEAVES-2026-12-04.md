# Exact soft rank for five star cuts and two disjoint leaf cuts

December 4, 2026 UTC • Track B • base `51589a79afae8808099f38d508fd6789636dc3dd`. The [single-leaf extension](EXACT-STAR-PLUS-LEAF-RANK-2026-12-04.md) used one prime divisor. Two disjoint leaf edges admit a genuine simultaneous collision argument, with exact descent through a primary ideal. This gives an exact seven-cut rank including the unequal-label triangle-saturation terms. It does not solve the full 25-cut problem or change the frozen paper. Reconciled with concurrent head `58cf2600491823675d7a956c7486a37990a60311`, an independent Track A note that does not touch these ranges or their evidence.

## 1. Setup

Let n_1,…,n_6 be nonnegative integer SU(2) highest weights. Use V_n=Sym^n(C²) and the six-carrier invariant space. With center 6, star soft ranges U_i correspond to cuts {i,6}. Leaf cuts e={1,2} and f={3,4} have ranges U_e,U_f. As in the [star proof](EXACT-EQUAL-QUARTER-STAR-DIRECTNESS-2026-12-04.md), a nonempty pair range on {i,j} with inclusive highest-weight cutoff K is the multihomogeneous invariant subspace divisible by [ij]^q, where q=max(0,ceil((n_i+n_j−K)/2)). Negative cutoff or q>min(n_i,n_j) gives an empty range. For the two-leaf theorem suppose e,f are nonempty with positive powers; a full q=0 range fills the whole space, and a missing leaf reduces to the earlier subfamily. Assume
```
 Σ_(active star i) (n_6−q_i+1) ≤ n_6+1 .
```
Omit zero-dimensional star ranges even when their formal powers are admissible. Then S=⊕_i U_i is direct, but neither the combined leaf sum S+U_e+U_f nor the local triangle sums need be direct.

## 2. A simultaneous collision of two independent pairs

Let R be the polynomial ring in the two homogeneous leaf coordinates for each of carriers 1 through 5. Let P=([12],[34]) and I=([12]^q_e,[34]^q_f). Distinct pairs use disjoint variable sets. The underlying rank-one varieties for each determinant are irreducible and reduced over C; their product is integral, so P is prime. The two powers form a regular sequence: the first nonzero polynomial is regular, and the second (in disjoint variables) is regular modulo the first power, e.g. by its leading coefficient as a polynomial in its own variables. The polynomial ring is regular, and its quotient by a regular sequence is Cohen–Macaulay locally and has no embedded associated primes. See [Stacks, regular sequences](https://stacks.math.columbia.edu/tag/02JN) and [embedded primes](https://stacks.math.columbia.edu/tag/02M4). Since P is the unique radical prime, I is P-primary. Accordingly coefficientwise ideal membership descends from I R_P to I in R.

In the central binary degree n_6, work over R_P. The forms [i6] have primitive coefficients and their residue projective points collide exactly in clusters {1,2}, {3,4}, {5}, omitting absent ranges. Their pair determinants are [ij], which vanish in the residue field only for the named pairs: the two rank-one directions and the fifth generic leaf remain distinct. Enlarge each cluster range to the annihilator, under the perfect degree-n_6 apolar pairing, of forms divisible by the product of its point factors at jet lengths n_6−q_i+1. That multiplier remains nonzero modulo P R_P and hence its image is split via a unit maximal minor. Each enlarged cluster contains every original range in its cluster. Its reduction is the jet dual for the *sum* of the two orders at the collided point. The enlarged cluster bases taken together reduce to linearly independent columns by binary Hermite interpolation at the distinct residual points and the total length assumption. They therefore split simultaneously as a direct summand of the full binary module over R_P, again by a unit minor.

If F is in S and U_e+U_f, write it in the three cluster components of S. Its binary coefficients lie in I R_P. Projecting to the three split cluster summands shows that each cluster has coefficients in I R_P and hence globally in I. Conversely, membership separately in I implies membership back in the global sum. In detail, the multihomogeneous part of I is the sum of the two determinant-power multiples, and the invariant part is the sum of their invariant parts by SU(2) averaging, since the generators are invariant. Thus
```
 S∩(U_e+U_f)
 = ((U_1+U_2)∩(U_e+U_f)) ⊕ ((U_3+U_4)∩(U_e+U_f))
      ⊕ (U_5∩(U_e+U_f)).
```
This is a statement about invariant vector-space dimensions, not a claim about orthogonality or pairwise principal angles. It uses *disjoint* leaf collisions; the analogous overlapping determinants can have extra components (e.g. a vanished shared spinor), so the primary descent has not been proved there.

## 3. Explicit rank, including unequal carriers

Let r_a be the single-cut rank for each star or leaf range, and D_T the common intersection rank for any listed disjoint set T of cuts (subtract all its determinant powers then take the ordinary invariant multiplicity). For cluster {1,2} put the local carriers {1,2,6} on one side, {3,4,5} on the other. Before total invariants the cluster acts on the first side, e acts on that same side, and f on the other side. For local subspaces A (star cluster), B (its leaf cut) and a spectator subspace C (opposite leaf cut), the exact intersection with the sum of the two cuts is
```
 (A⊗H_R)∩(B⊗H_R+H_L⊗C)
       = (A∩B)⊗H_R + A⊗C .
```
Split H_R into C and an invariant complement to see the formula, and take invariants exactly. The corresponding multiplicity at total local spin label L is a_L c_L + b_L(m_L−c_L). Here a_L is the sum of the two active local star multiplicities, m_L is the full right multiplicity and c_L its f-admitted part, found by retaining precisely the allowed intermediate label for the right leaf pair. The intersecting triangle multiplicity b_L=max(0,a_L+d_e(L)−D_L) follows by the [four-spinor determinant/apolar rank formula](UNEQUAL-FIVE-CUT-EXACT-RANK-2026-12-04.md), with D_L the local four-carrier ambient invariant dimension and d_e its own leaf rank. Only L with m_L>0 matters; on those blocks the directness of the active star pair also follows from the original invariant star criterion. The mirror cluster has the same expression with the roles of e,f exchanged and the appropriate carrier labels. Call the sums I_12,I_34.

The singleton U_5 acts on pair {5,6} disjoint from both leaves; the three projectors commute, so elementary inclusion-exclusion gives its contribution D_(5,e)+D_(5,f)−D_(5,e,f). The total removed rank is therefore
```
 Σ_(a=1..5,e,f) r_a − D_(e,f) − I_12 − I_34
       − D_(5,e) − D_(5,f) + D_(5,e,f).
```
All intervals in this recipe are Clebsch–Gordan intervals inclusive of K, with legal parity inherited from V_a⊗V_b=⊕_(j=0)^min(a,b) V_(a+b−2j). No independent assumption of triangle nonsaturation is made for unequal labels.

## 4. Exact quarter regime and checks

For equal labels n and common inclusive K<n let k=floor(K/2), with 5(k+1)≤n+1. Then the equal-label triangle test in the [single-leaf result](EXACT-STAR-PLUS-LEAF-RANK-2026-12-04.md) shows the three triangle ranges in each local coupled block are direct. Hence I_12=I_34=2J₂. The two leaf ranks overlap in J₂, and the singleton contributes 2J₂−J₃. Here
```
 R₂=(n+1)(k+1)²−k(k+1)(k+2)/2,
 J₂=(k+1)(2k²+4k+3)/3,
 J₃=(k+1)³−k(k+1)(k+2)/2 .
```
J₃ counts triples of intermediate half-labels 0≤i,j,l≤k with |i−j|≤l≤i+j. Excluded triples consist of the three disjoint events that one coordinate exceeds the sum of the other two. Each excludes Σ_(c=1..k)c(c+1)/2 choices. The exact combined removed rank is **7R₂−7J₂+J₃**. At K/n→1/4 the survivor fraction for this subfamily tends to **623/768** since R₂/n³→15/1024, J₂/n³→1/768, J₃/n³→1/1024 and D_n/n³→1/2. At n=9,K=2 the rank is 222, leaving exactly **283 of 505** invariant directions.

[Fixture](verify-star-plus-two-disjoint-leaves.mjs) checks four exact modular bracket computations including the n=9 example and 35 exact arithmetic triple-rank counts. Modular checks supplement the characteristic-zero proof rather than replace it. Internal referee independently verified the primary descent, cluster splitting, tensor decomposition, and the count and asymptotics. The algebraic ingredients are classical; independent publication priority and originality of this application remain unresolved. No implication for physical energies, full mixed 25-cut rank or manuscript readiness (still B).

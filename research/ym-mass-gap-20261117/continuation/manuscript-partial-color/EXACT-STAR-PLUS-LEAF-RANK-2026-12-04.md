# Exact rank for a complete star plus one leaf edge

December 4, 2026 UTC. Additive Track B. Extends the [exact equal-quarter five-star result](EXACT-EQUAL-QUARTER-STAR-DIRECTNESS-2026-12-04.md) to six pair cuts. The added cut joins two leaves of the star. A collision argument shows precisely which relations with this extra range are possible. The formula also covers unequal weights and saturated three-pair blocks under the original star-length criterion.

## Formula

Use labels n_1,…,n_6, center 6, five star soft ranges U_i for cuts {i,6}, and one extra soft range U_e for e={1,2}; omit empty ranges. For each cut e with inclusive cutoff K_e let q_e=max(0,ceil((n_i+n_j−K_e)/2)), with negative cutoffs or q_e>min(n_i,n_j) giving zero. Use dimensions r_i=dim U_i and r_e=dim U_e from the single-cut reduced bracket degrees. Assume the sum of the lengths n_6−q_i+1 over nonempty star ranges is at most n_6+1. Then the five star ranges are direct, and their sum intersected with U_e is the direct sum
```
[(U_1+U_2) ∩ U_e]  ⊕  (U_3∩U_e)  ⊕  (U_4∩U_e)  ⊕  (U_5∩U_e).
```
Each displayed single intersection uses disjoint pairs and its invariant multiplicity is read by subtracting both determinant powers from their respective carrier labels. To compute the first intersection, decompose by total spin L of carriers {1,2,6}. Write m_out(L) for the multiplicity of V_L in V_(n3)⊗V_(n4)⊗V_(n5). In the local four-carrier invariant block Inv(V_(n1)⊗V_(n2)⊗V_(n6)⊗V_L), write D_L for its dimension and d_1,d_2,d_e for the actual ranks of the corresponding three pair ranges computed by Clebsch–Gordan intervals. The cluster intersection dimension is
```
Σ_L m_out(L) max(0,d_1(L)+d_2(L)+d_e(L)−D_L).
```
The total six-cut rank is r_e+Σ_i r_i minus the sum of these four intersection dimensions. There is no assumption that the three ranges in the cluster are direct.

## Collision proof

Let R=C[x_i,y_i : 1≤i≤5] be the leaf coefficient ring, let Δ=[12] be the irreducible leaf determinant, and localize at its prime to obtain the discrete valuation ring R_(Δ). Central binary degree n_6 forms are a free module there. The star brackets ℓ_i=[i6] have primitive coefficients, and their projective points after reduction at Δ are distinct except for the collision of 1 and 2. Indeed coefficient determinants are (up to sign) [ij], and no other such bracket vanishes in this residue field. Group the two points 1,2 as one cluster; the other nonempty ranges give singleton clusters.

For a cluster C take the annihilator, in the perfect binary apolar pairing, of dual polynomials divisible by the product of its distinct point factors with prescribed jet lengths n_6−q_i+1 (before reduction). It contains each of the individual binary range modules for i in the cluster. Multiplication by this product is split injective: its reduction is still multiplication by a nonzero polynomial over a field, yielding a unit maximal minor. Thus its annihilator is a direct summand and reduces to the annihilator of the reduced product. At the collision the two vanishing orders add, rather than producing two independently assignable jets at the same point. After reduction the cluster annihilators are direct by Hermite interpolation at the distinct cluster points with the combined lengths. Therefore their sum before reduction is a direct summand over the discrete valuation ring (use a unit minor of the concatenated bases).

Now let F=Σ_i F_i be in the original star sum and in U_e, so F is divisible by Δ^q_e. Project in the split cluster decomposition over R_(Δ). Each of F_1+F_2, F_3,F_4,F_5 is individually divisible by Δ^q_e there. Each is originally polynomial, and global divisibility follows since Δ is prime and the denominator of a localized coefficient is not divisible by Δ. So each component belongs to U_e in the actual multihomogeneous invariant space. The reverse inclusion is immediate and directness follows from the original star directness. This is a divisibility and dimension calculation, not a statement about relative angles.

The total Casimir on {1,2,6} commutes with each of these three triangle pair constraints, so one may evaluate the cluster block by block. The first two ranges are direct by the star theorem. The [already checked four-spinor apolar formula](UNEQUAL-FIVE-CUT-EXACT-RANK-2026-12-04.md) gives the rank of their sum with the third as min(D_L,d_1+d_2+d_e), including saturation. Subtracting this rank proves the cluster formula above. The classical inputs include [Howard–Millson–Snowden–Vakil](https://arxiv.org/abs/0909.3230) and the inverse-system framework of [Emsalem–Iarrobino](https://staff.math.su.se/shapiro/ProblemSolving/IarrobinoI.pdf#page=8). The specialized collision application remains an originality candidate, not a novelty claim.

## Equal labels at growing quarter cutoff

For all labels n and a common inclusive K, put k=floor(K/2). The hypothesis is 5(k+1)≤n+1. If any triangle range occurs, |L−n|≤2k with L≡n mod 2. At j=|L−n|/2 the ambient block has dimension n+1−j for L≥n or n+1−2j for L≤n, and each of the three pair ranges has dimension k+1−j. There is then no saturation: the combined rank is at most the block dimension. The disjoint pair rank is
```
J₂ = Σ_(i,j=0…k)(2 min(i,j)+1) = (k+1)(2k²+4k+3)/3.
```
This counts the intermediate labels in the remaining equal pair; 2k≤n ensures its upper cutoff is not hit. With R₂=(n+1)(k+1)²−k(k+1)(k+2)/2, the exact six-family removed rank is **6R₂−3J₂**. At K/n→1/4, D_n∼n³/2, R₂/n³→15/1024 and J₂/n³→1/768. The survivor fraction tends to **213/256**. At n=9,K=2 exactly 301 of 505 survive. Saturation really occurs with other cutoffs, e.g. n=4 with all five star cutoffs zero and K_e=6 has nonzero cluster intersection of dimension five and total removed rank 58.

The result is for six cuts only; it does not improve the current limits for all 25 mixed cuts, and it has no implication for physical energies. A second extra leaf edge introduces several interacting collision divisors and is not covered. The internal referee separately verified the reduction and splitting, global divisibility, weighted four-spinor saturation and equal formulas. The frozen paper remains unchanged and readiness remains B.

[303 exact checks](verify-star-plus-leaf-rank.mjs) cover 122 eligible six-spinor modular rank cases (four with cluster saturation, including the n=4 example), the nonzero n=9 quarter case among those 122, and 181 disjoint-pair coefficient checks. These supplement, rather than replace, the characteristic-zero proof.

# A filtered corner-jet bound sharply narrows the growing twelve-cut rank defect

December 7, 2026 UTC · Track B · base `69ffafe874418316d5e3d0f579fac6c0b6988bae`. Keep the two disjoint pair cuts 01 and 45 and **all ten** complementary triple cuts. The [previous corner theorem](ONE-CORNER-TWO-PAIR-NINE-TRIPLE-RANK-2026-12-06.md) proves independence if either one of the two common-node triple slots is omitted; with both present its defect bound used only one-point vanishing of a corner coefficient. Here a second, filtered restriction on that coefficient gives the same-family quarter-cutoff asymptotic survivor envelope
     
    685/768 ≤ liminf D_surv/D_n ≤ limsup D_surv/D_n ≤ 457/512.

The previous upper bound for this family was 10997/12288. The remaining normalized uncertainty is at most **1/1536** in this family. The stronger bound does not apply to the full 25-cut lower envelope or determine its rank. No finite rank experiment is used as an asymptotic proof.

## 1. Start with the established asymmetric corner theorem

Use its K₂,K₃, q=⌊K₂/2⌋, k of parity n, A=n−q, b=(n−k)/2 and m₀=min(⌊b/2⌋,A−b). Assume its four strict/integer hypotheses. Write possible relations on the direct external sum of the actual two-pair image and ten triple slots, so the known pair intersection does not count as a defect. Projection to either of the two corner slots injects this relation space, because a relation missing one corner has already been excluded. Fix the corner c as that coordinate, and take ordinary vanishing order filtration on its degree-k coefficient g_c at the point projecting the opposite anchor p. The previously established first l<m₀ vanish. Denote the relation subspace where g_c has order at least ℓ by K_ℓ; then K_(k+1)=0 by injectivity.

For a vector in K_ℓ, with m₀≤ℓ≤k, apply the earlier asymmetric jet bootstrap at anchor p **only through order ℓ−1**. The incoming c term is invisible through those orders, exactly as though that corner were omitted, and the owning p term is invisible below order 2b. At the other anchor retain the initial bound m₀ at all other positions, as in the earlier one-corner proof. The old recurrence clipped at ℓ raises all eight rim coefficients at anchor p to order at least ℓ: before that order it gains at least one at each step, since b+m₀≥2k+2, and b,A−b≥k+1. Thus at grade b+ℓ there are no contributions from lower jets of any coefficient. The pair sum and owner p term still vanish there because ℓ≤k<b,A−b. This filtered step is necessary; imposing independent constraints at arbitrary higher grades without this step would not be valid.

## 2. Project away the other ruling spaces

At anchor p the ordinary 3×3 tangent quadric grid has c in a distinguished row and column. On the two P¹ factors write A_i = L_i^b Sym^ℓ and B_j = M_j^b Sym^ℓ in degree b+ℓ. The initial coefficients are contained in their tensor products; forgetting any extra rim divisibility only enlarges the spaces we remove. Quotient the two factors separately by the sum of the **two noncorner ruling spaces** in each. Every one of the eight rim terms then dies, since each occupies at least one noncorner ruling. Thus the c coefficient multiplied by its polar power must map to zero in the tensor of the quotients.

Choose coordinates so the corner is (u₁=v₁=0). In degree ℓ before the polar factor, the three linear functions pulled back from projection away from c are precisely the linear forms annihilating its tangent-cone point. On the quadric these are spanned by u₁v₀,u₀v₁,u₁v₁. Their degree-ℓ products span the distinct bidegree monomials whose u₁ and v₁ powers satisfy i+j≥ℓ; counted in ordinary order they give binom(ℓ+2,2) monomials. The pullback is injective at this initial grade by the established [ordinary-order comparison](ALL-TEN-TRIPLE-NODE-JET-DIRECTNESS-2026-12-06.md). After its own polar multiplication the corner contributes the common factor u₁^b v₁^b.

Put d_ℓ=max(0,2ℓ−b+2). In the first binary factor, restrict to monomials with i≥d_ℓ before this polar factor. Their full span is the binary space divisible by u₁^(b+d_ℓ) in degree b+ℓ. The dual jet lengths at the two other points and this point are ℓ+1,ℓ+1,ℓ−d_ℓ+1 respectively, totaling at most b+ℓ+1 (when the last length is positive). Exact binary Hermite interpolation guarantees their direct sum. Therefore these high monomials remain independent in the quotient by the two other ruling spaces. The second factor behaves identically, and tensor products of the two independent lists remain independent. In the restricted triangular corner domain this gives the exact rank
     
    h_ℓ = #{0≤i,j≤ℓ : i,j≥d_ℓ, i+j≥ℓ}
        = (ℓ−d_ℓ+1)² − T(max(0,ℓ−2d_ℓ)),   T(v)=v(v+1)/2,

or zero if d_ℓ>ℓ. The omitted region is an exact integer triangle. To see the reverse inequality, when d_ℓ>0 and d_ℓ≤ℓ the independent list has exactly the quotient dimension b−ℓ−1. Each lower indexed monomial reduces to a combination of higher indexed monomials from that list. This replacement cannot violate the upward-closed inequality i+j≥ℓ. When d_ℓ=0 there are no lower indexed monomials, and when d_ℓ>ℓ the quotient annihilates the corner. This proves exact rank for the projected jet map, not that all residual jets lift to true relations.

Applying this to K_ℓ/K_(ℓ+1) gives the finite upper bound on the **additional** mixed defect
     
    defect ≤ binom(k+3,3)−binom(m₀+2,3)−Σ_(ℓ=m₀)^k h_ℓ.

For n=16L, both cutoffs n/4 and L≥2, summing the square and triangle gives the explicit expression (4L³+21L²+35L)/3; at n=64 this is 244, versus 605 from ungraded order only. These are upper bounds, not ranks asserted by numerical interpolation.

## 3. The cubic gain and scope

At quarter scaling b/n→3/8, m₀/n→3/16 and k/n→1/4. The leading sum of the additional quotient constraints is
     
    ∫_(3/16)^(1/4) [(3/8−x)²−(3/4−3x)²/2] dx = 29/24576.

Thus the possible defect is at most n³/3072+O(n²), instead of the preceding one-point estimate. Dividing by D_n∼n³/2 and using the established maximal removal rank for this twelve-cut family gives the claimed envelope. The [fixture](../verify-filtered-corner-jet-defect.mjs) checks 4,293 admissible cutoff cases, 74,085 graded capacity and bootstrap checks, direct lattice counts on the smaller cases, and the summed progression formula through L=512. Those exact checks support the structural proof; finite tests are not its premise.

The restriction to two disjoint pair planes is essential: at the anchors used here **both** pair terms are deferred to degree A. This is not established for the other thirteen pair terms. Classical Segre collision geometry and binary Hermite interpolation were used as in the previous proofs. The new graded restriction is an additive internal research result; no external review, novelty claim, frozen manuscript amendment, or physical-energy conclusion. The next mathematical test is whether the residual filtered corner jets can actually lift to relations (and whether substantial common pair terms can be removed at enough anchors).

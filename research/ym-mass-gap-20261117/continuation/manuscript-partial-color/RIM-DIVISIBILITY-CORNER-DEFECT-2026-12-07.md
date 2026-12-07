# Retaining rim divisibility tightens the two-corner defect

December 7, 2026 UTC · Track B · base `301555be6df86a50cfbaabf232d839f2d9fcbc30`. In the selected family of the pair cuts 01 and 45 and all ten complementary triple cuts, at inclusive quarter cutoff the surviving fraction obeys

    685/768 ≤ liminf D_surv/D_n ≤ limsup D_surv/D_n ≤ 10967/12288.

The old upper endpoint was 457/512 = 10968/12288; the remaining width decreases by one eighth, to 7/12288. The gain is small but holds at growing cutoff by proof. It does not establish a limit, advance the full 25-cut asymptotic endpoints, or change manuscript readiness.

## Setup and the extra constraints

Use the [asymmetric proof](ONE-CORNER-TWO-PAIR-NINE-TRIPLE-RANK-2026-12-06.md) and [filtered corner proof](FILTERED-CORNER-JET-DEFECT-2026-12-07.md). Keep their closed-cutoff, parity and smallness hypotheses, with k the largest admitted matching-parity triple weight, b=(n−k)/2, A=n−floor(K₂/2), and m₀=min(floor(b/2),A−b). They hold at quarter cutoff for n≥32. If m₀>k the relation space is zero; the estimates below concern m₀≤k. At the two common-node anchors p and c both pair terms are deferred. The relation kernel, counted after removing the known internal pair intersection, injects into the c-slot coefficient. Give the relation kernel the filtration by ordinary vanishing order ℓ of that coefficient at the projection of p. All orders below m₀ have already been eliminated.

For a relation in grade K_ℓ, clip the published asymmetric bootstrap at order ℓ at p while retaining the initial order m₀ at the other anchor. The eight rim coefficients then all have order at least ℓ at p. In addition, the four rim nodes on the common row or column of the corner retain an exact divisor of order

    h = max(0, ℓ+m₀−k)

in the common ruling, by the two-point line argument in the asymmetric proof. These constraints are valid even when the corner is present: its term is invisible below b+ℓ at p, and the order m₀ at c came from the initial nine-grid calculation including both corners. The previous *graded* quotient kept the first consequence but discarded the second one. The improved bound uses both at grade b+ℓ. Pair terms and p's own node still have no effect there, by ℓ≤k<b,A−b.

## Exact corner quotient with the smaller rim

On each binary factor, let A₀=L₀^b Sym^ℓ be the distinguished ruling, and let U=L₁^b Sym^ℓ+L₂^b Sym^ℓ be the span in the two other rulings. Use B₀,V for the other factor. Write A_H⊂A₀ for the common-ruling power h, and B_H similarly. Enlarging the four opposite rim slots to the full binary tensor products, but keeping the common divisor on the four adjacent rim slots, bounds the full rim image by

    U⊗V  +  A_H⊗V  +  U⊗B_H.

This is a superset of the actual right-hand side, so imposes necessary conditions only. Set d=max(0,2ℓ−b+2), as in the earlier proof. Then h≥d by b+m₀≥2k+2 and ℓ≤k. Via binary Hermite interpolation the span of corner monomials indexed i≥d is independent of U. If d>0, that span also maps onto the whole U-quotient in this degree (dimension b−ℓ−1); if d=0 the whole corner is independent of U. Thus T=A₀∩U has a basis obtained by replacing each low monomial i<d by itself plus a combination of the high monomials. Define A_E as the span of d≤i<h, with A_H made up of i≥h (indices are truncated at ℓ). We have A₀=T⊕A_E⊕A_H, with both high subspaces jointly disjoint from U. Make the same decompositions T′, B_E, B_H for the other factor.

Extend U⊕A_E⊕A_H and V⊕B_E⊕B_H to direct decompositions of their ambient binary spaces. Intersecting the three displayed tensor summands with the corner product gives exactly

    T⊗T′  +  A_H⊗T′  +  T⊗B_H.

In particular, the rim cannot absorb components using a high *middle* index d≤i<h even if the other index is low. The initial corner coefficient comes from a degree-ℓ polynomial in the three linear sections u₁v₀,u₀v₁,u₁v₁, so it is precisely the monomial span i+j≥ℓ, where both indices range from 0 to ℓ before multiplying the corner polar factor. The adapted basis change just described is upper triangular in each index; it and its inverse preserve this upward-closed span. Consequently the **exact** residual dimension in the enlarged quotient is the number of pairs in that triangle satisfying

    (i<d and j<d) or (i<d and j≥h) or (i≥h and j<d).

This is not a claim that a surviving graded vector lifts globally. Summing the residual dimension for m₀≤ℓ≤k bounds the actual additional relation dimension by filtration and the prior injectivity of the c projection.

## Cubic coefficient

At quarter cutoff, write x=ℓ/n, D=2x−3/8, H=x−1/16 and u=1/16. Here 3/16≤x≤1/4 and 0≤D≤2u, with O(1) errors in the original integer thresholds, including parity. The low-low block contributes only O(n²) or less after the grade sum: in the macroscopic limit 2D≤x, with equality only at the top endpoint. Each of the two mixed blocks has normalized area ∫₀ᴰ min(i,u) di. The order n³ coefficient is therefore

    ∫₀^(2u) [∫₀ᴰ min(i,u) di] dD
      = u³/6 + u³ = 7/24576.

The factor two from the mixed rectangles cancels dx=dD/2. Polygonal lattice integration with bounded rounding errors gives an O(n²) remainder: each grade changes by O(n) points under O(1) boundary displacements. The former coefficient was 8/24576. Divide by D_n∼n³/2 and combine with the earlier maximal-rank bound for the twelve-cut family to get the stated interval. For example n=64 has residual bound 212, rather than 244, and neither is claimed to be the true defect.

[Verification fixture](../verify-rim-divisibility-corner-defect.mjs): 90 direct finite-field tensor quotient eliminations for independent toy binary parameters, 943 exact growing-cutoff grade counts including 481 strict improvements, and a separate lattice check of the leading integral. The upper bound follows from the characteristic-zero proof; the finite matrix checks are not a rank extrapolation. The classical Segre geometry, polar products and Hermite interpolation remain prior ingredients. This additive refinement does not certify originality, support a physical-energy inference, or amend the frozen manuscript. Next target the full-family obstruction or test whether these remaining graded vectors can lift; further small changes to finite certificates do not establish the full asymptotic rank.

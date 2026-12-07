# Opposing single-exchange tails at quarter cutoff can use only pair cuts

December 7 UTC · Track B · characteristic zero. This tightens the [single Plücker exchange test](TWO-TAIL-PLUCKER-EXCHANGE-2026-12-07.md) with a degree- and cutoff-uniform geometric exclusion. It does not establish a new leading opening, a rank constant, or manuscript originality.

## Setup

Use A=[ik][jl], B=[il][jk], C=[ij][kl]=A−B for i<j<k<l. The residual multigraph Q has degree δ=n−m at these four vertices and degree n at the other two. Restrict to families in which the pure exchange QC^m is not itself crossing-certified. In this class, a putative new leading opening from the single family QA^uB^(m−u) needs opposing tails: the prior proof excludes new directions from a single tail. Accordingly, choose a cut S witnessing the A-tail and a cut T witnessing the B-tail. Each cuts the quartet 2–2 with different pairings. Their residual crossing counts z_S,z_T each must be ≤K at the corresponding endpoint u=m or u=0. Pair and triple cuts stand for their complements as usual; use the representative of size two for a pair.

## Residual degree gives the exclusions

**Pair and pair.** The two different pairs share exactly one quartet vertex. Both pair-internal edges count against the same residual degree δ of that vertex. If their multiplicities are p,q, then p+q≤δ; by the residual degree formula z_S=2δ−2p and z_T=2δ−2q. Thus z_S+z_T≥2δ and m≥n−K is necessary.

**Pair and triple.** Write S for the pair and T for the triple even if their tail roles were reversed. Each side of T contains exactly one of the two outside vertices of residual degree n, and exactly one endpoint of the internal S edge. Write p for the multiplicity of that S edge. The outside vertex can send at most 2δ−p to the two quartet vertices on its side of T: the one in S has already spent p on the opposite side. Consequently the T-crossing weight incident to that single outside vertex is at least n−2δ+p. In addition, the S edge contributes p to the T crossing cost, with disjoint incidences from that outside vertex. It follows that

    z_T ≥ n−2δ+2p = n−z_S.

This inequality is valid also when the intermediate lower bound n−2δ+p is negative; the estimate then simply loses strength. In particular **opposing pair/triple tails require 2K≥n**, not just the earlier 2K≥n−m.

**Triple and triple.** Under the two membership bits, the quartet realizes all four signatures. Each triple contains one outside vertex, so the outside labels add to two opposite signatures. The other two signatures are singleton quartet vertices, also opposite. Every incident edge of either singleton contributes at least one to z_S+z_T, and their mutual edge contributes two, so z_S+z_T≥2δ. Each individual triple also has one outside vertex of degree n with only 2δ internal capacity, so z_S,z_T≥n−2δ. Hence δ≤K and δ≥(n−K)/2. This forces **3K≥n**. All arguments use actual edge multiplicities, with no claim of simultaneous attainable lower bounds.

## Quarter cutoff consequence and next proof target

For K=floor(n/4) only *two overlapping pairs* can witness genuinely opposing tails. Their common residual degree forces m≥n−K; the previous single-exchange bound can now be sharpened to

    D ≤ 2 + K − (n−m)

for the number of available leading jet orders. Indeed the two tails contribute at most 2+floor((K−z_S)/2)+floor((K−z_T)/2) and z_S+z_T≥2δ. This removes the entire mixed and triple part of the single-exchange search at all grades, and the region n/2≤m<3n/4 that the earlier universal bound left open. It does not rule out multiexchange relations involving triple cuts, nor does it prove that every overlapping-pair jet is globally certified by an individual cut.

**Verification:** 389,543 exact integer assertions from seeded degree-preserving edge switches across all fifteen quartets. They check all three degree inequalities and 11,543 instances with simultaneously permitted endpoint witnesses. A bounded discovery search saw no global improvement, but is not used as a proof. Next test whether a pair-cut forward-flow certificate catches every remaining overlapping-pair opening at growing cutoff; if so, pivot away from single exchanges. Survey bounds 229/384–101/128, the frozen manuscript and readiness B are unchanged. These are dimensions, not physical masses.

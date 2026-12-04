# Exact rank for a perfect matching and two crossing triple cuts

December 4, 2026. Additive Track B, not a revision of the frozen manuscript.

Let six SU(2) carriers have common integer highest weight n. Choose a perfect matching e,f,g and write g={v,w}. Test the pair cuts e,f,g and the two distinct (up to complement) triple cuts e∪{v}, e∪{w}. All tests keep the inclusive soft highest-weight range at most K. If
```
0 ≤ 2K < n,   3(floor(K/2)+1) ≤ n−K+1,
```
the rank of the **sum of the five soft ranges** is exactly
```
3 R₂ − 3 J₂ + J₃ + 2 R₃,
```
where the R's are the single-cut ranks and J₂,J₃ the pair intersections within a matching, as in the frozen manuscript. The criterion covers growing K/n→1/4 (more generally ratio strictly below 2/5). For n=32 and K=8 it certifies removed rank 2435 in this subfamily, not the full family.

## Proof

The three matching-pair projectors commute. Their union rank follows by inclusion–exclusion. To test the two additional ranges, decompose by the pair labels A on e and B on f. Both labels commute with both triple tests: each pair is either contained in a triple or in its complement. The triangle constraint for coupling A and n to a label at most K, and likewise B and n in the complement, forces A,B in [n−K,n+K]. In these blocks the e,f soft projectors vanish since n−K>K. In other blocks both triple ranges vanish. It remains to show directness of the three soft pairing ranges in Inv(V_A⊗V_B⊗V_n⊗V_n): g, (e,v), and (e,w). The CG decomposition on each original pair is multiplicity one, so no hidden multiplicities have been dropped by passing to this block.

For four degrees a=(A,B,n,n), write p_ij=max(0,(a_i+a_j−a_k−a_l)/2) for every pair and its complement kl. All p are integers since total parity is even. Coupling forces the ij partial label to be at most a_k+a_l. Thus every polynomial in this invariant block is divisible by [ij]^p_ij. The distinct brackets are nonassociate irreducibles, so one may divide by their full product, preserving invariance. The residual degrees are all equal: the difference of the degree decrements at i,j is (p_ik−p_jl)+(p_il−p_jk)=a_i−a_j, by pairing opposite brackets. Denote the common degree by r. Multiplication by the same product maps back injectively, so the block has dimension r+1. Direct Clebsch–Gordan counting across g gives r=min(A+B,2n)/2−|A−B|/2=min(A,B,n−|A−B|/2)≥n−K (both A,B are even). This also verifies that the residual degrees are nonnegative.

Four equal residual degrees r give binary homogeneous degree-r forms in X=[12][34], Y=[13][24], Z=[14][23], with X−Y+Z=0. For completeness, X/Y takes generic distinct values by varying a projective point, so X^iY^(r−i) are independent, and the CG dimension is r+1. Softness in one pairing after removing the forced bracket product is exactly divisibility by its pairing form to power
```
q_ij=max(0,ceil((min(a_i+a_j,a_k+a_l)−K)/2)).
```
Indeed the residual bracket requirement is the same exponent on both opposing brackets. In the binary presentation, near a generic collision [ij]=0 its paired form has a simple zero while either alternative form is a unit; expand in these two forms to identify the bracket valuation. This establishes the actual subspaces, not merely their dimensions.

Each of the three spaces has dimension at most floor(K/2)+1 by the original step-two pairing labels. Identify each nonzero space of multiples L^q Sym^(r−q) with the dual of the jet evaluation of length r−q+1 at the point [L], using the nondegenerate polarized pairing. The three points are distinct. In one affine chart the Chinese remainder theorem gives independent jets whenever their combined length is at most r+1, which follows from the bound in the theorem. Thus the three ranges have direct sum. In particular no sum of the two crossing triples overlaps the matching-pair union. This last step cannot be deduced merely from the previously known pairwise zero intersections.

## Verification and scope

Independent internal review reconstructed the proof and searched related branch records: the older matching correction, mixed pair/triple intersection and single-pair mixed families do not give this exact five-cut rank. The [fixture](verify-matching-two-triple-rank.mjs) checks 422 finite (n,K) cases, 24,086 active recoupling blocks, and 179,802 columns with exact modular rank certificates. A nonzero maximal minor modulo 1009 certifies integer rank; the analytic argument gives the general theorem. The fixture also rejects independence when three degree-one lines oversubscribe a two-dimensional space.

The foundational bracket geometry and invariant bases are classical, e.g. Howard, Millson, Snowden and Vakil, [The equations for the moduli space of n points on the line](https://math.umd.edu/~millson/papers/hmsvfinalversion.pdf), Theorem 2.5. The exact selected-family rank is distinct from our existing branch results; literature priority is not certified. It does not determine the global moving-degree mixed rank, improve either endpoint of the best full-family interval, or estimate a Wilson physical energy or normalized source weight. Frozen readiness stays B. Next Track A test: isolate a surviving neutral contribution of the exact retained Wilson connector law that can be controlled or canceled for the original normalized source, not just for coherent fixed exteriors.

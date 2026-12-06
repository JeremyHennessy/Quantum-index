# The next exceptional grade needs fourteen pair cuts, not nine

Dec 6, 2026 UTC · Track B · base 60b19c97d8bd9b371b020d9305b9521fdf6bfcb9. At common highest weight n=12 and inclusive quarter cutoff K=3, the full mixed pair–triple intersection is five-dimensional and is the sign-twisted standard S6 module. **No nonzero mixed vector can be supported on thirteen or fewer pair cuts. Each fourteen-edge support carries one line, and their orbit spans the five-dimensional space.** Thus the triangle/star/K4/K3,3 filtration from [n=8,K=2](EXACT-MIXED-SUPPORT-FILTRATION-2026-12-06.md) is not a general support pattern, even though the admitted highest-weight labels are 0 and 2 in both grades.

## Certified dimensions and module

Put P=Σ_e P_e over all fifteen pair cuts, W the ten triple-cut span (complements counted once), and M=P∩W. The exact n=12 [complete rank certificate](EXACT-FULL-25-CUT-FINITE-RANKS-2026-12-04.md) gives dim(P+W)=635. The triple slots total 100, and the modular fixture attains 100. In the 735-dimensional pair-slot domain the independently established [matching relations](FULL-MATCHING-RELATION-REFEREE-2026-12-03.md) have dimension 195: J2=6, J3=5, giving 45·6−15·5=195. The observed modular pair rank 540 meets the resulting upper bound; the pair kernel is exactly the matching space. Thus dim M=540+100−635=5. Explicitly, projecting a combined slot relation onto its mixed vector identifies the quotient by the pair-only kernel with M, since the triple slots map injectively into W.

The [exact quarter-cutoff character calculation](ALL-SIZE-QUARTER-CUTOFF-CHARACTER-OBSTRUCTION-2026-12-04.md) forces a copy of [2,1,1,1,1] among relations beyond the matching module at n=12. This constituent has dimension five; the dimension equality just proved leaves no other. The locally executed character fixture also rechecks the negative virtual multiplicity (−1) at that partition. Thus the ordinary realization is the sum-zero six-coordinate space with permutation action twisted by sign.

## One omitted edge: a symmetry-forced, exactly one-dimensional line

Let P_(-e) be the sum of all pair cuts except e, and M_(-e)=M∩P_(-e). The kernel of the stabilizer-equivariant map M→P/P_(-e) is M_(-e). Its target is a quotient of P_e under S2 on e and S4 on its complement. In the above standard-coordinate representation the vector with value 2 on e and −1 off e spans a line acted on by sign on both groups. This character is absent in P_e: since n is even the flip of the two carriers acts on their admitted highest weight 2j by (−1)^(n−j), so to be odd it must have 2j=2 (the only admitted odd j here). Alternation on the other four carriers would then require a V_2 summand in exterior power ∧⁴ V_n. There is none.

Here is an independent exact explanation of that absence for every even n≥4. With V_n weights n−2i, i=0,…,n, distinct four indices contribute to weight 2 versus 4 at sums 2n−1 versus 2n−2. Shift indices by (0,1,2,3) and use the classical [Gaussian polynomial](https://dlmf.nist.gov/26.9.E4) for four weakly increasing indices with largest at most n−3. The multiplicity of V_2 is the coefficient of degree 2n−7 in

    (1−x^(n−2))(1−x^(n−1))(1−x^n)(1−x^(n+1))
    /[(1−x²)(1−x³)(1−x⁴)].

Products of two nonconstant numerator monomials are above that degree. Summing the four single terms and cancelling 1−x⁴ leaves coefficient difference p_{2,3,4}(2n−7)−p_{1,2,3}(n−5), where p counts the indicated parts and negative indices give zero. Since 2n−7 is odd, the count of 3-parts is odd; write it as 2b+1 and divide the remaining equation by 2. This is a bijection to 1,2,3-part partitions of n−5. At n=12 a separate weight DP gives 41 in each of weights 2,4.

By semisimplicity on the finite edge stabilizer, its unavailable sign⊗sign line must map to zero. Hence M_(-e) contains that line. To prove equality, the pair upper bound with one cut omitted is 14·49−39·6+12·5=512, by counting the surviving two-edge and three-edge matching relations; their local embeddings are subspaces of the already independent full matching blocks. The modular fixture attains both dim P_(-e)≥512 and dim(P_(-e)+W)≥611. The former is equality, the forced line bounds the latter above by 512+100−1=611. Both modular lower ranks therefore prove exact characteristic-zero values; two matching residues alone would not prove that.

## Two omitted edges and verdict

The distinct zero kernels M_(-e) are the distinct lines with paired coordinates as specified; different two-element sets on six labels cannot specify proportional such vectors. If supports miss e and f, their intersection with W lies in both lines and is zero. S6 carries one nonzero line into all the others and its standard sign twist is irreducible, so their span is all of M. This proves the 0-to-5 jump at fourteen, not merely non-detection in selected smaller graph examples.

The finite fixtures use deterministic evaluations at 690 four-spinor chart panels for each of primes 1009 and 1013, exact field elimination, 720 permutation character checks, and distinct subset DP plus omitted-line comparisons. The ceiling arguments protect against a rank drop under reduction. The n=12 full-family characteristic-zero rank is the earlier directly computed result, not derived from absence of pivots. Classical bracket geometry is attributed to [Howard–Millson–Snowden–Vakil](https://arxiv.org/abs/0909.3230); the support result uses an additional relation-space map and exact rank bounds. This is an additive finite comparison and an exterior-power identity, not certified scientific originality or a growing-degree support theorem. The frozen manuscript and readiness B are unchanged. Next aim: find whether stabilizer-authorized lines give a broader obstruction for higher admitted labels before proposing any new manuscript theorem.

Run `node verify-n12-mixed-support-fourteen-cuts.mjs` for both rank, character and exterior-weight checks.

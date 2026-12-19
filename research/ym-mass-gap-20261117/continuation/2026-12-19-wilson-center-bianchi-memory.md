# A two-cube Bianchi action penalty for original Wilson center disagreement

December 19 UTC | Track A C/D1 | actual original-step isotropic SU(2) Wilson vacuum. This prices the mixed two-plus-two disagreement by compulsory surrounding curvature. It widens the sufficient regime for comparing the unchanged signed time response to retained adjoint dynamics, not for bounding that retained response.

## Local action witness

On a spatial three-cube with exactly one negative fundamental plaquette, let its SU(2) angle be θ≥π/2; the other five angles α_i lie in [0,π/2]. The ordered cube Bianchi identity and the bi-invariant quaternion sphere distance give θ≤Σ_i α_i. For a direct identity take the six monotone paths from 000 to 111 in cyclic order xyz, xzy, zxy, zyx, yzx, yxz. Successive quotients telescope; each quotient is one adjacent-swap face holonomy up to transport and inversion, and the six faces are distinct. This is the non-Abelian connector identity (see [Borisenko et al.](https://arxiv.org/abs/hep-lat/0508003)). By convexity and monotonicity of 1−cos on [0,π/2], cube deficit Σ(1−tr U_p/2) is at least 1+5(1−cos(π/10)).

Draw two lifts of the same SO(3) spatial slice independently from the actual vacuum conditional. Each marginal is the original Wilson vacuum. Their disagreeing spatial plaquettes are dual edges in a closed chain. Every edge-connected component is even-degree, hence decomposes into cycles. On the even torus of spatial lengths divisible by 32, cycles are even, no length is below four, and each four-cycle is a unit square. A component with ≥6 edges contains a connected six-edge subset with at least three negative plaquettes in one replica. A four-square with a 3+1 or 4+0 split also gives three negative plaquettes. In the 2+2 case, any shared negative face incident to one of the four cubes dual to its vertices supplies a third negative distinct from the two private negatives.

For 2+2 with no such shared negative, the two edge colors change at two opposite vertices, or at all four. Pick two opposite changing vertices. Each associated cube has just one negative face in each replica; its only incident disagreement edges are the two cycle edges there. The two cubes share no plaquette because their centers differ in two coordinates. Thus the two disjoint face sets force the deficit

    Gamma = 2+10(1−cos(π/10)) = 2.4894348… < 3.

Every nonempty disagreement therefore has a bounded geometric witness of deficit ≥Gamma in one replica. This is not a claim that every negative pair pays this cost, and uses no assumption of flat projective curvature.

## Original Wilson probability and unchanged mark

Tile the four-torus by side-16 boxes, with periods divisible by 32. For each chosen rooted dual vertex shift the blocks so that the whole witness is strictly interior to one block (at most six dual edges plus primal offsets from the root). The block flag that the sum of deficits on all strictly interior plaquettes is ≥Gamma is reflection-invariant. Disseminating it gives deficit ≥Gamma times the number of blocks by the [original Wilson reflection proof](2026-12-19-wilson-ambient-sign-screening.md), using the chessboard principle ([Biskup, Theorem 5.8](https://arxiv.org/abs/math-ph/0610025)). All-block positivity follows by imposing sufficiently many negative interior faces in disjoint blocks; the near-identity lower bound for the partition is unchanged. This yields u_beta≤min(1,C beta^(6*16^4) exp(−Gamma beta)) for one block.

First take original periods divisible by 32 to infinity at fixed spatial regulator, exactly as in the [vacuum-weighted center comparison](2026-12-19-wilson-weighted-center-memory.md). The disagreement probability is at most min(1,2 V_s u_beta) by a union over rooted vertices and both full-law marginals. There is no conditional probability bound on every projective field. Keep the original Wilson ground-state transition P, weighted projection Π onto all adjoint spatial links, R=ΠPΠ, and the exact bounded (by B) centered signed two-step mark s, with the original temporal plaquettes and normalization. The same endpoint replacements and telescoping depend only on the disagreement probability, symmetry and bounded-function contraction. At the unchanged original n-step clock, n≥1,

    |⟨s,P^n s⟩−⟨Πs,R^n Πs⟩| ≤ 2(n+1) B² min(1,2 V_s u_beta).

This is an absolute time-response comparison, not a relative error for small perimeter signals or a bound on any low Bohr shell.

## Physical-scale decision

At bounded fixed physical volume V_s=O(a^−3), n=O(a^−1), B=O(a^−m), and β=c log(1/a), this error vanishes when Gamma c>4+2m. For (4+2m)/Gamma<c≤(4+2m)/2 this certificate pays the comparison and the prior two-negative-face certificate does not. The larger polynomial prefactor can worsen moderate-coupling estimates. No claim is made that the physical running coupling or true normalization falls in this interval. Both transfers still propagate the surviving neutral sector. Maxwell has no lift disagreement, log-soft and hidden-state controls are unchanged, and fixed-time agreement does not pay long times or inverse fifth. The actual compressed signed response remains the target; further sign-tail optimization alone is not a proof strategy.

[Exact replay](verify-wilson-center-bianchi-memory-2026-12-19.mjs): 605 combinatorial, rational-angle and free-word telescoping checks. The Wilson probability was proved analytically, not simulated or externally reviewed.

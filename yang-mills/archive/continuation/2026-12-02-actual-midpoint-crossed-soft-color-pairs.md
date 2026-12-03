# Crossed soft color pairs have small overlap in the actual midpoint trace

2026-12-02 UTC. This tests a genuine gauge-neutral mechanism after the [actual small link-degree exclusion](2026-12-02-actual-midpoint-subthermal-electric-occupation.md). It bounds an ordered pair of crossed low-color couplings at one complete kinetic midpoint, preserving the actual source normalization and period. It does not show that the full Wilson propagation forces a crossing.

## Gauge-invariant color algebra at fixed link degrees

At a transverse vertex choose three incident half-edges A,B,C, in their carrier or dual carrier according to the local orientation. At fixed three link representations every carrier is irreducible. Let P_AB and Q_AC project the indicated two carriers onto coupled highest weights at most L, with identity on all other factors. These are gauge invariant because the pair Casimir commutes with the vertex gauge action, and they preserve link labels. They are generally noncommuting at this vertex. The rank r on A tensor B and s on A tensor C are at most D=(L+1)(L+2)/2 by the multiplicity-free SU(2) pair decomposition. Changing coupling order ordinarily involves [Wigner recoupling coefficients](https://dlmf.nist.gov/34.1); the following bound needs no asymptotic formula for them.

Choose orthonormal arrays p_α(a,b), q_γ(a,c) spanning their ranges. The product-projection norm equals the norm of the overlap between their two isometric embeddings, with overlap contraction

    Y_(α,c) = Σ_(γ,a,b) conjugate(p_α(a,b)) q_γ(a,c) X_(γ,b).

First map b to (α,a) separately for each γ; the squared norm is ||Tr_A P_AB||=r/d_B by Schur's lemma on irreducible B. Reorder the dummy indices unitarily. Next map (γ,a) to c separately for each α. Its squared norm is ||Tr_A Q_AC||=s/d_C by the same argument. Therefore

    ||P_AB Q_AC|| ≤ min(1, sqrt(rs/(d_B d_C))).

Restriction to the invariant slice cannot increase the bound. For singlet versus singlet and identical label n, the overlap is exactly 1/(n+1): the invariant unit pair has all Schmidt values equal to 1/sqrt(n+1). No commuting-intersection interpretation is used.

## Genuine source suppression across many marked vertices

Let M vertices be spaced far enough in lattice units that the B-edge family has its own pairwise edge-disjoint exposed magnetic faces, and likewise for the C-edge family. For example choose all vertices at separation at least three, choose outgoing positive directions 1,2,3 as A,B,C respectively, and use one adjacent local face through B and one through C; they need not be disjoint *between* the two families, since the two occupation estimates are applied separately. The vertices can span a fixed physical width and M can exceed any fixed multiple of log(1/a).

At the genuine complete positive kinetic midpoint of the same Wilson period, let P and Q be the products of the respective pair constraints over the M vertices. At fixed labels their local overlaps factor in the endpoint carrier factors; even when a link is shared, its two vertex indices are separate in the Peter–Weyl decomposition. Both preserve the joint link-label decomposition. On the sector where at least M/2 vertices have both d_B,d_C≥γ√β, the ordered product has norm at most [D/(γ√β)]^(M/2) provided that the bracket is at most one. Its complement forces at least M/4 B carriers or at least M/4 C carriers to meet the small link-degree criterion. Endpoints of thresholds can be included by integer rounding. The genuine source estimate at those exposed B sites and, separately, at C sites suppresses this complement, not an independent-label postulate. The bound pays the complete signed normalized N at this midpoint, with Z the true partition and F the original signed source. For each desired A>0 choose γ small via the existing occupation result, then c_A sufficiently small, and L+1≤c_A β^(1/4). For sufficiently large β it gives

    ||P Q N||_HS/sqrt Z ≤ C e^(−A M) (||N||_HS/sqrt Z + ||F||∞).

The same bound holds for QP and the other cut side by adjoint. This removes the crossed-low-pair sector to any desired mesh power when M is a sufficiently large multiple of log(1/a), at the actual source normalization. Both supports have the clearance required by the original midpoint construction. The argument neither restricts common thermal energies nor controls physical low energy differences.

## Exactly what is missing for propagation

The estimate prices the ordered overlap at a cut. The kinetic factor is scalar at fixed local link labels and does not itself change pairings. Same-pair ordering is not contracted: applying the same nonzero singlet projection twice has norm one. It occurs in the true invariant slice space: two edge-disjoint spatial square loops meeting at one vertex, with the product of their spin-n characters, have their two incident carrier pairs contracted with the respective singlets. Wilson magnetic multiplication can mix channels but no identity here forces it to change pairing or excludes a same-pair term at all intermediate cuts. Thus the calculation supplies a quantitative candidate only for a representation of the actual normalized covariance that proves an obligatory crossing or pays the unchanged alternative. The cutoff L is an intermediate color representation label, not a Hamiltonian energy or space momentum. No statement about the full neutral long-distance covariance, missing trace moment or gap follows.

Independent internal review checked the overlap contraction, gauge invariance, and use of the actual joint occupancy estimate. [21,435 finite checks](2026-12-02-verify-midpoint-crossed-color-pairs.mjs) cover singlet factors and bad-label union geometry. No interacting propagation was simulated.

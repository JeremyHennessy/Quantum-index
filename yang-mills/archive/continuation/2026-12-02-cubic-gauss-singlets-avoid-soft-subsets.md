# Full cubic Gauss singlets can avoid all soft proper-subset colors exactly

2026-12-02 UTC. The [true projected Wilson contraction](2026-12-02-actual-proper-subset-color-constrained-transfer.md) cannot be invoked purely from Gauss neutrality. This verifies a precise surviving alternative in the **actual gauge-invariant lattice Hilbert space**. It is a representation-theoretic obstruction, not an infrared example for the full Wilson transfer.

## Dimension at one cubic vertex

Give all six incident carriers the same SU(2) highest weight n≥1, with d=n+1. Incoming duals are unitarily equivalent to the same representation. On the Gauss space H=Inv(V_n^⊗6), write m_k(j) for the multiplicity of V_j in V_n^⊗k. Its dimension is

    D=Σ_j m_3(j)^2 ≥ c d³.

For the last inequality take correctly parity-matched j∈[n/2,n] in a three-leg coupling. Each first pair channel u in [n,3n/2], u even, contributes by |u−n|≤j≤u+n. There are order d choices for each variable (large n), giving the asserted cubic bound. For any fixed subset of k legs the rank of its charge≤L projector restricted to H is exactly Σ_(j≤L) m_k(j)m_(6−k)(j): a full singlet joins two occurrences of the same irreducible by its single invariant vector. The rank is independent of the location of the subset among the six.

For k=1,5 the rank is zero for L<n. For k=2,4, m_2(j)≤1, and m_4(j) counts two intermediate pair weights u,v in {0,2,…,2n} with triangle conditions. There are at most d choices of u and at most j+1 choices of v satisfying |u−v|≤j. Thus the rank is ≤C d(L+1)^2. For k=3 each m_3(j)≤j+1 by its |u−n|≤j condition, so the rank is ≤C(L+1)^3. With L<n all these ranks are bounded by C d(L+1)^2. There is no simultaneous diagonalization claim for overlapping subsets.

Take the sum of ranges of all 62 nonempty proper subset projectors. Its dimension is at most their rank sum, bounded by C((L+1)/d)^2 D. Thus for fixed small γ>0 and L+1≤γd there is a large common kernel (dimension ≥(1−Cγ²)D), entirely in the **exact full Gauss singlet**, on which every one of those charge≤L projectors is zero. The same bound gives an operator-independent dimension witness even if some choices of subsets do not commute.

## Embed on the real periodic transverse Wilson cut

Choose the same label n on every edge of an actual cubical transverse cut. The Peter–Weyl sector factors by endpoint carriers: each original link contributes one copy of V_n and its dual, one at each vertex. Regroup by vertices and impose the independent gauge transformations. The resulting invariant space is the tensor product of the local Gauss spaces above. Nonzero tensors chosen in the common kernel at every vertex give a genuine nonzero gauge-invariant vector with **all** tested proper-subset soft projections at all vertices vanishing. For n on the thermal scale √β this is compatible with the actual occupation bounds. The central kinetic factor is exactly a scalar on the whole fixed-label sector and therefore preserves this alternative (not a claim about its total scale relative to the interacting partition). The spatial magnetic multiplier is not scalar there and need not preserve the chosen sector.

## Consequence

The constrained transfer estimate cannot be applied to the unrestricted trace by asserting that a gauge singlet must pass through a low-charge proper subset somewhere, or that all neutral states are locally paired singlets. Here such subset projections annihilate a large family of genuine invariant states. Neither physical low transfer energies, excitation threshold, nor overlap of these states with the actual normalized scalar trace has been established. To proceed one must analyze the magnetic dynamics or prove a source-specific decomposition that puts mass on the costly constraints; pure Gauss algebra cannot close the physical proof.

Independent internal review verified the multiplicity/rank argument and its tensor-product embedding. [22,575 exact integer checks](2026-12-02-verify-gauss-singlet-soft-subset-count.mjs) cover the representation counts over a bounded range, not physical source overlap.

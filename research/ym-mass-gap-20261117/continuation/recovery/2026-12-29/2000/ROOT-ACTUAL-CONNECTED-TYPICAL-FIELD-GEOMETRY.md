# Actual coherent-band typical connected curvature geometry and adaptive mapped-source mismatch

20:00 UTC cycle, base 9202a8a15e1c4c087608fac933ca1eefaa79d424. Task A. Original compact periodic SU(2) Wilson Hamiltonian and full physical vacuum-relative spectral projector Pδ. Native κ, N=L³, P=3N plaquettes. Use exact actual exponential coherent-band estimate from 19:45, not independent field/noise assumptions. This is a uniform typical-field geometry result at logarithmic κ and fixed physical volume, not full physical source or spectral gap.

For any deterministic set S of m distinct plaquettes, take q=1_S, S2=S1=m, Q=1. The original homogeneous EV_q≤C m. Prior bound on ||e^{sF_q}Pδ|| holds at any fixed admissible s>0 and η bounded. With C universal (on admitted nondegenerate even lattices), Markov using multiplication yields
 ||1_{V_S≥x}Pδ||² ≤ exp(2δ+C m−c x),   V_S=κΣ_{p∈S}h_p.
No rank factor, joint on all sites even overlapping; not conditional independence. Use adjacency of plaquettes sharing an edge (degree D≤12 from four edges and at most four incident faces per link). Other fixed bounded-range adjacencies analogous. Any connected m-set has a spanning tree and an ordering by rooted depth-first traversal length 2(m−1). Count at most P D^{2(m−1)} sets (select any deterministic canonical traversal, walk determines its visited vertex set). Thus choose C1 sufficiently large in threshold
 x_S=C1[m+log(P/ε)+δ+1]
to absorb count entropy 2m log D, 2δ and log(P/ε), leaving geometric summability in every m=1,...,P. Union bound holds in operator norm squared: indicator of union≤sum of indicators, quadratic form on Pδ. There is a common event G such that
 ||1_{G^c}Pδ||²<=ε,
 and EVERY connected S (including chosen adaptively from the actual field on that event) satisfies
 κ Σ_{p∈S} h_p <= C1 (|S|+log(P/ε)+δ+1).
No random support independence or replacing actual low-band distributions with vacuum probability. In particular all long paths have mean plaquette deficit O(1/κ) for length ≫log(P/ε)+δ, uniformly over path choice. A path may be self-avoiding; for repeats use its distinct connected support and no multiplicity assertion.

For a threshold u with κu>C1, any connected component of bad plaquettes h_p≥u contains a connected m-subset for every m up to its size. On G each component size ≤C1(log(P/ε)+δ+1)/(κu−C1). Along any distinct connected set of size m, bad count ≤C1(m+log(P/ε)+δ+1)/(κu). At mesh a→0 at fixed finite physical spatial side, P~a^-3, κ~log(1/a), choose u=κ^-1/2, ε=a^K for any fixed K, δ bounded native. Actual connected bad components have at most O_K(sqrt κ) plaquettes, physical diameter O_K(a sqrt κ)→0; along any macroscopic self-avoiding path bad fraction O_K(κ^-1/2). This is actual typical field geometry uniformly in every coherent state in true low band, with arbitrary prescribed polynomial failure probability. It does not require every microscopic field/noise variable to be small.

Optional order-statistic version by count at most (eP/m)^m all m-subsets, same union:
 κΣ_(m largest deficits) h_p ≤ C[m log(eP/m)+log(P/ε)+δ+1]
on a common event with failure norm²≤ε (constant changed). Provides quantitative sparse density for bad set, with no independent randomness. Do not infer mixing or conditional decorrelation.

## Exact nonlinear map mismatch on common good event

For arbitrary actual compact mapped field U' (possibly measurable function of input), write G_p=U'_p U_p^-1. In unit-quaternion variables u0,uvec,g0,gvec, h(U')−h(U)=(1−g0)u0+gvec·uvec. Thus pointwise exact
 |h(U')−h(U)|≤h(G_p)+2 sqrt(h(G_p)h(U_p)).
Let E_S=Σ_{p∈S}h(G_p), arbitrary connected support S and |q_p|≤Q. On G above,
 |κΣ_S q_p(h(U'_p)−h(U_p))|
 ≤ Q[κ E_S + C sqrt(κ E_S (|S|+log(P/ε)+δ+1))].
This controls actual typical magnetic-source discrepancy by a relative compact plaquette holonomy error, uniformly even if S selected from input. It does not estimate E_S for the prescribed composed blocking map, and does not assert physical source relative preservation merely from microscopic h_p being small. The input curvature sum, not an artificially linearized field, is controlled.

For homogeneous normalized q_p=1/sqrt P, source difference across whole compact field has absolute multiplication norm ≤2κ sqrt P. On G^c even arbitrary compact mapped field therefore contributes squared physical-normalized operator norm ≤4κ² P a^-5 ε=O(κ² a^(K−8)), vanishing for K>8 on stated trajectory. For centered original source the previous source-tail event estimate also pays this. There is no assertion about independent output-law means, inverse-frequency moments, or relative accuracy for a differently normalized loop. **Do not delete every bad plaquette in otherwise good fields**: at logarithmic κ their sparse fraction may still produce a diverging physical error. Typical mismatch E_S remains the missing requirement; coherent accumulation of many small curvatures is not forbidden. Cauchy only gives total absolute curvature angle up to C sqrt(m(m+log(P/ε))/κ), large for m~1/a. A massless or neutral coherent comparator is consistent. No gap/continuum claim.

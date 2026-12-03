# The first odd vacuum coefficient on a frustrated spatial torus

Research only, fixed finite periodic spatial lattice with side lengths at least six and at least two odd sides. The [odd-torus selection argument](2026-11-29-odd-torus-plaquette-concentration.md) implies that odd terms below S=min L_i L_j over odd pairs vanish. Here the first allowed odd coefficient of the logarithm of the exact vacuum eigenvalue is computed and is strictly positive. This concerns the vacuum normalization, not the normalized probe energies or a continuum mass gap.

Use the usual spatial Wilson coupling v, T(v)=exp(vV/2) K exp(vV/2), with temporal t fixed, free one-link fundamental eigenvalue r=I₂(t)/I₁(t) in (0,1), and V=Σ_p W_p, W_p=χ₁(U_p)/2. The free vacuum eigenvalue is 1. For a smallest odd flat coordinate plane P, choose one of its faces p₀. Let A(P) be the unoriented edge-sharing graph on its faces (every graph edge counted once). Then
     
    [v^S] log λ₀(v) =
          4^(−S) Σ_P Σ_{h:P→Z, h(p₀)=0} r^(Σ_{(p,q)∈A(P)} |h(p)−h(q)|).
     
The outer sum includes all flat coordinate planes of area S from every minimizing odd direction pair.

## Why the first odd term consists only of flat sheets

Each nonzero monomial in the Haar-ended time-slab partition function requires zero mod-2 boundary after retaining odd face multiplicities. At order S the only possible odd support must have size S and all faces occur exactly once. The projection proof for the lower bound forces all faces to be parallel to the minimizing coordinate plane, with exactly one lift for each of its squares. For the lifted mod-2 boundary to cancel along a shared edge, neighboring lifted squares must have the same transverse height, so the lift is a flat sheet. Lower odd terms vanish, so the coefficient in log of the normalized slab partition function equals its ordinary degree-S coefficient: any product of lower even degrees has even degree.

## Temporal integration and the coefficient per slice

In the free slab the stationary trajectories factor across links. Each spatial link of the selected plane appears twice, once in each neighboring face. Orient all faces coherently. When these two occurrences are at times s_p and s_q, conditional propagation on their common edge multiplies the fundamental matrix coefficient by r^|s_p−s_q|. Marginal Haar orthogonality gives the same pair contraction as at equal time. With the factor 1/2 in each plaquette W, the equal-time contraction is 2^(V_P−E_P−F_P), with one free index at each vertex and one factor 1/2 per edge and face. Since the plane is a square torus, V_P=F_P=S and E_P=2S, so this is 4^(−S). All time assignments thus contribute positively.

Expand T(v)^L between constant functions. The two end slices have half spatial weights and the L−1 interior slices have full weights. There is no remaining factorial at degree S because each plane face is inserted once. Writing h(p)=s_p−s_(p₀), the allowed anchor-time weight per L tends to 1 for every fixed h. The sum is dominated uniformly in L by the absolutely summable relative-time weights in the formula: retain only edges of a spanning tree of the connected face graph, transform to independent integer differences on that tree, and bound the sum by ((1+r)/(1−r))^(S−1). This justifies taking the coefficient limit per slice.

For each fixed finite lattice and t, near v=0 the vacuum eigenvalue is simple and analytically separated from the rest. On a sufficiently small complex disk the analytic vacuum projection has nonzero constant-vector overlap, and the complementary operator powers are exponentially smaller than λ₀(v)^L by a contour bound strictly inside the vacuum modulus. Thus (1/L) log⟨1,T(v)^L1⟩ converges holomorphically on a smaller disk to log λ₀(v); by Cauchy integration this is also convergence of the fixed Taylor coefficients. This identifies the time-slab coefficient with the displayed vacuum coefficient. The h=0 terms already make it positive. No uniform complex radius across boxes or across t is used.

Checks: exact contraction-constraint enumeration on 7×7 and 7×9 face sheets gave respectively 49 and 63 independent vertex indices, with 98 and 126 edge contractions, matching 4^(−49) and 4^(−63) for the equal-time term. The broader center-sign and frustration context is described by [Li and Meurice](https://arxiv.org/abs/hep-lat/0410029); the expression here is for the time-slab vacuum coefficient in this split-coupling model.

# A fixed compact Wilson repair needs only two adjacent negative center plaquettes

2026-12-02 UTC. This removes the large planar motif from the previous [actual sparse center-sheet repair](2026-12-02-source-weighted-sparse-radial-path-and-center-sheet-repair.md). It suppresses a class of near-center curved SU(2) configurations under the actual balanced-cut source tilt. It does not control arbitrary noncentral fields or the complete stress-trace covariance.

## Explicit finite-support variation

On the unit four-dimensional coordinate lattice put p=(0,12) and q=p+e3, two equally oriented parallel faces one step apart in a coordinate direction transverse to both of their active axes. Other coordinate placements are obtained by cubic lattice symmetry. For a real link 1-form w use the usual coboundary (dw)_ij(x)=w_j(x+e_i)−w_j(x)−w_i(x+e_j)+w_i(x), and adjoint d* for counting measure. Let ψ=δ_p+δ_q, T=Σ_j(shift_{e_j}+shift_{−e_j}), and take

    w = (24 I + T) d*ψ / 256,       F = dw.                            (1)

This is an explicitly supported stencil, not an infinite gauge-fixed Green function. The exact coefficients can be computed by applying d* to the two face indicators (four signed boundary coefficients each), spreading every link coefficient to eight neighboring translations and retaining 24 at its base, and applying d to those link coefficients. In units of 1/256 both target F entries equal 96, and the squared coefficient sums by face orientation 12,13,14,23,24,34 are respectively 22120,2140,4272,2140,4272,0. In particular ||F||²=34944/256² and

    ||F||²−2(F_p²+F_q²)=−1920/256² < 0.                                (2)

The [exact integer fixture](2026-12-02-two-centre-compact-repair-fixture.mjs) reproduces these entries with 56 nonzero link coefficients. In Fourier terms (1) is the two-term truncated inverse of the graph Laplacian Δ=8I−T, `w=(I+(I−Δ/16))d*ψ/16`. The transverse shift of the parallel faces is important; no assertion is made for arbitrary face pairs.

At any exact center-valued template with the two given signs negative, replace link quaternions in the fixed chart by left multiplying `exp(i ε w_e)`. All phases commute with template center values, and the total Wilson price change is Σ_r z_r(1−cos(ε F_r)), where z_r=±1 is the original plaquette sign. Thus extras with z_r=−1 can only improve the repair. Since ||F||²<1, also Σ F_r⁴≤||F||²; at ε=1/4 Taylor and (2) bound the price change above by

    (ε²/2)(−1920/256²) + (ε⁴/24)(34944/256²) < −1/1536.

This proves an energy gain without selecting a whole flat sheet or assuming the two negative faces occur in isolation. The class is nonempty: the earlier admissible pair of flat sheets contains many such nearest face pairs. No additional claim about parity or topological feasibility of a chosen pattern is needed.

## Fixed exterior repair on the actual law

Pad a fixed box well outside the support of w. Choose a spanning tree of that box by first connecting an inactive outer collar, where w is zero, then extending the tree inside. Integrate w along the tree from a collar root to get a scalar g, zero on that connected collar; extend g by zero outside. Replacing w by w−dg kills every tree coefficient, preserves dw globally, and adds no active link across the outer boundary. Thus the local tree gauge used for the physical Gibbs comparison depends entirely on the inactive links. In a placement with no perturbed link on either complete cut, the factor f(C)² of the physical source tilt is also unchanged.

Fix a sufficiently small chord tolerance in this finite padded gauge chart. The event is being within that tolerance of **some** exact center-valued template in the box with negative p,q. The event is invariant under original local gauges because the chart transforms by one common root conjugation and all reference template values are central. Equivalently a smaller fixed tolerance on all internal face holonomies to center values, with p,q near −1, suffices: in a coordinate-axial chart each reference link compares to the identity by a bounded product of conjugated internal plaquettes. A move from that chart to the chosen fixed-tree chart multiplies finitely many center-near link variables and preserves the center-near conclusion. Both statements concern this one fixed box geometry, not a chart of growing physical width.

Given the inactive exterior, rotate active quaternions in the chart by the fixed phases for w−dg. This map preserves product Haar and is bijective; any fixed Lie axis in the chart suffices. By uniform continuity over the finite exact templates, the price decreases by at least 1/2048 throughout the specified neighborhood for a sufficiently small fixed tolerance. Comparing the conditional Gibbs integral of the event to its image then gives

    Pr_νF(near-center pair | inactive exterior) ≤ exp(−β/2048).

Disjoint placements with disjoint padded boxes and no common affected faces yield the product estimate. Consequently a nonzero density of these identifiable motifs on an off-cut anchored path can be paid by fixed packing and path counting, just as for the earlier single specific motif. This serves as true source-weighted control of a coherent sparse class with far weaker geometry than a planar 12×12 sheet. It is not a claim that the bare Gibbs measure typically has near-center pairs or that other defect classes can be compared to these pairs.

The key unproved step for arbitrary refinement and the D1 spatial bound remains the general noncentral, potentially moderate, sparse relative staple disorder and its contribution to both posterior terms. Local repair does not imply a uniform source-relative large-distance decay; Maxwell, gapless log-tails, hidden or neutral contributions and perimeter attenuation remain separate controls. The explicit center motif is not a substitute for any of them. Independent internal review checked the lattice differential, compact support, gauge collar and conditional change of variables. Known [classical center-vortex stability work](https://arxiv.org/abs/hep-lat/0209088) is background, not a priority claim.

# Surface-area suppression of the first odd gap coefficient

Research only. For the fixed-volume temporal-refinement coefficient of the physical gap computed in [the rational sheet formula](2026-11-29-odd-sheet-hamiltonian-coefficient.md), let S be the smallest odd coordinate-sheet area and h the number of direction pairs attaining it. Then the magnitude of that first odd coefficient is bounded by
     
    0 < ⟨u,L u⟩ ≤ (243/8) [h/(3S)] (2/3)^S ≤ (243/(8S))(2/3)^S .
     
The smallest admitted S is 49, giving a conservative bound 1.46×10^(−9). This bounds the first odd Taylor coefficient after temporal refinement; it is not a uniform bound on the full gap difference at nonzero g.

## Cut comparison

On the flat odd square sheet any nonempty proper subset A has an even perimeter. Perimeters at most six are either the singleton boundary of length four, or the six-edge boundary of a domino. To see this, the mod-2 boundary decomposes into cycles; each cycle has length at least four here, and no cycle of length at most six can wind on an odd side of length at least seven. Thus if the total perimeter is at most six there can be only one simple lifted planar loop. Its bounding coordinate spans a,b are positive integers with 2(a+b) no greater than perimeter. The only simple grid loops of lengths four and six are the unit square and the 1×2 rectangle, respectively. For either loop, the subset on the original sheet equals the enclosed set or its complement since their difference is a 2-cycle on a connected coordinate torus. Thus perimeter six is possible only at subset size 2 or S−2.

For each ordered sheet permutation, compare the shifted internal gap sum to the positive unshifted cut product
     
    Z_path = ∏_(k=1)^(S−1) [(3/2)|∂A_k|]^(−1).
     
Removing the first and last factors costs 6²=36. Each internal factor changes by |∂A_k|/(|∂A_k|−4), at most 2 except at sizes 2 and S−2 where it is at most 3. There are S−3 internal factors. The total ratio is thus at most 36·9·2^(S−5). Each permutation corresponds to the gap term with its first face p and last face s, and its other faces in the same order.

## Sum of the unshifted paths

Fix one sheet vertex (face of the dual adjacency graph) to height zero. The integral over the real heights y_p at the other S−1 vertices of exp(−(3/2) Σ_(p~s)|y_p−y_s|) equals Σ Z_path over all permutations: split into strict order regions of all heights including the anchored height, then integrate nonnegative successive gaps with unit Jacobian, whose rates are (3/2)|∂A_k|. Dropping all edges outside a spanning tree bounds this integral by (4/3)^(S−1), by independent height differences along the tree. A sheet contributes at most 4^(1−S)·36·9·2^(S−5)·(4/3)^(S−1)=(243/8)(2/3)^S to the sum over pairs of matrix entries. The constant-array mean divides by all 3V elementary plaquettes, while the number of minimizing sheets is hV/S on a torus of volume V. This proves the estimate.

The ordered-height identity and the constant simplification were checked in exact rational arithmetic on a four-vertex tree fixture. The estimate does not control higher odd degrees or provide a common Taylor radius. The continuum mass gap remains open.

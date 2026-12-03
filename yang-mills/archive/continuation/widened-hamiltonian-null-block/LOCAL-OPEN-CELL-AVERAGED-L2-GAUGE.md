# Averaging the axial root gives a quadratic-in-side nonlinear L² gauge bound

Use the four-dimensional open side-b Wilson cell of [the clamp model](LOCAL-OPEN-CUBE-CLAMP-AND-NULLSPACE.md), b≥2. Pure-boundary plaquettes are omitted. For a completion U at any boundary datum, let S be its included Wilson action. Use unit-quaternion chordal distances `d(U,I)²=2(1−Re Tr U/2)`. There is one family of gauge values on the visible vertices for which the sum over the positively oriented visible links obeys
```text
Σ_visible d(U_e^g,I)² ≤ [2+12(b−2)(b−1)] S(U).
```
The active boundary subset alone has the sharper bound `[2+9(b−2)(b−1)] S(U)`. This is no small-field linearization: the estimate holds for arbitrary SU(2) fields. In particular one may evaluate the active estimate at a minimizing completion to lower-bound the minimized action in terms of the best boundary gauge's squared chordal L² distance. The coefficient still grows with side length, and the norm is the counting-edge norm, not a continuum-normalized trace norm or a Hessian estimate.

## Averaged core congestion

Write m=b−1 and use core coordinates {1,…,m}⁴. For each root r choose the fixed coordinate-order monotone axial paths L_x from r to each core vertex x, taking signed steps toward x in one axis at a time. For a positive i-edge x→x+e_i, move its final +i step left across the suffix of L_x in axes j>i. Every interchange with a signed j step uses an actual elementary ij square; these squares are distinct because successive swaps in a block change the j-start, and different blocks use different axis pairs. The i step then appends to, or cancels the final step of, the i block. This compares L_x e with L_(x+e_i) in at most 3(m−1) swaps. In the bi-invariant chordal metric, the squared distance of the gauged link from identity is at most 3(m−1) times the sum of squared plaquette distances along these swaps, by the triangle and Cauchy–Schwarz inequalities as in [the maximum-link argument](LOCAL-OPEN-CELL-NONLINEAR-UNIFORM-GAUGE.md).

Fix a core face with axes i<j and lower corner z. If this face is used by a query positive i-edge at x and root r, then x_k=z_k for all k<j, and r_k=z_k for all k>j. This is because at the j-interchange the earlier axes have completed their full path, while all later axes have been moved past the incoming i-edge. The j block must cross the cut between z_j and z_j+1, so the allowed ordered pairs (r_j,x_j) number exactly 2 z_j(m−z_j). The unfixed coordinates away from j contribute at most m³ root/query pairs. A face with axes i<j can only be used by an i-edge (not a j-edge), due to the fixed direction of commutation. Therefore, summed over all queries, its expected multiplicity under the uniform root is at most
```text
2 z_j(m−z_j)/m ≤ m/2.
```
The exact expected bound does not require signs of U to commute. Summing the squared distance upper estimate and averaging over roots gives a total at most `3(m−1)m S_core`, since the squared plaquette chordal distances sum to twice S_core. At least one common root attains the same upper bound for the core edge sum. For m=1 there are no core links and the sum is zero.

## Extending that same root to the visible trace

Use the clamped tracks γ_v and parallel transports along `L_(c(v)) γ_v^(−1)` of the earlier path proof, now with the root chosen by core averaging. For each visible edge its gauged distance is at most the sum of the core edge distance (zero if collapsed) and the distance of the possible seam plaquette (zero if none). A core edge has at most four visible preimages, itself and at most one active preimage in each of its three transverse directions when b≥3: the transverse coordinate must equal a core endpoint, and going out to that side is the only way to get an active preimage in that direction. Restricted to active edges there are at most three preimages. When b=2 all clamped edges collapse instead.

Each seam plaquette is used at most once. A seam has at least one varying coordinate touching a side and may have two. For one such coordinate there is only one candidate active edge. For two, there are two candidate active edges on adjacent sides, but the edge along the earlier clamped coordinate collapses before it can sweep the corresponding prism. Thus at most one is used. Core faces and seam faces are disjoint. By the ℓ² triangle inequality and the multiplicity bounds the entire visible sum has square root at most
```text
2 sqrt(3(b−2)(b−1) S_core) + sqrt(2 S_seam).
```
Apply Cauchy–Schwarz to these two parts and use S_core+S_seam≤S. For active links replace the factor 2 in front of the core norm by √3. This proves both stated estimates with one compatible gauge. Inactive links never enter the bound. The earlier pointwise maximum-link bound also holds in every rooted gauge just used because each path uses at most the same maximum number of faces.

Run `python verify_open_cell_avg_congestion.py` for exact independent congestion and seam/preimage replay on small sides. The formulas, not the tested side limits, establish the argument for general b.

## The side-squared factor cannot be removed from the full counting norm

This scaling is sharp in order for the visible (and core) norm, not necessarily for active edges alone. Use b≥4, m=b−1, a unit SU(2) Lie generator T, and θ=(b−2)^(-2). Set every positive 1-link at x to exp(θ(x_2−1)T), and every other directional link to I over the whole open cell. All curvature lies in the commuting subgroup generated by T. Only included (1,2)-plaquettes contribute, there are b²m² of them, and each has angle of magnitude θ. Hence
```text
S = b²m²(1−cos θ) ≤ b²m²/[2(b−2)^4].
```

For each of the m² core slices with x_3,x_4 fixed, take the nested square perimeters with lower and upper coordinates 1+q, m−q in directions 1 and 2, q=0,…,floor((m−1)/4). These loops are edge-disjoint within and between slices. A loop of side L=m−1−2q has angle θL² in magnitude, between 1/4 and 1, and hence chordal holonomy distance at least 1/(2π). This uses 2 sin(a/2)≥2a/π for 0≤a≤π. The holonomy distance is gauge invariant, and by Cauchy–Schwarz it bounds from below the sum of squared gauged distances on its 4L links by at least 1/[16π²(m−1)]. There are at least (m−1)/4 perimeters per slice, giving in every gauge an L² sum at least m²/(64π²).

Consequently the best visible-link L² sum divided by S is at least
```text
(b−2)^4/(32π²b²) ≥ b²/(512π²).
```
The same test uses only core edges and gives ratio at least (m−1)²/(32π²) against S_core. This exact counterexample rules out a size-independent unnormalized visible-link L² estimate of the above form. It does not obstruct a different scale-aware norm, and it does not transfer this lower bound to the active-only trace.

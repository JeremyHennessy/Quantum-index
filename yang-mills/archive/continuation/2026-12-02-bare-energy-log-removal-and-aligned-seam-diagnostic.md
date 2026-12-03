# Gauge-tree counting removes the logarithmic loss in the bare seam energy test

2026-12-02 UTC. This gives the actual native bare one-plaquette scale used to compare the raw and normal-gauge-chart seam tests. The argument is an elementary SU(2) specialization in the tradition of [Faria da Veiga and O'Carroll's Wilson stability estimates](https://arxiv.org/abs/2205.07376), not a new stability theorem or decay claim.

## Match the leading free-energy powers before differentiating

Use the ordinary four-dimensional periodic Wilson torus of side n≥3, volume V=n⁴ in sites, positive beta≥2, H=sum_p (1−Re U_p). Ignore the seam links to choose the corner-rooted spanning tree of the embedded open box, using axes in one fixed order. Gauge the tree links to identity. Given the old tree links this is an independent left/right Haar translation of all remaining links, so their Haar measure remains product; the old tree coordinates integrate out of the gauge-invariant action. The periodic graph has 4V edges and the tree V−1, so 3V+1 independent non-tree variables remain. Restrict all of those to the Haar cap of chord beta^(-1/2), including the periodic seam links. All plaquette actions have beta price bounded by a numerical constant; this gives
$$
 \log Z_\beta\ge -\tfrac32(3V+1)\log\beta-CV .
$$

For a matching upper bound at half the coupling, choose a distinct internal plaquette coordinate for each non-tree edge of the **open** box. In the ordered axial tree a positive j edge based at x is non-tree precisely when a later coordinate k>j is nonzero. Select a (j,k) face based at x−e_k. Its other j-edge has a smaller sum of later coordinates, and its two k-links have higher axis index. In descending axis order, and then increasing later-coordinate sum within each j, these three edges are therefore already known (including tree links equal to one). The target link can be replaced by this plaquette via a Haar translation/inversion conditional on the previous variables. No two targets select the same face: at fixed j,k and base the target is its unique upper j-edge. This is a triangular product-Haar chart on the open non-tree links, with all periodic seam links left unaltered.

The number of selected faces is 4(n−1)n³−(V−1)=3V−4n³+1. Drop every other plaquette price for the upper bound on the nonnegative integrand, and integrate these selected coordinates independently. The SU(2) one-plaquette integral at beta/2 is at most C beta^(-3/2) (radial Haar cap integral). Thus
$$
 \log Z_{\beta/2}\le -\tfrac32(3V-4n^3+1)\log\beta+CV .
$$
The leading volume term in log beta now cancels across the two bounds. Since the actual mean energy decreases with beta,
$$
 E_\beta H\le (2/\beta)(\log Z_{\beta/2}-\log Z_\beta)
       \le C(V+n^3\log\beta)/\beta .
$$
Periodicity and axis symmetry give E_beta h_p≤(C/beta)(1+(log beta)/n) for each ordinary plaquette. Along actual pinned bare pages n is physical side divided by the mesh and beta is comparable to log inverse mesh, so the ratio tends to zero uniformly on pages whose physical periods are bounded below (the native admissible range here). This is **O(beta^(-1))** on those pages. No open-box Gaussian comparison or dyadic multireflection is needed for this first moment.

The order cannot be improved to o(beta^(-1)) for every plaquette. Conditional on all but one of its four links, that link's bare heat bath has SU(2) tilt concentration at most 6 beta, and density at most C(1+beta)^(3/2) relative to Haar. The target plaquette chord is a Haar isometric function of that link under the reference. Its probability within chord u/sqrt(beta) is thus bounded by C u³, even at fixed other links. Choose a small fixed u to get an unconditional lower mean c/beta for beta≥2. This is a scale check, not a convergence law or a bound on many fields jointly.

## Compare raw and gauge-aligned seam marginals

For the actual [raw cut swap](2026-12-02-actual-raw-swap-affinity-collapse-and-seam-chart.md), the selected mixed plaquette remains exactly Haar under the swapped unweighted law. Using the improved true-arm first moment sharpens that Hellinger upper to C beta^(-3/10) on the native pages (choose delta=beta^(-1/5)); this still concerns the raw coordinate test only.

In the normal-link seam chart of that note, keep all lower tangential links A and upper relative variables D, with reconstructed B_e=D_e^(-1) A_e. Consider an upper tangential plaquette for which every A_e in its base square is taken from the **same** actual arm and each D_e from either of the original arms, as in a plane-aligned swap. By the compact product triangle, its reconstructed chord from identity is at most the chord of that actual lower A plaquette plus the sum of the four D chords. Each D is itself the corresponding genuine straddling-face holonomy in its original arm. Their true first moments of squared chords are O(beta^(-1)) by the bare estimate, since each arm restores the genuine marginal even with common-stopped-output pair averaging. Thus this aligned hybrid upper face also has mean plaquette price O(beta^(-1)), rather than the order-one Haar marginal that falsified raw swapping. This conclusion is limited to these coherent plane placements and to the **unweighted** true law. It does not assume the two arms or their four D links are independent, nor certify convergence under all arbitrary partial hybrid assignments.

The remedy removes the measured Haar artifact for these faces; neighboring reconstructed actions and native positive RG factors may still have order-one or extensive contrast. In particular beta times the true local energy is not forced to vanish even after gauge alignment, and physically normalized source-weighted health/overlap, neutral transfer, and the D1 inverse moment remain open. No proof of physical decay or mass gap. Independent internal derivation and six exact 4D selected-face coordinate counts (n=2 through 7) passed; prior-art context above, no priority claim.

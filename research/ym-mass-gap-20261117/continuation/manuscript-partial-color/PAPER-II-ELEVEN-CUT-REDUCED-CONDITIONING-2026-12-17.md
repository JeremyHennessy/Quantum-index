# Exponentially small nonzero singular values of the actual eleven-cut addition map

Track B. Base e61a2c975fe3f9bb237d7a2d696ef8cc7050354a. In the equal-label literal-quarter family of [Paper II B.2](PAPER-II-ELEVEN-CUT-ASSEMBLED-B2-2026-12-16.md), let A be the addition map from the **orthogonal direct sum of the eleven actual soft ranges**, each carrying its physical intertwiner norm, into the invariant space. Put k=floor(n/8), n>=8. On (ker A)^perp there are at least n-5k-2 positive squared singular values at most
    C n exp[-n log(9/7)/4].
Here C is independent of n. Thus the earlier two-cut numerical warning survives passage to **all eleven ranges after removing their exact kernel**. This does not bound the smallest positive singular value from below, identify its exact multiplicity or rate, cover arbitrary unequal labels, or give an energy estimate.

## 1. Why a two-cut witness alone is insufficient

Adding columns introduces exact relations. A vector whose image is small in a two-column or two-block restriction may in principle lie close to the new exact kernel. The common rank or the exact absence of intersection between the two selected subspaces does not settle this. Write U_e for the actual soft range of edge e. If (z_e) is in ker A, then
    z_e in U_e intersect sum_(f≠e) U_f = sum_(f≠e) (U_e intersect U_f).
The equality is the already proved **actual hereditary distributivity** from Paper II §2. Equivalently it follows from exactness in degree one of its literal matching complex: the e coordinate of a boundary is a sum of contributions from two-edge intersections. Neither assertion is being inferred from inclusion-exclusion dimensions of the full graph alone. Consequently it is enough to build both components of a two-cut witness orthogonal to all the two-range intersections at their own slots. The [Maszczyk distributive-lattice result](https://arxiv.org/pdf/0811.3997#page=3) gives the underlying general complex criterion; applying it here depends on Paper II's graph-specific proof and does not furnish any quantitative Hilbert-metric bound by itself.

## 2. A spectator space forces exact orthogonality to those intersections

Use the two leaf chords P=ab and Q=ac, acting only on the first triple (a,b,c). The spectator triple is (X,Y,d). Couple the first triple to spin j=n/2 and independently the spectator triple to spin j, then couple those two total spins to the unique normalized singlet. The resulting fixed-J sector is isometric to the tensor product of the two Racah multiplicity spaces, each of dimension n+1; no dimension of a magnetic spin representation multiplies this isometry. Pair projectors within either triple act on its multiplicity factor alone. In the spectator choose W as the simultaneous high-spin space
    J_Xd > 2k,   J_Yd > 2k,   J_XY > k,
understood as intersection of kernels of the three low-spin spectral projections, not simultaneous eigenvalues. In this J=j fiber every pair spin 0,...,n occurs once. The elementary union dimension bound therefore yields
    dim W >= (n+1)-(2k+1)-(2k+1)-(k+1) = n-5k-2 > 0.
No commutativity or sharp dimension formula is assumed.

The edges disjoint from ab are Xc, Yc, Xd, Yd and XY; those disjoint from ac are Xb, Yb, Xd, Yd and XY. All adjacent pair intersections with the selected chords vanish by Paper II's literal cap argument: fitting the two incident bracket powers exceeds the shared slot degree. The three spectator-only disjoint edges Xd, Yd and XY are excluded by W immediately. For the cross edge Xc in the ab case, split the six slots into the disjoint pairs (ab),(Xc),(Yd). Their Casimirs commute. Inside U_ab intersect U_Xc the spins r_1,r_2 of the first two are <=k. A six-way singlet forces the third spin r_3<=r_1+r_2<=2k by the usual binary Clebsch–Gordan triangle rule. Thus this intersection lies entirely in the full-space low Yd projector, which is orthogonal to the chosen W factor. Likewise Yc is excluded by high Xd; replace c by b for the ac case. This argument does not assert that a cross-spin projector preserves the chosen J fiber. Orthogonality is in the full invariant space and follows from the disjoint third-pair projector, which does preserve that fiber.

It follows that the ab and ac placements of any respective soft vectors tensored with W are each orthogonal to the corresponding coordinate of every exact full-complex kernel vector. Taking their difference is therefore legitimate on (ker A)^perp.

## 3. Quantitative lift of the actual Chebyshev witness

Use the [analytic Chebyshev construction](PAPER-II-ADJACENT-CUT-HEUN-PRIORITY-AND-CHEBYSHEV-2026-12-17.md) in the first-triple J=j Racah space, relabeled to ab/ac. It provides an actual unit vector v in U_ab on that factor, with
    1 - ||Q v||² <= C n exp[-n log(9/7)/4].
Here Q is the ac cut on the same factor; r=||Qv||>0 (the spin-zero Q-coordinate is nonzero). Put w=Qv/r. For each psi in W define D psi in the full domain by entries v⊗psi/sqrt(2) at ab and -w⊗psi/sqrt(2) at ac, with zero elsewhere. By §2, D is an isometry into (ker A)^perp. The SU(2) coupling isometry gives
    ||A D psi||² = (1/2)||v-w||² ||psi||² = (1-r)||psi||²
                 <= C n exp[-n log(9/7)/4] ||psi||².
Since the restricted A is injective, (A* A)|_(ker A)^perp is positive definite, and its Rayleigh quotient on the dim W-dimensional subspace im D has the asserted upper bound. By the ordinary min-max principle at least dim W eigenvalues are no larger. Equivalently the positive spectrum of the frame operator sum_e P_e has at least this many eigenvalues below the same upper bound. This is a statement about the exact Hilbert-metric frame, not about arbitrary normalization of bracket monomials.

## 4. Attribution, scope, checks

The tensor recoupling, spectator dimension bound, singular-value min-max and two-cut orthogonal polynomial tools are standard. What is added here is the graph-specific orthogonality to the **actual full relation kernel** and the resulting linearly growing multiplicity of exponentially small positive values. The [classical algebraic Heun reduction](https://arxiv.org/pdf/1711.07862#page=11) handles the pair, not this eleven-range quotient. A theorem-level originality audit of this consequence remains open, and this note neither changes the frozen first manuscript nor claims a new general spectral principle. It gives an exact numerical caution for the stated six-equal family, not a continuum magnetic statement or a proof of the mass gap. Do not generalize to all 25 cuts, unequal labels, or different cut thresholds without a new orthogonality/lift argument.

[Independent fixture](verify-eleven-cut-reduced-conditioning-2026-12-17.mjs) builds the three spectator Casimirs using the spin-zero weight and exact Gram–Schmidt modulo 65,521 (the third is n(n+2)I-X-Y for J=j), then checks exact joint codimensions in 33 finite fibers, 118 simple third-Casimir eigenvectors, and 14,300 third-pair triangle possibilities. For n=8,16,24,32,40 the modular dimensions are 1,4,7,10,13, equal to the elementary lower bounds on those examples; no equality beyond those tested cases is claimed. The quotient and min-max proof is analytic and not external review.

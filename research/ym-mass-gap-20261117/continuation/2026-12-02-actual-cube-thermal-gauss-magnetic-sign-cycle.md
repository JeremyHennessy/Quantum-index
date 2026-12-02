# An actual compact Wilson magnetic sign cycle survives at thermal Gauss-singlet labels

2026-12-02 UTC. Obligations C and D1: a local obstruction to replacing retained magnetic transitions by positive weights, with an explicit example where the full finite magnetic factor changes the signs after resummation. This is a gauge-invariant compact-cube result, not an estimate of long-distance physical trace decay.

## Geometry and the sign test

Take the genuine open spatial unit cube. Number vertices 0 through 7 by bit coordinates, orient each edge from even to odd popcount, and order the unoriented pairs as

    (01,02,04,13,15,23,26,37,45,46,57,67).

Use the trivalent physical spin-network basis with edge labels n=2j. Every allowed trivalent vertex intertwiner is one dimensional. Sort the incident edges to fix its Wigner 3j convention; any resulting phase changes do not affect a cyclic product. States with distinct label vectors are orthogonal by Peter–Weyl, and the factors √(n+1) on edges with unit invariant tensors give norm one. See [Baez](https://arxiv.org/abs/gr-qc/9411007) and [NIST's 3j conventions](https://dlmf.nist.gov/34.2).

Use the four sector vectors

    A=(0,1,1,1,1,0,1,1,0,1,1,0)
    B=(1,1,2,1,0,0,1,1,1,1,1,0)
    C=(2,1,1,1,1,0,1,1,0,1,1,0)
    D=(1,1,0,1,0,0,1,1,1,1,1,0).

Lift all twelve labels by any common even q=2l≥0. This preserves admissibility and leaves the joint Gauss states exactly invariant under the site gauge group. For p the genuine face with 0-based edge set {0,2,4,8}, let W_p=Re Tr_f(U_p)/2. Four magnetic matrix elements around the oriented cycle A→B→C→D→A have absolute values

    |AB|=|CD|=3(q+2)^2/[32(q+1)^(3/2)√(q+3)],
    |BC|=3(q+2)^2/[32(q+1)(q+3)],
    |DA|=(q+2)^2/[32(q+1)^2].

Their cyclic product is **negative**, tending to −27/32^4 as q→∞. For q=0 in the displayed sorted 3j convention the entries are (√3/8,−1/8,√3/8,+1/8), giving −3/4096. Rephasing any individual electric-label state leaves the cycle product invariant. In particular no phase choice makes this set of marked magnetic transitions all nonnegative simultaneously.

Each pair changes an odd amount on exactly the edges of p. An elementary fundamental face multiplication changes parity exactly on its own boundary edges, so no other cube face contributes to this pair. It follows that the **actual logarithm of the magnetic half-factor**, log M=−(β/2)Σ_(all six faces)(1−W_p), has the same signed cycle for every β>0. Taking q≈c√β gives a nonvanishing marked cycle in thermal representation units; with c fixed sufficiently small it lies inside the previously retained joint kinetic cut S≤Lk. This is not a claim about the probability, physical energy, or stress-trace overlap of these selected spin networks in the true ambient ensemble.

### Local derivation

At a face vertex move the two marked edge slots to the first two positions and leave the spectator spin third; the rearrangement only changes phases of fixed basis vectors. In Bargmann variables write the unnormalized unique invariant as [12]^a[23]^b[31]^c with determinant brackets, a=(n+m−o)/2, b=(m+o−n)/2, c=(o+n−m)/2, J=a+b+c. Its squared norm is a! b! c! (J+1)!. For a=0 integrate the two outer linear Gaussian contractions at fixed z_3, obtaining b!c! ||z_3||^(2(b+c)); the C² Gaussian radial moment is (b+c+1)!. For general a the adjoint determinant derivative [∂1 ∂2] lowers one [12] with coefficient a(J+1), as verified by the product rule, completing the recursion.

Attach the two marked spin halves in their normalized singlet. For a single outgoing spin half, addition uses multiplication by z_±/√(n+1) and subtraction uses respectively −∂_−, +∂_+ divided by √(n+1); these are the elementary spin-half Clebsch–Gordan coefficients. Thus in the ++ case multiply by [12], in +− apply z_1·∂_2 with coefficient −b, in −+ apply −z_2·∂_1 with coefficient +c, and in −− use the determinant derivative with coefficient a(J+1). After normalizing the squared local coefficients have common denominator 2(n+1)(m+1) and respective numerators

    (a+1)(J+2),   b(c+1),   c(b+1),   a(J+1).

Only +− carries a negative sign in this convention. Schur orthogonality of edge matrices gives the additional √((n_e+1)/(n'_e+1)) per changed edge. The loop normalization is a common factor of magnitude two before these edge factors: four local normalized two-leg singlets for the unweighted fundamental network give χ_1/4 up to sign, whereas W_p=χ_1/2. Every step connects the same four vertices. For the first three transitions their local numerators are two copies of 3(l+1)^2 and two of (l+1)^2; for the last all four are (l+1)^2. The numbers of negative +− slots in the pair-sorted convention are respectively 1, 2, 0, 2, giving odd total parity. Endpoint tensor phases and the common face phase cancel around the four-cycle. This gives the formulas above; a separate literal 3j contraction checks both values and relabeling signs.

### Why absolute channel sums lose real cancellation

At q=0 the two-step A→C fundamental-face matrix element is exactly zero: W_p²=(1+χ_2(U_p))/4, while edge 0 changes 0→2 and edge 8 stays 0→0, preventing both the character-0 and character-2 routes. The four individual admissible fundamental paths through the intervening Gauss singlets have magnitudes √3/64, with two positive and two negative. Their absolute sum is √3/16. The two opposite face traces create A from the Haar constant, W_(face x=0) W_(face x=1) 1=A/4 with its positive choice of phase, so this is not a completely inaccessible formal spin label. It does not identify overlap with the complete physical stress-trace packet.

## Nonlinear six-face resummation can reverse the cycle

At q=0 for each adjacent pair, one edge of p changes between 0 and 1. Character selection therefore allows only n=1 in the isolated factor exp[−z(1−W_p)], z=β/2. Its positive fundamental Bessel coefficient multiplies exactly the same matrix element; the single-face exponential keeps the negative cycle at every β>0. This cannot be extended to the whole magnetic factor by multiplying signs. At small β the full M has the same negative cycle by its first derivative at zero and unique face parity. At large β its **fixed-label** cycle is instead positive, as follows.

Fix the tree with edge indices {0,1,2,3,4,6,7}; cotree slots are 5,8,9,10,11. Tree gauge preserves the product normalized Haar integration on cotree links for invariant functions. The flat point is unique: the faces fixing slots 9,10,8,5 individually, followed by the face connecting slot 5 to slot 11, force all five to identity. The linear oriented plaquette rows in cotree coordinates can be taken as

    (0,0,1,0,0), (0,0,0,−1,0), (0,1,0,0,0),
    (−1,0,0,0,−1), (1,0,0,0,0), (0,−1,1,1,−1).

They span the cotree, giving a nondegenerate Laplace estimate around the exact compact flat point; the inverse quadratic precision has G_(3,4)=−1/6 (indices 1-based). Independence of the three color components in this Gaussian is from the Euclidean quadratic Wilson action, not a model of the interacting law at finite β.

Only cotree slots 9 and 10 can appear in A and C. A is 4u₀v₀; C is orthogonal to A by edge degree, so among the rotation-invariant bilinear scalars it is pure vector dot, ±(4/√3) u_vec·v_vec by its exact Haar norm. The other two flat values have magnitudes |ψ_B(1)|=2√3 and |ψ_D(1)|=2: B contracts its unit valence-two paths to a theta network with dimensions (3,2,2), and D is one valence-two fundamental loop. No first jets survive global conjugation. Choose phases with ψ_B(1), ψ_D(1) positive and the mixed C Hessian −4/√3. Let M_ij denote the full six-face magnetic matrix elements and Z_m=∫ M dH. With z=β/2→∞ at q=0, Gaussian Laplace averaging gives

    M_AB/Z_m → 8√3,   M_DA/Z_m → 8,
    M_BC/Z_m = 4/z + o(1/z),
    M_CD/Z_m = 4/(√3 z) + o(1/z).

In the last two, the integrand constant and first jet vanish. Its first nonzero term comes solely from the same mixed C Hessian, contracted with the stated G for three colors, giving 2/(√3 z) for C. Gauge flips of chosen state phases do not alter the cycle. Hence the fixed-label full six-face product is strictly positive for sufficiently large β, despite the negative generator cycle for every β. This is a concrete noncommutation of signed simplification with magnetic resummation. It is not a uniform Laplace argument when q itself grows with β.

## Scope and independent checks

[Fixture](2026-12-02-verify-cube-thermal-gauss-magnetic-sign-cycle.mjs): 52 lifted transitions by independent Wigner and Bargmann routes, all four exactly cancelling q=0 paths, and the full cube precision/Hessian. Independent internal derivations checked the compact magnetic geometry, the local coefficient and phase product, and the fixed-label full-factor limit. Earlier non-Abelian dual signs are well established; see [Cherrington, Christensen and Khavkine](https://arxiv.org/abs/0705.2629). No novelty claim is made. This rules out a particular electric-sector phase convention or termwise positive estimate, not arbitrary changes of basis or all positive representations.

The obstruction involves the compact non-Abelian magnetic factor, unlike the free transverse Gaussian control, but says nothing about a physical threshold, log-soft continuum spectral weight, or hidden singlet energies. It neither uses quiet-field clipping nor infers a relative source estimate from small bare covariance. The unsolved task is to bound the complete signed interacting Gauss-neutral propagation after magnetic resummation at thermal labels and fixed physical separation; no new inverse spectral moment follows here.

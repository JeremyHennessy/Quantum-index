# Volume-uniform local SU(2) plaquette visibility in continuous time

Research-only continuation, 2026-11-29. No Phase 15, no continuum claim.

Let H(g)=H₀−gV be the open-box fixed-spacing Hamiltonian, H₀=−ΣₑΔₑ/2 and V=Σₚχ₁(Uₚ)/2 in twice-spin notation. P_b(g) continues the whole physical energy-6 band, and Ω(g) is the normalized ground state. For one elementary face p and each fixed j≥2, put N=j−1. There is a box-independent radius g_j>0 on which

    ||P_b(g) χ_j(U_p) Ω(g)||² = a_j² g^(2N) + O_j(|g|^(2N+1)),
    a_j = 48 binom(2N+6,N+2) / [4^N N! (N+6)!] > 0.

The error is uniform in the open box and face placement, including boundaries. Centering χ_j against the exact ground state does not change the projection. This is stronger than a lower bound from a single component: after a common unitary transport the entire vector has a volume-uniform remainder.

## Spectral and locality inputs

Use the [uniform electric-band isolation](2026-11-25-volume-uniform-electric-plaquette-band.md): after shifting the ground energy, the raw spectral island at 6 is surrounded by box-independent gaps for all real |g|≤g₀ (shrink g₀ inside the hypothesis). The raw ground has a separate uniform gap. The included charged states do not invalidate isolation, because the cuts were checked on the padded tensor-product problem before the physical restriction. At zero the physical vectors in the band are exactly the orthonormal χ₁(U_s). Packing outgoing links into sites gives an unbounded on-site term with bounded finite-range interactions of uniformly bounded norm per site. Missing outgoing links in the padded model are free tensor factors and are frozen in the dummy vacuum.

By [Bachmann–Michalakis–Nachtergaele–Sims, Proposition 2.4 and Corollary 2.8](https://arxiv.org/pdf/1102.0842), use a filter width below both separation gaps and the generator D(g)=∫ W(t) τ_t^{H(g)}(−V) dt. The integral kernel has all absolute polynomial moments. At each finite box H is self-adjoint with a common domain and varies by a bounded operator; the two moving spectral windows shift by the ground energy, so a fixed filter works. The generator depends on H and its derivative, not on the selected projector: the same U(g) with U′=iD U transports both the raw band and vacuum. H and H′ commute with every vertex gauge action, so D and U do as well. The dummy factors cancel in the time evolution of H′ and D acts trivially on them. Thus U restricts to the physical subspace and freezes the dummy vacuum, giving P_b(g)=U(g)P_b(0)U(g)* and Ω(g)=U(g)1 up to phase. No norm bound on the total D or V is used uniformly in volume.

## Uniform derivatives of transported local operators

For a local interaction term V_x, let τ_{t,r} evolve it in the radius-r neighborhood of its support intersected with the padded box, with all free on-site terms there. In the larger algebra the dynamics vanishes outside that region in the sense that a supported operator remains supported there. Subtract consecutive truncations, D_{x,r}(t,g)=τ_{t,r}(V_x)−τ_{t,r−1}(V_x), with one base term at r=0. The comparison uses exactly the interaction-picture Duhamel estimate for changing volume: use the same full free on-site dynamics on the larger tensor product in both evolutions, and only discard bounded interactions meeting the complement. Only terms touching the smaller domain can contribute to their commutator with the smaller evolution. Their support is at distance r−O(1) from V_x. The finite-range [unbounded-on-site Lieb–Robinson bound (Theorem 3.1 and comparison argument (83))](https://arxiv.org/pdf/1410.8174) gives
     
    ||D_{x,r}(t,g)|| ≤ C exp(−μr+u|t|),

with the polynomial shell size absorbed by lowering μ. This holds on a compact g interval strictly within the spectral interval, also at the boundary since truncations only delete interactions. Strong time integrals and the norm estimates suffice; unbounded onsite conjugation need not be norm continuous in t.

Dyson differentiation at real g in each bounded interaction gives, for every fixed m, a uniform estimate
     
    ||∂_g^m D_{x,r}(t,g)|| ≤ C_m (1+|t|(1+r)^3)^m.

For completeness, differentiating a unitary with bounded coupling derivative yields ordered integrals with alternating bounded perturbations and unitary factors; the m! from differentiating cancels the simplex denominator. The perturbation's norm in that ball is O((1+r)^3). Derivatives of the adjoint evolution follow by Leibniz. On an interior g interval choose δ>0 such that the enlarged segment needed for the differences remains in the preceding compact interval, and h=min(δ/(m+1),exp(−μr/[4(m+1)])). For m≥1 approximate ∂_g^m by h^(−m) times the m-th forward difference. The iterated integral formula for forward differences gives an error ≤ m h sup ||∂_g^(m+1)D_{x,r}||; the difference itself is bounded by 2^m h^(−m) sup||D_{x,r}||. For |t|≤ε r with uε≤μ/4 both contributions are exponentially small in r times a polynomial (m=0 uses the original bound). For |t|>εr use the crude bound and arbitrarily high moments of W. Hence the integrated shells of ∂_g^m D have norms ≤ C_{m,k}(1+r)^(−k) for every finite m,k, and support in the corresponding radius-r balls. Finite-volume differentiation under the strong integral follows from the moment bound and norm-in-g derivative estimates for each finite box.

For a bounded fixed local O, ∂_g (U* O U)=U* i[O,D] U. By induction any fixed number of derivatives has U* and U around a finite sum of nested commutators of O and the derivatives of D. Expand in balls. At each commutator a new ball must intersect the previous support union. Given previous radii and a new radius r, the number of possible anchors is at most a constant times the sum of (1+r+r_i)^3 over the earlier balls and the original support (including the fixed support sizes). The commutator norm contributes a factor at most twice the product of norms. These are only polynomial losses in each radius at fixed derivative order. Choosing k sufficiently large in the shell estimates makes the multiple sums absolutely convergent with bounds independent of the box. It follows that the local transported observable has a Taylor remainder O_j(|g|^j) in operator norm after degree j−1.

## Identify the transported vector coefficient

For a fixed box, ordinary bounded-perturbation Riesz expansions apply (only for coefficient identification). In ⟨χ₁(U_s),P_b(g)χ_j(U_p)Ω(g)⟩ the left and right edge labels at the probe must sum to at least j on each edge of p. Starting from the left output label and right vacuum, every potential insertion increases that sum by at most one on each edge it touches. Orders below N vanish. At order N, s=p and every insertion is on p, because an edge missed by the output requires j total insertions, and distinct elementary faces cannot coincide on all four edges. Consequently the first nonzero coefficient of the projected vector lies in ran P_b(0) and equals a_j χ₁(U_p): if a lower vector coefficient were the first nonzero one it would also be in that range by the projection identity, but its coordinates all vanish. Multiplication by the finite-box U(g)* with U(0)=1 leaves this leading coefficient unchanged. Per-box smoothness follows directly from finite-box derivative bounds; the transported-operator estimate above supplies the previously missing volume-uniform remainder.

On the one-face character space the energies are 2n(n+2); the perturbation −χ₁/2 has upward matrix element −1/2. The normalized eigenvectors continued from m=0,1 have, in coordinate n>m, leading coefficient of order n−m equal to the product of consecutive upward steps divided by positive energy differences:
     
    C(m,n)= (2m+2)!/[4^(n−m)(n−m)!(n+m+2)!].

The χ_j matrix element first uses a+b=j (a≥1 for the m=1 branch), with tensor product multiplicity one. Thus a_j=Σ_{a=1}^j C(1,a)C(0,j−a), the same Vandermonde sum as in the [finite-volume temporal result](2026-11-29-all-spin-plaquette-low-band.md). In particular the coefficients for j=2,3,4 are 2/15, 1/128 and 11/40320. Exact local-vector statement after transport:
     
    P_b(0) U(g)* χ_j(U_p) U(g)1 = a_j g^N χ₁(U_p) + R,
    ||R|| ≤ C_j |g|^(N+1).

The inequality uses Taylor on a supported operator followed by a projection and unit vacuum, not a sum of coordinate error estimates. Squaring proves the announced result and a lower bound (a_j/2)|g|^N on the norm for sufficiently small |g| independent of volume.

## What is still missing

This addresses large boxes for local probes only in the weak spatial perturbation of the continuous-time Hamiltonian at fixed spacing. It is not a bound on any individual infinite-volume eigenstate, on a spatially extensive probe, on finite-temporal-step transfer at fixed anisotropy, or on an isotropic continuum stress-trace correlator. The immediate transfer question is whether its discrete-time first-band and vacuum spectral projections admit a common volume-uniform quasi-local transport; finite-volume logarithms of the transfer do not give that for free.

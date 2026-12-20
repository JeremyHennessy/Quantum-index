# Second native magnetic derivative: exact exterior switching and a spatial tail

Track A A2/D1 · December 20 UTC. At the electric reference point of the genuine finite-period compact SU(2) Wilson transfer, two insertions of one distant magnetic plaquette can affect a local observable only through an occupied union in two replicas of the exact physical Gauss heat trace. This proves a uniform-volume connected exterior tail for the **second derivative** of a bounded equal-time local observable. It is not an all-orders result, a comparison at nonzero magnetic coupling, or an estimate on the signed stress spectrum.

## Statement

Use the even periodic cubic torus L≥6, physical Gauss transfer K=⊗ k_β restricted to the invariant subspace, V_p=χ₁(U_p) of norm at most 2, and independent magnetic coefficients s_p in
    T(s)=exp(Σ_p s_p V_p/2) K exp(Σ_p s_p V_p/2).
Let ω_N,s(A)=Tr(T(s)^N A)/Tr(T(s)^N) for bounded self-adjoint A supported on links F. Write S_F for their incident vertices and S_p for the four vertices of p. For disjoint S_F and S_p let d(p,F) be graph distance between them. Let q=q_N=Σ_(j≥1)(j+1)^2 t_j^N and u=2q+q². For 100u<1,
    |∂²_(s_p) ω_N,s(A) at s=0|
       ≤ 2 N² ||A|| ||V_p||² · 24 u (100u)^(d(p,F)-1)/(1−100u).
For p≠p′, an exterior p with S_p disjoint from S_F has ∂_(s_p) ∂_(s_p′) ω_N,s(A) at 0 equal to zero. Accordingly the piece of the homogeneous second derivative with at least one insertion at distance ≥R≥1 is absolutely summable, bounded by
    C N² ||A|| |F| u/(1−100u) · Σ_(d≥R)(1+d)^2 (100u)^(d−1).
The associated exterior vacuum Hessian coefficients are zero. These tails vanish uniformly in volume at fixed β as N grows; the coefficients with both insertions meeting S_F are not estimated here. A gauge twirl lets one start with any bounded ambient A supported on F without changing its physical expectations.

## Product rule at the exact native step

T(s)^N has N kinetic factors and magnetic factors at the two ends with weights 1/2, and at the N−1 interior seams with weight 1. The sum of insertion weights is N; ordered pairs for the second derivative including two hits at the same seam have total weight N². Tr derivative of the denominator for every single plaquette is zero by independent linkwise center signs. For distinct p and p′ with p exterior, choose a link on p absent from p′ (distinct elementary plaquettes share at most one link here); it is also absent from F. Its sign changes every numerator and denominator mixed term, proving exact vanishing.

For repeated p and A vertex-disjoint from p, decompose kinematically K=K_p⊗K_off-p before restricting to the physical trace: A commutes with K_p and V_p with K_off-p. Each product-rule term in the normalized second derivative is therefore
    C_l = Z^−1 Tr(K^(N-l) V_p K^l V_p A)
             −ω_N,0(A) Z^−1 Tr(K^(N-l) V_p K^l V_p),
for a separation l∈{0,…,N}. To see the regrouping, a term with K durations a,b,c around the two V insertions has outside-p factor K_off-p^N A, and inside-p factor K_p^a V_p K_p^b V_p K_p^c. Cycle K_p^c through the trace (it commutes with Gauss), giving l=b. This uses no root of the transfer and also covers l=0.

## Exact switching on the disconnected part

Double the exact physical Hilbert space and normalize by Z². Write K₂=K⊗K, W_i=V_p acting in replica i and AΔ=A₁−A₂. Then
    C_l = (2 Z²)^−1 Σ_(i=1,2) (−1)^(i−1)
               Tr[K₂^(N-l) W_i K₂^l W_i AΔ].
The electric link projections outside p in both replicas commute with every operator except possibly AΔ. In these traces A may therefore be pinched to its outside-p representation-diagonal blocks. Pinching preserves its support, physical gauge invariance and norm upper bound. Conditional on the two fixed outside-p label arrays, let U consist of all vertices reachable from S_F by links outside p occupied in either replica, including all seeds. D is the projection onto arrays for which U meets S_p. Every link crossing U to its complement has trivial label in **both** copies off D, since U avoids S_p and no p link crosses it.

On an array off D, exchange the two copies on the links wholly inside U. This maps the pair of label arrays to another pair with the same union and the same U, and is an involution. The physical Gauss restrictions are preserved: at interior vertices their factors are exchanged and each crossing link has only the trivial, one-dimensional factor. Thus the switch is a unitary between the corresponding physical blocks (summed over exchanged arrays). It preserves all split kinetic powers, keeps W_i fixed and reverses AΔ since the entire A support is in U. The doubled trace on the complement of D vanishes separately for either i. This is a direct two-copy switch; classical disagreement percolation supplies a conceptual precedent ([van den Berg–Maes](https://doi.org/10.1214/aop/1176988728)), not the native Wilson operator step.

The connected terms satisfy a Schatten Hölder bound on the original complete physical trace. Projection D commutes with K₂ and W_i, so insert it into both K factors and compress AΔ by D. Then
    |Tr[D K₂^(N-l) W_i K₂^l W_i AΔ]|
        ≤ Tr(D K₂^N) ||W_i||² 2||A||.
The exponents are N/(N-l) and N/l, including the endpoints by operator norm. Thus |C_l|≤2 ||A|| ||V_p||² Pr_(ω_N,0 ⊗ ω_N,0)(D). No assumption about the energies common to both ends of an insertion is made.

## Positive bound on the connected event

D implies the **full** occupied union has a connected component touching S_p with at least d(p,F) links. For a prescribed full union component C, removing its vertices from both replica exterior partitions can only decrease their normalized unmarked heat traces. The component weight sums all label assignments in the two copies on C, with at least one nontrivial label per link and ambient intertwiner dimensions as in [electric Gauss loop cooling](2026-12-20-wilson-electric-gauss-local-cooling.md). It is bounded by (2q+q²)^|C|: either one copy is occupied or both, and the intertwiner dimensions are bounded by the product of the local carrier dimensions. Exterior components factor after fixing touching links trivial. The probability weight for such a specified C is thus bounded by u^|C|. At most 24 possible root edges touch S_p. The previous connected-set bound is 100^(k−1) for k edges through a fixed root, giving the stated geometric tail. The number of plaquettes at minimum distance d of S_F is bounded by a constant times |F|(1+d)^2 on the torus, including wraparound by representative lattice displacements.

For the exterior vacuum coefficient, turn on only s_p. The full kinematic transfer factors into the p transfer and the independent exterior electric transfer, hence its simple top has the original exterior constant. Near zero the top remains gauge invariant by continuity and uniqueness (or positivity and uniqueness); it is the physical vacuum. Since A is disjoint from p, its vacuum expectation is exactly independent of s_p there. Mixed exterior vacuum coefficients vanish by the same center-sign symmetry.

## Limits and exact replay

This avoids a global cold heat-trace hypothesis, and explains why direct center-sign cancellation alone missed the repeated exterior plaquette. It is genuinely spatial and uniform in the regulator's volume but only a second derivative at zero spatial magnetic coupling. Increasing N at fixed β gives q_N→0. This is not uniform at physical β and period, higher orders introduce actual connected magnetic histories even with no occupied electric path, and the argument has no bound on signed normalized stress or rare source-relative fields. Maxwell, logarithmically soft spectra, hidden states and coherent nonabelian modes are not ruled out by this derivative. The next decisive comparison is a connected nonzero-coupling expansion or inequality with a quantitative interval and physically scaled constants, not more isolated derivative orders.

[Replay](verify-wilson-second-magnetic-exterior-switch-2026-12-20.mjs): exact weighted hard-core closed-loop chain, 9,127,005 assertions including 1,303,647 disconnected pair switches, verifies cancellation, invariant weights, and the connected-residual identity. This is a separate combinatorial negative-control replay, not an actual simulated Wilson spectrum. The operator argument above, including trace-class endpoints, supplies the native Wilson estimate.

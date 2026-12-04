# Remove the compact rectangle correction’s exact local noise in the actual transfer

December 4, 2026 UTC • Track A C/D1 • base `f579edbe6600b1e2355a6b22eb58bc86a322b3d0`. The [periodic recovery comparator](2026-12-04-native-recovery-periodic-rectangle-thermal-comparator.md) identified a classical mismatch and a thermal floor for the compact improved-minus-bare rectangle correction. A local variance lower bound is not evidence of physical propagation. This note separates a part whose **original Wilson slab kernel vanishes exactly** from an explicit exterior mismatch with a verified local variance floor.

## 1. Exact local integration and the retained observable

Take an ordinary *spatial* 2×1 rectangle on a nonaliasing periodic four-dimensional SU(2) Wilson page (for example all spatial side lengths at least five). Base its adjacent spatial plaquettes P and Q at the shared lower corner, orient them with cancelling consecutive shared edges so that PQ is the outer rectangle, and let h(U)=1−Re U. Write

    D=2h(P)+2h(Q)−h(PQ)=½|P−Q|²+2h(P)h(Q).

Keep every link except P's outer transverse side e at the extreme end (x=0 if the two plaquettes span x=0 to x=2). Q does not use e. In the quaternion variable P the exact one-link bath is `exp(β P·Σ T_j)` with six unit targets T_j from the original Wilson plaquettes touching e, after the link-to-P Haar isometry. Put `M=|Σ T_j|, A=Σ T_j/M, λ=βM`; set A arbitrarily when M=0, where r(0)=0. The conditional mean of P is `r(λ)A, r(λ)=I₂(λ)/I₁(λ)`. Since the rectangle correction is affine in P,

    m_D=E[D|all other links]
       =D(A,Q)+(1−r(λ))(2 Re A−Re(AQ)).

This is an exact observable of the exterior halo, including the genuine temporal connectors. At the marked time t place the insertion in a slab of duration two steps, with endpoint spatial slices at t±1 fixed. Every Wilson factor that contains the private spatial link e belongs to the slab: the spatial plaquettes are at t and the temporal plaquettes span one neighboring interval in each direction. For each value of all other variables in the integral, the private-link integral of D−m_D against its original six Wilson factors is zero. Hence the endpoint-fixed kernel of β(D−m_D) is identically zero by Fubini. Endpoint gauge projection preserves zero. Centering by the exact original-period means preserves this identity because E(D−m_D)=0.

It follows that βD and βm_D have *identical* balanced original-period packets in the two-step slab convention, hence identical weights in every bounded spectral window and identical separated pairings with a nonoverlapping mark. It also follows directly for an exterior-measurable mark from the conditional expectation. No assertion is made for coincident insertions or smaller, overlapping pads. The exact equality applies by linearity to any finite sum of such spatial rectangle corrections inserted in the same two-step slab, without declaring their arbitrary-volume norms bounded. In particular the earlier conditional innovation variance is invisible in this representation of separated correlations; it has not been mistaken for a propagating mode.

## 2. Leading thermal exterior term on the original Wilson law

For S=Σ_j h(P T_j⁻¹), the exact relations are `6−M≤S` and, on M>0, `1−P·A≤S/M`. Under the admitted [original marked-action bound](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times), S has every fixed L^p moment O(β⁻¹), and M<3 has exponentially small probability. The quaternion triangle inequality, using `h(U)=½|U−1|²`, gives `||h(A)||_p=O(β⁻¹)`, since h(P) has this bound and 1−A·P does on M≥3. Likewise h(Q) and h(AQ) are O(β⁻¹) in these moments. The [standard large-argument Bessel expansion](https://dlmf.nist.gov/10.40#E1) gives `1−r(λ)=3/(2λ)+O(λ⁻²)` for λ≥3β. Since M=6+O(β⁻¹) in fixed L^p, boundedness on the exponentially rare complementary event permits

    β m_D = 1/4 + S_ext + E_β,
    S_ext = β(1−A·Q),       ||E_β||_p ≤ C_p/β.

Indeed βD(A,Q)=S_ext+2βh(A)h(Q) and the latter product is O(β⁻¹) by Hölder. Also `2 Re A−Re(AQ)=1+O(β⁻¹)` in fixed L^p, so its other term tends to 3/(2·6)=1/4 with the stated error. The asymptotic is uniform on qualified pages but costs only a power of inverse coupling, not an arbitrary power of mesh at logarithmic coupling.

All terms are real, reflection-even marks of the marked two-step time slab: the exact one-link bath with both temporal neighbors is reflection covariant and the spatial marks at t are even. At antipodal separated slots on the same original time period, apply the [even/odd-period positive packet comparison](2026-12-04-actual-wilson-halo-original-period-spectral-error.md). For centered E_β the antipodal covariance is bounded in absolute value by its original L² norm squared, giving an O(β⁻¹) error in balanced Hilbert–Schmidt norm and in the square root of every bounded window weight. This holds with fixed padding and sufficiently many time steps for disjoint slabs. The constant 1/4 drops out on centering, while the retained square mismatch remains. The O(β⁻¹) is in thermal units and is not a justified replacement error for an additional physically amplified normalization.

## 3. The square mismatch is not just the removed link's noise

Let e′ be Q's opposite outer transverse edge (x=2). On the specified nonaliasing page e′ is in none of the six faces containing e, so A depends on no e′. Under conditioning on all links except e′, Q is itself an exact quaternion bath with strength ≤6β. The uniform axial and transverse covariance lower bound from the [rectangle calculation](2026-12-04-native-recovery-periodic-rectangle-thermal-comparator.md) therefore gives `Var(S_ext|all except e′)≥c` for β≥1 because A is a unit quaternion. Together with its L^p bound this establishes an order-one local fluctuation in the retained mismatch, not in the already deleted contact part. It does **not** establish a lower bound on separated propagation: the second single-link innovation can itself cancel when paired with remote exterior observables. A gapless comparator can supply slowly correlated exterior means after exact contact subtraction. A complete physically normalized stress trace and an upper bound on its ambient separated part remain open.

[Exact fixture](verify-actual-rectangle-correction-contact-and-exterior.mjs) checks 18,333 oriented-incidence and rational affine-averaging identities, not a Wilson simulation. Independent internal referee verified the fixed-end kernel cancellation, the constant 1/4, exact exterior geometry and the scope of the local lower bound. No manuscript, Phase 15, production or main changes.

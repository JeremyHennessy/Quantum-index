# Two actual curvature axes pin one normal transport modulo the center

2026-12-02 UTC. The [dense raw winding bound](2026-12-02-actual-dense-winding-field-source-washout.md) uses a source-free corridor with normal links left unobserved. Here even a local package of relative curvature matrices can remove all continuous freedom from one such link. This is a gauge-equivariant statement in the true bare SU(2) law, not decay of the local neutral channel. It supplies a precise obstruction to using the winding refresh while silently preserving local curvature data.

## Exact local data and residual fiber

Take two consecutive slices in one normal direction of a nondegenerate periodic four-dimensional lattice, with positive normal links V_x. For oriented transverse e=(x,y) write S_e,S'_e for the lower and upper tangential links. Let U_e be the mixed face based at its lower x, with order (normal up, upper e, normal down, lower e inverse). Set M_e=U_e S_e. Then

    M_e=V_x S'_e V_y^(-1),     M_(e^(-1))=M_e^(-1).

For any transverse closed loop C based at o the corresponding products satisfy exactly M_C=V_o S'_C V_o^(-1), because all intermediate normals telescope. Choose two elementary tangential square loops based at o whose edge sets are disjoint, for example the opposite quadrants in a transverse coordinate plane. Write b_i=Im S'_(C_i) and c_i=Im M_(C_i), i=1,2. The two measured vector identities are c_i=Ad(V_o)b_i. If b_1,b_2 are nonparallel, exactly one SO(3) rotation maps both ordered axes; this determines V_o up to its central sign. All data are in common upper/lower endpoint frames and change equivariantly under slice vertex gauges. The two magnetic traces or the individual mixed face traces **alone** do not provide these axes.

Carrying the argument through the normal corridor (or around the table of all periodic slices) shows that if the relevant tangential links and based mixed face matrices are recorded, the adjoint of every covered normal link, and hence of a covered winding, is determined. The full set of raw winding products can nevertheless be near product Haar *without* these observations. Thus conditioning on local matrix-valued relative data is not an innocuous refinement of that washout argument. The central sign is not part of this reconstruction.

## Actual thermal anti-concentration of the rotation inverse

Let

    τ=min(|b₂×(b₁/|b₁|)|, |b₁×(b₂/|b₂|)|)

with value zero if a denominator vanishes. For a rotation Q with angle α and unit axis n,

    Σ_i |(Q−I)b_i|² = 4sin²(α/2) Σ_i |n×b_i|².

The last sum is at least the smaller nonzero eigenvalue of b₁b₁ᵀ+b₂b₂ᵀ, hence at least |b₁×b₂|²/(|b₁|²+|b₂|²)≥τ²/2, using the longer vector as reference. Therefore operator-norm error between two candidate rotations is bounded by a constant times their aggregate axis-output discrepancy divided by τ. From an approximate pair of axes on each side, with uniform component errors ≤ε, choose a rotation minimizing the total squared residual. The true rotation is a competitor with residual O(ε²); compared in the true axes this gives the same O(ε) output discrepancy. Products on these fixed four-edge loops transfer per-link quaternion chord errors to O(ε) by unit norm. The rotation error is thus bounded by C min(1, ε/τ).

For the actual Wilson probability pick one private upper tangential edge of each square. Fix all raw links except these two. To bound the first transverse tube, additionally fix the private edge of square one. Its b₁ axis is now determined outside a Haar-null set. As the remaining edge varies, S'_(C₂) is its left/right translate or inverse, and the actual one-edge density is bounded by C(1+β)^(3/2) relative to Haar. Under Haar on S³ the squared length of the projection perpendicular to a fixed two-plane span{1,b₁} is uniform on [0,1], so the tube of radius u has mass u². Integrate out the fixed edge and repeat with the roles reversed. No independence of the two active heat baths or of the surrounding fields is needed. The same calculation handles the zero-axis sets by absolute continuity. For every pair exterior,

    P(τ<u | exterior of both private links) ≤ min(1,C(1+β)^(3/2)u²).

This in particular remains valid under any positive tilt measurable outside the two edges, including the actual projected positive two-cut source tilt when the chosen upper edges lie off those cuts. It does not hold by this proof for a reweighting that observes the two edges. For 1≤p<2, integrating the tail gives (E τ^(−p))^(1/p)≤C_p (1+β)^(3/4). Thus with uniformly ε-accurate matrix data the actual L^p normal transport error is ≤C_p (1+β)^(3/4) ε, for any nonflat surrounding field in the foregoing conditional sense. This is not an assertion about the error of existing RG outputs. Traversing m covered normal links costs at most m times this bound by the orthogonal group product inequality; no independence or cancellation between link errors was used.

## Effect on physical research

This identifies, in the true isotropic law, local non-Abelian curvature information that pins continuous transport even though all raw windings alone wash out jointly. Matrix observation here is more informative than the native scalar or an arbitrary coarse description; we do not assert that the native readout measures these two axes or that correlations of such data persist at fixed physical separation. The inverse becomes singular in an exact commuting comparator, consistent with the Maxwell and coherent-field controls. To use an approximation that refreshes normals while preserving the neutral information, its surviving local data and actual errors must be paid; unchanged scalar winding rates do not give that comparison. No new interacting decay of the complete normalized trace or estimate of the missing inverse moment is implied.

Independent internal review checked the two-axis identification, Haar tube and rotation estimate. [12,000 finite checks](2026-12-02-verify-two-curvature-axes.mjs) test the exact noncommuting products and conditioning inequality, not an interacting simulation or a formal proof replay.

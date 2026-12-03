# A stable oriented Gram coordinate for the actual continuous Wilson shell

2026-12-02 UTC. This makes the continuous separator left by the [native raw-shell theorem](2026-12-02-native-quotient-shell-decouples-raw-exterior.md) mathematically explicit and gives an actual finite-cutoff conditional response modulus. It does not show that the observed state is small in physical dimensions or mixes through a growing annulus.

## Exact orbit data, including handedness

Fix a tree in each connected component of the shell graph, in its true SO(3) quotient coordinates, and root each tree. After gauging tree edges to identity each remaining edge becomes a rooted cycle holonomy. In a component let these holonomies have positive-scalar SU(2) lifts q_i=(a_i,v_i), a_i>0. Such lifts are unique except when the SO(3) angle is π. This excluded set has probability zero at each finite cutoff: in product Haar, conditional tree gauges leave every non-tree variable absolutely continuous Haar, and the original Gibbs weight is a strictly positive smooth density. The physical remaining gauge acts by a common proper rotation of all v_i in the component. Positive-scalar lift then transforms by the same rotation. The scalar a_i is also determined by |v_i|.

The pairwise Gram matrix fixes the vectors up to O(3). If their span has rank at most two, a reflection perpendicular to the span permits correction of a determinant without changing the vectors. Thus O(3) and SO(3) orbits agree at rank ≤2. At rank three, one nonzero oriented triple determinant distinguishes the two proper-rotation orbits. At a fixed rank one can use r≤3 independent pivot indices: the pivot Gram matrix and the dot products of each vector with each pivot determine all its coordinates, modulo the one common rotation and, for r=3, the pivot handedness bit. This uses only linearly many real entries in the number of rooted cycles, not all pair and triple entries. It is an orbit description, **not** a reduction to fewer physical degrees of freedom than the original gauge quotient. A single chosen frame can be ill-conditioned near rank loss, motivating the next bound.

In particular, individual cycle energies are not complete, and even all pairwise Gram data can miss handedness. The [actual compact cube residual](2026-12-02-cube-chirality-first-gram-residual.md) demonstrates the latter channel in a genuine finite Wilson conditional response. Pairwise dots are equivalently read from scalar parts of pair products and individual lifts; reversing a triple product changes its oriented scalar term by twice the triple determinant. No fixed amount of these local loop data is asserted to detect the full trace state.

## Orbit stability without choosing an ill-conditioned frame

For two vector lists put X=(v_i), Y=(v_i') as three-row matrices; optionally absorb any fixed positive weights by multiplying the i-th column of each by √w_i. Set G_X=XᵀX, G_Y=YᵀY and let χ_X,χ_Y be the ordered lists of all ascending 3×3 column determinants of X,Y. The all-pair/all-triple form is useful for a stable estimate irrespective of pivots. Let (d_O=min_{R\in O(3)}\|X-RY\|_F) and define (d_{SO}) with proper rotations. Orthogonal Procrustes (singular value decomposition of XYᵀ) gives

    d_O² = Tr G_X + Tr G_Y − 2||XYᵀ||₁,

and d_SO² adds exactly (4\sigma_{min}(XY^T)) to this when det(XYᵀ)<0 (otherwise the correction is zero, including rank-deficient cases). Polar decomposition of X,Y identifies the nonzero singular values in the first trace norm with those of √G_X√G_Y. Its trace norm is at least its trace, so

    d_O² ≤ ||√G_X−√G_Y||_F² ≤ 6||G_X−G_Y||_op.

For the last inequality, put δ=||G_X−G_Y||_op. Operator monotonicity of the positive square root gives √G_X≤√(G_Y+δ I)≤√G_Y+√δ I, and similarly reversed. The Frobenius square costs at most six times the squared operator norm because the difference has rank at most six. No positive smallest pivot norm is assumed.

By Cauchy–Binet det(XYᵀ)=〈χ_X,χ_Y〉. If this is negative, its magnitude is at most ||χ_X−χ_Y||²/2, and σ_min(XYᵀ)≤|det(XYᵀ)|^(1/3). Therefore

    d_SO² ≤ 6||G_X−G_Y||_op + 4·2^(-1/3)||χ_X−χ_Y||^(2/3).              (1)

The weighted square difference of scalar parts adds to this when comparing whole unit quaternion lifts. Applied separately over components, (1) bounds the required proper alignment through degeneracies without demanding closeness of arbitrary coordinate-frame choices. It is an absolute geometric norm, not a claim that shell Gibbs probabilities concentrate in it.

## Actual finite Wilson response to a change of shell data

Let F be a physical gauge-invariant mark supported in L behind the shell, and (m(q)=E_\mu[F\mid Q_S=q]) in the actual bare Wilson Gibbs law. Align two shell quotient arrays by site gauge along the same trees and proper rotation at each root; extend those gauges to the finite original lattice. This preserves the law and F. In the resulting equal tree coordinates choose pairs of SU(2) lifts on each non-tree shell edge with minimal chord discrepancy up to sign. Exchanging the reference lift sign simply relabels the uniformly counted raw sign coordinate; it does not replace the sign fiber by an independent plaquette law. After aligning, put D=Σ_e d_±(q_e,q'_e) over the non-tree shell edges, where d_± is the smaller of the two lift chords. For each inactive surrounding field and shell sign assignment, the Wilson action changes by at most C D by telescoping the at most four factors per affected face and counting the at most six faces incident to a link. All other actions and conditional reference variables coincide. After normalization,

    exp(−CβD) ≤ dK_(q')/dK_q ≤ exp(CβD),

where K_q is the actual conditional raw-side/shell-sign kernel in the aligned variables. Fixed-shell-only action factors cancel but need not be subtracted to get this bound. With (S_q=(\operatorname{Var}_{K_q} F)^{1/2}) this yields, for instance,

    |m(q')−m(q)| ≤ 2 sinh(CβD/2) S_q.                                   (2)

Indeed the likelihood ratio of mean one in [e^-c,e^c] has squared deviation from one at most (e^c−1)(1−e^-c), by multiplying ((e^c-r)(r-e^{-c})≥0) and integrating. Subtract the source mean and apply Cauchy. Bound D by Cauchy using the weighted quaternion orbit discrepancy in (1) and the factor ((\sum w_i^{-1})^{1/2}). This is a uniform conditional **finite-volume likelihood** comparison, not a bound on the physical cutoff norm of (S_q) or on the actual fluctuations of the aligned orbit. Those are precisely what still need to be controlled. The local action derivative incurs no full torus volume, but the shell can still have many non-tree edges, so there is no favorable automatic physical scaling in (2).

## Unresolved channel

The earlier native result retains the complete normalized cut response after conditional shell-sign deletion. This note identifies sufficient orientation data and an exact finite comparison for the remaining continuous response. It neither shows that a smaller statistic is sufficient nor bounds the transfer of this complete continuous state at fixed physical radius. It cannot exclude coherent curvature, hidden/neutral states or slowly decaying Maxwell and log-improved comparators; no relative perimeter or arbitrary-depth assertion follows.

Independent internal mathematical checking verified the orbit, signed Procrustes and Gibbs likelihood. The [fixture](2026-12-02-shell-gram-stability-fixture.mjs) checks 512 weighted orbit/handedness cases on synthetic tuples. It is not a Wilson simulation. No priority or mass-gap claim.

# Matched temporal and magnetic Wilson score suppresses the two-square low clusters

December 6, 2026 UTC · Track A C/D1 · base 026de04276f7781f3111cf15bb97226f4eb684eb.

Use the actual open two-square SU(2) spatial graph with one shared edge, same coupling β on both spatial plaquettes and all temporal factors, physical Gauss projection, and original periodic time N. For a full **uniform log-coupling derivative** (temporal and magnetic together), every low limiting Gaussian cluster has zero diagonal block. Exact inversion on the physical two-holonomy space removes the half-power chart error. This gives a positive soft-shell upper bound at the original coupling in this compact interacting benchmark, not for the four-dimensional normalized stress trace.

## The literal signed Wilson score and the physical projection

In the [exact two-holonomy reduction](2026-12-06-isotropic-two-square-soft-cluster-parity.md), Tβ=Mβ Kβ Mβ on the simultaneous-conjugation-invariant functions of the two outer holonomies U,V. Three independent temporal increments supply each path, and one shared central SU(2) increment supplies their common left translation. The magnetic half weight is exp[−β(2−Re U−Re V)/2]. The one-link central kinetic densities are normalized; their scalar β-normalization has no unequal-frequency effect. Write Aβ=Tβ/||Tβ|| and Jβ=β(∂βTβ)/||Tβ|| with the derivative on the **original raw-link Hilbert space**, before any β-dependent scaled chart. This is the actual one-step perturbation, with each kinetic mark cβ−βh(g), h(g)=1−Re g and cβ=E_k[βh]→3/2, and actual magnetic half-weight derivatives −βh/2. It is not β∂β of a surrogate Gaussian; the latter is used below to compute its limit. Differentiating the vacuum normalization instead would subtract a scalar multiple of Aβ, invisible on unequal pairs.

Simultaneous inversion S:(U,V)↦(U^-1,V^-1) commutes with this family on the physical space. Each separate central convolution is inversion symmetric. Inversion exchanges common left and common right increments; on simultaneous-conjugation-invariant f they agree inside the same integral, since f(HU,HV)=f(UH,VH), by conjugation by H^-1. Haar and the magnetic potential are preserved, so both the transfer and its derivative commute with S. The kernels on this subspace can be represented by averaging one endpoint over simultaneous conjugation. That kernel is invariant under simultaneous inversion of both endpoints when represented on the whole chart as the transfer followed by the invariant projection; the complementary subspace is not counted. The scaled Haar isometry and its principal-ball extension commute with inversion.

## A marked chart estimate beyond first half order

Use the fixed-size weak-coupling chart of the two-square result, x=(x_U,x_V)=√β(log U,log V), and y at the other endpoint. Five explicit independent integration coordinates comprise the common increment and two on each outer path. The last requested increment on each path is reconstructed exactly from its endpoints and the other group factors. Put t=β^-1/2. On the logarithmic caps R=√(C logβ), each scaled requested logarithm is ℓ+t Q+O(t² poly(R)), with ℓ linear in all scaled variables and Q homogeneous quadratic, by the fixed-length BCH expansion. Its deficit βh consequently has linear-in-t correction ℓ·Q, which is odd under simultaneous sign reversal of all scaled variables. The temporal score cβ−βh has the same property: direct Laplace expansion gives cβ=3/2+O(t²). Normalized explicit increment densities, Haar Jacobians and magnetic factors have no t-linear term. The marked kernel before projection is the product density with the sum of these signed marks; its t-linear correction is odd after integrating the symmetric explicit-coordinate caps. Rotation averaging preserves the parity. By the exact projected inversion symmetry the odd first correction cancels (equivalently average its expansions at (x,y) and (−x,−y)). This does not require an unprojected common-left kernel to be inversion even.

The remainder is O(t² poly(R)) on logarithmic caps, also with each fixed polynomial weight on the endpoints. To pay the complementary region use the same Gaussian envelopes as the two-square proof. The normalized explicit increment laws have Gaussian tails in the scaled logs; the remaining scaled densities are uniformly bounded. Magnetic half-weights dominate polynomials in outer logs. A single marked kinetic or magnetic factor in the tails is bounded by C(1+β), so the cutoff constant can still make the complementary contribution smaller than any prescribed power for this fixed graph and this first derivative. The transformed kernels, normalized by the actual top, therefore satisfy
\[
\|A_\beta-A_\infty\|_{\rm HS}
+\|J_\beta-J_\infty\|_{\rm HS}\le C\beta^{-3/4}.
\]
The stated power only absorbs logarithmic factors; radii and constants are not uniform as the graph grows.

## The full Gaussian score is a dilation commutator

At each color, the independent increments are seven standard normals; the left and right differences are their two sums with one shared term. Their covariance matrix is C=[[4,1],[1,4]]. Conditional on the differences, the sum of squared norms of the seven three-dimensional increments has conditional expectation 15+Δ^T(C^-1⊗I₃)Δ. Indeed the five orthogonal unconstrained directions per color are independent standard normals, and the least-norm conditional mean pays the quadratic term. The sum of seven kinetic score means thus has constant 21/2−15/2=3 and quadratic −Δ^T(C^-1⊗I₃)Δ/2. Add the magnetic endpoint factor −(|x|²+|y|²)/4. It follows that J∞ has kernel (3−Q(x,y)) times that of A∞, where Q is the total homogeneous quadratic exponent of the two-mode Gaussian kernel. If \(\mathcal D=x\cdot\nabla_x+3\) on the six-dimensional chart, integration by parts gives
\[
J_\infty=\tfrac12[\mathcal D,A_\infty].
\]
The adjoint sign is significant: \(\mathcal D\) is antisymmetric in Lebesgue measure and the commutator is symmetric. Every Gaussian eigenfunction is in its domain. Thus \(P J_\infty P=0\) on any complete Gaussian energy cluster, including degenerate invariant multiplicities. The cancellation is for the actual **matched signed sum**, not a termwise bound on temporal and spatial marks.

## Positive original-period bound

The [two-square algebraic separation](2026-12-06-isotropic-two-square-soft-cluster-parity.md) isolates all Gaussian cluster centers with log energy ≤L=(logβ)/100 at radius cβ^-0.06. By the new operator bound and Riesz estimate each actual associated full projection differs by at most Cβ^-0.69 in operator norm. There are O((1+L)²) centers. The marked HS bound and the zero leading diagonal block bound each actual within-cluster HS norm by Cβ^-0.69. Summing their squares gives at most Cβ^-4/3 after absorbing the logarithms. Every distinct-index pair in the lattice window 0<|log(λ_i/λ_j)|≤c′β^-0.06 is either in such a common cluster or has both eigenvalues ≤Cβ^-1/100; choose c′ smaller than the fixed cluster separation constant. The true high-common-energy tail is paid by the original-period real powers, not by comparing to a shorter partition.

In detail let N≥2 be even, place the two genuine one-step scores with balanced intervening arcs (N−2)/2, and remove exactly zero Bohr differences. With Z_N=Tr Aβ^N≥1, their full positive soft weight satisfies
\[
\frac{1}{Z_N}\sum_{0<|\log(\lambda_i/\lambda_j)|\le c'\beta^{-0.06}}
  (\lambda_i\lambda_j)^{(N-2)/2}|(J_\beta)_{ij}|^2
 \le C\beta^{-4/3}+C(C_1\beta^{-1/100})^{N-2}.
\]
For the high-high term retain \(\|J_\beta\|_{\rm HS}^2\le C\) after factoring out the two largest allowed endpoint powers. No HS bound on an inverse transfer or global norm of the derivative of the conjugating chart is used. The conclusion controls a window, not an inverse moment, and uses dimensionless lattice detuning; a physical frequency is this detuning divided by a.

Only two open adjacent spatial squares at equal large coupling are covered. The A∞ dilation cancellation is compatible with Gaussian massless comparators in growing geometries. No graph-size uniformity, fixed physical separation estimate in four dimensions, identification with the complete physically normalized native scalar, or mass gap follows. The honest next test is whether the full weak-coupling correction within a large actual neutral cluster can be controlled as the number of physical modes grows, rather than replacing the original coupled dynamics by this finite Gaussian limit.

**Verification.** Separate internal referee checked the exact Gauss-space inversion, normalized temporal mark and all original-period weights. [15813 finite diagnostics](verify-isotropic-two-square-matched-full-log-score.mjs) exercise the Gaussian projector, simultaneous sign reversal and thermal exponents. They are diagnostic checks, not a compact ensemble simulation.

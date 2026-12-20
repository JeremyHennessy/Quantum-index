# Actual fixed-regulator Wilson contraction of the axial reflected first current

Track A C/D1 · base `602c51739a2b86a6c1bb8c1aca73070a3eb58dcb`. The [reflected force-front identity](2026-12-20-wilson-reflected-force-front-boundary-gram.md) leaves the size of the boundary-conditioned current unpaid. On its **unique axial route**, three adjacent plaquettes admit a uniformly positive conditional chance of contracting the entire transmitted tangent space, even with all other links fixed under the true vacuum. This yields a volume-uniform exponential-distance bound on the normalized **first coefficient**, at every fixed coupling and lattice spacing. Its rate need not survive physical refinement and the complete stress spectrum remains open.

## 1. Exact three-plaquette angular contraction

For two opposite y-links u,v of one xy plaquette, orient both in +y and orient its bottom and top x-links a₀,b₀ in +x. The trace defect is 1−〈u,a₀ v b₀⁻¹〉. In left quaternion tangent coordinates put q=a₀ v b₀⁻¹u⁻¹=s+z, and O=Ad_(u b₀ v⁻¹). The mixed Hessian maps the tangent vector Y at v to the coordinate at u as

    T(q)Y = −(s I+[z]_×) OY.

Indeed for tangent X at u, the derivative pairs X u with a₀ Y v b₀⁻¹. Right translation by u⁻¹ reduces this pairing to the imaginary part of q OY. There is no derivative of the frame in a different link variable. Thus the singular values of this map are 1,1,|s|. Fixing all y-links and all top x-links fixes O for each plaquette; changing its own bottom x-link moves q through the full unit quaternion sphere by an isometry preserving Haar.

In a consecutive triple, write T₁T₂T₃ in route order. Choose pure imaginary q₃=e₁, q₂=O₂e₂, q₁=O₁O₂e₁ with e₁,e₂,e₃ a fixed oriented orthonormal frame. T₃ sends into e₁⊥; T₂ sends that plane into the line O₂e₁; T₁ then kills the line. The three choices are compatible at once because distinct plaquettes have distinct bottom x-links and their O's share no such variable. This is also why a crude single-link norm estimate is exactly one and two arbitrary ideal rank-two squeezes cannot contract all directions. For q within Euclidean δ of each chosen q, the mixed map changes by at most √2δ. Since all maps have norm at most one, telescoping bounds the triple norm by 3√2δ. Fix δ=1/12; the triple is then ≤1/2 on a Haar set of constant positive product measure θ. No lower bound on local non-Abelian curvature is assumed outside this contraction event.

## 2. Volume-uniform conditional probability in the actual vacuum

For any three chosen bottom x-links, remove from the Hamiltonian only the plaquettes touching them, so the comparison generator factorizes into those three free rotors and the other links. Each removed defect lies in [0,2]; there are at most twelve removed faces in three spatial dimensions. The exact original bounded perturbation therefore lies in [0,24κ]. Apply the Feynman–Kac comparison to the original strictly positive ground state, as in the [single-link innovation estimate](2026-12-17-wilson-vacuum-link-innovation-band.md), now with these three free heat kernels. For any t>0, the ratio for two configurations of the active triple at the same retained configuration is bounded by

    R(t) = e^(24κt) [p_+(at)/p_−(at)]³.

The other-link heat integral cancels from the ratio. The actual conditional density under the ground-state law Ω²dHaar is consequently at least R(t)⁻² relative to triple Haar (normalize by the integral bounded by its pointwise maximum). At t=1 the probability of the event ||T₁T₂T₃||≤1/2, conditioned on all other links, is bounded below by p_κ=θ R(1)⁻²>0. Along a=(2κ)⁻¹, the quoted compact heat bounds give p_κ≥c exp(−Cκ) for κ≥1, with volume fixed nowhere in the constants. This is a minimum conditional probability, not an assertion that large-angle triples are typical.

Partition a route of k links-to-links steps into floor(k/3) disjoint complete plaquette triples. The indicator of each good triple depends only on the links of that triple; it is independent of the *variables being integrated out* at any other triple (the events may be correlated as random variables). Shared tangential endpoint links are retained when integrating the bottom variables. Condition successively on the complement of each active triple. Submultiplicativity and the uniform conditional probability yield, for the site-plane **equal-time fixed links**,

    E[ ||T₁ … T_k|| | B_at_0 ] ≤ (1−p_κ/2)^floor(k/3).             (1)

The same state law yields the unconditional square-norm bound with 3p_κ/4 in place of p_κ/2. Do not assert (1) conditionally on all original exterior trajectories; the Harnack comparison was a statement about the actual **equal-time vacuum law**.

## 3. Bound on the original reflected coefficient without assuming a trajectory density ratio

In the reflected force-front Gram, let A_b be the arm vector of the unique axial route from the plaquette to the boundary link b, with the gradient input bounded by M. In a finite path cylinder the Gram conditions on the *full trajectories* of the fixed planes. A bound conditional only on equal-time link values cannot be inserted there as if it were the same conditioning. Instead use conditional Jensen directly on the exact finite path Gram:

    E_T |E_T[A_b | H_B]|² ≤ E_T |A_b|².

Pass both sides to the original vacuum using the bounded coefficient c=A_b·θA_b and the bounded equal-time |A_b|². Apply the true-vacuum square-norm contraction from Section 2 on the right to obtain

    0 ≤ E_Ω c ≤ M² (1−3p_κ/4)^floor(k/3).

This is the dimensionless coefficient after removing the known `−2ia(−2aκ)^(2k)` derivative prefactor; keep any actual physical normalization outside that inequality. It controls the same signed current as the Gram result and does not replace any correlated trajectory averages with a product. It holds for the unique axial route on boxes large enough to exclude competing wraps. With many geodesics one must account for their signed addition; there is no claimed bound on the summed rest source from this inequality alone.

## Scope and next test

There is a real fixed-mesh interacting decay of this first reflection coefficient, beyond a pointwise sign or absolute light cone. The argument samples rare large-angle rotations and gives a potentially exponentially weak rate as κ rises. To carry it to a fixed physical separation one would need a proved rate relative to the mesh and the physical source normalization, and to control later time coefficients or the original full separated response. A sharp weak-field version would need the actual small-curvature angular distribution and its correlations, not simply more triples. This is not an inverse moment, a trace threshold, or a mass gap.

[Exact replay](verify-wilson-axis-current-first-front-contraction-2026-12-20.mjs): 10,234 checks of the quaternion tangent formula, 576 angular transport pairs, and exact three-squeeze cancellation with two-squeeze controls. The conditional probability and physical geometry are analytic, not a simulation of the vacuum.

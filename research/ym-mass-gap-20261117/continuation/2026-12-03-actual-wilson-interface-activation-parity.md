# What the actual Wilson interface controls at the start of magnetic activation

December 3, 2026. Retain the actual spatial links and temporal kinetic Wilson transfer across a plane, but turn off the spatial plaquettes that use crossing links as a starting point for interpolation. An independent centre sign on every crossing link yields an exact incidence-parity rule, and the full interacting bulk transfer pays a genuine physical-energy price for every unclosed odd crossing label. The bulk is not replaced by a Gaussian, and the interface can be dense. What is paid is the **unclosed** contribution around zero interface coupling, not the neutral returns at the full value.

## Geometry and exact zero-interface transfer

Partition the spatial vertices of a fixed lattice slice into two blocks along a coordinate plane (or use explicitly distinguished seams on a periodic split). Let C be the crossing edges. The selected elementary spatial plaquettes using C each contain two distinct crossing edges and can be indexed by the corresponding nearest-neighbour edge of the transverse interface lattice. Require a nonwrapping interface patch, or distinct plaquettes with distinct endpoint pairs in each separately defined seam; no small-torus parallel-face multiplicity is counted as distinct. Set the spatial action of every crossing plaquette to zero at the input point, but keep all original inside-block spatial plaquettes and all kinetic factors on every edge, including C.

Before final boundary Gauss projection, the two block transfers are the actual positive, gauge-projected transfers imposing Gauss only away from the boundary. They are equivariant under the full product of residual boundary site groups, positive improving on their partial quotients, and their unique top states are invariant under every such boundary gauge. At the starting point the remaining crossing-edge kinetic convolutions factor over edges, and the final Gauss projection commutes with the tensor transfer. This follows from centrality of the kinetic convolution on every edge and gauge invariance of each block magnetic multiplier. Thus the product of the two block tops and crossing trivial-spin kinetic values is actually the full top: it is attained by the neutral product vector with every crossing edge constant, and bounds every other sector by contraction.

Normalize by that top to get A_0. There is exact conservation of the Peter–Weyl type n_e of each crossing edge. In the corresponding block the operator norm is at most
```
prod_(e in C) κ_(n_e),     κ_n = I_(n+1)(beta)/I_1(beta) .
```
The boundary tensor-product Gauss contractions are not assumed unique for many incident legs; the bound only needs that the invariant restriction does not increase operator norm. This is not the one-dimensional neck factorization. The single-edge ratio and its monotonicity are as in the [Bessel ratio proof](2026-12-03-actual-angular-spin-network-transmission-price.md): κ_n<=κ_1<1 for n>=1, and κ_1<=1/(1+3/(2 beta)). Thus any parity sector Q⊂C with n_e odd for each e∈Q costs at most κ_1^|Q| under A_0. In physical energy units this says E>= a^(-1)|Q|[-log κ_1], at least c |Q|/(a beta) for beta>=1. This gauge-invariant spectral calculation permits an arbitrarily dense interface but assumes this precisely decoupled spatial action.

## Exact response selection, neutral returns, and the single-face price

For a crossing face p use W_p=Re U_p. This multiplication is gauge invariant. The centre sign on each crossing link commutes with A_0 and with the final Gauss projection; W_p flips exactly the two crossing-edge parities ∂p. The starting vacuum is even on all crossing links (indeed it is trivial there). For genuine blank powers n_j>=0, a chronological stationary word with marked faces p_1,...,p_r has absolute pairing bounded by
```
prod_(j=1)^(r-1) κ_1^(n_j |Q_j|),    Q_j= ∂p_1 ⊕ ... ⊕ ∂p_j ,
```
where XOR denotes symmetric difference; it is exactly zero unless Q_r is empty. Use the sector norm on each genuine intervening transfer power and ||W_p||<=1. In particular
```
<W_p Ω,A_0^k W_q Ω> = 0            for p≠q with distinct crossing-edge pairs,
0 <= <W_p Ω,A_0^k W_p Ω> <= κ_1^(2k) ||W_p Ω||² .
```
In the all-trivial crossing sector two independent crossing links have Haar law, conditional on all bulk variables. For each face its holonomy is then Haar, so the compression of W_p² to that whole subspace is exactly I/4 by SU(2) character orthogonality, not just a vacuum average. Multiplication by W_p sends this sector to spin 1 on each of its two crossing links; 2 W_p restricted to the all-trivial crossing sector is an isometry. Distinct crossing-edge pairs have disjoint parity images. This supplies a definite input for the first neutral-return block.

The phase is no assumption of entrywise positive spin amplitudes; it is an operator bound on the parity sector. There is no cost from this argument on a gap where the path has already returned to Q_j=empty. The first nontrivial interfacial cancellations therefore do **not** remove neutral bulk propagation.

For real magnetic activations t_p set D(t)=beta Σ_p t_p W_p and T(t)=exp(D(t)/2) T(0) exp(D(t)/2), omitting the common scalar exp(-beta Σ t_p), which cancels in vacuum-relative thermal normalization. At t_p=1 for every omitted face this reinstates the actual spatial Wilson action, up to precisely that scalar. Each crossing-edge centre flip conjugates T(t) to T with that incident set of t signs reversed. Thus the Taylor coefficients of log Tr T(t)^N and log Λ(t), and of their vacuum-relative difference, vanish unless the multiset of marked interface faces gives even incidence at every crossing edge. This follows directly at finite regulator from conjugacy and differentiability: bounded multipliers give norm analyticity, positive thermal trace for real t, and simple isolated positive top at zero. On a bipartite transverse patch simultaneous sign reversal of all t_p is realized by single-link flips on one sublattice, so all odd total orders vanish. First derivatives are zero and distinct-face Hessian terms vanish in such a patch (with distinct endpoint pairs), for vacuum and thermal logs separately. Mixed connected derivatives obey the same parity test, but the test alone does not bound their magnitudes.

The single-face vacuum Hessian is given exactly by differentiating the simple eigenvalue of the symmetric tilt, as in the [static magnetic calculation](2026-12-03-actual-magnetic-tangent-infrared-obstruction.md):
```
d²_(t_p) log Λ(0)
  = beta² Σ_j [(1+λ_j)/(1−λ_j)] |<j,W_p Ω>|²,
```
where λ_j are eigenvalues of A_0 on the nonvacuum space, and the zero spectrum may be handled by spectral calculus with multiplier one. Here every contributing state is odd on both crossing edges. The multiplier is bounded above by (1+κ_1²)/(1−κ_1²)<=C beta for beta>=1. Thus this exact vacuum Hessian is at most C beta³ ||W_p Ω||² per face, with no volume factor or assumption about gaps in the surviving neutral sector. The sign is positive; the corresponding physical vacuum energy curvature has the opposite sign after the factor -1/a. The **difference** between vacuum and finite-period curvatures, or even a controlled interpolation remainder at t=1, is not established.

## Scope

This is an actual cut magnetic-dynamical estimate with interacting Wilson bulk retained. The parity argument and energy charge apply at the coupling-zero interface. At full coupling crossing plaquettes regenerate those labels, and even closed parity histories can transmit broad neutral information. A logarithmic-running divergence of the charged energy scale at zero interface cannot be called a physical neutral mass gap. The next useful question is whether the neutral effective operator generated by the first closed interface words can be bounded using the original signed source or Gibbs normalization, without assuming uniform absolute convergence of a microscopic Taylor expansion. The stress-trace inverse moment remains unpaid. Independent internal checking covered Gauss projection and spectral normalization, closed incidence, Hessian sign and the distinction from a filled interface. [137,456 finite checks](verify-wilson-interface-parity.mjs) support only the combinatorial and scalar factors.

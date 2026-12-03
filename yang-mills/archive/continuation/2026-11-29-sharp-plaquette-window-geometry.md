# Sharp geometry bounds and the periodic quadratic Wilson window

Research only, fixed spatial spacing and v=g/t. The [quadratic plaquette moment theorem](2026-11-29-quadratic-plaquette-window.md) controls spectral weight in the actual transfer. Its effective limiting generator is M=7I/120−Q/168, Q=D+Adj on the graph of edge-sharing elementary faces. The rank conclusion concerns states detected by the probes, not all states in that region.

Let H be the unsigned edge-by-face incidence matrix. Each column has four ones and distinct faces share at most one edge, so H*H=4I+Adj and Q=H*H+D−4I.

## Open three-dimensional cubes

For cubes with at least three vertices per side every face has four distinct perpendicular neighbors, at least one on each edge, even when a normal direction is available only on one side. Of each opposite edge pair, at least one also has a coplanar neighbor because a unit interval cannot span that side of the box. These extra two neighbors are distinct from each other and from the perpendicular neighbors. Hence D≥6I and Q≥2I. For the one-unit cube the graph is K_(2,2,2), so Q has eigenvalues 2, 4, 8, with multiplicities 2, 3, 1. Single-vertex cubes have no faces. Together with Q≤24I this gives a uniform interval [2,24] for Q on genuine open cubes, sharp across sizes: the unit cube attains 2, and the constant vector's Rayleigh quotient approaches 24 as the boundary fraction goes to zero. The moment/rank proof thus replaces its interval by
     
    E_q(t)+g²[−71/840−ε, 13/280+ε].
     
For fixed ε>0 and sufficiently large t and small nonzero g the retained rank is at least the number of faces. Without the ε padding the guaranteed range is 8⅓ percent shorter. This refinement is for cubic boxes, not arbitrary thinner or planar graphs.

## Periodic extension of the moment theorem

Take a spatial torus of side lengths at least six in all three directions. The temporal comparison, rooted ratio, and pairwise spatial covariance estimates used in the open proof require only bounded incidence and bounded-length spatial interaction, not an exterior spatial boundary. In the exponential row sum the graph distance is now measured on the torus; the number of faces within R is bounded by C(1+R)^3 by lifting shortest paths in the underlying lattice. Conditioning the four full edge paths works exactly as for the open-box comparison. Haar-ended slabs still factor over spatial edge paths at g=0. The finite-jet compression includes any winding support reachable at the chosen order: no exclusion is needed. A nonzero invariant spin support contains a cycle, and a winding cycle has at least six edges. Every four-edge cycle is still an elementary face, with a common spin by degree-two gauge invariance. Thus the same finite root set with nuisance energies at least 7.5 works, including for odd torus lengths. Plaquette locality and the finite q-overlap calculation use only the actual edge incidence, and the [Hessian already holds on these tori](2026-11-27-wilson-transfer-plaquette-gap-hessian.md), with D=12I. This verifies all geometry-dependent steps of the open moment proof for the periodic transfer, with the same type of uniform constants.

Here Q=8I+H*H. In orientation order (12,13,23) and edge order (1,2,3), for a consistent Fourier convention the symbol is
     
    [[b₂,b₃,0],[b₁,0,b₃],[0,b₁,b₂]],     b_i=1+exp(−ik_i).
     
Its determinant is −2 b₁ b₂ b₃. If at least one side is even there is a mode with k_i=π, so the bottom of Q is exactly 8; if every side is odd the bottom is strictly above 8 on that finite torus. The constant array attains 24. Thus the limiting effective interval [−71/840,3/280] is exact at both endpoints for an even torus. For all the stated tori, the actual spectral window
     
    E_q(t)+g²[−71/840−ε, 3/280+ε]
     
retains the same rank lower bound by the periodic moment theorem and the centered even-moment estimate. The adjective exact for the effective interval does not assert equality to the support of the full interacting transfer. Extra states inside or outside, isolation, and continuum control remain open.

Checks: exact incidence enumeration on open cubes of 2–6 vertices gave minimum degrees 4,6,6,6,6; the unit-cube Q spectrum was checked by exact arithmetic. The 6³ torus had 648 faces of degree 12 and no nonzero incidence components for c₁₂(x)=(−1)^x₁, c₁₃(x)=−(−1)^x₁, c₂₃(x)=0. The Fourier determinant also checked symbolically.

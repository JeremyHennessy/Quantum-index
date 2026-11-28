# Exact second-order physical band for an open SU(2) plaquette strip

Take an open straight strip of m edge-adjacent unit squares, without wraparound, with the product-normalized SU(2) Haar link measure and vertex Gauss law. In the project’s unit-quaternion kinetic normalization,
`H(t)=K−tW`, where K is the sum of positive link Casimirs with highest-weight eigenvalues n(n+2) and W is the sum of real normalized plaquette traces x_i=tr(U_i)/2. No Hilbert space truncation is used. The same definition for m=2 gives the preceding adjacent-square model.

## Exact electric band

The support of nontrivial irreducible edge labels in a gauge-invariant spin network cannot have a vertex of degree one: a single nontrivial representation cannot contain a singlet. Any such finite subgraph therefore contains a cycle. The simple ladder graph has girth four, and each occupied edge contributes at least 3. Equality at 12 can only use a single four-edge elementary square, with highest weight 1 on every edge and unique invariant contraction at each vertex. Thus the vacuum is constant and the exact free first band of energy 12 is spanned by the orthonormal characters f_i=2x_i. Distinct f_i are orthogonal by flipping one exclusive horizontal link of one square; each individual holonomy is Haar, so ||f_i||²=1.

The operator that flips the upper horizontal links of all squares commutes with K and sends W to −W. It is −1 on the energy-12 band, +1 on the constant. Both isolated finite-dimensional spectral clusters consequently have no first-order shift, and their effective matrices may be taken even in t (e.g. use the analytic spectral projection identification based on the free subspace, equivariant under the involution). Their ordered eigenvalues have the second-order expansions below with O_m(t⁴) remainder, at fixed m only.

## Exact matrix elements

Let P be the energy-12 projector. The quadratic band form is PW(12−K)^{-1}(1−P)WP. The constant appears in every W f_i with coefficient 1/2, contributing +1/48 to every entry of the band matrix. In the vacuum expansion, W1 has components f_i/2, giving E0(t)=−m t²/48+O_m(t⁴).

The same-square term is 2x_i²=(1+χ_{n=2}(U_i))/2. Its nonconstant part has norm squared 1/4 and electric energy 4×8=32; it contributes −1/80 to diagonal i. Different same-square nonconstant terms are orthogonal by the exclusive-link spin labels.

For each pair of different squares, the component 2x_ix_j occurs only in the two columns i and j. Distinct pairs are orthogonal even after inserting the electric resolvent: flipping one exclusive link changes sign precisely for its pair entries, and these involutions commute with K. Same-square terms have all these parities even and are orthogonal to all pairs. The norm squared of 2x_ix_j is 1/4. The two holonomies are independent Haar for this calculation: conditional on all but one exclusive link in each of them, each remaining Haar variable independently determines its corresponding holonomy. For disjoint edge sets the energy is 8×3=24, giving −1/48 in the pair’s two-by-two constant matrix. If the squares share an edge, the six outer links have spin 1/2 and the shared edge decomposes into highest weights 0 and 2. The n=0 projection is conditional Haar integration on the shared link. The elementary matrix coefficient identity gives projection (1/2)x_outer of 2x_ix_j, where the outer six-edge holonomy is Haar. Its norm squared is 1/16, and the residual norm squared is 3/16. Energies are 18 and 26, respectively. The adjacent contribution is therefore −(1/16)/6−(3/16)/14=−1/42. Different supports and allowed representation labels are orthogonal, so no other entries occur.

## Vacuum-subtracted result

Subtract the vacuum shift, cancel the disjoint terms against the vacuum and the constant, and write D for the strip adjacency degree diagonal and A for the strip adjacency matrix. The physical gap from the vacuum has leading correction given by the bottom of
`(7/240) I − (D+A)/336`.
Thus at m=3 the three finite-graph second-order branches (before sorting just above t=0) have coefficients 17/840, 11/420, and 7/240, corresponding to eigenvalues 3, 1 and 0 of D+A. In particular the full gap is
`Δ_3(t)=12+(17/840)t²+O_3(t⁴)`.
For every open strip length the second-order bottom coefficient is at least 29/1680, by the row-sum bound D+A≤4I in operator order. This is a coefficient bound, **not** a size-uniform bound on the interacting gap at any fixed coupling. The remainder and its convergence neighborhood have not been controlled uniformly in m. No coupling interval [3,4] is asserted here, and no continuum or novelty claim is made. Run `python verify_open_strip_band.py` for an independent exact arithmetic replay of the matrices and all stated rational coefficients.

For a primary description of the electric-link spin-network basis for square strips, see [Ebner et al., *Entanglement properties of SU(2) gauge theory*](https://arxiv.org/abs/2411.04550); the normalizations and quadratic comparison above are stated separately.

# Scattering wave operators for the complete cubic first band

At fixed lattice spacing and sufficiently small nonzero real magnetic coefficient t, the untruncated physical SU(2) Wilson Hamiltonian in three spatial dimensions admits incoming and outgoing isometric maps from the symmetric Fock space of the **complete first band**. They intertwine energy and translations. This extends [the lowest-channel result](CUBIC-LOWEST-CHANNEL-SCATTERING.md); the crossings themselves need not be smooth eigenvector charts, and no assertion of asymptotic completeness, nontrivial amplitudes, literature priority, or a continuum construction is made.

## Crossings can be omitted on a set of measure zero

Use the analytic Hermitian 3×3 symbol H_1(k,t) in the complete localized creator frame, and the exact quadratic coefficient `(7/240)I−(12I+A(k))/336` of [the cubic dispersion proof](CUBIC-FIRST-BAND-DISPERSION.md). The perturbative remainder is uniform; on the real torus H_1 is similar to the coefficient-coordinate matrix with O(t⁴) error after the quadratic term. Label plaquette orientations by their missing axis m. After the diagonal half-phase conjugation at a given k, put c_m = cos(k_m/2), S = Σ_m c_m². Then
```text
(A(k)+4I)/4 = diag(S−2c_m²) + c c^T.
```
Indeed the diagonal is S−c_m² (the two in-plane coordinates), and the normalized off-diagonal between missing axes m,n is c_m c_n.

At k_*=(0,π/2,2π/3), the c_m² are 1,1/2,1/4, so the distinct diagonal entries are −1/4,3/4,5/4 and all c_m are nonzero. The characteristic equation away from the diagonal poles is `1+Σ_m c_m²/(d_m−λ)=0`, for d_m those three diagonal entries. Each derivative is positive in λ and the one-sided divergences give one root strictly between successive poles and one strictly above the largest pole. No pole is an eigenvalue, by the rank-one determinant formula and the nonzero corresponding c_m. The leading matrix thus has three simple energies at k_*. At sufficiently small nonzero t their quadratic separations dominate the O(t⁴) perturbation, preserving three simple exact energies there.

Fix such a t. The discriminant of the exact characteristic polynomial is real analytic in k and nonzero at k_*; the real-analytic zero-set principle on the connected torus gives a null crossing set. Off that set, on a countable cover of small coordinate charts, all three eigenvalues and normalized local eigenvectors are real analytic by simple spectral projections. No global choice of eigenvectors is required.

## A velocity collision has measure zero

No branch is affine on any nonempty open chart. If a simple branch agreed on such a chart with a+v·k, lift to the universal cover R³. The analytic function
```text
k ↦ det(H_1(k,t) − (a+v·k)I)
```
would vanish on an open set, and hence everywhere on R³. The symbol is a bounded periodic matrix, so v must be zero. A constant a as an eigenvalue for every k is also impossible: [the exact small-t corner comparisons](CUBIC-FIRST-BAND-DISPERSION.md) place the ordered quadratic coefficients at (−71,−11,−11)/1680 at zero and (9,9,9)/1680 at the all-π corner, disjoint for small nonzero t after the O(t⁴) error. Thus on each connected simple chart at least one component of a branch's gradient is a nonconstant analytic function. For each fixed velocity, its preimage in that chart is null. Fubini then implies that coincident velocities form a null set for any pair of branches or charts, and a finite union does so in each fixed multiparticle sector.

## Dense scattering domain and physical isometries

The complete three-component band is L² of the Brillouin torus with fibre C³, not just one selected channel. Outside the null crossing and velocity-coincidence sets in an n-packet momentum space, cover by products of simple charts whose velocity images for the selected branches are pairwise disjoint. These open products can be refined so any compact smooth test supports are separated by a positive distance in velocity. Smooth products with compact support there, times the analytic normalized local eigenvectors, span a dense subspace after symmetrization: local eigenvectors resolve every fibre off the null set; on each product rectangle smooth tensor products are dense in L², and a countable cover/dense compact exhaustions recover the complement of the null sets. This argument also permits particles in different branches and does not rely on labelling branches across crossings.

Use the full three-orientation, gauge-invariant, exponentially localized orthonormal creators of the [lowest-channel construction](CUBIC-LOWEST-CHANNEL-SCATTERING.md). On every smooth packet in the test domain all components share the single phase of its local branch; hence integration by parts gives the required rapidly decaying tails outside each packet's velocity cone. For an n-packet product, finite orientation indices change neither the graph-norm Cook estimate nor the correlation isometry bound in [the planar proof](PLANAR-FIRST-BAND-SCATTERING.md): distant packet creators have the exact separated-support commutator identity on the vacuum, product tails are graph-norm small, and pairing two creator vectors gives δ_(x,y)δ_(orientation,orientation'). Cook's argument gives limits on this dense domain; their limiting inner products are the bosonic ones, so they extend by norm to isometries on the whole symmetric Fock space of the three-band first-band Hilbert space. Covariance gives time and translation intertwining. In particular the crossing set creates no missing positive-measure part of that free one-particle Hilbert space.

The coupling restriction is the intersection of the fixed-spacing band, analytic cluster, and quadratic inequalities above. Nothing here treats a spatial continuum limit or wave operators for other excitation bands.

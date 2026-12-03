# Certified fixed-cube non-Abelian splitting at order β⁻¹

December 3, 2026. The [full compact open-cube Wick benchmark](2026-12-03-open-cube-full-second-order-neutral-wick-benchmark.md) is now sign- and order-certified. The three vacuum-normalized corrections are distinct; the one-dimensional trace branch yields the largest first-cluster transfer ratio, hence the lowest first-cluster excitation for sufficiently large β **on this fixed lattice cube**. This does not bound the normalized scalar stress-trace weight at physical distance.

## Degenerate symmetry and the quantities that are certified

The actual compact kernel is invariant under proper cube rotations before gauge fixing. On rooted logarithmic charts the induced exact symmetry action is nonlinear at finite t=β^(-1/2). For fixed compactly supported coordinate tests its action tends strongly to the linear cochain rotation: rooted path products have the linear incidence limit and the compatible Haar square-root density ratios converge on compacts. The operators are unitary on the chart spaces, and may be extended by identity on their complements, so compact tests imply strong convergence. The isolated six-dimensional even cluster projection converges in operator norm by the original fixed-box Hilbert–Schmidt comparison. Direct polar rotation from the limiting cluster identifies the actual cluster continuously. The pulled-back rotation and transfer commute exactly; subtracting the scalar leading term λI and dividing by t² shows that the effective second-order term commutes with the limiting finite rotation representation. No differentiation of the root-gauge representation is used.

On the linear soft space ζ=4, opposite-face antisymmetric vectors form the signed-permutation coordinate representation. Its symmetric square splits as trace (dimension 1), diagonal traceless (2), and off-diagonal (3). With normalized orthogonal face-soft modes X,Y, the centered square associated with the sum of **exactly two** modes (X+Y)/sqrt(2) is (D_X+D_Y)/2+O_XY/sqrt(2) in the normalized quadratic singlet basis. Hence the vacuum-subtracted matrix entries d (face diagonal), e (distinct face-diagonal cross term), and p (sum-direction diagonal) give the three correction coefficients d+2e, d−e, 2p−d−e. The cubic resolvent uses actual oscillator ratios and odd total degree three or five; all denominators λ−λ_odd are positive since r₆<r₄<1. Mixed matrix elements of the feedback need not be positive, even though the quadratic feedback operator is positive.

## Independent reproducible enclosure

[Exact-decimal outward interval verifier](verify-open-cube-second-order-bigint.mjs) evaluates the full finite expression with integer endpoints on a 10⁻³⁶ grid. Products and divisions round outward by integer floor/ceiling. Signs, charges, and all coefficient data are exact integers or dyadic quarters; brackets for √2 and √15 are verified by exact integer squaring. No floating-point value enters an interval endpoint. Gaussian matrix inversions use ordinary elimination with explicitly nonzero interval pivots. The verifier contracts all relevant polynomial coefficients, all ten degree-3/5 intermediate classes (including exact-zero classes as enclosures), direct quartic and Haar terms, and the vacuum normalization. The positivity of each recorded reduced denominator is checked. A [separate outward IEEE interval replay](verify-open-cube-second-order-outward-ieee.mjs) of the same finite expression gives broader overlapping enclosures and the same strict signs and order. The cube symmetry transport, Haar matrices, and paired/replica Wick calculations were independently challenged; this is an internal mathematical certificate, not external review.

For `λ_cluster/λ_vac = r₄² + β^(-1)c + o(β^(-1))`:

| Sector | Multiplicity | Certified enclosing interval for c |
|---|---:|---:|
| Trace | 1 | [0.01776219736626, 0.01776219736628] |
| Diagonal traceless | 2 | [−0.00293587011075, −0.00293587011073] |
| Off-diagonal | 3 | [−0.00339582716580, −0.00339582716577] |

The vacuum coefficient before normalization is bounded by [2.80377235083217, 2.80377235083219] in units of λ₀. Changing from ratios to the lattice log-energies multiplies the order-β⁻¹ coefficients by −1/r₄², reversing their order; the trace energy correction is approximately −0.60339184018. The Haar-only eigenvalues must not be separately added after diagonalization; the full interval calculation combines the common raw matrix, all feedback contributions and the vacuum term before reducing to the symmetry blocks.

## What the certificate does not establish

The cluster splitting is an actual compact non-Abelian effect, not visible in the flat Gaussian leading operator alone. Nevertheless this benchmark fixes a cube in lattice units: it neither gives a bound uniform in growing box size nor identifies a nonzero physical-scale transfer threshold. No assertion about the full time-spanning stress-trace coupling follows from this one compact box. The next scientific priority is the actual normalized near-zero spectral weight in fixed physical boxes and the first missing inverse moment, not more digits of the fixed-cube coefficients.

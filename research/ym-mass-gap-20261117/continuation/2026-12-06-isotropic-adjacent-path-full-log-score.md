# The full matched Wilson score on any fixed connected chain of adjacent faces

December 6, 2026 UTC · Track A C/D1 · base a3ad41a0bbf7673f5da31807193d449943c88107.

The [isotropic two-square result](2026-12-06-isotropic-two-square-matched-full-log-score.md) used an exact inversion symmetry and a dilation commutator. Both mechanisms extend to actual connected adjacent Wilson faces, with no single original edge in every face when r≥3. The only uniformity shown here is in the original period N after fixing the face count and path length. The admissible weak-coupling constants and window are not uniform in the size of the graph.

## Actual compact graph and symmetry

Use the [adjacent-path geometry](2026-12-06-wilson-adjacent-path-retained-twist.md): r+1 internally disjoint paths P₀,…,P_r of a common length g≥2 between two vertices, drawn in planar order, with r adjacent faces. They share paths with their neighbors, not an edge held in common by all faces. Set every original spatial face and temporal link-plaquette coupling equal to β. Use root variables W_i=P₀^-1 P_i and W₀=I. The exact kinetic operator on the simultaneous-conjugation-invariant space is independent central g-link convolution in each root coordinate with one shared central root motion, by composing the original bivalent link paths. Haar and the simultaneous Gauss projection are retained. The magnetic half multiplier is exp[−β Σ_i h(W_(i−1)^−1 W_i)/2], where h(g)=1−Re tr(g)/2.

On the invariant space simultaneous inversion W_i→W_i^-1 commutes with the exact kinetic operator: independent central convolutions are inversion symmetric, and the common left/right versions agree by conjugating all arguments by the common group element. Each magnetic face price is unchanged, using invariance of real trace under inversion and cyclicity. Thus the actual transfer and its β derivative commute with inversion before any chart. They need not do so in an unprojected root representation.

Let Tβ be the resulting positive transfer with normalized per-link temporal kernels, Aβ=Tβ/||Tβ||, and Jβ=β ∂β Tβ/||Tβ||, with the derivative at **fixed raw fields**. This varies all spatial and temporal coefficients together. Scalar kinetic normalizations or differentiation of the top scale would change only a scalar multiple of Aβ, invisible on unequal transitions. No assertion equates Jβ with the four-dimensional scale-normalized stress trace.

## Fixed-geometry chart and full marked limit

The root logarithm balls rescaled by √β, with the Haar square-root isometry and extension by zero, permit the exact same fixed-factor cutoff argument as for two squares. The magnetic weights confine every root uniformly at fixed r: the root angle is at most the sum of the intervening face angles; hence the sum of squared root angles is at most a constant depending on r times the sum of squared face angles. The inequalities 1−cos θ≥2θ²/π² and the scaled Haar Jacobian bound then give a Gaussian envelope for all root endpoints. At the increment integrals keep all but the last requested increment on each nonroot path explicit; the root path and each retained increment are drawn from the positive normalized kinetic density. The last scaled densities are uniformly bounded. At logarithmic caps the fixed BCH expansion has an odd first correction (see the two-square proof); magnetic half weights now also have a BCH term, but its first scaled cubic correction is odd in the same simultaneous reversal. The actual projected inversion symmetry cancels the entire correction after averaging, including the first signed derivative correction. A marked tail pays at most one extra factor C_{r,g}(1+β), so the Gaussian cutoff can still make tails any fixed inverse power on this geometry. Bounds on the caps after one marked insertion therefore give
\[
\|A_\beta-A_\infty\|_{\rm HS}+\|J_\beta-J_\infty\|_{\rm HS}\le C_{r,g}\beta^{-3/4}.
\]
Here the top normalization is legitimate since the chart limit has strictly positive top. No derivative of the changing chart is bounded or assumed in this estimate.

In face logarithms y_i=w_i−w_(i−1), the covariance of the transition increments per color is \(C=gD_r\), where \(D_r=\operatorname{tridiag}(-1,2,-1)\): independent path increments have variances g and adjacent differences cancel the common root. The magnetic term is the Euclidean sum of face squares. The Gaussian probabilities can be derived by conditioning the (r+1)g independent link increments on the r face differences. In each color the conditional expected sum of squared increments is the number of unconstrained directions plus \(\Delta^\top C^{-1}\Delta\). Summing the *actual* normalized kinetic marks, whose leading values are 3/2 minus half the squared log of each single link, cancels the unused directions and leaves constant 3r/2. The magnetic half derivatives supply the rest of the homogeneous quadratic exponent. Equivalently \(J_\infty\) has kernel \((3r/2-Q)A_\infty\), where Q is the total homogeneous quadratic exponent of the normalized Gaussian kernel, and
\[
J_\infty=\tfrac12[\mathcal D,A_\infty],\qquad
\mathcal D=y\cdot\nabla_y+3r/2
\]
on the finite-dimensional eigenspaces spanned by the Hermite functions. Integration by parts moves the right dilation with its antisymmetric sign. Every full limiting energy cluster, including any accidental degeneracy across different oscillator occupations, therefore has zero internal J∞ block. Projection to the true singlet space commutes with dilation.

## Finite-geometry arithmetic isolation and original-period response

The gD_r eigenvalues are the positive algebraic integers \(\zeta_j=2g(1-\cos(\pi j/(r+1)))\). The positive ratios
\[
x_j=\frac{2+\zeta_j-\sqrt{\zeta_j(\zeta_j+4)}}2
\]
are algebraic units: they solve the monic quadratic \(x^2-(2+\zeta_j)x+1=0\). All Gaussian ratios after top normalization are products of their nonnegative integer powers; the invariant space can restrict multiplicities but does not add ratios. Group all equal products, without any independence or simplicity promise.

At this fixed geometry choose a number field containing the finitely many units. For every embedding, check \(|\log|\sigma(x_j)||\le C_*(-\log x_j)\) with finite C_* depending on geometry (in fact the ζ conjugates are positive and the two roots are mutual reciprocals). Thus products with energy ≤2L have all conjugates of modulus ≤exp(2C_*L). For distinct ratios q,q′ where energies ≤L and ≤2L, the nonzero algebraic-integer norm of q−q′ has magnitude at least 1. Bounding each other conjugate by 2exp(2C_*L) gives separation ≥c exp(−C′L). If the second energy exceeds 2L, the direct separation ≥e^-L−e^-2L suffices. Choose C′≥1 and \(c_{r,g}>0\) with \(C' c_{r,g}\le1/16\), \(L=c_{r,g}\log\beta\), and a fixed fraction of the guaranteed separation as the Riesz radius. Low complete projections of Aβ differ from their limiting projections by at most C β^-11/16. There are at most \(O_{r,g}((1+L)^r)\) distinct centers, since the individual oscillator rates are positive. Their squared marked block costs therefore sum to at most C_{r,g} β^-4/3, absorbing logarithms. No dependence on an internal splitting is used.

At even original N≥2 put the two actual one-step scores between balanced blank arcs, each of length (N−2)/2. Within a sufficiently small lattice detuning window \(0<|\log(\lambda_i/\lambda_j)|\le c\,\beta^{-1/16}\), each pair belongs to one retained complete cluster or both endpoints have λ≤C β^-c_{r,g}, by the separation and min–max remainder. Positivity of the paired spectral weight, \(Z_N=\operatorname{Tr} A_\beta^N\ge1\), and the uniform-in-β marked HS bound at the fixed geometry give
\[
\frac1{Z_N}\sum_{\text{window}}
(\lambda_i\lambda_j)^{(N-2)/2}\,| (J_\beta)_{ij}|^2
\le C_{r,g}\beta^{-4/3}
 +C_{r,g}(C_{r,g}\beta^{-c_{r,g}})^{N-2}.
\]
An exactly zero difference is excluded, not removed by an assumed vacuum purity. Increasing r after the fixed-geometry limit is qualitatively different from simultaneous four-dimensional refinement: the field degree, minimal oscillator rate, magnetic chart and counting losses can all worsen. This does not show the missing inverse moment, uniform ambient decay, or a mass-gap mechanism at the target scale.

**Verification.** Separate internal referee checked the gauge projection, chart and exact inversion, conditional normalized scores, arithmetic gap and thermal weighting. [The 756138 finite diagnostics](verify-isotropic-adjacent-path-full-log-score.mjs) do not simulate the continuum. No external review or production change.

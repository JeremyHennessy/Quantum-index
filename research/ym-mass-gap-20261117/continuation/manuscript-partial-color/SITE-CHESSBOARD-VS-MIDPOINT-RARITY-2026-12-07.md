# Site chessboard rarity does not determine midpoint rarity

Internal Track B comparison. The finite example below is **not** a Wilson model. It falsifies a site-data-only shortcut, not a result about the canonical Wilson kinetic half-layer.

## Exact scope of the neighboring results

[Brydges–Fröhlich–Seiler, §2.4, Theorems 2.8/2.10, PDF p. 41](https://repo-archives.ihes.fr/FONDS_IHES/I_Prepublications/FROHLICH/1978-1980/P_78_237/P_78_237_web.pdf#page=41) give reflection and periodic dissemination bounds for specified observables of the reflected lattice measure. [Bhattacharjee–Bhattacharya–Lockwood–Romanov, §XVI, Proposition 160, PDF p. 86](https://hexagonmath.org/pdf/2610.00341v6#page=86) uses chessboard for actual coarse compact-field events and identifies a normalization limitation with scale. [Biskup–Chayes–Starr, Theorem 2.4, Eq. (2.23), PDF p. 9](https://www.math.ucla.edu/~lchayes/lchayes_website_folder/new_publications_folder/bcs_quantum.pdf#page=9) already disseminates specified disjoint operator insertions in a reflection-positive quantum Gibbs state. Thus neither dissemination itself nor the mere use of operator marks constitutes novelty. The missing inference would change the measurement from a scalar event on the known slice to a charge projection at an explicitly prescribed Wilson half-layer.

## Two strictly positive refinements of exactly the same site experiment

For 0<δ≤1/4 let
```
A = [[1, δ], [δ, 2δ²]]
U = [[3,-4], [4,3]]/5
R0 = A, R1 = U A, T = A², D = diag(0,1).
```
Both R_i have strictly positive entries and full rank (A has determinant δ² and U determinant 1). In particular the top-right entry of R1 is δ(3−8δ)/5>0; its top-left is (3−4δ)/5>0. Hence on any periodic ring of N coarse times, both define positive joint weights ∏_i R(y_i,x_i) R(y_i,x_{i+1}). Summing y at every edge gives exactly the same coarse law proportional to ∏ T(x_i,x_{i+1}), with **all** coarse observables, partition functions and exact spectra identical. Reflection across opposite vertices in the alternating 2N ring (either vertex type at the chosen axis) is positive: given the fixed vertices, the weight of a half-ring equals that of its mirror; a reflected product sums squares. N=1 reduces to the single edge-pair weight. The construction only assumes this vertex reflection, not a one-half-step translation symmetry exchanging the two vertex types.

The canonical thermal event at a site is q_N = Tr(D T^N)/Tr(T^N). The R0 midpoint has precisely q_N; the R1 midpoint has p_N = Tr(D U T^N U^t)/Tr(T^N). Let a≥1 and b=δ²/a be the eigenvalues of A. The dominant unit eigenvector is v=(1,z)/sqrt(1+z²), with z=δ/(a−2δ²)≤8δ/7≤2/7. Since b/a≤δ²,
```
q_N ≤ (8δ/7)² + δ^(4N) < 2δ²         (N≥1),
p_N ≥ (4/5)² / [2(1+(2/7)²)] > 1/4    (N≥1).
```
The first bound uses the subordinate spectral fraction ≤(b/a)^(2N); the second uses the dominant fraction ≥1/2. These are different positive realizations, not a swap of the binary mark. Both remain positive definite at coarse level. If the half factor were required to be the positive self-adjoint square root of T, uniqueness would remove this freedom; the example does not say Wilson's canonical representation is ambiguous.

In fact every k-mark **coarse** probability is exactly the same, however the original period is dispersed. Even all half marks can behave differently: conditional on coarse endpoints x,x′ their probability is the product of ratios R(2,x)R(2,x′)/T(x,x′). In R1 the ratios are uniformly bounded below by a positive constant as δ→0: for x,x′= (1,1),(1,2),(2,2) they all tend to 16/25, by dividing the two columns by 1 and δ respectively. This remains true for unbounded N, with lower bound c^k for k marked half layers. In contrast an inference from a small per-mark chessboard bound on the coarse lattice cannot tell which refinement is present.

## What would constitute a bridge

For scalar midpoint events in a known positive factor, the input R* D R ≤ ε T **entrywise in a configuration basis** suffices for k midpoint insertions with any nonnegative coarse multipliers: multiply the weight inequality along the original period and sum. This is not a deduction from a coarse-site probability. It is generally not the right condition for a recoupled signed or nonmultiplication projector; use the actual compact Wilson split and its source-sensitive operator estimates there. In particular this argument does not prove or disprove the manuscript’s midpoint step, a uniform weak-coupling or physical-limit estimate, or originality. It establishes why the surveyed scalar chessboard probabilities cannot be substituted on the basis of coarse positive-transfer data alone.

The accompanying script checks the alternating-kernel identity, the uniform rational bounds, bridge ratios and independent midpoint path sums exactly. Separate analytic eigenvector and path arguments above verify the conclusion; neither is external peer review.

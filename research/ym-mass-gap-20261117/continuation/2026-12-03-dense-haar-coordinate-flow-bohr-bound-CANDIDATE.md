# Dense Haar coordinate-flow scores: an original-period divided Bohr bound

December 3, 2026 • Track A, C/D1 • **Candidate, awaiting a separate adversarial referee.** Developed from e37f512689dd54ae0254fdb1adf129684a8c4d09; additive handoff at fd54d2beb1c40c6687c89b8cd405c9804f3f0d07. This is a bound on a precisely specified signed insertion in the actual interacting compact Wilson transfer. It is not a bound on the complete native trace, a new mass-gap conclusion, or a scientific-priority claim.

## 1. Geometry and gauge-compatible dense variations

Take a finite nonaliasing periodic four-dimensional SU(2) Wilson lattice, with an even temporal count N=2L, L>=2, spatial dimension three, isotropic beta>=1, time step a>0 and the full spatial magnetic weights. T denotes the actual unnormalized symmetric positive transfer with nonnegative position kernel and full temporal gauge integration. Set A=T/||T|| and Z_N=Tr A^N. Use probability Haar.

On a single spatial slice choose oriented links I and real deterministic coefficients w_e. Each smooth imaginary quaternion V_e has norm <=1, depends only on unselected slice links and transforms in the adjoint representation at the initial vertex of e. For instance choose all spatial links in direction mu and V_e equal to the imaginary part of a based plaquette in the other two spatial directions. The simultaneous flow U_e -> exp(t w_e V_e/sqrt(beta)) U_e preserves product Haar because its coefficients are frozen conditional on unselected coordinates. It commutes with site gauge transformations. Its real generator D is skew on smooth functions and generates a unitary pullback preserving the physical invariant space. No independence of Wilson fields is used.

## 2. Actual antipodal marginal pays the square-summed score

Let S=beta sum_p(1-Re U_p) be the original periodic action. D changes just one slice, leaving all temporal links fixed. Each marked factor, or its inverse, has first derivative of norm <= |w_e|/sqrt(beta) and second derivative <= w_e^2/beta. Product differentiation and unit quaternion norms imply

    |D^2[beta(1-Re U_p)]| <= (sum_{e in p intersect I}|w_e|)^2.

At most four selected edges occur in a face and each edge meets six faces. Hence |D^2 S| <= C0 sum_e w_e^2 with C0=24. If all selected edges are parallel, each spatial face contains at most two and each temporal face at most one on this slice: four spatial and two temporal faces per edge give C0=10. Haar integration by parts on the full probability law is exact:

    E[(D S)^2] = E[D^2 S] <= C0 sum_e w_e^2.

This score mechanism is established (see the [previous source-tilted score](2026-12-02-actual-cut-tilted-wilson-density-score.md) and [cut regression gradient](2026-12-02-actual-cut-regression-square-root-gradient.md)). Unlike the prior regression square root, we now use the actual transfer kernel itself.

For the complete antipodal slice coordinates x,y, the original periodic marginal relative to product slice Haar is J(x,y)=A^L(x,y)^2/Z_N. Symmetry, the full gauge integration and the ordinary split of magnetic weights give this equality with the original partition. Under differentiation of the finite compact integral for J,

    D_x log J = -E[D S | x,y].

Positivity and smoothness at finite regulator justify division. Conditional Jensen yields

    4 ||D A^L||_HS^2 / Z_N
       = E_J |D_x log J|^2
       <= E |D S|^2
       <= C0 sum_e w_e^2.                                      (1)

This is independent of coupling, spatial volume and even period. It uses the complete cut, not a partial or altered marginal. Smooth kernels justify the Hilbert-Schmidt derivative.

## 3. Actual one-strip derivative and divided Bohr bound

Define the signed strip insertion B=[D,A]/a. The commutator is the bounded smooth-kernel operator (D_x+D_y)A(x,y)/a by Haar integration by parts. It is the derivative of unitary conjugation of the actual normalized transfer along the same coordinate flow on both endpoints. It is real self-adjoint; its kernel is equivalently the derivative of the actual one-strip Wilson density with both endpoint magnetic half-weights and temporal faces retained. The original partition and clock are unchanged.

For positive eigenvalues lambda_i of A, put E_i=-log(lambda_i)/a. Positive-eigenvalue eigenvectors are smooth. Then

    B_ij = (lambda_j-lambda_i) D_ij/a,
    D_ji = -conj(D_ij).

Equal energies cancel exactly. We use strictly positive blank gaps, so null modes give no contributions.

For g,h>=1, g+h=2L-2, define the genuine original-period positive reflected weight on d=|E_i-E_j|>0 by

    mu_(g,h)(I) = (1/Z_N) sum_{i,j:d in I} lambda_i^g lambda_j^h |B_ij|^2,
    f_a(d) = 2 sinh(a d/2)/a.

At balanced gaps g=h=L-1 the exact divided weight satisfies

    integral_{d>0} f_a(d)^(-2) mu_(L-1,L-1)(dd)
      = (1/Z_N) sum_{positive unequal eigenvalues} (lambda_i lambda_j)^L |D_ij|^2
      <= ||D A^L||_HS^2/Z_N
      <= (C0/4) sum_e w_e^2.                                 (2)

The arithmetic-geometric mean of lambda_i^(2L) and lambda_j^(2L), together with |D_ij|=|D_ji|, proves the first inequality. Finite spectral sums and nonnegative convergence justify the infinite sums; (1) bounds the differentiated kernel. The measure counts both orientations.

For unbalanced gaps, ell=(g-h)/2. Divided weights differ from their balanced counterparts by (lambda_i/lambda_j)^ell, bounded by exp(a delta |ell|) on 0<d<=delta. Thus

    integral_(0,delta] f_a(d)^(-2) mu_(g,h)(dd)
      <= (C0/4) exp(a delta |ell|) sum_e w_e^2,
    mu_(g,h)((0,delta])
      <= (C0/4) delta^2 exp(a delta(1+|ell|)) sum_e w_e^2.

This uses sinh x <= x exp(x). The divided weight is comparable to d^-2 on bounded a delta. It covers excited-to-excited transitions without assuming a gap, level isolation, or a bound on a raw coincident source norm.

## 4. Temporal packets and dense spatial weights

For r>=1, L>r, form the signed r-step insertion B_r=sum_{k=0}^{r-1} c_k A^k B A^(r-1-k), with real deterministic c_k. Take positive gaps g,h with g+h=2L-2r and the reflected adjoint of the packet. On d<=delta its matrix multiplier is bounded by

    |sum_k c_k lambda_i^k lambda_j^(r-1-k)|
      <= ||c||_1 (lambda_i lambda_j)^((r-1)/2) exp(a delta(r-1)/2).

Consequently the divided bound (2) holds on that band with the factor ||c||_1^2 exp(a delta(r-1+|g-h|/2)). All packet and blank steps are allocated on the original period. A fixed physical packet width and imbalance keep this factor bounded at fixed delta if ||c||_1 is bounded. For m marked parallel links take w_e=m^(-1/2). Then sum_e w_e^2=1 even for a dense spatial slice. This bound pertains to this specific coordinate-flow normalization, not the physical renormalization of the native scalar.

## 5. Status and next independent test

The underlying Haar integration-by-parts identity is classical; see [Lattice gauge theories, Scholarpedia, Identities Eq. 13](https://var.scholarpedia.org/article/Lattice_gauge_theories). Conditional score contraction, the plaquette Hessian estimate, and the unitary commutator calculation are standard techniques. The candidate combination connects a dense square-summed original-cut budget to the divided Bohr weight of a genuine Wilson coordinate variation. No claim of literature priority.

This does not identify the actual fixed scalar section with B. See the [native-section audit](2026-12-03-pinned-native-section-contracts-do-not-force-divergence.md) and [single scalar section](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md). A formal spectral commutator representation obtained by dividing arbitrary matrix elements by their energy differences need not have a local Haar generator or satisfy (1). Actual coefficients and their physical normalization must be proved. This is an inverse-second difference bound only. A mass of weight delta^4 at difference delta has bounded inverse-fourth and divergent inverse-fifth moment, as in the [previous Markov falsifier](2026-12-03-flat-rate-markov-ward-order-bohr-control.md). Neither the higher physical local-energy inverse moment nor the invariant mass measure is controlled here.

The latest [no-wrap cubic scalar benchmark](2026-12-03-no-wrap-cubic-scalar-positive-bohr.md) instead exhibits genuine positive Bohr weight of a bounded local scalar at a fixed strong-coupling regulator. It is not a duplicate of the present specific coordinate-flow bound, and cannot be identified with the full stress source either. Independent reviewer: check the gauge-compatible dense flow, complete-cut differentiation, original-period powers, domains, and normalization. Investigate a native-source decomposition only if actual coefficient identities and bounded physical weights can be established. Otherwise preserve the restricted result and return to source-specific neutral near-degenerate weight and high common-energy suppression. Do not close D1.

Exact fixture [verify-dense-haar-coordinate-flow-bohr.mjs](verify-dense-haar-coordinate-flow-bohr.mjs) was executed with:
```json
{
  "hessian": 2048,
  "orientation": 4096,
  "orientationPatterns": 16,
  "nonzero": 2034,
  "spectral": 480,
  "band": 2880,
  "packet": 1680,
  "diagonal": 3300
}
```
The quaternion tests cover all sixteen orientation masks with exact rational data, and the spectral/packet tests are finite rational algebra checks. They corroborate the displayed algebra, not an independent full proof, Wilson simulation or a physical mass gap. No changes to the controlling register, Calvin's receipt, manuscript, operating plan, production, or scheduler.

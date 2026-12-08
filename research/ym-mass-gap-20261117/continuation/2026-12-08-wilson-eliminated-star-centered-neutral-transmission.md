# A centered neutral channel survives one actual Wilson link elimination

December 8 UTC · C/D1. The [relative elimination](2026-12-08-wilson-positive-finite-degree-source-elimination.md) preserves signed sources, but does not tell whether the induced exterior interaction transmits a neutral fluctuation after all linear effects are centered out. The exact three-link Wilson star gives a positive retained **conditional radial correlation** on typical original exteriors. This is not a statement about the original native source's canceled or uncanceled coefficient.

## Actual geometry and a movable gauge-equivariant pole

Use the same compact isotropic original-law [packed star cell](2026-12-07-wilson-packed-star-pair-separation.md), with central X and two opposite retained links represented by unit targets B₁,B₂ after integrating X. Condition on its true complete exterior E. Pick the quantities
```
n_i(E)= E[B_i|E]/|E[B_i|E]|,    Q_i=2β(1−B_i·n_i(E)).
```
If a mean is zero use the fixed third target B₃ as the pole. The oriented B_i chart, its expectation and B₃ transform by the same orthogonal left/right quaternion isometry, so both Q_i are real gauge-invariant marks. They see only the respective link once E is fixed, but the chosen pole depends on E. This adaptive centering is part of the observable, not an assertion about a pre-existing bare plaquette or an externally prescribed normalized trace.

## Quantitative retained transmission

Use the thermal chart at B₃ and the [original-law good-exterior and Gaussian comparison](2026-12-07-wilson-second-star-source-counterterm.md), with tangent coordinates x,y=√β Im B₁,₂ in the rotated chart. Its covariance, per color, is
```
H^(-1) = [[35,1],[1,35]]/204 .
```
In that finite good chart, all fixed moments of x,y differ from those of their joint Gaussian with mean m by at most β^(-1) times a fixed polynomial in the scaled exterior size M_E. This follows by expanding the exact compact joint density through the common Gaussian exponent on the tangent cap; the prior cap estimates control the normalized tails and translated polynomial moments. In particular the imaginary parts of n_i have scaled coordinates m_i+O(β^(-1)poly(M_E)): the unnormalized mean has real part 1+O(β^(-1)poly(M_E)), so normalization does not alter the leading imaginary part. On the cap Q_i=|x_i−m_i|²+O(β^(-1)poly(M_E,|x_i|)) by the positive square-root chart for both real parts. The paired expectation uses their joint Gaussian, not two independent heat baths. The bad exterior has exponential tail on the named compatible pages and Q_i≤4β, so each stated conditional expression has O(β^(-1)) error in fixed L^p under the true exterior marginal, by the marked estimates of the prior proof. No assertion of uniform deterministic error for arbitrary exterior is used.

The centered third-degree cross terms are absent for the radial marks by the choice of pole. The Gaussian covariance of squared norms is twice the squared Frobenius norm of the cross block, so
```
Cov(Q₁,Q₂|E) = 6/204² + O_Lp(β^(-1)),
Var(Q_i|E) = 6(35/204)² + O_Lp(β^(-1)).
```
For example with probability tending to one both variances are positive and conditional Pearson correlation tends to 1/1225, by continuity at the nonzero limiting variances. The witness is even in each centered Gaussian variable individually; it does not need an odd dipole, a frame axis across the cell, or a coherent nonzero conditional mean. An independent-product local approximation would predict zero. The value concerns the conditional marginal *after the middle X is integrated*, not the two independent links when X is itself retained.

## Scope

This is a single-cell neutral channel, not a lower bound on the actual fixed-distance normalized stress response; integrating E can add covariance of conditional means, and the complete signed measurement could have zero overlap. A correlated ordinary Gaussian, including modes in a suitable massless control, has the same kind of squared-norm signal. Thus neither its positivity nor its small numerical size proves mass generation; multiplying this coefficient along many cells in the presence of a common exterior has no justification. For broader weak-coupling Gaussian context see [Chatterjee](https://arxiv.org/abs/1602.01222); the estimate here uses the actual compact star and prior marked-tail assumptions. The next useful test is whether the actual normalized source projects onto this local channel and, if so, what bounds the **shared exterior propagation**, not another isolated radial moment.

Verification: Gaussian contraction plus actual compact conditional comparison; independent degree-four cubature with exact integer arithmetic on 3,645 points, including zero-cross and opposite-sign controls. Separate mathematical review pending.

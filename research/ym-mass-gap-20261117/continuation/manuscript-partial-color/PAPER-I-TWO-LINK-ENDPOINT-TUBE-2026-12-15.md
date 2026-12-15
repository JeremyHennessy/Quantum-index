# Paper I: the compact two-link Wilson obstruction persists at the L⁸ endpoint

December 15, 2026 UTC · additive Track B1 adversarial certificate · exact base a25f78093effcd45f7e03503f282759c2486fef9. Keep the frozen manuscript, the [original-period consolidation](PAPER-I-ORIGINAL-PERIOD-CONSOLIDATED-2026-12-13.md) and the [two-link p<8 witness](PAPER-I-TWO-LINK-SOURCE-OBSTRUCTION-2026-12-15.md) intact. This proof addresses fundamental **SU(2)**, at fixed compatible lattice. No assertion at the restricted singleton p=6 endpoint, for SO(3) at p=8, or about the physical stress.

**Result.** For the *same* admissible repeated two-link cut list, the completely compact original-law twist likelihood \(R_J=\int \exp[\beta(S_0-S_h)]\,dh\) satisfies for \(q=8/7\) and fixed \(8\mid L\)
\[
 \|R_J\|_{L^q(\mu_\beta)}
 \ \ge\ c_L\,\beta^{-3m/2}\,
 \frac{\beta^{7/32}}{(1+\log\beta)^{7/8}},\qquad m=|J|.
\]
Hence the \(L^8(\mu_\beta)\) norm-dual bound at the required \(\beta^{-3m/2}\) cutoff scale is **false**, already for the trivial masks. The earlier fixed compact indicator gives exponential failure strictly below 8; this proof at 8 uses norm-dual original-field marks which may depend on \(\beta\) and gives a polynomial loss. It requires neither a positive exponent at any fixed nonzero angle nor an extrapolation from a Gaussian replacement.

## 1. A compact fixed-torus partition bound with only a logarithmic flat-sector debit

Use the exact recursive periodic Haar coordinate map of the [pressure derivation, §1](PAPER-I-PERIODIC-PRESSURE-REMOVAL-2026-12-12.md#1-independent-reconstruction-of-the-partition-quotient-dependency). In the spanning-tree gauge its \(3V+1\) group coordinates split into \(3(V-1)\) actual plaquettes \(\mathcal C\) of the prescribed triangular map and four fundamental cycle holonomies \(G_i\) based at the same recursively chosen origin. Choose each root there in the wrap eliminations; the uneliminated root wrap of each axis is exactly its cycle holonomy because its other column links were set to identity. Haar in these coordinates is product Haar, before Wilson weighting. Fix the lattice throughout.

Each commutator of the base cycles is the boundary holonomy of the full \(L_i\) by \(L_j\) tiled rectangle in the \((i,j)\) plane through that origin (periodic edges are pulled back to the rectangle). Peeling its faces gives a product of conjugated original plaquette words or inverses. The bi-invariant group chord triangle and Cauchy–Schwarz on that finite rectangle show
\[
 \sum_{p\in\mathcal C} v(U_p)+\sum_{i<j}v([G_i,G_j])\le C_L S_0,\qquad
 v(U)=1-\tfrac12\operatorname{tr}U .
\]
This is a global compact inequality, including central and reducible configurations. It justifies bounding the original partition by a product of selected one-plaquette integrals and a four-holonomy integral, with \(\beta/C_L\) in each, not by assuming a nonsingular flat Hessian throughout. The plaquette factor is \(O_L(\beta^{-9(V-1)/2})\).

Write the imaginary parts of the four unit quaternions as \(u_i\) with radii \(s_i\in[0,1]\). The exact quaternion identity is \(v([G_i,G_j])=2|u_i\times u_j|^2\). For Haar the direction is uniform, and the radial density is a constant times \(s^2(1-s^2)^{-1/2}\); this includes both signs of the real part. Choose one maximal radius \(r\), at a cost of four, and retain only its cross terms with the other three. The angular integral of \(\exp[-b\sin^2\theta]\) on the two-sphere is at most \(C\min(1,1/b)\): in the cosine coordinate, \(1-t^2\ge 1-|t|\) on \([-1,1]\). For each other radius the integral up to \(r\) is therefore at most
\[
 C\int_0^r \frac{s^2}{\sqrt{1-s^2}}\min\{1,(\beta r^2s^2)^{-1}\}\,ds
 \le C_L\min\{r^3,\beta^{-1}/r\}.
\]
For the first bound split \(r\le1/2\) from \(r>1/2\); for the second integrate \((1-s^2)^{-1/2}\) with integral \(\arcsin r\le C r\). The resulting \(r\)-integral is at most \(C_L\beta^{-3}(1+\log\beta)\): below \(\beta^{-1/4}\) integrate \(r^{11}\), above it integrate \(\beta^{-3}r^{-1}(1-r^2)^{-1/2}\), splitting off the integrable upper endpoint. For small fixed \(\beta\) enlarge \(C_L\). Thus the **original**, not flat-conditioned, partition satisfies
\[
 Z_\beta\le C_L\beta^{-(9V-3)/2}(1+\log\beta).
\]
For comparison [Austing–Wheater §3 and Appendix A](https://arxiv.org/pdf/hep-th/0101071#page=7) treat convergence and divergence of the noncompact bosonic matrix integral. Its SU(2) critical dimension explains why a singular neighborhood cannot simply be discarded; their result does not give this compact original-torus action reduction or a relative source-norm estimate. No priority claim is made for this elementary upper comparison.

## 2. Endpoint vanishing of the *first variation*, including charged directions

Use the exact lattice cochain \(a\) and the true common two-link twists of the earlier compact witness. Set \(Y=da\) and \(B=\mathbf1_EY\) where \(E\) is the set of actually edited temporal faces. The same alias compression computation gives \(Q B=(7/8)Y\) for the exact-real-curl projector \(Q\): \(Y=Q B/(7/8)\) follows either by inserting the displayed two-mode cochain or the integer identity \(d^*(8B-7Y)=0\), together with \(Y\) exact. This identity, stronger than merely comparing two action values, is independently checked on every edge by the fixture. Also \(\|B\|^2=(7/8)\|Y\|^2\).

Choose a regular compact six-dimensional patch of flat fields in the tree gauge, represented by commuting \(G_1,\dots,G_4\) with at least one noncentral and a locally oriented common axis. Four holonomy angles and two axis coordinates parametrize the patch without identification after restricting the patch (the global root conjugation has not been divided out; Haar gauges only the tree links). With \(b\) denoting these six coordinates, multiply each link by the amplitude-\(t\) U(1) cochain in that group's common circle to get \(U_{b,t}\). First subtract a scalar coboundary from \(a\) so that the multiplication is identity on the tree; this leaves \(Y\) unchanged. Take \(h_{b,t}\) at every hit to cancel both of the same signed edited face angles exactly. All unedited plaquette angles are \(tY\) also about the commuting flat patch, because its original plaquettes were identity and all factors commute.

Let \(q=8/7\) and \(F_b(U,t)=(q-1)S_0(U)-qS_{h_{b,t}}(U)\) with \(h_{b,t}\) fixed when taking \(U\)-derivatives. At \(U_{b,t}\) the constant term is zero and the quadratic term in \(t\) vanishes since \(q\|B\|^2=\|Y\|^2\); the action uses \(1-\cos\), so \(|F_b(U_{b,t},t)|\le C_Lt^4\). In a neutral component with link tangent \(v\), its leading first derivative is \(t\langle qB-Y,dv\rangle=0\); the next possible terms are \(O_L(t^3)\) by the sine Taylor remainder. In charged components the first derivative is exactly zero at the commuting field: the plaquette variation is a trace of a product of diagonal matrices and one off-diagonal tangent. This includes temporal plaquettes with the two actual twists and does not replace them by independent twists. All derivatives of order two are bounded on the finite compact product, uniformly for \(b\) in a fixed smaller patch. Also \(\partial_h S_{h_{b,t}}(U_{b,t})=0\), because both edited plaquettes at every hit are exactly identity and all other plaquettes are twist-independent. These facts control the exponent in *open sets* in the full compact spaces, not just on a circle of zero Haar measure.

## 3. Integrating the wider tube and excluding an L⁸ statement

The ambient tree-gauge dimension is \(9V+3\). The extra curve direction \(t\) is transverse to the flat patch (its plaquette differential \(Y\ne0\)). Smoothly extending these seven directions to a local frame gives a genuine local diffeomorphism with remaining normal variables \(\xi\in\mathbb R^{9V-4}\), agreeing with \(U_{b,t}\) at \(\xi=0\) and with Haar density uniformly comparable to Lebesgue on a sufficiently small compact subchart. Restrict to fixed positive-volume \(b\), \(0\le t\le c\beta^{-1/4}\) and \(|\xi|\le c\beta^{-1/2}\). The preceding exact first-variation cancellation bounds
\[
 F_b(U,t)\ge-C_L(t^4+t^3|\xi|+|\xi|^2)\ge-C'_L/\beta
\]
on the whole tube. In twist variables restrict to product Haar balls of radius \(c\beta^{-1/2}\) around the true \(h_{b,t}\), each centered by compact translation. The zero \(h\)-gradient at \(\xi=0\) and smooth bounded second derivatives give \(S_h(U)\le S_{h_{b,t}}(U)+C_L/\beta\) on those balls, including the mixed \(O(|\xi|\,|h-h_{b,t}|)\) cost. Therefore
\[
 \int R_J^q\,d\mu_\beta
 \ge \frac{c_L \beta^{-3mq/2}}{Z_\beta}\,
         \beta^{-1/4}\beta^{-(9V-4)/2}
 \ge c'_L \beta^{-3mq/2}\frac{\beta^{1/4}}{1+\log\beta}.
\]
The factor \(\beta^{1/4}\) is the width gain compared with a normal Gaussian-width direction; the logarithm is sufficient to pay the entire compact partition including the singular holonomy configurations. Taking the \(q\)-th root gives \(1/(4q)=7/32\) as claimed. Passing to the exact norm-dual mark \(R_J^{q-1}\), normalized in \(L^8(\mu_\beta)\), is valid on each compact finite action. \(R_J\) is gauge invariant because original gauge transformations conjugate each integrated twist, preserving Haar; this is therefore an allowed original-field mark, not a twist-dependent lift. The fixed lattice lower even defeats any extra fixed power of \(H=1+\log(2+\beta)/V\) in the proposed norm bound.

**Referee boundary.** The previous all-amplitude chord inequality for the specific centerline, which excludes a strictly favorable exponent at \(p=8\) there, is fully consistent with a wider almost-stationary tube. No fixed bounded endpoint counterexample, no sharp endpoint growth rate, and no assertion that \(p>8\) is sufficient. The existing sufficiently-large-\(p\) upper remains valid on its hypotheses. [Draper–Gupta (47c)–(48) and §3.3](https://arxiv.org/html/2610.23681v1#S3.SS2) study normalized split-site insertion probabilities, not the full-law source-norm duality at the original compact repeated cuts. [Osterwalder–Seiler](https://doi.org/10.1016/0003-4916(78)90039-8) supplies the foundational lattice action/positivity setting, not this extremal norm estimate. The compact normalized endpoint obstruction is a substantive extension of our p<8 certificate with priority unresolved. It neither detects a mass gap nor substitutes for a source-specific physical stress bound. Readiness remains B.

[Reproduction fixture](verify-paper-i-two-link-endpoint-tube-2026-12-15.mjs): 279,531 finite checks of the exact first variation, action-energy ratio and quaternion commutator. Fixed-lattice tube volumes, the whole partition upper and norm duality are analytic; the fixture neither measures asymptotic exponent from data nor provides external referee acceptance.

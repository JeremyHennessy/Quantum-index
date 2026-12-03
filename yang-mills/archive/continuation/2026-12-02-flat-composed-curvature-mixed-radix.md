# The actual flat derivative of composed Wilson blocks has a depth-uniform curvature price

2026-12-02 UTC. This removes the multiplying gain in the **tangent** problem, not in the compact Wilson law. It complements the [nonlinear finite-depth bound](2026-12-02-actual-wilson-bounded-multiblock-screen.md).

## Compose the actual curvature derivatives, not nonlinear guesses

Let the bare level be \(N>m\), \(D_i=\prod_{j=m}^{i-1}L_j\), \(D=D_N\), and \(J_i=J(i+1)\) in this note. Work with unwrapped support, or a periodic volume in which the relevant support embeds. Differentiate the noise-free composition at the completely flat field, in arbitrary Lie-algebra directions, with every independent noise variable held at the identity. For any fixed finite depth this is a valid derivative: in a sufficiently small neighborhood both physical minimizing branches are available, and the [actual single-step derivative](2026-12-02-flat-weighted-predictor-noise-cancellation.md) holds for every input link direction. The all-tag frame alignment and normalized-mean bounds give a pointwise fixed-geometry estimate on each predicted link's distance to identity, so a bare perturbation of order t stays of order t at all finitely many levels. The raw connector formula has a linear mean-path term plus weighted endpoint gradient, with an \(O(\|X\|_\infty^2)\) remainder at fixed geometry. Only the linear curl is needed, so the endpoint term cancels at every step. No uniform radius or nonlinear error bound in \(N\) is asserted.

Let \(g^{\uparrow s}\) denote dilation of an integer kernel: move its coefficient at x to sx, not an interpolation. In a fixed plaquette orientation, a coarse tangent curvature is the previous tangent curvature averaged over the actual roll distribution and summed on an oriented \(L_j\times L_j\) rectangle. Lift the single-step operators to the bare lattice. In either oriented axis, the indicators of lengths \(L_j\) dilated by \(D_j\) convolve to the ordinary length-\(D\) indicator: each integer in \([0,D)\) has one mixed-radix expansion. Thus if F is the bare additive curl, the output linear form (with a possible common translation determined by centered rolls) is \(\langle\zeta_{m,N},F\rangle\), where
\[
 \zeta_{m,N}=\left(*_{j=m}^{N-1} w_j^{\uparrow D_j}\right)*
              {\bf1}_{D\times D\ {\rm area}},\qquad
 w_j=(u_{L_j}^{*J_j})^{\otimes 4}.
\]
The two perpendicular axes carry no area indicator. The equality is componentwise in Lie-algebra color; it replaces an estimate by a product of stage-wise sup gains with an exact single weighted 2-chain. It includes overlapping fine areas with their actual multiplicity. The weights are nonnegative on the chosen orientation, and their total mass is \(D^2\), so constant additive curvature still amplifies by \(D^2\).

## Depth-uniform counting-norm estimate

Put \(h=D_{N-1}\), \(L=L_{N-1}\), \(J=J_{N-1}\), \(a=u_L^{*J}\), and \(b_R={\bf1}_{[0,R)}\). Ignore translations in norms. For either oriented axis, dropping earlier probability convolutions by Young gives
\[
 \|\text{axis coefficient}\|_2^2
 \le \|b_{hL}*a^{\uparrow h}\|_2^2
 = h\,\|b_L*a\|_2^2\le C hL/\sqrt J .
\]
The equality follows by writing each integer uniquely as \(hx+r\) for \(0\le r<h\): on all h residues the coefficient is the same \( (b_L*a)(x)\).

For either perpendicular axis, extract exactly one \(u_{L_j}^{\uparrow D_j}\) from each earlier stage. There is at least one roll per stage in the stated regime. Together they give \(b_h/h\) by mixed radices. Drop all other earlier probability factors by Young. The norm is bounded by
\[
 \|(b_h/h)*a^{\uparrow h}\|_2^2
   = h^{-1}\|a\|_2^2\le C/(hL\sqrt J).
\]
Here the same residue class decomposition yields one copy of \(a(x)/h\) per residue. These cancel the h factors from the two oriented axes, giving \(\|\zeta_{m,N}\|_2^2\le C/J^2\), including \(h=1\).

The reverse inequality uses concentration, not independence of curvature. Normalize \(\zeta_{m,N}\) by \(D^2\) to a probability distribution and consider each coordinate as the sum of independent dilated uniforms, with an extra length-\(D\) uniform on each oriented axis. Its variance is at most \(C[D^2+\sum_j J_j D_{j+1}^2]\le C' J D^2\), assuming \(J_j\ge1\), since \(J_j\) is nondecreasing and \(D_{j+1}\) grows at least geometrically. Chebyshev in four coordinates puts at least half its mass in a cube of side \(C D\sqrt J\). Counting and Cauchy–Schwarz give \(\|\zeta_{m,N}\|_2^2\ge cD^4/(D\sqrt J)^4=c/J^2\). Both constants are depth-independent.

For support embedding when taking more steps at fixed m, a box of stage-\(m\) physical radius \(C a_m(J_m+5)\) suffices for the deterministic rectangles and roll offsets uniformly in N, by \(J_j\le J_m+(j-m)\), geometric growth of \(D_j\), and the padded [ancestry recurrence](2026-12-02-actual-wilson-bounded-multiblock-screen.md). This is a geometric domain condition, not a change to the native period or continuum order.

## Exactly what this buys for bare tangent curvature

For any bare tangent curl, Cauchy–Schwarz forces
\[
  \|\langle\zeta_{m,N},F\rangle\|\ge u
     \quad\Longrightarrow\quad
  \sum_{q\in\operatorname{supp}\zeta}\|F_q\|^2\ge cJ^2u^2 .
\]
For the bare quotient Maxwell Gaussian, the covariance projection bound yields three-color component variances at most \(C/(\beta_N J^2)\). For M disjoint composed supports the full vector covariance obeys the same operator upper bound, hence the joint large-curvature screen has base at most \(2^{3/2}e^{-c\beta_N J^2 u^2}\). No intermediate noises are included in this comparison. This avoids a deterministic multiplying loss across arbitrarily many stages at fixed output, but only for the tangent contribution of bare curvature. It also shows that successful Gaussian suppression of this term gives no assurance of a nonzero calibrated separated packet. Nonlinear commutators, transport of inherited noise and retained trace norm are still open. In particular there is no nonlinear Wilson tail, signed forced-cover ratio, or physical gap claim.

Independent internal review confirmed the residue-class and reverse norm arguments. The [exact integer fixture](2026-12-02-composed-curvature-mixed-radix-fixture.mjs) passed 320 assertions on mixed-radix coefficients, residue norms, and contraction by earlier rolls.

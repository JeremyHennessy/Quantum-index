# Centered paired Wilson errors retain conditional finite range through any number of blocks

2026-12-02 UTC. This removes the **one-block independence** limitation from a geometric part of the nonlinear coherent-projection bound. It does not bound the inherited local error variance or the coherent conditional mean.

## An exact compact coupling with only local gauge choices

Fix an actual predicted field Q, its numerical couplings and all upstream variables, at the layer i where the two arms first use different central noises. Use independent per-edge pairs at that layer, with correct central marginals, and then use succeeding independent arrays of shared local seeds at each finer-to-coarser step. The exact [tag factorization and local noise kernel](2026-12-02-actual-coarse-cut-separated-source-norm.md) permits this: sample site frame tags using local masses, bond tags using local masses conditional on those frames, and finally independent central noises at the links.

Choose each arm's vertex representative by its own weighted quaternion frame mean in that site's patch, with a fixed identity convention if the mean vanishes. This is deterministic and local given the prior field and already drawn local tags. The fresh shared central noises are drawn in those chosen gauges. Their conditional central laws are unchanged by the corresponding conjugations. Gauge covariance of the actual compact kernel lets the construction continue with those representatives at the next stage: the marginal gauge-invariant observables are those of the correct kernel in each arm (with the one stipulated noise replacement in the second arm). No subsequent independent global re-centering or chart-dependent global choice is included in this locality claim. A nonlocal comparison convention would have to be treated separately.

For the output at any coarser level j, recursively retain every possible local seed and prior field coordinate used by the actual site/bond maps, including fallback routes and weighted representatives. In physical coordinates this halo is at most
\[
 C\sum_{\ell=j}^{i}a_\ell(J(\ell+1)+5)
 \le C'a_j(J(j+1)+5).
\]
The last inequality uses \(a_{\ell+1}\le a_\ell/3\) and \(J(\ell+1)\) increasing by at most one per step. The bound is uniform in the number of intervening blocks. Work on embedded domains, or use cyclic distance with the necessary nonoverlap of the actual ancestry on the torus. This is a support and seed statement, not an independence statement about unconditioned field values.

## Conditional spatial averaging survives nearby inherited correlations

Let \(D_b\) be the difference between the two length-one coarse link quaternions in their chosen local output conventions, or any deterministically local bounded residual of the coupled arms at stage j. Expand the radius by the support of this residual. For \(D_b\) itself the conditional law given Q has covariance zero outside \(O(J(j+1)+5)\) coarse units: sufficient separation makes its two complete ancestry seed sets disjoint. Near variables may have strong inherited correlations. The earlier predictor Q is kept fixed in this statement; it is not sampled independently by position.

For \(P_M\) the deterministic complete \(M^4\)-cell projection over positions in each positive edge orientation, define \(D^\circ=D-E[D\mid Q]\). Each covariance row has at most \(C(J(j+1)+5)^4\) possible nonzero terms. The averaging matrix has entries \(M^{-4}\) within a cell and zero otherwise. Bounded row degree and Cauchy–Schwarz yield
\[
 E[\|P_M D^\circ\|_{\ell^2}^2\mid Q]\le
 C\min\{1,(J(j+1)+5)^4/M^4\}
       \sum_b E[|D_b^\circ|^2\mid Q].
\]
The factor one is ordinary orthogonal projection contraction. This result does not require each level's raw differences to be independent after blocking, in contrast with the local mismatch-moment estimate of the [one-step comparison](2026-12-02-nonlinear-centered-next-cell-leakage.md). The constant holds even when rare tags are sampled off-chart; no high-pass or quiet-chart radius is assumed for this geometry alone.

For local gauge-invariant source differences F and G whose full conditional halos are disjoint, there is also the exact unconditioned identity
\[
 \operatorname{Cov}(F,G)
   =\operatorname{Cov}\big(E[F\mid Q],E[G\mid Q]\big).
\]
This applies to the stipulated one-layer replacement followed by arbitrary-depth compact blocking, for that fixed pre-layer split. The remaining conditional means can carry the original prior's coherent information. In particular none of these statements bounds those means, the local variance on their own, tail comparisons in random gauges, the actual signed forced terms, or a relative physically normalized stress error. They isolate a conditional fluctuation contribution that cannot by itself account for a long-distance response outside its causal support. Massless and neutral channels can still appear in the conditional means. Independent internal review checked the local gauge restriction, ancestry, and covariance projection.

The [fixture](2026-12-02-anchored-spectrum-and-deep-halo-fixture.mjs) also checks refined mixed-radix halo rescaling, totaling 574 exact finite checks.

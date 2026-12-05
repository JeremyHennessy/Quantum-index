# Local exceptional Wilson bridges in an off-cut signed two-source response

December 5, 2026 UTC · Track A C/D1 · base 01d48cf95d5185d5f78813aa897e4e19f1436a97.

The [retained-cut bridge estimate](2026-12-05-wilson-source-weighted-local-bridge.md) uses a single squared conditional source and does not permit alarms off its cut. Here we control a different, directly relevant quantity: the signed original Gibbs expectation of two source markers times an exceptional bridge factor. Two successive orthogonal reflections allow the bridge to lie off the retained cut, and allow the source markers to be on different sides of the two auxiliary reflection axes. The argument is not an identity for an off-cut squared conditional source tilt.

## Two original-period reflection inequalities

Use two perpendicular commuting coordinate **site** reflections \(\pi,\rho\) on the original compatible periodic four-dimensional Wilson lattice. There are two opposite reflection planes per coordinate. Write signs for the two halves between these planes. Place all links of the nonnegative bridge factor W strictly in \(\pi^+\cap\rho^+\), all links of real signed F in \(\pi^-\), and all links of real signed G strictly in \(\pi^+\cap\rho^-\). All supports must clear both planes of each reflection used to separate them; a base point on the correct side does not qualify a loop crossing an antipodal seam. There is no requirement that W be on any retained source cut. For qualified native packets impose fixed physical clearance, including reflected packet separations. Each site reflection uses the original compact Gibbs law, by the same conditional half-factorization as in the [previous two-cut estimate](2026-12-02-orthogonal-reflection-source-weighted-cut-tails.md).

By reflection positivity and Cauchy–Schwarz, first across \(\pi\),
\[
 |\mathbb E_\mu[F G W]|
 \le \big(\mathbb E_\mu[F\pi F]\big)^{1/2}
      \big(\mathbb E_\mu[(GW)\pi(GW)]\big)^{1/2}.
\]
The latter pairing is already nonnegative. Now \(\pi\) preserves each \(\rho\)-half, so across \(\rho\) separate \(G\pi G\) from \(W\pi W\). The two inequalities give
\[
 |\mathbb E_\mu[F G W]|
 \le \big(\mathbb E_\mu[F\pi F]\big)^{1/2}
      \big(\mathbb E_\mu[G\pi G\,\rho G\,\rho\pi G]\big)^{1/4}
      \big(\mathbb E_\mu[W\pi W\,\rho W\,\rho\pi W]\big)^{1/4}.
\]
The first two positive factors contain a separated pair and four distinct reflected copies of G, respectively. They do not use a raw coincident norm or remove physical source coefficients. For fixed qualified physically normalized source packets, use the [separated-test native interface](https://alexisdpc.github.io/yang-mills/references/assessment-1-2026-11-10.pdf#page=6) in the prescribed cutoff and period order. For regulator-varying sources, keep the factors explicit; this is not a uniform statement about arbitrary source norms.

## Full rare-event exponent for the signed mixed insertion

Let W be the product of k factors \(1_B e^{(1-r)\beta h_*}\) for the [local marked antipodal bridge](2026-12-05-wilson-source-weighted-local-bridge.md) and suppose the charged faces in those k prisms are all distinct. The reflections preserve the kinetic axis types and real price since orientation reversal leaves the real trace unchanged. All four reflected collections have disjoint charged faces by the strict quadrant separation and the nonaliasing periods. The genuine joint energy estimate from the earlier batch therefore gives
\[
 \mathbb E_\mu[W\pi W\,\rho W\,\rho\pi W]\le C^{4k}e^{-4k\beta J}.
\]
After taking the fourth root, the signed response is bounded by the product of the separated source factors times \(C^k e^{-k\beta J}\), with neither a full-slice prefactor nor a loss of the individual rare-event exponent. If a term in the desired connected expansion has the extra subtraction \(\mathbb E W\,\mathbb E[FG]\), it is bounded by the direct unweighted local estimate times the actual separated two-source norm. Alternatively, use centered F and G as the inputs and expand the separated anchor tests with their actual mean subtractions. This only pays the stated marked part: it does not bound the correlator where the exceptional event is absent, its unsigned conditional counterpart, covariance of exterior means, or arbitrary relative corrections divided by a small signal.

In particular this is an off-cut inequality for the **signed** original expectation, not a replacement of an off-cut alarm by a falsely localized \(\mathbb E[W\mid C]\). It does not apply if the two available axis reflections cannot separate the supports as required. No long-distance comparison of the **typical** fluctuations follows; the remaining inverse stress-trace moment is still open.

Separate internal review checked both normalized Wilson reflections, the site and antipodal support restrictions, and the fourfold rare budget. [Exact proxy fixture](verify-wilson-off-cut-two-marker-tail.mjs) enumerates 65,536 ferromagnetic Ising configurations and verifies all three integer inequalities for eight signed probe triples. This is a check of the reflection algebra, not an independent Wilson sample, analytic proof, or peer review.

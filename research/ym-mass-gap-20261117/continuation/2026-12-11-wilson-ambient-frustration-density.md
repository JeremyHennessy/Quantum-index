# Ambient Wilson gauge orbits force strong frustrated triangles in source weight

December 11, 2026 UTC · Track A C/D1 · base 79fb24c84e5c86ce2fa56ff10fb58c738cd5baaa · research only.

**Result.** Strong frustrated triangles in the original Wilson replica opening law are not confined to a hand-picked exterior. On any vertex-disjoint family of typically flat faces, exact independent Haar gauge averaging puts them on a positive density of faces, even with an arbitrary independently gauge-invariant two-source weight. Every such triangle is forbidden to open jointly in the signed law but opens with probability tending to one in the positive joint-incidence comparison. This does **not** invalidate that upper bound. It rules out treating the positive comparison as a close model of the original source-weighted opening law or trying to make all its raw incidence weak from physical flatness alone.

## 1. Exact orbit law and the flat-face limit

Use the [original isotropic compact Wilson replica expansion](2026-12-09-wilson-replica-parity-bridge.md), with actual independent copies \(U,V\), oriented quaternion link values, \(A_i=(u_i+v_i)/2,\ B_i=(u_i-v_i)/2\) and
\[
 J_{p,S}=2\beta\,\operatorname{Re}\prod_{i=1}^4
            (B_i{\bf1}_{i\in S}+A_i{\bf1}_{i\notin S}),
 \quad |S|\in\{2,4\}.
\]
Let \(W\ge0\) be integrable, invariant under **separate** full vertex gauge actions on the two configurations. In particular \(W=(\Delta F\Delta G)^2\) for actual gauge-invariant real sources, retaining their physical coefficients. The original pair law tilted by \(W/EW\) has the same separate gauge invariances. The estimates below do not apply to a weight built from already gauge-fixed representatives without such invariance.

At an elementary nonaliasing plaquette \(p\) choose three oriented links forming a spanning path. A deterministic simultaneous gauge on both replicas makes the three \(u\) links identity, preserving every mixed trace. The fourth \(u\) link is a conjugate of the original holonomy. Now gauge-randomize **only V** by independent Haar variables at its four vertices. Its three path links are exactly independent Haar given the original configurations and the root gauge: solve for each consecutive vertex gauge from the edge and its parent gauge; multiplication and inversion preserve Haar. Its fourth link is the inverse product of the first three times the actual \(V\) holonomy conjugated by the root gauge. This is a calculation on the gauge orbit of the original pair, not replacement of either Gibbs law. For vertex-disjoint faces the randomization variables are independent even when both original fields are correlated on all the faces.

A short exact check uses just the center subgroup at those four vertices. In the expansion of \(J_{p,S}\) into the 16 mixed \(U/V\) plaquette traces, a term with a nonempty proper set of \(V\) links has a nonzero endpoint parity and vanishes under independent relative center flips. The empty and full terms have equal positive signs since \(|S|\) is even. Thus this subaverage is
\[
 \mathbb E_{\rm center} J_{p,S}=\frac{\beta}{8}
       \big(\operatorname{Re}U_p+\operatorname{Re}V_p\big).
\]
This uses the original labeled representatives; the sign of an individual coefficient is label-dependent, but its magnitude and frustration of a triangle are not.

## 2. A uniform probability of a strongly inconsistent opening

Fix chord tolerance \(\eta=1/32\). Call a face flat for the pair if both holonomies have distance at most \(\eta\) from identity. On a flat face, ask the three randomized \(V\) path links to be within chord \(\eta\) of the first three elements of \((i,-i,i,-i)\) in a fixed quaternion circle. Their probability is \(p_*=\operatorname{Haar}(\{\|h-I\|\le\eta\})^3>0\). The desired fourth link is within \(4\eta\) by telescoping the three link errors and the holonomy error. In the ideal picture \(u_i=I,\ v_i=e^{i\theta_i}\), \(\theta_i=(+\pi/2,-\pi/2,+\pi/2,-\pi/2)\). Then
\[
 A_i=e^{i\theta_i/2}\cos(\theta_i/2),\qquad
 B_i=-i e^{i\theta_i/2}\sin(\theta_i/2).
\]
Every even row has \(|J|=\beta/2\). The three pair rows on edges 1,2,3 have a negative product of their coefficient signs, since for each pair the sign is \(-\operatorname{sgn}(\theta_i\theta_j)\). Their binary sum is zero. Thus these three exact signed constraints cannot all hold. Relabeling any constituent unordered pair flips either zero or two signs in this product.

All of this persists with the stated perturbation: each A/B factor has norm at most one, the sum of its deviations over the four edges is at most \((3\eta+4\eta+\eta)/2=4\eta\), and the absolute coefficient change is at most \(8\beta\eta=\beta/4\). Hence the three forbidden-to-open-together rows each have \(|J|\ge\beta/4\) on an event of Haar-orbit probability at least \(p_*\), uniformly over the two original near-flat holonomies and **all other Wilson links**. These three rows have nonzero images also in the [joint bipartite projection](2026-12-11-wilson-joint-bipartite-charge-witness.md): two single-color diagonals and the opposite-edge row with both colors.

Fix m vertex-disjoint test faces and let \(B\) mean at least m/2 are flat in both copies. Conditional on the two complete original configurations, on \(B\) the Haar events stochastically contain m/2 independent successes of rate \(p_*\) (use the integer ceiling). If \(D\) counts actual strong frustrated triangles, the ordinary exponential Markov bound for independent Bernoulli trials gives
\[
 \mathbb E[W{\bf1}_{D<p_*m/4}]
 \le e^{-p_*m/16}\,\mathbb E W+\mathbb E[W{\bf1}_{B^c}].
\tag{1}
\]
Indeed at unit negative tilt, \(1-e^{-1}-1/2>1/8\) in the binomial estimate. Wilson gauge invariance transports this randomized estimate to the unchanged original distribution. No typicality of a specified gauge chart is assumed in (1).

On the [compatible pages with bounded \(\log(2+\beta)/N\)](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times), their existing site-plaquette exponential moment gives
\[
 P(B^c)\le \min(1,e^{-\delta\beta\eta^2 m/4+C m}).
\]
Here \(B^c\) implies that the sum of both copies' defects across the m faces is at least \(\eta^2 m/4\); use the original marked moment and the independence of the two copies **before** the source tilt. Hölder converts this into a bound on the last term of (1) only with the actual \(\|W\|_q\), \(q>1\), and exponent \(1-1/q\) on \(P(B^c)\). No uniform physical \(q\)-moment is assumed. This goes beyond the [prior deterministic thermal triangle](2026-12-04-wilson-replica-thermal-frustrated-triangle.md) and [whole-section saturation](2026-12-10-wilson-wired-section-saturation.md): it yields simultaneous strong signs on one common forbidden opening on a Haar-typical density **conditionally on truly flat physical faces**, not just one large crossing row.

## 3. Positive opening is not a source-weighted approximation

Compare the true augmented signed opening law tilted by W with the positive joint-incidence law having the **same weighted unordered-pair marginal** and conditional positive openings. In the former, an inconsistent triangle is never fully open even if the source weight changes the actual conditional law of openings given H. In the latter, conditional on any other openings, each of its three rows has probability at least \(\tanh(\beta/4)\) by the [exact rank-odds formula](2026-12-10-wilson-wired-replica-bridge.md#2-wiring-and-normalized-domination), so all three open with conditional probability at least \(q_\beta=\tanh^3(\beta/4)\). For multiple vertex-disjoint triangles expose one triangle at a time; the same lower bound holds after averaging over unspecified openings. On \(D\ge p_*m/4\), probability of at least one impossible signed opening is at least \(1-(1-q_\beta)^{\lceil p_*m/4\rceil}\). This is a lower bound on **total variation between the specified augmented laws**, multiplied by the weighted probability of this density event (paid by (1)); it may approach one. The general replica graphical representation is established, e.g. [Chayes–Machta–Redner](https://www.math.ucla.edu/~lchayes/lchayes_website_folder/old_publications_folder/cmr_ising.pdf); the quantitative local orbit floor and weighted comparison here use the actual compact plaquette coefficients.

The event is local inconsistency, not itself a long source-to-source witness, so this does not prove that the previous one-sided \(H_d\) bound fails on every physical-scale source. Nor is it a bound on the true covariance, its sign, the full normalized low spectral weight, or any physical threshold. The diagnostic identifies where the comparison can throw away order-one information even after retaining both colors: it disregards the **sign consistency of the same witness**. Work next with genuine consistent signed openings or a rigorously source-preserving gauge-invariant marginal, rather than infer typical weak incidence from small Wilson defects. Maxwell and logarithmically soft spectral controls, hidden states, coherent curvature, exceptional source weights and the absence of a common gap proof remain unchanged.

[Fixture](verify-wilson-ambient-frustration-density.mjs): 1,120 center-orbit coefficient checks, 160 noncommuting cap/holonomy checks, and 80 exact positive opening-normalization inequalities. These corroborate the finite proof; they do not sample the full Wilson ensemble or replace a separate referee.

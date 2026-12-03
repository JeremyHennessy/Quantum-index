# Actual paired Wilson resampling has order-one fractional radial changes on a positive density of links

**2026-12-02 | Research only | Parent f29584ca66b4731827c02badd47ebf69ab54b834.** This determines the actual endpoint size of the radial change missing from [angular-only flows](2026-12-02-actual-angular-flows-miss-radial-resampling.md). It tests the scale restriction in the [small radial deformation result](2026-12-02-actual-radial-cut-uncompensated-deformation.md), using the true same-period transition and not an approximate one-link law.

Let \(Q=PP^*\) be the original cut regression, and place \(N\) marked tangential cut edges so no ordinary four-dimensional plaquette contains two marks. Such families occupy positive density in a fixed open cut window. In the two endpoints \(B,B'\), let \(\theta_e,\theta'_e\) be the round angles from each link to the unit direction of its **own endpoint's** spatial staple sum. The zero staple case may use any center. Use the same logarithmic radial coordinate as in the dilation proof, \(y(\theta)=\log\tan(\theta/2)\).

For all sufficiently large \(\beta\) on qualified periodic native pages, with constants independent of volume, \(\beta\) and \(N\), with probability at least \(1-Ce^{-cN}\) at least \(c_1N\) marked pairs obey
\[
             |y(\theta'_e)-y(\theta_e)|\ge \log 3 .
\]
Thus the squared endpoint log-radius displacement of these coordinates is at least \(c_2N\) with that probability, although the angles in the runs producing the bound are only of order \(\beta^{-1/2}\). This is a statement about fractional radius, not order-one raw link chord distance.

## Actual paired specification and good exterior density

Realize \(Q\) by drawing the strict-left half \(L\) from the original torus. Conditional on \(L\), draw two independent \((B,R),(B',R')\) from the genuine Wilson conditional law. This produces exactly the stationary \(Q\) cut pair. Freeze all inactive coordinates of both arms including \(L\). Because no marked edges share a face, the remaining active links factor over edges and arms, each according to the genuine all-six-staple heat bath of its own arm. There is no approximation of the integrated right-half marginal; the right half is sampled before this exact additional conditioning.

At a mark in an arm, call its frozen exterior good when all six oriented staple vectors differ from one another by chord at most \(A/\sqrt\beta\), for a large fixed \(A\). If bad, for **every** value of the active link the sum of the six Wilson prices at that edge is at least \(A^2/(4\beta)\): apply the triangle inequality to the separated staple pair through the active link and use squared chord equal to twice price. Marked stars have disjoint faces. Thus \(N/4\) bad marks would force the ordinary total scaled energy on at most \(6N\) faces to exceed \(A^2N/16\). The [actual native joint exponential moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) bounds this by \(e^{-cN}\) after \(A\) is fixed sufficiently large. The argument uses the original marginal of either arm, not a Gibbs tail assumed for a bridge with an arbitrary exterior. A union bound ensures at least \(N/2\) marks good in both arms outside an exponentially small event.

On each good exterior the actual full staple length is between fixed positive constants (between 3 and 6 for large enough \(\beta\)); its unit direction is at chord \(O(A/\sqrt\beta)\) from the spatial staple center. The spatial sum also has nonzero length there. These follow by comparing each sum to the corresponding cardinality times any one of the six nearly identical staples, then normalizing. No zero-staple orientation is used on good exteriors.

## Two annuli of the real heat bath

Fix a good mark in an arm and condition on its exterior. The conditional vMF density with respect to Haar is proportional to \(\exp(\kappa (\operatorname{Re}(U T^{-1})-1))\), where \(T\) is the full staple center and \(3\beta\le\kappa\le6\beta\). Its normalizer is \(O(\beta^{-3/2})\) from the exact spherical Haar radial integral. On each of the two annuli, measured about the verified spatial center,
\[
    [1,2]/\sqrt\beta,\qquad [6,8]/\sqrt\beta,
\]
the unnormalized exponential is bounded below by a positive constant depending only on fixed \(A\), by the center-distance bound and \(1-\cos u\le u^2/2\). Each annulus has Haar volume at least \(c\beta^{-3/2}\), as seen from \(\sin^2\theta\,d\theta\). Hence each has conditional probability at least \(p_A>0\). Requiring the first annulus in the original arm and the second in the other has probability at least \(p_A^2\) independently across the common good marks of the frozen specification. Chernoff gives a fixed positive fraction of successes with exponentially small conditional failure. The ratio \(\tan(3/\sqrt\beta)/\tan(1/\sqrt\beta)\ge3\) proves the claimed log displacement. The allowed constants are small or large depending on \(A\) but fixed, and no Taylor approximation of the heat bath is needed.

The same conclusion transfers to the genuine normalized **first-endpoint source tilt** \(|h(B)|^2/\|h\|^2\), with failure bound \(C e^{-cN}\|F\|_\infty^2/\|h\|^2\). This is reweighting **after** the unconditional bound; we do not claim unchanged conditional heat baths on the cut under the tilt. For a dense fixed physical cut packing \(N\asymp a^{-3}\), a polynomial bare envelope and nonzero separated anchor, the exponential dominates the source factor. This is a genuine two-endpoint statement even at the normalized source measure, not a result based only on unweighted typicality.

## Effect and limit

This rules out modeling the actual \(Q\) endpoint law as a small collective fractional change in these measurable radial coordinates. It matters because exactly these coordinates are translated by the small radial flows when their inactive centers are fixed. Arbitrary sequences that move surrounding staples can also change these coordinates, so no theorem about *every* such sequence follows. Most importantly, order-one radial endpoint shifts do not imply that \(h\) changes by order one; proving or disproving that source-specific assertion remains necessary. This does not control cut regression loss or the physical inverse trace moment.

Independent internal review checked the shared-left specification, the conditional exterior product, center control, the genuine per-arm energy tail and source reweighting. [135 finite vMF/radial checks](2026-12-02-verify-true-cut-fractional-radial-shift.mjs) are numerical arithmetic controls, not an interacting replica simulation.

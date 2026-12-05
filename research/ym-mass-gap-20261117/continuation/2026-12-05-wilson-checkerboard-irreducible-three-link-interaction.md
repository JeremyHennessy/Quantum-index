# One Wilson checkerboard elimination generates an irreducible three-link interaction

December 5, 2026 UTC. Track A, C/D1. The [uniform repeated-link polynomial replacement](2026-12-05-native-repeated-link-polynomial-elimination.md) preserves the original source through one layer, but it does not give another independent heat bath. Here a mixed difference measures a genuine three-link interaction in the **actual retained Wilson law**. It gives a pointwise obstruction to exact pairwise closure, and a quantitative obstruction to trying to approximate that closure at arbitrary mesh-power precision uniformly.

## Full retained marginal; only one factor survives

Use the [exact original checkerboard](2026-12-04-wilson-checkerboard-coherent-source.md) on an even nonaliasing four-dimensional isotropic periodic page. Fix a link orientation \(\mu\); color its base positions by parity of the three transverse coordinates. Integrate all black \(\mu\)-links, exactly with probability Haar; retain the white \(\mu\)-links and all connector orientations. Each plaquette involving \(\mu\) touches exactly one integrated link and the original interactions not involving \(\mu\) are unchanged. At a black star the retained density factor, up to a global constant, is \(Z(\beta r_b)\), where \(r_b\) is the magnitude of the sum of six white staple targets and \(Z(k)=\int_{S^3}\exp(k u_0)\,du\) ([radial normalization](https://dlmf.nist.gov/10.32.E2)). This is the classical local multihit integral, not a novelty claim about Haar integration.

Pick three white positions \(w_i=e_i\), at one positive step in the three distinct transverse directions from a single black center \(0\), on sides at least six. The only black neighbor common to all three is \(0\): the first two have common neighbors \(0,e_1+e_2\), and the latter misses \(e_3\). Thus the alternating threefold difference \(\Delta_{123}\), varying each selected white link between two values and holding the complete remaining exterior fixed, cancels every retained density log factor except that at \(0\). Original density terms not involving \(\mu\) do not contain these links, and marginal normalizations are constants in the difference. In particular no choice of coordinates for the integrated black link changes the result.

## Exact coefficient and actual source response

Choose compatible oriented transports equal to identity at the central star, and make its other three white targets identity. The selected targets are
\[
 q_i(x_i)=(1-x_i)+I_i\sqrt{2x_i-x_i^2},\qquad x_i\in\{0,h_i\},
\]
where the \(I_i\) are mutually orthogonal unit imaginary quaternion axes. This is an allowed exterior in the actual compact Wilson law. At the center, using orthogonality,
\[
 r(x)^2=(6-\textstyle\sum_i x_i)^2+\sum_i(2x_i-x_i^2)
       =36-10\sum_i x_i+2\sum_{i<j}x_i x_j.
\]
Expansion of the positive square root shows
\(\partial_1\partial_2\partial_3 r(0)=55/2592\).
For example, with \(v=-(5/18)\sum x_i+(1/18)\sum_{i<j}x_i x_j\), in \(6\sqrt{1+v}\) the mixed coefficients come from \(v^2,v^3\) and are respectively \(180/2592\) and \(-125/2592\).

On a fixed small box with \(r\) near 6, the first through third \(r\)-derivatives of \(\log Z(\beta r)-\beta r\) are \(O(1)\) uniformly for \(\beta\ge1\). Indeed the deficit \(1-u_0\) under the true axial law has every fixed \(j\)th moment \(O((\beta r)^{-j})\) from its density proportional to \(e^{-\beta r y}\sqrt{y(2-y)}\) on \([0,2]\). Derivatives of the log partition are cumulants of the deficit (with signs); using their moment-polynomial formulas pays all factors of \(\beta\). By integrating the mixed derivative over the rectangle,
\[
 \Delta_{123}\log\frac{dW_{\rm retained}}{d\mathrm{Haar}}
  =\beta h_1 h_2 h_3
       \left[\frac{55}{2592}+O(h_1+h_2+h_3+\beta^{-1})\right].
\]
As a second check in the original law, let \(G_0\) be the conditional value of the sum of the six genuine local scaled plaquette deficits at this black center. With \(L=(\log Z)'\) in the scalar axial argument,
\[
 G_0=\beta(6-r L(\beta r)).
\]
This is \(\beta(6-r)\) plus a remainder whose first through third \(r\)-derivatives are \(O(1)\) by the same moment argument, through order four. Thus \(\Delta_{123} G_0\) has the **opposite** leading term and the same error. \(G_0\) is an actual retained neutral thermal-energy mark, not an identification of the complete renormalized signed stress section. For fixed positive \(c_i\) and \(h_i=c_i/\beta\), both mixed differences are of order \(\beta^{-2}\) with the displayed nonzero constants and signs at large \(\beta\).

## Consequence and scope

Any candidate retained log density that is a sum of functions each omitting at least one of these three selected links has zero mixed difference with the others fixed. On these eight equally definite configurations its uniform log error must be at least \(1/8\) of the displayed mixed difference in absolute value. In particular a fixed pairwise closure (even allowing arbitrary dependence of its coefficients on the fixed remaining exterior) cannot be exact or uniformly approximate with \(o(\beta^{-2})\) error at this thermal input scale. At logarithmic coupling this error is not bounded by a positive power of the mesh spacing. For each fixed regulator the nonzero difference is stable on a sufficiently small open neighborhood, but no concentration, lower bound on typical probability, or accumulation over multiple stars is inferred. The test does not exclude an averaged, source-weighted approximation or a larger state space carrying an exact hidden-link representation.

This supplies a concrete nonproduct interaction that a next elimination has to retain. It does not bound propagation at fixed physical separation or decide whether such terms survive in the **complete** stress covariance. The missing inverse moment remains open. An averaged comparison must charge the actual distribution and actual source weights; it cannot rely solely on pointwise closeness to independent or pairwise retained baths.

Separate internal referee checked the torus incidence, log cancellation and axial derivatives. [Fixture](verify-wilson-checkerboard-three-link-interaction.mjs) has 1,728 exact torus incidences, 1,331 exact staple identities, one exact derivative coefficient check and 18 numerical axial mixed differences for both the action and local energy. This is not a simulation of the interacting ambient covariance or external review.

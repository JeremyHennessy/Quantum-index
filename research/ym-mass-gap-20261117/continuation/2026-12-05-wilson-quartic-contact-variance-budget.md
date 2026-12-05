# A removed contact-variance budget for the literal Wilson quartic

December 5, 2026 UTC. Track A / C,D1. Base f61590609d07f1d93de5ccec8502bb443c1b96b7. The [exact slab exterior representation](2026-12-05-wilson-full-slab-quartic-exterior-dispersion.md) preserves separated spectral pairings. This note bounds the amount of coincident variance that must be removed before using a variance-based spectral bound. It does not estimate the retained exterior covariance at distance.

## A nonzero fourth-order fluctuation on each actual selected star

Choose one temporal slab on the same nonaliasing bipartite spatial geometry and integrate all black temporal links. Let \({\cal E}\) denote all original links except these selected ones. For each selected star \(v\) of degree \(1\le d_v\le6\), put
\[
 R_v=\sum_{j=1}^{d_v}\frac{\beta^2}{4}(1-u_j^2)^2
       -c_v\sum_{j=1}^{d_v}\beta(1-u_j),
\]
with bounded deterministic \(c_v\) (including \(5/d_v\)); constants in the mark do not matter. The unmodified Wilson marked-action estimate gives uniform high moments of \(\delta_v=\beta(d_v-h_v)\le\sum_j X_j\), in the notation of the previous note. Choose a fixed \(R_0\) large enough that \(\mathbb P(\delta_v\le R_0)\ge1/2\) uniformly. This is a condition on the retained variables alone; it is not required simultaneously on all stars.

On that event \(h_v\ge d_v/2\) for sufficiently large \(\beta\), and all targets have \(w_j=\beta(1-t_j)\le R_0\). Rotate the bath axis to \(1\); use the quaternion log chart scaled by \(\sqrt\beta\). The bath log has a Gaussian limit of covariance \(I_3/h_v\), uniformly on this parameter set, in all fixed polynomial moments. For clarity, in this limit \(h_v\) may itself vary: the assertion is uniform comparison to that Gaussian for the current \(h_v\), not convergence of the retained law. It follows from the radially bounded Haar Jacobian, a \(\beta\)-uniform Gaussian envelope from the cosine deficit, and Taylor expansion on fixed coordinate balls. All scaled target logs \(v_j\) are bounded by a fixed constant. The chord triangle inequality bounds \(X_j\) by a constant times \(1+|G_\beta|^2\) in terms of the scaled bath log \(G_\beta\), also off the local comparison ball. Thus the first two conditional moments of \(R_v\) are uniformly \(o(1)\) from those of the Gaussian polynomial
\[
 \sum_j \tfrac14|G-v_j|^4-\tfrac12 c_v\sum_j |G-v_j|^2,\qquad
 G\sim {\cal N}(0,I_3/h_v).
\]
Its degree-four leading term is exactly \(d_v |G|^4/4\). Its fourth Gaussian chaos is therefore \(d_v/4\) times \(|G|^4-10|G|^2/h_v+15/h_v^2\): the subtractions make it orthogonal to all polynomials of degree at most three. From the \(\chi^2_3\) moments its squared norm is \((d_v/4)^2\,120/h_v^4\). Since \(h_v\le d_v\le6\), this is bounded below uniformly. All lower degrees, including arbitrary offsets from the targets and the linear compensation, cannot cancel it. Returning to the exact law and averaging the good event proves
\[
 0<c\le \mathbb E\operatorname{Var}(R_v\mid{\cal E})\le C .
\]
The upper estimate uses the original marked-action moments and fixed degree bound, independent of the typical event.

Conditional independence of the selected baths now gives, for deterministic real \(a_v\) and any square-integrable exterior term \(J\),
\[
 c\sum_v a_v^2\le \operatorname{Var}(F)-\operatorname{Var}(\widetilde F)\le C\sum_v a_v^2,\qquad
 F=J+\sum_v a_vR_v,\quad \widetilde F=E[F\mid{\cal E}].
\]
This still holds with bounded deterministic star-dependent \(c_v\). It does not provide this uniform lower bound for exterior-adaptive weights, or for independent face coefficients whose fourth-degree terms cancel within one star.

## Application on the original period, including the physical prefactor

Use the [four-frequency setup](2026-12-04-native-four-frequency-inverse-seven-certificate.md) with the actual positive transfer (classical construction: [Lüscher](https://bib-pubdb1.desy.de/record/396349)). Under its guard and support hypotheses, choose the integrated links entirely inside the marked block, with every incident action factor there and the endpoint data retained. Integrating them with the endpoint values fixed gives the exact same centered marked kernel for \(F\) and \(\widetilde F\) (fiberwise Gibbs identity), not a new positive transfer for the marginal law. Reflected and translated insertions are treated the same way, with the reflected exterior conditioning as appropriate. Their coupled covariances on disjoint block interiors are equal to the unmodified covariances. The true same-block product is not substituted; the contact-free frequency filter gives it zero coefficient.

If \(M\) is even, at antipodal block distance \(M/2\) the exact positive matrix-element formula for the centered marked kernel yields
\[
 C_{M/2}\ge \int_{(0,\infty)} e^{-b\omega(M/2-1)}\,\nu(d\omega).
\]
Here \(b\) is the physical block duration, \(M\) the block count, and \(\nu\) the original two-orientation Bohr weight; equal-energy terms are nonnegative. Cauchy–Schwarz in the true period bounds this covariance by \(\operatorname{Var}(\widetilde F)\) since its reflected copy has the same variance. Hence
\[
 \nu((0,e])\le e^{be(M/2-1)}
 \left(\operatorname{Var}(F)-c\sum_v a_v^2\right) .
\]
Likewise the four-frequency response is at most \(b^7\sum_m |D_m|\,\operatorname{Var}(\widetilde F)\) using the original signed coefficients and the archived short-lag cancellation. These are finite-page upper budgets replacing the coincident variance by the genuinely retained one. All source scaling in \(F\), including any physical multiplier chosen for this component, appears also in the squared deterministic coefficients. No assumption that the retained norm itself is uniformly bounded is made.

## Research decision

Same-block quartic contact variance is extensive for unit star weights and can never be counted as evidence of nonzero soft physical propagation. It is present also for Gaussian/Maxwell cells. Removing it leaves the collective exterior signal unchanged and cannot address hidden low-energy weight or establish the missing inverse moment. After two batches reach this same exterior obstacle, pivot from local star integration to physical magnetic dynamics of the surviving low-band states. The next attempt should not earn progress just by discarding more contact noise.

Separate internal referee verified the conditional bath limit, fourth-chaos lower bound, conditional independence and separated-pairing caveat. [Fixture](verify-wilson-quartic-contact-variance-budget.mjs): 23 exact Gaussian moment/orthogonality checks and 450 exact additive and total-variance comparisons in synthetic product baths. These are algebra checks, not simulations of the Wilson field or external peer review.

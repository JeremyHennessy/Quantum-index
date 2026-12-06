# The original native Wilson source defeats uniform neighboring-shell contraction

December 6, 2026 UTC · Track A C/D1 · base 1ba9e781eee6df07bb11daf83ee3f687a23fc7a9.

The [actual two-shell result](2026-12-06-native-disjoint-shell-energy-covariance.md) supplies a lower bound on correlations even when interior variables factor given the shells. For a nested family it also gives a constraint on any scheme that hopes to suppress the native source by applying a fixed strict contraction at every **lattice-scale collar**. On a growing band from side \(r\) to \(2r\), at least half the successive compatible collars have gauge-invariant, uniformly bounded shell observables with correlation \(1-O(1/r)\). This extends the earlier [formal exact-channel criterion](2026-12-01-nested-quotient-shell-markovization.md) from its massless control to a qualified window of the **original** compact Wilson law. The physical thickness of the entire band tends to zero.

## Uniform size of the exact source regression

Within one compatible original-law parent chart, keep one fixed central scalar \(Z=\beta(\Psi-\Psi(1))\) and define \(M_s=E[Z-EZ\mid G_s]\), where \(G_s\) retains the full complement of the free links of the centered cavity of side \(s\). Its exact Markov version uses only the corresponding retained shell \(S_s\) of the incident plaquettes, with the central stencil entirely inside. Consequently \(M_s\) is a function of the full gauge orbit of \(S_s\): any transformation on that shell extends to the lattice and preserves the Wilson measure and the scalar mark, and averaging supplies invariant conditional versions. No claim is made about further summaries of that orbit.

There is a slowly diverging upper scale \(D_\beta=o(H)\) for which all the following estimates hold uniformly on compatible sizes \(s\in[s_{\min},D_\beta/20]\), with \(s_{\min}\to\infty\):
\[
    c s^{-4}\le\|M_s\|_2\le C s^{-4},\qquad
    \|M_s\|_4\le C s^{-4}.
\]
To get the upper \(L^4\) bound, repeat the [individual-face nested comparison](2026-12-06-native-disjoint-shell-energy-covariance.md) in \(L^8\): the linear projected Gaussian innovation has local variance \(O(s^{-4})\) and its eighth moments are paid by the true relative-density bound in the parent chart. The deterministic matched-gauge BCH error is the same as in \(L^4\); bad exteriors and the off-cap set have the same exponential control against the polynomial envelopes, now taking the eighth root. Shrink the maximal \(D_\beta\) as needed so \(D_\beta^4\|\mathcal E_O\|_4\to0\), \(\rho_H D_\beta^4\to0\), and \(\epsilon_\beta D_\beta^8\to0\), where \(\mathcal E_O\) is the parent average harmonic energy and \(\epsilon_\beta\) the true-law native covariance error. Equipartition and bounded higher moments give \(\|\mathcal E_O\|_4\to0\). Thus the full local harmonic stencil has \(L^8=O(s^{-2})\). The [earlier conditional mean \(L^4\) bridge](2026-12-04-nested-wilson-conditional-neutral-covariance.md) now bounds \(M_s\) by its quadratic harmonic term plus \(O_{L^4}(\rho_H)\). This proves the \(L^4\), hence the \(L^2\) upper bound. The comparison is annealed in matched boundary gauges; we never treat the actual child conditional law as Gaussian in a parent gauge that depends on the child links.

For the lower bound choose a disjoint sibling of the same side at center separation comparable to \(10s\) within the parent core. The [relative native covariance](2026-12-05-native-relative-mesoscopic-inversion-tail.md) gives a lower bound \(cs^{-8}\) uniformly over that band, since the smallest separation tends to infinity and \(\epsilon_\beta D_\beta^8\to0\). Exact Markov factorization across the two separated interiors turns it into a covariance of the respective shell functions. The sibling upper bound and Cauchy–Schwarz give \(\|M_s\|_2\ge cs^{-4}\). This argument uses the actual marginal of each shell; no single global independently chosen chart for the sibling pair is postulated.

## Successive collar losses telescope in the original law

If \(s<t\), the raw complements are nested, \(G_t\subset G_s\), so \(E[M_s\mid G_t]=M_t\), and then \(E[M_s\mid S_t]=M_t\) since \(M_t\) is a shell function. The shells themselves need not generate nested sigma-fields. Let \(\rho(s,t)\) be the centered \(L^2\) conditional-expectation operator norm from \(S_s\) to \(S_t\) (or from their full orbits). This is the usual maximal correlation, and
\[
     \rho(s,t)\ \ge\ \|M_t\|_2/\|M_s\|_2 .
\]
For any compatible chain from \(s_0\) to \(s_m\) inside the band, the product of these lower bounds telescopes and is at least \(c(s_0/s_m)^4\), after absorbing fixed constants. In particular an arbitrary number of doublings all obeying \(\rho\le\theta<1/16\) is impossible. This does not say that the upper bound \(1/16\) holds or that there is no contraction on a particular restricted set of directions.

Now look at a band from \(r\) to \(2r\) within the admitted range, with a fixed bounded lattice step chosen to preserve compatibility, so there are \(\asymp r\) steps. Use the common scaled source \(V_s=r^4M_s\). Exact orthogonal projection differences give
\[
 \sum_{s\to t\ {\rm adjacent}}\|V_s-V_t\|_2^2
    =\|V_{\rm first}\|_2^2-\|V_{\rm last}\|_2^2\le C .
\]
All these functions have variance bounded below and fourth moment bounded above. Clip to a fixed symmetric range \([-L,L]\) and subtract the expectation separately at each scale, obtaining bounded functions \(F_s\). Clipping changes a centered \(V_s\) in \(L^2\) by at most \(C/L\) after centering, by the fourth-moment bound. Choose one finite \(L\) to retain a uniform variance floor. The clip is 1-Lipschitz, and centering is contractive in \(L^2\), so the adjacent squared changes still sum to at most \(C\). At least half of the steps have squared change at most \(C'/r\). The algebraic inequality
\[
 1-\operatorname{Corr}(F_s,F_t)
    \le \frac{\|F_s-F_t\|_2^2}{2\|F_s\|_2\|F_t\|_2}
\]
then supplies bounded, near-identical shell witnesses on those collars. The conclusion is not due to rare, high-amplitude tests. Nor does it say that total variation converges to one or that **every** adjacent collar saturates the bound.

The Hilbert-space tower and clipping arguments are classical. A separate internal review checked the original-law uniform rate window, shell measurability, orbit transfer, and bounded-witness upgrade. [Diagnostics](verify-native-shell-tower-retention.mjs) check 624 finite tower steps and 624 clipped comparisons; they do not simulate Wilson dynamics. A massless comparator is consistent with the obstruction, and the native physical normalization and inverse stress-trace moment are not controlled. This rules out uniform per-lattice-layer screening for the stated source. Move to a mechanism using genuinely interacting magnetic propagation or fixed-physical-scale source weights rather than extrapolating a growing chain of microscopic contractions.

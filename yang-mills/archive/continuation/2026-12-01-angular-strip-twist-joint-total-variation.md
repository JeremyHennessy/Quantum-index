# Joint-law twist neutrality for narrow overlapping Wilson observations

**2026-12-01. A quantitative upgrade from convergence in probability. The twist acts on auxiliary angular observations, not on the physical Wilson action.**

The [overlapping-strip result](2026-12-01-typical-wilson-angular-strip-twist.md) controls the angular likelihood ratio on configurations with many good blocks. Here the true stationary Wilson defect bound pays the probability of the complementary set, and an exact twist symmetry converts the result into a joint total-variation estimate. This applies to the same strip \(C_\ell\times[0,w]^2\), \(\ell\asymp a^{-1}\), \(w\le\beta^{1/32}\).

## The failure of many blocks is a joint rare event

Retain the partition into \(M\asymp\ell/m\) full blocks, \(m=\lceil\beta^{1/8}\rceil\), and the threshold \(\rho=\beta^{-3/8}\). A block that fails the conditions on the observed \(n\)-plaquettes and the strengths has a microscopic witness of one of the following types within one extra lattice step of the block:

* a large spatial Wilson plaquette of \(X\);
* a large adjacent-step temporal plaquette, equivalently a large link mismatch in temporal gauge;
* a large auxiliary innovation on one link.

Indeed these imply control of normalized \(n_e\) relative to \(X_e\) by the triangle inequality on each of the four edges. A violation of the strength cap also forces a large innovation. Choose thresholds for the Wilson witnesses a fixed sufficiently small multiple of \(\rho\), and for the unscaled Gaussian innovation a multiple of \(\sqrt\beta\,\rho\). Each cube witness at this threshold has true joint chessboard weight \(q_\beta\le C e^{-c\beta^{1/4}}\) per distinct anchor, by the [stationary rectangular estimate](2026-12-01-vacuum-chessboard-latent-failures.md). Distinct Gaussian noise witnesses are independent of one another and of the Wilson history and have the same order bound. These statements hold for any mixture of a prescribed set of the two kinds, without conditioning on the \(n\)-field. There are at most \(L_b=Cm(w+1)^2\) possible witnesses per block.

If at least \(M/2\) full blocks fail, choose a subset of at least \(\lfloor M/8\rfloor\) of those blocks with disjoint enlarged witness neighborhoods, for sufficiently large \(m,M\). For example on the cyclic block adjacency graph greedily remove each chosen block and its two nearest neighbors; any bounded edge boundary loss is absorbed in the factor eight. Select one failed witness in each block. Their cube/noise indices are distinct where required. A union bound over the chosen subsets and witnesses yields
\[
 \mathbb P(\text{fewer than }M/2\text{ good full blocks})
 \le 2^M (L_b q_\beta)^{\lfloor M/8\rfloor}
 \le \exp(-c' M\beta^{1/4})
\]
for sufficiently large \(\beta\), with constants uniform in the prescribed strip. No independence of the Wilson defects or of the good-block indicators was used. This is much stronger than the earlier expected bad-fraction argument. The same selection works on the fixed decorated ring with its earlier choices of block size and local pin witness.

## The ratio pays its own exceptional set

Let \(P\) be the joint law of the true adjacent-pair orbit, observed radii and observed directions. Let \(\tau\) flip the center across the fixed transverse cut on directions only, leaving the orbit and radii unchanged. It preserves angular Haar and is an involution. Hence \(r=d(\tau_\#P)/dP\) is exactly the twisted-to-untwisted normalized angular likelihood ratio. Every spatial strip plaquette crosses the twist cut an even number of times, so its observed holonomy is unchanged (the two center signs cancel); strengths are unchanged. The **good-block event itself**, defined by the observed plaquettes and strengths and not by the witness choices, is thus exactly \(\tau\)-invariant.

On the good event the earlier conclusion gives \(|r-1|\le \epsilon_\beta\), with \(\epsilon_\beta\le C\exp[-cG e^{-C\beta^{15/16}}]\) where \(G\ge M/2\). On the exceptional event \(E\), there is no claim of a pointwise ratio bound. Instead
\[
 \mathbb E_P[r\,\mathbf1_E]=(\tau_\#P)(E)=P(E),\qquad
 \mathbb E_P[|r-1|\mathbf1_E]\le2P(E).
\]
Therefore the joint total variation of \(P\) and \(\tau_\#P\) is bounded by \(\epsilon_\beta/2+e^{-c'M\beta^{1/4}}\). On the logarithmic tuning this is \(o(a^k)\) for every fixed \(k\), since \(M\) grows as \(a^{-1}\) up to logarithms. The orbit may remain correlated with the observed directions through twist-even information; neither joint law was compared to independent angular Haar.

One operational consequence is stability of a bounded physical posterior under this observation twist. Disintegrating the two joint laws relative to their observed \((R,n)\) marginals, the average difference between the two physical posterior means of \(f\) is at most four times \(\|f\|_\infty\) times the joint total variation. Under the pushed-forward law this conditional mean equals the original conditional mean at \((R,\tau n)\). Thus polynomially bounded test normalization can also be paid on this strip comparison; no lower bound on a stress calibration is inferred.

This estimate does not transfer a center twist to a neutral stress insertion, allow outside angles that complete additional cycles, or reach a positive transverse physical width. It is an exact restriction on the information carried by this particular nonlocal angular sign in the genuine law. Exponential decay for the actual neutral observables and a mass gap remain open.

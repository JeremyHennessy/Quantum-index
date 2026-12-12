# Rare magnetic face paths in the original compact Wilson Gibbs law

December 12, 2026 UTC · Track A B/C · exact base adce4cc4ddf732986760c3f2a779e22b82f41957 · research only.

**Result.** At one original physical time, severe magnetic plaquettes have a joint exponential occupancy bound and do not form long connected paths with appreciable probability in the actual time-refined interacting SU(2) Gibbs law. For a fixed starting face, the cost of a bad-face path spanning physical distance d is at most \(C e^{-c d/\ell}\), without assuming independent plaquettes or excluding any exterior field from the Gibbs denominator. For two local magnetic observables it also pays the absolute contribution from that path event. This controls a specific **exceptional sector**, not the typical collective neutral covariance, winding holonomy, or the normalized stress mass gap.

## 1. A disseminated endpoint mark, not just a one-face marginal

Use the original time-refined Wilson law of the [magnetic endpoint bridge](2026-12-12-wilson-magnetic-endpoint-bridge.md), with \(b=\sqrt{\kappa\gamma}\ge2\), \(B\ge4t_*\), \(t_*=\sqrt{\kappa/\gamma}\), spatial side \(L=4\cdot 2^k,\ k\ge1\), and bounded \(\log b/L\). Take the temporal continuum limit first at each fixed spatial regulator. Set \(Y_p=b(1-w_p(U_0))\). Partition space into width-four boxes and place a tangent plaquette strictly inside the first box, at lower coordinate offsets \((1,1,1)\). Reflect it into all spatial boxes using the standard site-plane pattern. Call the resulting masks P, \(Q_s=|P|=(L/4)^3\), all distinct. No two copied plaquettes share an ordinary link.

The single endpoint proof gave a bound after a spatial chessboard root. Here we must pay the **undivided** all-box moment before using the general chessboard inequality. Use the same dyadic time guard \(t_c=B/M\) and the exact gauge-aligned temporal distances \(d_e(s)\) of that proof. For the whole mask let
\[
 X_P=\frac b{t_c}\int_0^{t_c}\sum_{p\in P} (1-w_p(U_s))\,ds,\qquad
 J_P(s)=b\sum_{p\in P}\sum_{e\in p}d_e(s)^2.
\]
The actual chord triangle gives
\[
 \sum_{p\in P}Y_p\le2X_P+\frac4{t_c}\int_0^{t_c}J_P(s)\,ds .
 \tag{1}
\]
Both components have all-mask moment costs:

- **Occupation.** Apply the [original-period time-block comparison](2026-12-12-wilson-magnetic-time-block-tail.md) in the *time direction only*, to the joint spatial mask P. Strict interior time slices have no duplication under reflection, and each spatial face of the mask is used once per slice. Thus \(\mathbb E_B e^{X_P/2}\le [Z_H^{\gamma/2}(B)/Z_H^\gamma(B)]^{1/M}\). The same genuine Gauss pressure bounds, now divided by M but not by \(Q_s\), yield at most \(e^{C Q_s}\). Coefficient changes are only a pointwise upper comparison for the dispersed mark; the left-hand side has the original law.
- **Motion.** The endpoint proof's short guard comparison *before* the spatial root gives \(\mathbb E_B e^{J_P(s)/16}\le C_0^{4Q_s}Z_H^\gamma(B-s)/Z_H^\gamma(B)\). It broadens only distinct marked links in the short free-heat upper bound; the interacting complement and its positive Gauss closing are retained. The actual relative heat cost is at most \(e^{C Q_s}\) for \(s\le t_c\), since \(B-s\ge2t_*\). Uniformity is on the whole s interval, not an instantaneous conditional bridge assumption.

Both arguments are true finite-regulator path comparisons with the fixed-volume time limit as in their source proofs. For the instantaneous all-mask variable convergence at fixed volume follows also from its boundedness at fixed b. Applying Cauchy–Schwarz and then Jensen in the motion average in (1), with \(\lambda=1/128\), proves
\[
 \mathbb E_B e^{\lambda\sum_{p\in P}Y_p}\le e^{C Q_s}.
 \tag{2}
\]
The summed-field bound is stronger than multiplying unverified marginal tails. In particular the all-box event \(Y_p\ge R\) on P has probability at most \(e^{-(\lambda R-C)Q_s}\).

## 2. Use the all-box norm on arbitrary selected faces

The [Fröhlich–Israel–Lieb–Simon chessboard estimate](https://www.math.caltech.edu/SimonPapers/93.pdf) applies with the same site-plane conditional positivity: the chosen marks use only strict interior spatial links, shared-plane links can be conditioned, and reflection respects every actual anisotropic face weight. Its one-event form bounds an intersection of translates/reflections of the same box event over k distinct boxes by its all-box probability to the \(k/Q_s\) power. No one-plaquette marginal is substituted for that norm. It can first be applied to bounded continuous \(e^{\lambda Y_p}\) marks and then Markov's inequality to avoid a boundary-of-event convergence issue in the temporal limit. The actual path law at one time is preserved.

For a set S of distinct spatial plaquettes, group by orientation and basepoint modulo eight in all three spatial coordinates. There are at most \(K=3\cdot 8^3\) classes. For each class choose the shifted tile origin so that its basepoints lie at offset \((1,1,1)\) in **even** tiles on every axis. It is the same unreflected mark in distinct boxes; all corners are strict interior. Odd copies used for dissemination are just reflected copies, not additional specified events. The torus side is divisible by eight. At least one class has \(|S|/K\) faces, and dropping the other constraints gives
\[
 \Pr_B(Y_p\ge R\ \forall p\in S)\le
 \exp[-(\lambda R-C)|S|/K]\qquad (\lambda R>C).
 \tag{3}
\]
The sufficiently large threshold is in natural thermal cell units and need not shrink or grow with the spatial mesh. This is a uniform bound on selected simultaneous events, **not** independence or domination on arbitrary electric or spacetime configurations.

## 3. Actual physical path suppression, and its limitation

Join faces that share an edge. A face has degree at most twelve because each of its four edges lies on at most four spatial plaquettes. Step distance of face centers is at most \(2\ell\). Any connected bad path spanning physical distance d from a fixed face has a self-avoiding bad prefix with at least \(\lceil d/(2\ell)\rceil\) steps (or the event is empty). There are at most \(12^m\) such prefixes of m steps. Choose a fixed \(R\) so that \((\lambda R-C)/K>\log(12)+1\) and apply (3) and the union bound. This proves the claimed physical-distance exponential. A polynomial number of starting faces or factors in \(\ell^{-1}\) is harmless. Using the endpoint fourth moments, for any two fixed signed magnetic cell multipliers F,G and that event E,
\[
 |\mathbb E_B[FG\,{\bf1}_E]|
   \le \|F\|_{L^4(\rho_B)}\|G\|_{L^4(\rho_B)}\,\Pr_B(E)^{1/2}
\]
and the same logic applies after bounded centering. This last statement is for **same-time magnetic multipliers**; it is not a factorization of a mixed electric or physically time-averaged quantum trace.

This directly pays long paths of **severe local magnetic prices** in the original compact ensemble. Weak low-curvature, highly correlated configurations and center-neutral extended transmission can remain in the complement; there is no claim that typical smooth fields or all Gauss singlets are rare. Massless thermal fields can have rare high-energy paths but still transmit algebraic correlations, as the [signed static Maxwell test](2026-12-12-maxwell-static-signed-floor.md) requires. The precise remaining target is an actual source-weighted bound on the retained **typical** static sector, or on its integrated low-energy physical weight, rather than larger exceptional path counts. No simultaneous isotropic refinement, inverse-5/2 moment, or common threshold follows.

[Structural fixtures](verify-wilson-rare-magnetic-paths.mjs): 153,600 face placements with independently checked strict tile interiors, 153,600 distinct same-type tile identifiers, 153,600 adjacency-degree checks and 48 path-budget cases. These are geometric checks and not a numerical law or novelty certificate.

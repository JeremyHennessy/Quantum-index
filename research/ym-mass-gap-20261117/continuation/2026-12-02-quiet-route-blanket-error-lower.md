# A blanket quiet-route error cannot pay a physical inverse-mesh power

2026-12-02 UTC. A full-strength lower bound under the actual independent SU(2) inherited noise, conditioned on a specified flat predictor. It is a falsifier for charging the entire quiet-chart complement with a worst-case source error, not a lower bound on the error of the actual blocked observable.

Fix the quiet-route threshold \(\delta>0\) of the [nonflat relative comparison](2026-12-02-nonflat-best-branch-relative-influence.md), sufficiently small. In one actual fine patch choose a square lying well inside the patch with perimeter \(K\asymp H\) distinct links. Its four straight sides are ordinary coordinate routes of the patch. If all these routes are within chord \(\delta\) of identity in any common fine gauge, the loop chord is at most \(4\delta\), by triangle and gauge invariance. Thus a loop chord \(>4\delta\) proves that this comparison chart cannot be achieved by changing gauges. This need not force the native selector to choose fallback if its own margin is larger.

Conditional on a flat predictor, use its trivial local gauge. The actual traversal noises are independent with the same central law \(\rho_\lambda\), since inverses have that same law. Choose a fixed unit imaginary quaternion \(T\) and angle \(\alpha\) with \(\mathrm{chord}(e^{\alpha T})>4\delta\), leaving a strict margin. To study the event under the real original law \(\mathbb P\), use an auxiliary product law \(\mathbb Q\) which translates each traversal noise on the right by \(g=e^{\alpha T/K}\). No actual Wilson transition is replaced in the conclusion. With \(r=E_{\rho_\lambda} W\) real, probability Haar and the exact density \(Z^{-1}e^{-\lambda(1-\Re W)}\) yield the entropy
\[
 D(\mathbb Q\Vert\mathbb P)=K\lambda r[1-\cos(\alpha/K)]
                         \le C\lambda\alpha^2/K .
\]
Move the deterministic g factors to the right through the independent central noises; conjugation invariance leaves the other factors independent with law \(\rho_\lambda\). The product under \(\mathbb Q\) is distributed as the original product followed by \(g^K=e^{\alpha T}\). The original product has expected squared distance to 1 equal to \(2(1-r^K)\le CK/\lambda\). Thus the tilted probability of the loop event E is at least \(1/2\) for \(K/\lambda\) small enough. Binary relative entropy gives
\[
 D(\mathbb Q\Vert\mathbb P)\ge
 \mathbb Q(E)\log(1/\mathbb P(E))-\log 2,\qquad
 \mathbb P(E)\ge \tfrac14 e^{-C\lambda/H}
\]
after fixing the margin and constants. No Gaussian approximation and no cap on every raw noise was used.

At deep stages on the [actual clock](2026-12-02-actual-clock-flat-predictor-control.md), \(H\to\infty\) with \(H\) polylogarithmic in \(\widehat\beta\), and the actual inherited rate \(\lambda\asymp\widehat\beta\asymp\log(1/a)\), by the adjacent hatted identity and shooting band. Therefore the probability lower is subpower in \(a\): for every fixed \(\gamma>0\), its ratio to \(a^\gamma\) tends to infinity. This is a genuine obstruction even around a specified flat prior for any proof that needs the global-in-one-patch chart failure *probability* by itself to pay a positive physical power. It matches the form of the [quiet route upper](2026-12-02-exact-quiet-predictor-noise-route-clipping.md) at a fixed margin up to constants and polynomial prefactors.

The proof does **not** bound the probability of a specified flat predictor in the true ensemble, the magnitude of the actual source on the bad event, the difference between paired maps, or their relative normalized expectation. In particular the original and clipped fields can share a chart failure without their observables differing materially. The next viable advance must exploit weighted influence on the joint bad event, a relative cancellation, or a different chart that retains coherent circulation. Small absolute control does not cure physical-perimeter attenuation, and this local event says nothing about interacting long-distance trace or hidden/neutral states.

Independent internal review checked the exact SU(2) translated-density entropy and gauge-invariant chart obstruction. The [fixture](2026-12-02-buffered-cut-and-noise-tilt-fixture.mjs) also checks its angular entropy identity on finite cyclic analogues; it is not an actual Wilson simulation.

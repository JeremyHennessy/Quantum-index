# Coarse and exterior cut information: a source-normalized bridge criterion

December 16 UTC · Track A C/D1 · original finite-regulator compact Wilson cut law. Base 02c51529f6e4ad838201a5a33c1cc3e35e3f2baf. This quantifies the cost of discarding exterior information; it does not assume that the cost is small for interacting Wilson fields.

## 1. The exact exterior contribution and a useful upper bound

In the unchanged [two-cut residual law](2026-12-16-wilson-two-cut-residual.md) and [paired stationary bridge](2026-12-16-wilson-bridge-retention-without-minorization.md), let \(S=S_k=\sum_{i=0}^{k-1} R(X_i,X_{i+1})\). Let \(E=(X_0,X_k)\) be the full two endpoints and \(Z=Z(E)\) any proposed retained fields, such as a finite collection of gauge-invariant local probes. Write \(p_E=\operatorname{Law}(S\mid E)\), \(p_Z=\operatorname{Law}(S\mid Z)\). These are laws in the actual bridge, not from an independently redrawn exterior. Define \(I=I(S;E\mid Z)=\mathbb E D(p_E\Vert p_Z)\) and \(H^2(p,q)=\int(\sqrt{dp}-\sqrt{dq})^2\). Then
\[
 \|{\mathbb E}(S\mid E)\|_2^2
 =\|{\mathbb E}(S\mid Z)\|_2^2+\Delta,\qquad
 \Delta=\|{\mathbb E}(S\mid E)-{\mathbb E}(S\mid Z)\|_2^2 .
\]
This is the same information loss in the opposite direction for conditional path variance: the variance through the full bridge is the variance through the coarse bridge minus \(\Delta\), after expectation. It must be paid with the correct sign.

For any \(Z\)-measurable scalar \(a\), put \(T=S-a(Z)\) and \(m_2(E),m_2(Z)\) for its corresponding conditional second moments. Factor the conditional density difference as the difference times the sum of its square roots. Conditional Cauchy–Schwarz gives the non-averaged bound
\[
  \Delta\ \le\ 2\,\mathbb E\{ H^2(p_E,p_Z)[m_2(E)+m_2(Z)]\}.
 \tag{1}
\]
It follows by another Cauchy–Schwarz, conditional Jensen, \(0\le H^2\le2\), and \(H^2\le D\), that
\[
 \Delta\le 4\sqrt{2}\,(\mathbb E |T|^4)^{1/2}\sqrt I .
 \tag{2}
\]
Specifically, \(\mathbb E(m_2(E)+m_2(Z))^2\le4\mathbb E T^4\) and \(\mathbb E (H^2)^2\le2I\). Both (1) and (2) allow continuous exterior distributions and singular changes of conditioning; if entropy is infinite the entropy-only bound is simply vacuous. If the centered \(p_Z\) instead has conditional sub-Gaussian proxy \(v(Z)\), the entropy variational inequality with a linear test, optimized in its slope, gives the tighter
\[
 \Delta\le 2\,\mathbb E[v(Z)D(p_E\Vert p_Z)] .
\]
This is the scalar conditional version of the usual mean/entropy mechanism (see [Bobkov–Götze](https://www-users.cse.umn.edu/~bobko001/papers/1999_JFA_BG.pdf)); no such sub-Gaussian law is inferred for Wilson from spatial locality.

A local proxy \(S'\) can be tested before insisting that the entire bridge path be observed. The difference of the two nested conditional projections is itself an orthogonal projection. Consequently
\[
 \sqrt{\Delta(S)}\le \sqrt{\Delta(S')}+\|S-S'\|_2 .
\]
This pays for approximation on the original scale with coefficient one. If \(S'\) is determined by a proposed local path, conditional mutual information of that path with \(E\) given \(Z\) bounds the corresponding scalar information from above by data processing. No assertion that the complete signed Wilson source is such a local function has been inserted.

## 2. What would actually close the local bridge comparison?

Write \(w_i=\mathbb E_w R^i\) for \(i=2,4\). The stationary martingale estimate in the preceding pass, with \(a=0\), yields \((\mathbb E |S_k|^4)^{1/2}\le4 k\sqrt{w_4}\). Thus a **sufficient** source-relative criterion for the fully retained variance to be at most \(k w_2/2\) is
\[
 \frac{\|\mathbb E(S_k\mid Z)\|_2^2}{k w_2}
 +16\sqrt2\ \frac{\sqrt{w_4}}{w_2}
    \sqrt{I(S_k;E\mid Z)}\le \tfrac12 .
\]
Then the exact two-bridge contrast retains the same upper/lower recovery of \(w_2\) as before. Formula (1), or a justified local proxy with its approximation debit, can replace the last term and avoid the looseness of a single global information number. Importantly neither the smallness of the coarse term nor the smallness of the exterior term has been proved for the interacting Wilson law at physical separation. The criterion asks for both. Auxiliary bridge lengths are not physical time or energies.

## 3. Sharp rare-event obstruction to an unweighted information shortcut

Let the coarse field \(Z\) equal one with probability \(p\), and let \(S=0\) on \(Z=0\). On \(Z=1\) let \(S=p^{-1/4}\epsilon\) with a fair sign \(\epsilon\). Give the exterior a fair-output, noisy copy of that sign with agreement probability \(3/4\) only on \(Z=1\), and no signal otherwise. Then \(E S^4=1\), \(\|S\|_2^2=\sqrt p\), and \(I=p D(\operatorname{Bern}(3/4)\Vert\operatorname{Bern}(1/2))\), but \(\Delta=\sqrt p/4\). Thus the exponent \(1/2\) of the entropy-only inequality cannot generically be improved under a mere fourth-moment bound, and a vanishing mutual-information number does not make the omitted part smaller **relative to the signal**. The example is not a Wilson lower bound; it captures a precision failure that the source-weighted form must guard against. Independent spectators are excluded from this cost by its conditioning on the source, not by any change to the original measure.

[Finite fixture](verify-wilson-coarse-bridge-exterior-information-2026-12-16.mjs): 4680 checks on conditional means, explicit Hellinger/entropy bounds and the sharp rare gate. These are finite/probabilistic arithmetic checks with numerical tolerance, not evidence of Wilson clustering. Coherent curvature, the weak physical limit, the inverse-\(5/2\) moment and the common continuum gap remain open. The next genuine step is to prove one of the source-relative exterior estimates directly from the Wilson action; do not replace it by unweighted entropy or add more equivalent formulas.

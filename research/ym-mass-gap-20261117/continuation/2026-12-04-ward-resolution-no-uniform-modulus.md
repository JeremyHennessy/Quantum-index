# No uniform improvement of the Ward resolution rate from translation charges alone

December 4, 2026 UTC · Track A / C–D1 · reviewed base `3afc9086d2a358453b5d5354c215233b96bce9b2`. The [undifferenced four-node result](2026-12-04-native-four-frequency-ward-resolution.md) gives \(\delta I(\delta)\to0\) from the Ward budget. Its original translation-generating comparison has only a logarithmic divergence. This note shows **no prescribed vanishing modulus at all** for \(\delta I(\delta)\) follows from those same inputs, even with a uniformly bounded and indeed fixed total Ward integral. This falsifies a route to an interacting upper; it is not a counterexample to the actual Wilson theory.

## 1. Keep genuine phase translation generators and vary only the mixing law

Use the [translation-generating free comparison](2026-12-03-translation-generating-ward-phase-mixture-falsifier.md): in each phase \(m\), a real free scalar of mass \(m\), a fixed massive spectator, and the conserved local linear improvement with coefficient \(c\ne0\). The improvement leaves the actual translation derivations unchanged. Keep this *same family*, allow any probability law \(w(dm)\) on masses \(0<m\le1\), and take its direct-integral vacuum mixture. This is not one fixed factorial quantum field theory. All prior bounds at fixed separated tests remain uniform: they were bounds for each phase, and hence survive averaging. The spectator gives the same nonzero anchor floor, and the phase one-point trace is zero.

The linear trace weight is \(9c^2m^4w(dm)\) pushed to \(s=m^2\). Independently the quadratic \(\phi_m\) term has shell density \(C m^4\sqrt{1-4m^2/s}\,\mathbf 1_{4m^2\le s}\). In the interval \(0<s\le1\) its mixture density is bounded by \(C's^2\) for **any** \(w\), since the integral is supported on \(m^4\le s^2/16\). The quadratic term thus pays the inverse-five-halves moment uniformly and cannot cancel the linear term (orthogonal Fock sectors). The spectator starts above this interval. The linear inverse-second Ward cost is exactly \(9c^2\). If a common exact benchmark \(W_*\) is desired, choose it above the uniform quadratic Ward bound plus one, and in each comparison model fix \(9c^2=W_*-W_{\mathrm{quad}}\) across all its phases. This maintains a common total Ward integral and positive two-sided bounds on \(c^2\). It does not claim equality of every separated correlation across models.

## 2. Arbitrary slow convergence, even along dyadic nodes

Fix the real even unit-block source profile of the undifferenced test, with nonzero integral, and take the corresponding four-node **continuum** response of these comparison stresses using that same profile. For its linear part, the exact singular integral in the previous report involves
\[
 \delta J_{\mathrm{lin}}(\delta^2)=\frac{9c^2\pi^2}{8}
 \int \mathbb E_{1\le U\le16}\left[\frac{\delta m^4}{(m^2+U\delta^2)^{5/2}}\right] w(dm).
\]
Its shell approximation remainder, the quadratic term and the hard contribution cost \(O(\delta)\) in the weighted response, uniformly for the bounded improvement family. No lower bound relies on subtracting this error. For all sufficiently small \(m,\delta\), the actual **positive** kernel and nonzero profile give a direct lower bound of the same order: integrate spatial momenta in the annulus \([R,2R]\), \(R=\max(m,\delta)\), where \(|F|\) is bounded below, \(E\asymp R\), all four denominators are comparable to \(R^2\), and the momentum volume is comparable to \(R^3\). This yields a contribution bounded below by a constant times \(\delta m^4/R^5\) per unit mass-law weight. The upper is given by the singular estimate plus its controlled remainder.

Take dyadic masses \(m_j=\delta_0 2^{-j}\) for large \(j\) and put weight \(p_j\) there, with \(\sum p_j\le1\) (fill remaining probability at a fixed hard mass). For the dyadic resolution \(\delta_i=\delta_0 2^{-i}\), \(\delta_i I(\delta_i)\) has a two-sided positive profile, up to an additive \(O(\delta_i)\) in the upper only,
\[
 \sum_j p_j\,2^{-(i-j)_+-4(j-i)_+}.
\]
Indeed \(\delta\le m\) gives order \(\delta/m\) and \(\delta\ge m\) gives order \((m/\delta)^4\). This summable convolution accounts for the Ward-average upper, yet permits arbitrarily late isolated responses. Given **any** positive function \(g(\delta)\to0\), choose an increasing dyadic subsequence \(j_\ell\) with \(g(\delta_{j_\ell})\le4^{-\ell}\) and put \(p_{j_\ell}=2^{-\ell}\), \(\ell\ge1\). In this **single fixed mixture**, \(\delta_{j_\ell}I(\delta_{j_\ell})/g(\delta_{j_\ell})\ge C 2^\ell\). Thus there is no universal vanishing rate depending only on the Ward hypotheses and common bounds, not even on this dyadic sequence. Each fixed comparison still obeys the Ward-integrated bound and the little-o statement.

As a simpler continuous calibration, let \(w(dm)=\alpha m^{\alpha-1}dm\) with \(0<\alpha<1\) on \((0,1]\). Changing variables \(m=\delta\sqrt U\,v\) shows
\[
 I(\delta) \sim |m_f|^2\frac{9c^2\pi^2\alpha}{16}
 B\!\left(\frac{\alpha+4}{2},\frac{1-\alpha}{2}\right)
 \mathbb E[U^{(\alpha-1)/2}]\,\delta^{\alpha-1}.
\]
Monotone convergence of the positive integral in \(v\) gives the stated beta integral; the bounded remainder is negligible. This realizes growth arbitrarily close to \(\delta^{-1}\) among genuine translation-generating comparison families, not merely the earlier logarithm.

## Decision and checks

A source-preserving D1 upper cannot be obtained by strengthening the abstract Ward or separated-test rate within this class. It requires a genuinely Wilson-specific restriction, for example one preventing this sparse accumulation of normalized invariant mass. The comparison makes no assertion about existence of such mixtures for Wilson, one interacting factorial phase, or bounds on its original finite-period transfer.

Independent internal review checked the phase positivity and Ward budget, the kernel estimates and the quantifiers of the slow-rate construction. [Fixture](verify-ward-resolution-no-uniform-modulus.mjs) passed 34,848 exact dyadic-envelope checks and 32 numerical approach checks on the dimensionless integral. No external review, new interacting infrared upper, or mass-gap claim.

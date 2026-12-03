# A marked center wire obstructs frozen-pair decay but is negligible in the actual Wilson average

**2026-11-30. Periodic SU(2); a specific obstruction and its measured-probability bound, not a general decay estimate.**

The [periodic parity projection](2026-11-30-periodic-marked-parity-support.md) expresses the true periodic covariance through a pair-conditioned Ising ordering law. Freezing all the unordered link pairs and trying to prove uniform exponential decay is too strong, **even for the actual marked signed coefficient**, not just for unmarked bridge labels.

## Exact ordered-bit reduction of a single temporal wire

On a four-dimensional torus fix a spatial link and all its time translates \(e_t\). On those links take the unordered pair \(\{+1,-1\}\) in the center of SU(2); on every other spatial or temporal link both entries are \(+1\). Degenerate identical pairs can be treated as redundant fair bits; the displayed frozen conditional value is also the continuous extension of the ordering sum from distinct pairs. Denote the wire ordering by \(s_t\).

Each spatial plaquette meets at most one wire link on its layer. When it does, the two plaquette half-traces are \(s_t\) and \(-s_t\); their contribution to the pair Wilson action cancels. A temporal plaquette containing the spatial wire link has its parallel copy on the next layer and two identical temporal links. Its two half-traces both equal \(s_ts_{t+1}\). All other terms are independent of the wire. Hence the **whole** frozen-pair law on this torus reduces exactly to a zero-field periodic Ising ring with nearest-neighbor coupling \(2\beta\). No approximation of the ambient Wilson density is used in computing that conditional law.

For a spatial plaquette \(p_t\) containing the wire, the signed two-copy mark is exactly \(F_t=2s_t\); subtracting a spatial translate of the plaquette off the wire leaves this mark unchanged. The \(2\times 2\) Ising transfer eigenvalues \(2\cosh(2\beta),2\sinh(2\beta)\) show that the actual signed marked expectation at lag \(j\), not an upper bound by absolute labels, is
\[
 \tfrac14\mathbb E[F_0F_j\mid \text{frozen pairs}]
 =\frac{q^j+q^{N-j}}{1+q^N},\qquad q=\tanh(2\beta).
\]
Along \(\beta\sim B\log(1/a)\), \(B=11/(3\pi^2)\), the physical decay constant \(-a^{-1}\log q=a^{4B-1+o(1)}\) tends to zero. At fixed physical periodic length, the expression tends to one uniformly in integer lag. A centered second difference with integer offset \(\ell\) and no wrap at its evaluation points multiplies the expression by \(q^\ell+q^{-\ell}-2\), strictly positive at finite coupling and \(\ell>0\). Thus its ratio at two lags in the same frozen law is unchanged and also tends to one. This frozen-likelihood normalization is **not** the true destination Wilson calibration. The finite-dimensional conditional signed expectation is continuous in the retained group elements (a ratio of finite positive sums); hence each mesh has nonzero-measure pair neighborhoods of the obstruction. Generic pair-conditioned contraction cannot be borrowed from the presumed behavior of the true average.

## This specific wire mechanism has negligible probability

The configuration just used creates a large spatial plaquette defect at every time along the wire in at least one replica, for **every** ordering of the pairs. More precisely, choose fixed small angular neighborhoods around the prescribed center values, so a spatial marked plaquette in one replica still has Frobenius distance from identity larger than a fixed \(\rho>0\). That conclusion does not require choosing the same replica at all times. The tube event for unordered pairs is then contained in the event that every one of the selected \(m\) distinct anchored cubes is bad in at least one of the two replicas.

On the isotropic dyadic family where the [actual Wilson chessboard estimate](2026-11-30-partition-ratio-and-mask-saturation.md) applies, for any preassigned subset of cubes the single-copy probability they are all bad is bounded by \(q_\rho^{|A|}\), \(q_\rho\le e^{C+O(\log\beta/L)-\beta\rho^2/32}\) for sufficiently large \(\beta\). Choose the anchors at different layers with the same spatial base; a cube at each anchor contains the marked spatial face. Union bound over the \(2^m\) replica assignments and independence of the two Wilson copies give
\[
 \mathbb P_{\rm pairs}(\text{wire tube})\le (2 q_\rho)^m.
\]
For \(m\) proportional to \(a^{-1}\), this tends to zero faster than any mesh power along the stated tuning. The bounded raw marks, including their finite differences, give the same suppression of this tube's direct numerator contribution, even after division by a polynomially small true separated calibration on that family. This argument does not bound the union over arbitrary collective mechanisms without controlling their entropy, and does not show that a general parity bridge contains a chain of large plaquette defects.

Checks: 21 exact rational Ising ring transfers against explicit configuration enumeration, with the integer central difference identity checked on all interior lags. The next actual target is to bound or exhibit marked transport when no long chain of large Wilson defects is present. Neither the frozen counterexample nor its negligible weight gives mass-gap evidence.

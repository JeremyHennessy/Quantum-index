# The spatial trace wrap contribution vanishes in the prescribed order

2026-12-02 UTC. A genuine removal of one of the two positive finite-volume thermal terms, for each fixed physical observation. It does not remove thermal excited transitions in the remaining term.

Use the [same-source thermal anchor](2026-12-02-spatial-transfer-anchor-and-low-difference-test.md), at fixed separated even integer \(r_0>2s\), with \(\eta_{N,p}=k_{r_0}\rho_{N,p}\). The exact periodic wrap term at \(r\ge r_0\) is
\[
 W_{N,p}(r)=\int e^{-(P-4r)d}\,k_r(d)\,\rho_{N,p}(dd).
\]
All d here are strictly positive physical transfer energy differences, with exact diagonal pairs absent. For \(P\ge4r\) and any fixed \(\epsilon>0\), split at \(\epsilon\). The concavity ratio bound \(k_r/k_{r_0}\le(r/r_0)^2\) gives
\[
 0\le W_{N,p}(r)
 \le (r/r_0)^2\big[
   \eta_{N,p}((0,\epsilon])
     +e^{-(P-4r)\epsilon}{\cal B}_{N,p}(r_0)
  \big].
\]
The anchor is the actual positive separated source at the same regulator, bounded in the prescribed ordered tails. Therefore for fixed r and \(\epsilon\), take the inner mesh \(\limsup\) at fixed suitable p and then the selected large-period \(\limsup\); the high term vanishes. The already established Ward consequence for the actual anchored measure has ordered upper mass \(o(\epsilon^8)\) at its low end. Sending \(\epsilon\downarrow0\) **after** those upper limits removes the remaining term. Thus
\[
 \limsup_{p\ {\rm selected}}\limsup_{N\to\infty} W_{N,p}(r)=0
 \quad\text{for every such fixed }r .
\]
No moving \(r\) or \(\epsilon=\epsilon(P)\) assertion is used. In particular the original finite \({\cal B}_{N,p}(r)\) converges in the pinned order, so its limit equals that of the unwrapped positive term in the sense that both its ordered upper and lower limits agree. We do not assert that the two summands each converge at every intermediate fixed period.

This removes winding reflection terms from the fixed-test bare spatial target without selecting a vacuum at finite regulator, introducing a partition shift, or assuming an estimate on the entire thermal spectrum. The unwrapped measure still contains near-degenerate positive transitions out of excited states with weight \(e^{-(P-4s)\min(E_i,E_j)}\) and the matched source matrix. Neither their replacement by a vacuum law nor the missing low-d inverse moment was proved. This result holds also for the appropriate gapless controls where Ward applies, and does not imply a full spatial upper, neutral suppression, or a mass gap.

Independent internal review checked the exact wrap ratio, Ward tail and ordering of all limits.

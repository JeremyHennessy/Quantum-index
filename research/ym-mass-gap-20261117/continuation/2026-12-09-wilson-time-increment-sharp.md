# Sharp original-period growth of the Wilson local time increment

December 9 UTC · Track A D1/C. This closes the idea of improving the cubic hard-edge bound merely by choosing a longer time lag and estimating it with a short-lag budget. It replaces the elementary quadratic-in-lag path estimate by an exact sharp spectral linear bound and gives a better local SU(2) one-step input. Neither result pays the physically normalized native stress.

Use the actual periodic Wilson notation of [the cubic return estimate](2026-12-09-wilson-magnetic-cubic-excursion.md). For each unordered energy pair \(i<j\), put \(r=\lambda_j/\lambda_i\in[0,1]\). Its contribution to \(\mathcal D_k\) is \(\lambda_i^N (1-r^k)(1-r^{N-k})|V_{ji}|^2/Z_N\). For all \(1\le k<N,\ r\in[0,1)\),
\[
 \frac{(1-r^k)(1-r^{N-k})}{(1-r)(1-r^{N-1})}
 \le \frac{k(N-k)}{N-1}.
\]
Indeed, write \(r=e^{-2t}\) and \(\log(\sinh(tx)/(tx))\) for \(x>0\). Its second derivative \(1/x^2-t^2/\sinh^2(tx)\) is nonnegative. At fixed sum \(N\), convexity bounds the sum of the logs at \(k,N-k\) by that at \(1,N-1\). The common exponential factors cancel. The \(r=0,1\) endpoints follow by limits, and \(r\uparrow1\) shows sharpness. Hence \(\mathcal D_k\le k(N-k)\mathcal D_1/(N-1)\) on the **same original** measure, without independence or conditional-centering claims.

Can the improved lag grow more slowly than the high-edge denominator? For fixed \(\theta=au>0\) define \(f(x)=x/(1-e^{-\theta x})\). Its log has second derivative \(-1/x^2+\theta^2/(4\sinh^2(\theta x/2))<0\). Therefore \(f(k)f(N-k)\) is minimized at \(k=1,N-1\), since its log is concave on that interval. The best cubic hard-tail certificate using **only** this \(\mathcal D_1\) bound is already the one-step certificate. More exactly, directly compare both directions' thermal weight to the one-step coefficient. With \(q=e^{-au}\),
\[
 Z_N^{-1}\sum_{|E_i-E_j|>u}\lambda_i^N |V_{ji}|^2
 \le \frac{1+q^N}{(1-q)(1-q^{N-1})}\mathcal D_1 .
\]
The ratio is increasing in \(q\); it is approached by concentrating at a single two-level transition just above \(u\). A genuine measured long-lag increment can contain more information, but trading lag algebra against a known one-step bound cannot. For \(a\to0\) at fixed \(L=Na,u>0\), the cost is \(\asymp a^{-1}\), not a mesh-independent improvement.

For an actual SU(2) spatial plaquette, let \(s(P)=1-\mathrm{ReTr}(P)/2\), equal to half the square of the unit-quaternion chord from identity. Parallel transport adjacent slices using the actual temporal-link fields. The scalar mark difference obeys \(|s(P)-s(Q)|^2\le(s(P)+s(Q))\|P-Q\|^2\). Telescope the four transported links and use Cauchy–Schwarz, giving \(\|P-Q\|^2\le8\sum_{\ell=1}^4 s(W_\ell)\) for the four genuine temporal plaquettes. No mean or conditional fluctuation is discarded. If \(M_s\) and \(M_t\) are the maximum one-plaquette **second action moments** in the two spatial and four temporal locations, respectively, the triangle inequality in original Gibbs \(L^2\) gives
\[
 \mathcal D_1\le32\sqrt{M_sM_t}.
\]
This is exact and volume-independent in terms of the original moments. It is **not** a claim that an isotropic continuum-uniform second moment was proved here, nor that a logarithmic weak-coupling thermal-scale budget pays the \(a^{-1}\) hard-edge cost, still less the actual normalization of the complete native stress.

The [diagnostic](verify-wilson-time-increment-sharp.mjs) checks finite-period inequalities and edge choices across a wide range of scales. The estimates are analytic; diagnostics are not independent peer review. These transfer estimates hold in appropriate massless and gapped controls and do not exclude hidden low bands or neutral modes. Change mechanism: pay a source-specific high-energy complement or find a cancellation in the actual complete stress rather than changing the lag on this thermal-bound route.

# A positive auxiliary count truncation preserves the actual calibrated Wilson measurement

**2026-11-30. Quantitative UV-first result at fixed physical period. This is a bounded-degree reduction, not a period-decay estimate.**

The [flat-reference occupancy estimate](2026-11-30-flat-reference-active-even-seam-coverage.md) does not transfer directly through its signed normalization. There is a different, positive expansion in which a sufficiently generous degree cutoff can instead be justified **under the physical Wilson measure**, including its calibrated observable. It does not retain the same pairing weights or automatically fix parity.

## Exact positive counts

For every fresh plaquette with normalized real trace \(h_f\in[-1,1]\) and nonnegative coefficient \(\lambda_f\), use
\[
 e^{\lambda_f h_f}=e^{-\lambda_f}
        \sum_{m_f\ge0}\frac{\lambda_f^{m_f}(1+h_f)^{m_f}}{m_f!}.
\]
Keeping all link fields, these coefficients define a positive joint measure, whose field marginal is exactly the original Wilson law. Given the fields, the auxiliary \(m_f\) are independent Poisson with means \(\lambda_f(1+h_f)\le2\beta\) if all \(\lambda_f\le\beta\). This is a genuine probability bound relative to the original partition, not the positive flat reference for the signed loop formula. In particular no estimate of \(\mathbb E_{\rm flat}\Phi\) enters.

At common fresh coefficient \(\lambda>0\) and with \(M=\sum_f m_f\), the actual fresh-seam derivative can also be expressed as \(\operatorname{Cov}(Y,M)/\lambda\). The mean conditionally on the fields is \(\lambda(|A|+\sum_{f\in A}h_f)\), with A the set of fresh faces. Auxiliary conditional Poisson noise is orthogonal to Y. This formula measures the same response and supplies no independent mixing bound.

## Truncate with a uniform likelihood error

Let \(G=\{m_f\le K\beta\ {\rm for\ all\ fresh}\ f\}\), reading an integer floor. With \(K>2\), the conditional Poisson Chernoff bound and a union bound give
\[
 \sup_{\rm fields}\mathbb P(G^c\mid{\rm fields})
 \le |A|e^{-\beta J(K)},\qquad J(K)=K\log(K/2)-K+2 .
\]
Indeed \(m_f>K\beta\) is an upper tail to which the tilt \(\log(K/2)\) applies, regardless of the exact mean below \(2\beta\). The event truncates each face factor to a nonnegative polynomial in \(h_f\) of degree at most \(\lfloor K\beta\rfloor\). This holds at any point along the fresh coefficient path or with other nonnegative coefficients present, provided their conditional degree is not being counted here. For the embedded-cube geometry \(|A|=24(P/a)^3\). At fixed starting physical P, the [pinned slope](2026-11-30-even-link-area-haar-refresh.md) gives
\[
 \delta:=\sup\mathbb P(G^c\mid{\rm fields})
 \le a^{B J(K)-3+o(1)},\qquad B=11/(3\pi^2).
\]
The geometry prefactor is fixed in that first mesh limit. This is not a uniform claim for unbounded P simultaneous with a→0.

## It pays the pre-existing separated denominator at a calibrated endpoint

For the actual ordinary Wilson endpoint with positive fixed separated trace calibration, write \(X_0\) and \(X_S\) for the raw spatially differenced trace products. At fixed physical S and P they are uniformly bounded: the same finite local polynomial is evaluated on compact groups, and the mesh weights have uniformly bounded total variation for the fixed smooth packets. The [scalar-plane formula](2026-11-30-pinned-scalar-terminal-projective-test.md) gives the physical calibration \(k_{N,p}^2\,\mathbb E X_0\), with \(k_{N,p}=c\,a_N^{-4}\tau_N^{-2}/\alpha_{N,p}\). It gives \(|\alpha_{N,p}|\ge C_{r,N}^{-1}\), \(C_{r,N}=\prod_{j=r+1}^N \mathrm{columns}(j)\). The actual [calendar log cost and threshold](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/History.lean#L79-L119) imply \(C_{r,N}=a_N^{-o(1)}\): divide the bound on each \(\log\mathrm{columns}\) by its increment \(\log L\), use \(J\to\infty\), and discard a fixed head of the weighted sum. Likewise \(\tau_N^{-2}\le\widehat\beta_N=a_N^{-o(1)}\). Thus \(|k_{N,p}|\le a_N^{-4-o(1)}\) up to constants. A positive fixed separated limiting physical calibration implies \(\mathbb E X_0\ge a_N^{8+o(1)}\) on suitable ordered tails, in the sense of a lower power bound with any positive slack. There is no use of a coincident norm.

Put \(R=\mathbb E X_S/\mathbb E X_0\), \(Y=X_S-RX_0\). At this fixed positive baseline, R is bounded (it is the ratio of two physically qualified fixed separated expectations). The ratio after positive truncation to G is
\[
 R_G-R
 =\frac{-\mathbb E[Y\,1_{G^c}]}{\mathbb E[X_0\,1_G]},
 \qquad
 |R_G-R|\le\frac{\delta\,\mathbb E|Y|}
                     {\mathbb E X_0-\delta\,\mathbb E|X_0|}.
\]
The first equality uses that conditioning on G cancels from both parts of the ratio. Since the likelihood error is uniform in the field, it multiplies the **actual** expectations directly. For example \(K=24\) gives \(B J(K)-3\approx10.982842\) and \(R_G-R=O(a^{2.982842-o(1)})\) at these fixed endpoints. Values \(K=10,16,20,24,32\) give cutoff exponents approximately 0.00715, 4.15941, 7.42152, 10.98284, 18.81618 before the calibration cost. This does not presume a positive calibration on heterogeneous interpolants.

This retains only degree \(O(\beta)\) per fresh face under an explicitly controlled approximation to the correct normalized measurement. Each nearby ordinary link sees a bounded number of fresh faces, so its polynomial degree from them remains \(O(\beta)\); nonetheless these shifted factors contain **both even and odd powers**. They cannot be fed into the even-link Haar mixture without a separate parity or decomposition argument, and do not establish a useful long-chain geometry. The open step is physical control of the resulting finite-degree interacting network, not a tail estimate in a signed reference. No bound on the growing-period response or the mass gap follows here.

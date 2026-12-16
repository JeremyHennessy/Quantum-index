# Bridge retention without a worst-endpoint transition bound

December 16 UTC · Track A C/D1 · original compact Wilson transfer at finite regulator and a reversible auxiliary cut bridge. Base d3b45f4ec36928ee7ef1ef37d8903de8cb61379e.

**Result.** The previous long-bridge recovery can be certified without the infimum or supremum of the transition density anywhere in the system. The replacement uses the exact marked operator and the stationary probability of a low-likelihood endpoint pair, paid with the fourth moment of the retained source. This is a new estimate on the original double-cut residual, not an actual physical-scale estimate of the contrast.

## 1. Exact finite-regulator bound

Use the same \(R,q,Q,\pi,w,K_k\) as in [long-bridge recovery](2026-12-16-wilson-long-bridge-conditional-loss.md), with no change of period, normalization, sign, or native source. In this note \(w_2=E_w R^2\) and \(w_4=E_w R^4\). Fix \(0<\gamma<1\), and let \(\mathcal B=\{(x,y):q_k(x,y)<\gamma\}\), \(b_k=\int_{\mathcal B}q_k\,d(\pi\otimes\pi)\). The original conditional mean is \(K_k/q_k\) on the support of the endpoint law; a zero-density pair has no contribution. The following bound does not require any lower bound on \(q_k\):
\[
 \left\|E[S_k\mid X_0,X_k]\right\|_2^2
 \le \frac{\|K_k\|_{\rm HS}^2}{\gamma}
       +4k\sqrt{w_4 b_k},
 \qquad S_k=\sum_{i=0}^{k-1} R(X_i,X_{i+1}).
 \tag{1}
\]
On \(\mathcal B^c\) divide by \(\gamma\) in the exact integral \(\int|K_k|^2/q_k\). On \(\mathcal B\), conditional Jensen bounds the retained contribution by \(E[S_k^2\mathbf1_{\mathcal B}]\). Cauchy–Schwarz costs \(\sqrt{b_k}\|S_k\|_4^2\).

For completeness, \(E S_k^4\le16 k^2 w_4\) follows directly from the martingale property. The term \(E[S_{k-1}^3R(X_{k-1},X_k)]\) is zero. If \(a=E S_{k-1}^4\), the remaining increment is at most \(6\sqrt{a w_4}+4a^{1/4}w_4^{3/4}+w_4\) by Hölder. Insert \(a\le16(k-1)^2w_4\), giving \([24(k-1)+8\sqrt{k-1}+1]w_4\le16(2k-1)w_4\) for integer \(k\ge1\), which closes the induction. This is a short fourth-moment martingale estimate in the spirit of [Burkholder](https://www.jstor.org/stable/2959344); no independence or conditional fourth-moment uniformity is assumed. For the literal finite-regulator Wilson law the compact strictly positive kernels make the predictor bounded; the gradient potential in the previous result is bounded at a fixed lattice because \(f=b+Qf\) and \(Q:L^2(\pi)\to L^\infty(\pi)\). This supplies finiteness of \(w_4\), not a regulator-uniform kurtosis bound. Formula (1) also applies when literal \(q\) has zeros if the marked operator and fourth moments exist.

Use \(b_k\le \gamma(1-\gamma)^{-2}\|Q^k-\Pi\|_{\rm HS}^2\), by \(q_k\le\gamma\) on \(\mathcal B\) and scalar Chebyshev under exactly \(\pi\otimes\pi\). In particular, for \(\gamma=1/2\) and \(w_2>0\),
\[
 \frac{\|E[S_k\mid X_0,X_k]\|_2^2}{k w_2}
 \le \frac{2\|K_k\|_{\rm HS}^2}{k w_2}
      +4\sqrt2\,\frac{\sqrt{w_4}}{w_2}\|Q^k-\Pi\|_{\rm HS}.
 \tag{2}
\]
The criterion is that the right-hand side be at most \(1/2\). Then the same paired-bridge variance yields \(E C_k^2/(2k)\le w_2\le E C_k^2/k\). The first term can use the exact marked matrix, or the explicit \(k^2\lambda^{2k-2}\|A\|_{\rm HS}^2\) bound from the previous result, with the actual source norm rather than the maximum of \(q\). The second term can instead use the measured \(b_k\) from (1). A rare endpoint cannot be dropped without its source-weighted payment.

## 2. Why the new estimate is still not a physical-scale closure

For independent identical two-state spectator chains with nonconstant eigenvalue \(0<\ell<1\), \(N\) spectator sites have \(\|Q^k-\Pi\|_{\rm HS}^2=(1+\ell^{2k})^N-1\) exactly by diagonalizing the tensor product. A fixed local marked component independent of these spectators has endpoint conditional mean **independent** of spectator endpoints, and its exact squared retained norm is unchanged after adding them, even though the global Hilbert–Schmidt budget grows. Indeed the marked numerator in the full product is the local numerator times the spectator endpoint transition density, and this factor cancels against the spectator denominator before integration. This falsifies using the global endpoint Hilbert–Schmidt term as an intrinsically local indicator, even with fixed ordinary auxiliary mixing gap. It also identifies why the next step must be a justified localization of the **ratio**, not an unweighted bound on its numerator or endpoint law separately.

The actual Wilson cuts are not independent products. Equation (1) preserves their correlated exterior and does not assert that either its marked term or its source-weighted low-density cost has a uniform bound at fixed physical scale. It does not exclude Maxwell, logarithmically improved gaplessness, coherent neutral transmission, hidden states or rare relative amplification. Auxiliary bridge steps are not physical energies or a new thermal period. The absolute contrast upper bound, inverse-\(5/2\) moment and common continuum gap remain open.

[Separate checks](verify-wilson-bridge-retention-without-minorization-2026-12-16.mjs): 3060 finite cases for fourth moments, sparse zero-density endpoints, split retained weight and product spectator scaling. Real-valued fixture comparisons use tolerance; the estimate is analytic. No external referee.

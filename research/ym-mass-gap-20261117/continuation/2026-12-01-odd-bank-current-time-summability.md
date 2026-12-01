# Time summability for the actual odd bank-frame current

The [neutral-source derivative](2026-12-01-neutral-bank-vertical-time-divergence.md) is a time difference with coefficient \(J_j(\alpha)\). For a fixed real frame profile \(\alpha\) and a fixed neutral source f at each translated time, that coefficient is a real antisymmetric function of the neighboring stationary banks:
\[
J(g,h)=\tfrac12\,dM_f(g+h)[D_\alpha(h-g)],\qquad J(h,g)=-J(g,h).
\]
This gives a time estimate for the current itself in the **actual** augmented law. The original stress/action mark is instead symmetric and this estimate does not apply to its covariance.

Write \(\mu\) for a bank marginal and \(L=KK^*\) for its positive reversible Markov operator from the [alternating transfer](2026-12-01-two-bank-neutral-source-transfer.md). Let \(J_j=J(G_{j-1},G_j)\), \(b(g)=\mathbb E[J(g,G_1)\mid G_0=g]\), and \(\sigma^2=\mathbb E J_0^2\). The stationary pair is reversible, so \(J_j\) is centered. Conditioning on the right endpoint of the first edge and left endpoint of the second gives exactly
\[
\operatorname{Cov}(J_0,J_n)=-\langle b,L^{n-1}b\rangle_\mu,\qquad n\ge1.
\]
The minus sign is the incoming conditional mean \(-b\); the result includes adjacent edges (n=1). In particular every nonzero-time autocovariance is nonpositive because \(L\) is positive. This is a statement about a fixed current with itself, not about arbitrary different source marks.

For arbitrary real \(v\in L^2(\mu)\),
\[
\langle b,v\rangle
  =\tfrac12\,\mathbb E J(G_0,G_1)(v(G_0)-v(G_1)),\qquad
|\langle b,v\rangle|^2\le\tfrac{\sigma^2}{2}\langle v,(I-L)v\rangle .
\]
This is the reversible Dirichlet duality behind the [Kipnis–Varadhan method](https://www.numdam.org/item/AST_1985__132__65_0/), here with an exact bound from the oriented edge. If \(\nu_b\) is the spectral measure of b for L, test with \(v=(I-L+\epsilon I)^{-1}b\) and take \(\epsilon\downarrow0\). This gives no mass of b at \(\lambda=1\), and \(\int(1-\lambda)^{-1}d\nu_b(\lambda)\le\sigma^2/2\). No lower bound on \(I-L\) is needed. Hence
\[
\sum_{n\ge1}|\operatorname{Cov}(J_0,J_n)|\le\sigma^2/2,\qquad
|\operatorname{Cov}(J_0,J_n)|\le \sigma^2/(2n).
\]
The pointwise bound uses \(\sup_{\lambda\in[0,1]}(1-\lambda)\lambda^{n-1}\le1/n\); dominated convergence in the weighted spectral measure also gives \(o(1/n)\) for each fixed regulator, not a uniform little-o. A further consequence is \(\operatorname{Var}(\sum_{j=1}^N J_j)\le N\sigma^2\); possible cancellation in its asymptotic variance should not be confused with pointwise suppression of a physical scalar.

By [site orthogonality](2026-12-01-neutral-current-spatial-orthogonality.md), \(\sigma^2\le C\|f\|_4^2\|\alpha\|_{\ell^2}^2\), uniformly in volume and weak coupling for the stated source norms. For bounded norms, unrescaled \(J_j\) therefore has \(O(a/t)\) covariance at a fixed nonzero physical lag t and \(O(a)\) integrated absolute positive-time covariance. Its bank-endpoint observable has spectral mass \(\nu_b([e^{-aE},1])\le(1-e^{-aE})\sigma^2/2\le aE\sigma^2/2\) in any fixed low physical-energy window. These are quantitative suppression results for this auxiliary derivative current, with explicit normalization.

## Sharp distinction from a physical gap

A reversible two-state chain with a normalized centered eigenfunction v of eigenvalue \(\lambda=1-\varepsilon\) can use the normalized odd edge \(J(u,w)=(v(u)-v(w))/\sqrt{2\varepsilon}\). Then \(\sigma^2=1\) and \(b=\sqrt{\varepsilon/2}\,v\), so the inverse-Dirichlet bound is exactly saturated; \(\varepsilon\) can approach zero with the regulator. Moreover the symmetric edge mark \(H(u,w)=(v(u)+v(w))/2\) retains an order-one projection onto that same slow eigenfunction. Thus small odd-current spectral weight neither excludes an arbitrarily slow state nor bounds the source that is even under pair reversal. No physically renormalized stress norm, exponential decay, or Clay gap follows.

For algebra verification a three-state chain used \(L=U^2/12^2\), \(U=[[7,2,3],[2,5,5],[3,5,4]]\). For each k from 1 through 48, set the upper triangular odd entries to \(k-13,9-k^2,k+31\), with the lower entries their negatives. Exact BigInt sums over paths at all lags 1 through 4 matched the negative operator formula in all 192 cases; the denominators on both calculations are \(3(12^2)^{n+1}\).

**Next test:** the odd derivative coefficient is now controlled in its unrescaled norm. Pursue the **symmetric** physical mark directly, or isolate a source identity showing which part of that mark can be represented by such a current. Do not extrapolate odd summability to the even source by symmetry alone.

# When a long Wilson cut bridge must lose its retained source

December 16 UTC · Track A C/D1 · original positive compact Wilson transfer at a finite regulator. Base fa8e8ecdabe4fc6b84639175a44a56906cb84607. This is a controlled alternative to the falsified short-loop closure, not a bound on the physical mass gap.

**Result.** For the actual two-cut joint residual \(R\), a sufficiently long stationary auxiliary cut bridge cannot retain its martingale sum in its endpoints once a checkable density-and-mixing criterion holds. If that criterion is met, the true squared residual is bounded above by the variance of a two-bridge contrast divided by its length. The constants belong to the auxiliary cut kernel, not the Hamiltonian.

## 1. An exact retained-source estimate

Use the original [two-cut signed predictor](2026-12-16-wilson-two-cut-residual.md) and [paired bridge identity](2026-12-16-wilson-cut-short-cycle.md). Let \(\pi\) be a cut marginal, \(q(x,y)\) the density of the symmetric law \(w\) relative to \(\pi\otimes\pi\), and \(Q\) the resulting reversible Markov operator. On \(L^2(\pi)\), put \(\Pi=1\otimes1\), \(\lambda=\|Q-\Pi\|\), \(\delta=\inf q>0\), \(D=\sup q\). The actual centered antisymmetric residual has \(\int q(x,y)R(x,y)d\pi(y)=0\) for almost every \(x\), and the same at its other endpoint. The source-marked kernel \(A(x,y)=q(x,y)R(x,y)\) is Hilbert–Schmidt, skew-adjoint in the real structure, obeys \(A\Pi=\Pi A=0\), and
\[
 \|A\|_2^2=\int q^2|R|^2\,d\pi\,d\pi\le D\|R\|_{w}^{2}.
\]
For a stationary bridge of length \(k\), let \(K_k=\sum_{i=0}^{k-1}Q^i A Q^{k-1-i}\). Path integration with exactly one marked edge gives its conditional mean as \(K_k(x,y)/q_k(x,y)\), not \(K_k\) itself. This is a literal one-insertion matrix product (compare [Fitzsimmons–Pitman](https://www.sciencedirect.com/science/article/pii/S0304414998000817) for the general additive-functional mechanism). From \(Q=\delta\Pi+(1-\delta)S\), where \(S\) is Markov with invariant \(\pi\), \(q_k\ge1-(1-\delta)^k\). The annihilation identities allow every unmarked factor in \(K_k\) to be restricted to mean-zero functions; hence \(\|K_k\|_2\le k\lambda^{k-1}\|A\|_2\). Thus the normalized retained endpoint variance is bounded by
\[
 \left\|E[\textstyle\sum R\mid X_0,X_k]\right\|^2
 =\int \frac{|K_k|^2}{q_k}\,d\pi\,d\pi
 \le c_k\|R\|_w^2,\qquad
 c_k=\frac{D k^2\lambda^{2k-2}}{1-(1-\delta)^k}.
\]
If \(c_k\le k/2\), the exact paired-bridge identity yields
\[
 \frac{E C_k^2}{2k}\le \|R\|_w^2\le \frac{E C_k^2}{k}.
\]
A stronger source-specific criterion replaces \(D\) by the actual ratio \(\|A\|_2^2/\|R\|_w^2\) when \(R\ne0\). Cases \(R=0\) are trivial; \(Q=\Pi\) gives zero endpoint variance for \(k\ge2\). This criterion makes no assumption about short-bridge behavior; the previous strictly positive short-cycle counterexample still applies at its declared length.

## 2. A Wilson-specific positivity and refined mixing option

If \(K=T^m\) is the actual positive self-adjoint compact transfer power, its kernel square \(K(x,y)^2\) is positive semidefinite as an operator quadratic form (Schur/Gram product, or the tensor product feature map for a continuous positive kernel). Up to the positive marginal factors this is exactly \(q\), so \(Q\ge0\) in \(L^2(\pi)\). Write \(u(x)=\int K(x,y)^2\,dy\), \(Z=\int u(x)\,dx\); the literal density is \(q=ZK(x,y)^2/[u(x)u(y)]\). Finite spatial lattice, compact group and a strictly positive continuous Wilson transfer give a finite \(D\) and positive \(\delta\), with no change to the original transfer. The power and joint weight retain both literal cuts. Auxiliary bridge length \(k\) counts applications of \(Q\), **not** a change of the physical period, temperature or transfer.

If the leading nonconstant auxiliary eigenvalue \(\lambda>0\) is simple and the remaining nonconstant spectrum lies in \([0,\lambda_2]\), \(\lambda_2<\lambda\), then skew-adjointness in the real basis removes the \((\lambda,\lambda)\) block. In a real orthonormal eigenbasis each component of \(K_k\) is \(A_{ij}\) times \(\sum_{r=0}^{k-1}\lambda_i^r\lambda_j^{k-1-r}\). With at least one eigenvalue \(\le\lambda_2\), its absolute value is bounded by \(\lambda^{k-1}/(1-\lambda_2/\lambda)\). The same estimate holds with an actual degenerate top eigenspace if its two-sided marked block vanishes, without claiming that it does. Thus replace \(k^2\) in \(c_k\) by \(\min\{k^2,(1-\lambda_2/\lambda)^{-2}\}\) under the extra hypothesis. A degeneracy with a nonzero skew block instead incurs exactly \(k\lambda^{k-1}\) for that block. These are eigenvalues of the **auxiliary squared cut kernel only**.

## 3. What is and is not paid

At each finite regulator this is a viable two-sided long-bridge reconstruction of the doubly retained source, via an actual new **upper bound on endpoint retention**, not another shell equivalence. It does **not** upper-bound bridge fluctuations at the required physical scale. No bound is established on the needed bridge length as volume and refinement change, on the source-specific \(D\)-ratio there, or on the growth of the contrast \(E C_k^2/k\) at an admissible length. In particular global minorization can be very poor even in extensive gapped systems. Maxwell and logarithmically soft controls, coherent curvature, neutral exterior transmission and hidden scalar-invisible states are not excluded. One cannot use auxiliary mixing as a physical spectral threshold. Next test: whether a local, source-relative retention bound can replace global density constants on the actual normalized Wilson source; do not repeat fixed short-cycle probes.

[Independent finite fixture](verify-wilson-long-bridge-conditional-loss-2026-12-16.mjs): 2139 checks of path moments, exact matrix-power identities in dyadic test chains, Gibbs density bounds, simple-leading improvement and degenerate block behavior. Tests of normalized variances use numerical tolerance; the upper bounds above are analytic. No external referee, inverse-\(5/2\) estimate, or continuum claim.

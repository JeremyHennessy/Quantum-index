# Paper I scope check: an actual compact-simple Wilson action with no probability half-step

December 11, 2026 UTC · Track B (Paper I) · exact base 225ea0654f0311376b6d9435307fc45fc73f7005 · additive/internal; frozen manuscript unchanged.

**Result.** For a fixed faithful unitary embedding of the compact simple group \(SU(6)\) and a finite positive Wilson coupling, the genuine one-link Wilson kinetic convolution has positive Fourier blocks and a strictly positive position density, but its Hilbert-space positive square root does **not** preserve nonnegative functions. For all sufficiently large members of the explicit fundamental-plus-adjoint family below, there is in fact no probability measure on \(SU(6)\), central or not, whose convolution square is that one-link Wilson law. This rules out extending the SU(2) *positive probability half-bridge* to arbitrary faithful Wilson representations by transfer positivity alone. It does not refute a general-group upper bound proved by a different method, does not concern the standard fundamental-only \(SU(6)\) action, and does not affect the separate compact-group lower theorem.

## 1. A finite spectral certificate, not a numerical search result

Let \(Z_6=\{z_j:0\le j<6\}\) and \(\zeta=e^{\pi i/3}\). On this group consider
\[
       \nu(z_j)\propto \exp[(2\log 6)\cos(\pi j/3)].
\]
The six unnormalized masses are \((1296,216,6,1,6,216)\), with sum \(1741\). Exact Fourier eigenvalues are
\[
 (1,\ 1505/1741,\ 1075/1741,\ 875/1741,\ 1075/1741,\ 1505/1741).
\]
If any probability \(\tau\) had \(\tau*\tau=\nu\), all its Fourier values would be real: each squares to a strictly positive real. Inversion symmetry then identifies the values at \(j\) and \(6-j\). Thus there are three independent signs \(s_1,s_2,s_3\), multiplying the positive roots at modes \(1,2,3\); the mode zero is \(1\). Inversion at \(z_j\) gives the mass times \(6\sqrt{1741}\) as
\[
 \sqrt{1741}+2s_1\sqrt{1505}\cos(\pi j/3)
           +2s_2\sqrt{1075}\cos(2\pi j/3)
           +s_3\sqrt{875}(-1)^j.                                            \tag{1}
\]
Translating the candidate by \(z_3\) flips \(s_1,s_3\) and leaves its square unchanged. It suffices to set \(s_1=+1\). If \(s_2=+1\), take \(j=2\); even the larger answer \(s_3=+1\) has numerator
\(\sqrt{1741}-\sqrt{1505}-\sqrt{1075}+\sqrt{875}<-.25\), using the rational outward bounds \(41.73,38.79,32.78,29.59\) in the appropriate directions. If \(s_2=-1\), take \(j=3\); the same outward bounds make even the larger answer \(s_3=-1\) negative. Thus there is no probability convolution square root on \(Z_6\). In particular the principal Fourier square-root signed mass \(h_2\) at \(z_2\) is \(<-1/1100\), since \(\sqrt{1741}<42\). These are strict rational certificates.

## 2. Realize the certificate in a true Wilson family, not arbitrary multipliers

Let \(G=SU(6)\), \(V\) its fundamental representation and \(A\) its 35-dimensional complex adjoint representation. Set
\[
   \rho_M = V\oplus A^{\oplus M},\qquad
   \gamma=(\log 6)/3,\qquad \beta_M=\gamma(6+35M).
\]
For any finite positive integer \(M\), this is a faithful finite-dimensional Wilson representation and \(\beta_M>1\). Use the same action \(1-\operatorname{ReTr}\rho_M(U)/(6+35M)\) on spatial and temporal plaquettes. The normalized kinetic convolution law on one temporal increment is exactly
\[
 \mu_M(dU)\ \propto\
  \exp\!\left(\gamma\,\operatorname{ReTr}U+\gamma M (|\operatorname{Tr}U|^2-1)\right)dU,
                                                                            \tag{2}
\]
where \(dU\) is probability Haar. Indeed \(V\otimes\overline V=\boldsymbol 1\oplus A\). Equation (2) is the positive exponential of the real character of the chosen representation, not a fabricated kernel or an anisotropic surrogate. Its central Fourier blocks are positive scalars: expand both exponentials of the representation and its conjugate in absolutely convergent tensor-character series with nonnegative coefficients. Every irrep appears in some tensor word in \(V,\overline V\) by faithfulness and density of the algebra of their matrix coefficients, so the coefficient is strictly positive. Inversion symmetry also follows from the action.

The adjoint term has its unique maximal set at the six center points, because \(|\operatorname{Tr}U|=6\) requires equality in the triangle inequality for six unit eigenvalues. The measure with only this heavy adjoint exponential concentrates on those six points by compactness and the strict maximum outside their neighborhoods. Center symmetry makes the limiting masses uniform. Multiplying by the bounded positive fundamental tilt is continuous under weak limits. On \(z_j I\) it takes exactly the value \(\exp[(2\log6)\cos(\pi j/3)]\). Therefore \(\mu_M\) converges weakly to the law \(\nu\) in §1 placed on the actual center of \(SU(6)\). The limiting device selects a finite counterexample; no \(M\)-dependent representation is inferred to describe a prescribed continuum limit.

## 3. A concrete nonnegative class-function witness at finite coupling

Define \(t(U)=\operatorname{Tr}U/6\) and the fixed class function
\[
             F(U)=\left|\frac{1}{6}\sum_{k=0}^5\zeta^{-2k}t(U)^k\right|^2 .
\]
It is nonnegative and equals the indicator of \(z_2 I\) on the center. Each monomial \(t^k\overline t^\ell\), \(0\le k,\ell\le5\), is a normalized tensor character and decomposes as a convex combination of normalized irreducible characters. The sum of the absolute monomial coefficients in \(F\) is one. For each irrep \(\pi\), let \(\kappa_{\pi,M}\) be its scalar Fourier value in (2). The positive spectral root \(K_M^{1/2}\) multiplies that block by \(\sqrt{\kappa_{\pi,M}}\). By the weak limit it tends, on this **finite** list, to the positive root of the corresponding \(Z_6\) value at the center charge of \(\pi\). Thus \((K_M^{1/2}F)(1)\to h_2<-1/1100\); exact finite character support makes the output continuous. For large finite \(M\) it is negative on an open set of positive Haar measure, not only under a point evaluation in \(L^2\). This proves failure even on nonnegative class functions of one Wilson increment.

An explicit sufficient finite margin for that witness is available without harmonic truncation. Write \(\eta=10^{-20}\), \(v_\eta=\operatorname{Haar}\{U:|\operatorname{Tr}U|^2-1>35-\eta/2\}>0\), and require
\[
       M \ \ge\ \left\lceil \frac{2}{\gamma\eta}
                   \log(2592\cdot 10^8/v_\eta)\right\rceil .                 \tag{3}
\]
This bound is intentionally loose; \(v_\eta\) is a specified positive Haar cap, not an empirical fitted number. To check it, on the good set where the adjoint character is at least \(35-\eta\), write \(z=t/|t|\). The sum of squared distances of the six eigenvalues to \(z\) is \(12(1-|t|)\le\eta/3\); the determinant and product telescoping give \(|z^6-1|\le 6\sqrt{\eta/3}\). The nearest center phase then satisfies \(|z-z_j|\le(\pi/12)|z^6-1|\), proving \(\|U-z_j I\|<2\sqrt\eta\). The unweighted good sets about the six center points have equal mass by center symmetry. The density ratio of the fundamental tilt at \(U\) and at \(z_j I\) lies between \(e^{-\delta}\) and \(e^\delta\), with \(\delta=12\gamma\sqrt\eta<8\sqrt\eta\); after normalization the ratio of the resulting discrete good law to \(\nu\) is \(e^{\pm2\delta}\). For every irrep in one of the 36 tensor words the normalized character changes by at most \(20\sqrt\eta\), from ten tensor factors and the operator-norm estimate. The tilted bad probability is at most \(1296\,v_\eta^{-1}e^{-\gamma M\eta/2}\) by the heavy adjoint denominator lower bound and the bounded tilt. Hence each relevant block differs from its center limit by at most
\[
        20\sqrt\eta + (e^{2\delta}-1) + 2592 v_\eta^{-1}e^{-\gamma M\eta/2}
        < 2\cdot10^{-8}.
\]
Use \(|\sqrt a-\sqrt b|\le\sqrt{|a-b|}\) and the unit absolute coefficient budget of \(F\). The total error is less than \(\sqrt{2\cdot10^{-8}}<1/1100\). This quantitative certificate concerns the principal root only.

## 4. There is no other identical probability half-step either

First suppose a probability \(\sigma\) on \(SU(6)\) has \(\sigma*\sigma=\nu\), supported on the center. Push to \(PSU(6)\). The support of that probability's convolution square must be \(\{1\}\). The product of any two support points belongs to the support of their convolution, so fixing either point shows the support is a singleton \(x\), with \(x^2=1\). Thus \(\sigma\) is supported on a single central coset \(hZ_6\) and \(h^2=z_s I\) for some \(s\). Write \(\sigma=\delta_h*\tau\) with \(\tau\) on the center. Because the center commutes with \(h\), \(\tau*\tau\) must be the \(z_{-s}\) shift of \(\nu\). For odd \(s\), this shift has negative Fourier value at the real order-two character (mode 3), impossible for a square of a real number. For even \(s\), the shift is itself a square of a center translation; translating \(\tau\) back would produce a probability square root of \(\nu\), ruled out by (1). Thus there is no such \(\sigma\) even with a noncentral coset.

Probability measures on compact \(SU(6)\) are weakly sequentially compact, and group convolution is weakly continuous (continuous test functions on the product compact space are uniformly approximable by sums of separated functions). If infinitely many \(\mu_M\) at growing \(M\) admitted probability square roots, a subsequence of the roots would yield a forbidden root of \(\nu\). It follows that for all sufficiently large finite \(M\) the genuine law (2) has **no identical probability convolution factors**. This is not an exclusion of other nonsymmetric factorizations, nor a statement about every Gauss-projected multi-link transfer.

## 5. What actually survives independent reconstruction of Paper I

| Dependency | Internal referee decision on this test |
|---|---|
| **SU(2) position-positive kinetic root** | RETAIN for the fundamental Wilson law. The real part of the product of two central unit quaternions of real parts \(s,t\) has law \(st+\sqrt{(1-s^2)(1-t^2)}\,X\) where \(X\) is a symmetric spherical coordinate; therefore Kent's radial spherical convolution is exactly the SU(2) central one at \(S^3\). A central probability *fourth* root from Kent convolved with itself has real squared Fourier coefficients and is the **positive spectral square root**, not an arbitrary root with sign choices. [Kent, 1977](https://doi.org/10.1112/plms/s3-35.2.359); see the open precise reconstruction in [Baringhaus–Grübel, Remark 17](https://link.springer.com/article/10.1007/s00362-023-01393-5#Sec6). |
| **Real half-step bridge at the original period** | The existing SU(2) Hölder input uses positive densities in \(K(U^{-1}V)=\int p(W^{-1}U)p(W^{-1}V)dW\). The root moment follows by independent increments \(X,Y\) of law \(p\): if \(|X-1|>u\) and \(|Y-1|\le u/2\), then \(|XY-1|>u/2\). The root moment \(E(1-\operatorname{Re}X)=1-\sqrt{r_1}=O(\beta^{-1})\) secures the good \(Y\) probability beyond the thermal scale. This cannot use signed \(p\) for (2), and replacing \(p\) by \(|p|\) does not restore the genuine original transition denominator. Nothing here changes SU(2)'s coupled original-period estimate. |
| **General-group positive reflected lower bound** | RETAIN. With a seam average \(S\) commuting with \(K\), the two spectral roots join across the seam: \(K^{1/2} S K^{1/2}=SK\). The nonnegative-mark Jensen trial then uses only **full** positive Wilson factors. The operator/Schatten identity itself only needs spectral roots, not a nonnegative position kernel. No transfer to the true signed stress is inferred. |
| **General-group upper by the same probability root argument** | REJECT for arbitrary faithful Wilson representations. Even the genuine full kernel being strictly positive and having strictly positive Fourier blocks does not yield a probability root. A different argument, e.g. a whole-step source or native positive path comparison without that factorization, is required. Fundamental-only actions of other groups remain separate questions. |

**Priority check.** [Draper–Gupta, §3.1 equations (38)–(41) and §3.2 equations (43)–(46)](https://arxiv.org/html/2610.23681v1#S3.SS2) establish the ordinary transfer construction and exact irrep seams, not position positivity for a fractional kinetic step. [The online draft construction of a non-Markov square root](https://utensil.github.io/forest/fdip-00NB/) uses engineered coefficients for a positive SU(2) convolution on a one-loop class-function space; that demonstrates the abstract distinction but is not a Wilson exponential. Here the obstruction is placed inside an exact faithful **Wilson exponential on a compact simple group**, and even nonprincipal probability roots are excluded. No novelty or external referee claim is made; further priority review and the independent full-paper referee remain open. Decisive next: retain the valid Paper I scopes and investigate the primary actual stress source without replacing its finite-period law by an unverified half-bridge. No change to readiness B, the frozen manuscript, or the unsolved common mass threshold.

[Exact arithmetic verifier](verify-paper-i-wilson-square-root-obstruction.mjs) passed six Fourier blocks, eight radical sign certificates, six shifted-order-two checks and all 36 central interpolation checks. The finite-\(M\) construction and compactness argument are analytic.

# The actual planar Wilson vacuum responds to a common log-coupling change

December 5, 2026 UTC · Track A C/D1 · base 8dbd1187f486c3e371fe53da06da9a4cdb61972d. The [matched quadratic calculation](2026-12-05-wilson-planar-matched-quadratic-soft-source.md) subtracts the magnetic mark from the temporal mark. Varying the actual common bare coupling at fixed bare coordinates **adds** them instead. On that same growing compact SU(2) square we compute the full vacuum fidelity metric and resolve its soft mesoscopic bands. The exact common derivative supplies one energy-difference factor, but the state derivative does not become small in the first soft band. The opposed variation is a separate, suppressed direction in the two-coupling family.

## Fixed-Haar derivative, with the actual kinetic normalization

Keep b fixed when differentiating. Write A=M C M for the genuine physical transfer on the fixed Haar Hilbert space, Λ for its top eigenvalue, P=A/Λ, φ for the real unit positive vacuum and Π=|φ><φ|. The transfer is analytic locally at each β>0 (compact smooth bounded kernel); positivity improvement on the compact gauge quotient implies simple Λ. Use independent logarithmic derivatives of the spatial and temporal couplings evaluated at their common value β, with real rates s,t. The exact fixed-coordinate derivative is
\[
 \dot A_{s,t}=-s(FA+AF)/2-tD+t\,N_e\mathbb E_{\rm link,\beta}[\beta(1-W)]A,
\]
where F and D are the same original marks as in the preceding report, and \(N_e\) counts temporal faces in one step. Each normalized kinetic action contributes the last scalar term by differentiating its own Haar density. Differentiating the normalized real vacuum makes \(\dot\phi\perp\phi\). The eigenvalue derivative and the link normalization term both vanish off the vacuum, giving
\[
 \dot\phi_{s,t}=(I-P+\Pi)^{-1}u_{s,t},\qquad
 u_{s,t}=(I-\Pi)\dot A_{s,t}\phi/\Lambda.
\]
This is the derivative on the compact model, before any β-dependent dilation of coordinates, not a derivative of a limiting β-independent Gaussian kernel. The norm squared is the vacuum fidelity metric in this direction (equivalently \(1-|\langle\phi,\phi_\epsilon\rangle|^2=\epsilon^2\|\dot\phi\|^2+o(\epsilon^2)\)).

## Transfer comparison without differentiating an error

Apply the previously proved norm estimates on the unmarked operator and both individually marked kernels, on the common fixed-β embedding along \(b\to\infty,\ b\le(\log\beta)^{1/3}\). These give \(\|P-P_G\|+\|\Pi-\Pi_G\|+\|u_{s,t}-u^G_{s,t}\|=O(\beta^{-c})\) for some fixed c>0 and fixed rates. On the Gaussian and actual complements the one-step gap is bounded below by c'/b (the Gaussian spectral calculation and norm comparison); on the expanded zero subspace the inverse is the identity. Both reduced inverses have norm O(b). The resolvent identity therefore costs at most O(b²) times the small differences. The unmarked/marked comparison and the Gaussian oscillator amplitudes below give \(\|\dot\phi_{s,t}-\dot\phi^G_{s,t}\|=O(b^K\beta^{-c})\) for fixed K. No derivative of a chart error is taken. Global Gaussian norms are O(b); squaring costs at most another polynomial in b. The smooth \(g(b[-\log P])\) comparison by Fourier–Duhamel from the preceding report contributes O_g(b∥P−P_G∥) in operator norm. Thus all spectral and integrated tests below beat every required inverse power of b.

## What is actually left at low transfer energies

For a real face eigenmode use \(\kappa,\omega,r,v\) as in the marked-kernel proof. By the [Hermite diagonalization](https://dlmf.nist.gov/18.18.E28), the second-chaos physical excitation has step eigenvalue \(r^2\) and energy \(2\omega\). Its amplitudes in \((FA+AF)\phi/(2\Lambda)\) and \(D\phi/\Lambda\) are \(v(1+r^2)/(2\sqrt2)\) and \(vr/\sqrt2\). After division by \(1-r^2\) and use of \(v=(1-r)/(1+r)\), the vacuum derivative amplitude is exactly
\[
 -\frac{(s+t)+(s-t)v^2}{4\sqrt2}.
\]
All other centered amplitudes vanish in the Gaussian test. The three color amplitudes give the same norm as their jointly invariant scalar combination. As a separate check, in one real dimension the fixed-coordinate square root of the normal density of variance \(v/\beta\) has common derivative \((1-X^2)\phi/4\) with \(X\) standard normal. Its norm squared is 1/8. Thus the effect is present in a Gaussian control and cannot establish mass generation.

Set \(\alpha_{pq}=\pi^2(p^2+q^2)\), \(W_\psi(g)=\langle\psi,g(b[-\log P])\psi\rangle\) for \(g\in C_c^\infty(0,\infty)\), with the test zero at the kernel. By the same Dirichlet bounds only a uniformly finite set of indices contributes on g's support to the Gaussian marked vectors. For the original compact limit:
\[
 b^{-2}\|\dot\phi_{1,1}\|^2\to3/8,\qquad
 W_{\dot\phi_{1,1}}(g)\to\frac38\sum_{p,q\ge1}g(2\sqrt{\alpha_{pq}}).
\]
In particular a nonnegative test around the first level has a strictly positive limit. Independently, multiplying each common derivative amplitude back by \(1-r^2\) and dividing the *source* by b gives
\[
 b^4 W_{u_{1,1}/b}(g)\to\sum_{p,q\ge1}\frac{3\alpha_{pq}}2\,g(2\sqrt{\alpha_{pq}}),
\]
four times the leading spatial-mark weight on the same test. There is no extra soft frequency gain from differentiating the common coupling in this example. For the separate opposed direction \(s=-1,t=1\), the derivative amplitude is \(v^2/(2\sqrt2)\), so
\[
 b^4 W_{\dot\phi_{-1,1}}(g)\to\sum_{p,q\ge1}\frac{3\alpha_{pq}^2}{128}\,g(2\sqrt{\alpha_{pq}}).
\]
This last estimate quantifies the directional distinction after one inverse-transfer factor; it uses the same individually marked estimates, not an additional compact expansion.

## Interpretation and verification

The comparison rules out replacing a specially matched soft-mode subtraction by the exact common bare-coupling derivative on this family. It does **not** rule out a Wilson-specific cancellation in the full native stress source. The result is about a vacuum planar benchmark and mesoscopic lattice transfer energies, not the original thermal-period neutral-sector covariance, the physically normalized four-dimensional trace, or an upper bound on its inverse moment. The actual remaining question is what the interacting magnetic dynamics does to that trace at fixed physical separation. No further gains should be inferred from formal differentiation alone.

The fixed-Haar common derivative, reduced resolvent and compact overlap limits passed separate internal mathematical review. The opposed-response formula uses the same checked expression with different rates and is covered by the [reproducible numerical fixture](verify-planar-log-coupling-fidelity.mjs): 1,440 amplitude identities, four independent Gaussian quadratures and 450 mesh assertions. These checks are neither peer review nor a novelty claim.

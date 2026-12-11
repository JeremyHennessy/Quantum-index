# All moving cuts can retain a nonzero signal in an interacting compact Wilson control

December 11, 2026 UTC · Track A C/D1 · base a39b821b135fc6fcad3aad91b3ec0ed56c9246b8.

**Result.** In a strongly time-anisotropic but genuinely interacting compact SU(2) Wilson cylinder, a literal gauge-invariant signed plaquette source retains a strictly positive covariance across *every* compatible outward time collar. The total loss is \(O(\sqrt{N/\beta})\) at fixed physical period \(Na=B\), while the exact limiting exterior covariance is the variance under a nontrivially tilted angular law and the physical low-energy levels collapse. This upgrades the [earlier two-state collar falsification](2026-12-08-finite-period-collar-soft-neutral-obstruction.md) to an actual compact Wilson transfer with a nonvanishing magnetic contribution over the original period. It is not the isotropic four-dimensional problem or its stress trace.

## 1. Actual cylinder and sharp all-lag bound

Take one spatial elementary plaquette with open sides (four spatial links, four vertices), SU(2) temporal Wilson coupling \(\beta\), and original periodic time length \(N\). Keep the spatial Wilson plaquette on every slice, at positive coupling \(u=\gamma/N\) for fixed \(\gamma>0\). With \(B=Na\) fixed consider \(N\to\infty,\ N/\beta\to0\). There is no spatial refinement, and the temporal/spatial couplings are very different; \(Nu=\gamma\) is deliberately nonzero, not a magnetically trivial total perturbation.

The [actual positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349), projected by the four vertex Gauss averages, has spatial Hilbert space the class functions of the plaquette holonomy \(g\), with probability Haar. This reduction is elementary: a tree gauge leaves one group element up to conjugation. The orthonormal characters \(\chi_n(g)\) carry representation n on each of the four spatial links. Normalized temporal central convolution on one link has eigenvalue \(r_n=I_{n+1}(\beta)/I_1(\beta)\) (Weyl angular integral and the Bessel recurrence). Thus the reference kinetic operator \(K\) on this same class space has \(\lambda_n=r_n^4\), \(\lambda_0=1\), and decreasing positive \(\lambda_n\) by [Soni's inequality](https://doi.org/10.1002/sapm1965441406). Its trace powers are finite for every finite regulator. Use the genuine gauge-projected compact probabilistic time path, with its nonnegative temporal kernels. The interacting site transfer is \(T=e^{uW/2}K e^{uW/2}\), \(W\) multiplication by \(w(g)=\tfrac12\mathrm{ReTr}g\), not a finite-representation truncation. If \(\mu_0\) is the unmodified-period reference law, the true \(\mu_u\) has density proportional to \(e^{u\sum_{j=0}^{N-1}w_j}\) with respect to \(\mu_0\).

In the character basis \(W\chi_n=(\chi_{n-1}+\chi_{n+1})/2\), omitting \(\chi_{-1}\). Therefore, with \(Z_0=\sum_n\lambda_n^N\), for every integer lag \(0\le l\le N\),
\[
 E_0(w_l-w_0)^2
 =\frac{1}{2Z_0}\sum_{n\ge0}
 (\lambda_n^l-\lambda_{n+1}^l)(\lambda_n^{N-l}-\lambda_{n+1}^{N-l})
 \le \frac{1}{2Z_0}.
\]
For the inequality write the term as \(\lambda_n^N(1-q_n^l)(1-q_n^{N-l})\), \(q_n=\lambda_{n+1}/\lambda_n\in[0,1]\). Both positive factors cost at most \(1-q_n^N\) jointly. The series then telescopes to 1, even though there are arbitrarily many populated representations. It is an original-period statement, not small-time Gaussian path approximation or vacuum dominance.

The Wilson one-link density has \(E_\beta\theta^2\le C/\beta\) for its class angle: use \(1-\cos\theta\ge 2\theta^2/\pi^2\), and the matching lower normalization from \(\theta\le\beta^{-1/2}\). Since the normalized character is the average of the phases with weights \(-n,-n+2,\ldots,n\), \(0\le 1-r_n\le C(n+1)^2/\beta\). All \(n+1\le c\sqrt{\beta/N}\) therefore have \(\lambda_n^N\ge c'>0\) for large \(N\), giving \(Z_0\gtrsim \sqrt{\beta/N}\). No lower bound on unrelated higher-frequency modes is needed. The original magnetic density ratio is between \(e^{-2\gamma}\) and \(e^{2\gamma}\), so the same all-lag mean-square bound under \(\mu_u\) is at most \(e^{2\gamma}/(2Z_0)\).

## 2. The limiting interacting angular marginal, with an annealed rate

For a single slice the reference angle density is the trace mixture \(\sum_n\lambda_n^N/Z_0\) of \((2/\pi)\sin^2((n+1)\theta)\,d\theta\), not the original Haar angular density. Write \(U=N^{-1}\sum_t w_t\). Then \(E_0(U-w_0)^2\le 1/(2Z_0)\). For bounded Lipschitz \(f\), Taylor expansion of \(e^{\gamma U}\) at \(w_0\) gives an absolute second-order remainder at most \(C_\gamma\|f\|_\infty/Z_0\). The linear term has the same order, rather than only a square-root rate: for \(g(x)=f(x)e^{\gamma x}\) the original time pair \((X,Y)=(w_0,w_l)\) is exchangeable, so
\[
 E_0[g(X)(Y-X)]
   =\tfrac12 E_0[(g(X)-g(Y))(Y-X)],
\]
bounded by \(\mathrm{Lip}(g)/(4Z_0)\). Average over \(l\). Taking \(f=1\) in the normalization gives the corresponding approximation of normalized expectations by the **one-slice** reference law tilted by \(e^{\gamma w_0}\).

For the first two moments and the normalization the tilt has a quantitative angular limit. Under \((2/\pi)\sin^2((n+1)\theta)\,d\theta\), the moment of \(\cos^k\theta\) equals its flat-angle value once \(2(n+1)>k\), by Fourier orthogonality. The earlier coefficients sum to at most \(k/(2Z_0)\); the error for that moment is therefore at most \(k/Z_0\). Expanding the exponential tilt term by term, the resulting majorants are summable, and for \(f(x)=1,x,x^2\) the one-slice tilted expectations differ by \(O_\gamma(Z_0^{-1})\) from those for
\[
 d\mu_\gamma(\theta)=\frac{e^{\gamma\cos\theta}}{\pi I_0(\gamma)}\,d\theta,\qquad 0\le\theta\le\pi .
\]
Together with the preceding exchange correction this yields the same rate for the true interacting cylinder. In particular \(\operatorname{Var}_{\mu_u}(w_0)=\operatorname{Var}_{\mu_\gamma}(\cos\theta)+O_\gamma(Z_0^{-1})\), and the limiting variance is strictly positive (the angle law has a strictly positive density). The magnetic tilt is explicitly retained.

## 3. Every admitted exterior and the actual low physical energies

Write \(F_t=w_t-E_{\mu_u}w_t\). If \(H\) is any genuinely retained exterior containing one full observed plaquette \(w_s\), the best approximation property of conditional expectation gives
\[
 E|F_t-E[F_t\mid H]|^2\le E(w_t-w_s)^2\le e^{2\gamma}/(2Z_0).
\]
A single exterior slice suffices; moving an entire compatible slab boundary cannot improve this error bound into decay. For two separated bodies carrying \(F_t,F_{t'}\), their true covariance differs from \(\operatorname{Var}_{\mu_\gamma}(\cos\theta)\) by \(O_\gamma(Z_0^{-1})\) using the all-lag increment and stationary equal variances. Their covariance of exterior means has the same bound: the subtracted conditional covariance has magnitude at most the square root of the two conditional mean-square errors. When an actual separator makes the source interiors conditionally independent the exterior covariance is exactly the entire source covariance. Also the cumulative loss of the centered posterior norm across any nested sequence of such moving cuts is at most \(e^{2\gamma}/(2Z_0)\), since every cut is that close to the actual unconditional variance. These conclusions have actual compact gauge invariance and positive stationary density, and require no rare-event amplification or spectral sign replacement.

There is an independent physical spectral check for this anisotropic control. On the dense smooth class functions, \(1-\lambda_n\le C(n+1)^2/\beta\) gives \(\|(K-I)v\|\le C\beta^{-1}\|(1-\Delta)v\|\), with \(\Delta\) the class SU(2) Laplacian. In the telescoping difference of \(T^s\) from \(e^{suW}\), each error is \(e^{uW/2}(K-I)\) applied to \(e^{(j+1/2)u W}v\), \(0\le j<s\). For \(sa\) in a bounded interval those inputs have uniform smooth norm and the outer transfer powers have bounded norm. Hence the strong difference tends to zero by \(s/\beta\to0\), and contraction bounds plus density extend it to all vectors. In particular \(T^N\to e^{\gamma W}\) strongly, **not in trace norm**. The operator norm tends to \(e^\gamma\), and for each fixed index the corresponding ordered eigenvalue of \(T^N\) tends to \(e^\gamma\) by min–max on a finite-dimensional smooth space supported where \(w\) is within any given distance of one. Indeed the upper bound is \(e^\gamma\) and strong convergence is uniform on that finite space. Thus the original vacuum-relative energies of every fixed ordinal above the vacuum tend to zero after division by \(a=B/N\); the finite physical heat, normalized by the true vacuum scalar, tends strongly to multiplication by \(e^{-(\gamma/B)t(1-w)}\). Its continuous threshold approaches zero. This physical statement does not explain the trace marginal by an illegitimate interchange of strong convergence and a normalized trace; the variance proof above separately controls the populated bands.

## Decision and controls

This is a true one-plaquette compact interacting obstruction to deriving exterior decay from bounded normalized sources and a small loss across **all** complete moving cut configurations. It supplies the exact annealed limiting covariance and limit order; the older abstract periodic examples remain valuable for logarithmically soft tails and mass-squared tests. It does not reproduce the literal isotropic four-dimensional normalized stress, interacting fixed physical spatial volumes, the prescribed logarithmic coupling, or the inverse-5/2 goal. Next seek a Wilson-specific estimate that uses the spatial dynamics excluded here, instead of another generic boundary-refresh criterion. Maxwell, log-soft and hidden-state controls still apply. No manuscript or release gate changes.

[Fixture](verify-compact-interacting-wilson-all-collar-lock.mjs): 13,013 exact same-period telescoping comparisons, 1,188 exact angular character moments and 3,888 exchange-centering cases. These corroborate the algebra, not a simulation of isotropic continuum Yang–Mills or a separate referee.

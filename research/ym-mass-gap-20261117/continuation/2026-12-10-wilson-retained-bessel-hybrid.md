# Full-volume Wilson retained-action approximation without flattening the loop interaction

December 10 UTC · Track A B/C/D1 · base 99bd63e80dd7ce67c70b3a863eda89017750c89b.

**Result.** Keep the complete exact retained action from the [quarter-link elimination](2026-12-10-wilson-dense-anisotropy-score.md). Its compact \(SU(2)\) star factor has an exact signed Chebyshev expansion. Keeping the first \(O(\beta)\) Bessel factors and approximating only the tail gives an explicit local effective action with arbitrarily small **full-volume relative error**, including first and second action derivatives and rare retained configurations. At logarithmic coupling this needs \(O(\log(1/a))\) retained factors and polynomial degree \(O(\log(1/a))\), for arbitrarily many powers of mesh error over fixed physical volume. A purely polynomial log action needs quadratic-logarithmic degree for the same uniform comparison. Nor can a positive mixture of linear loop-energy weights reach even \(o(1/\beta)\) log accuracy in one thermal star. This supplies a controlled representation, not a long-distance covariance estimate.

## 1. Exact function of the actual retained loops

Use the original compact Wilson page, the full selection of the dense elimination theorem, and no conditional replacement. Given retained links \(B\), the selected star has \(R_e=|\sum_{i=1}^6 v_{ei}|\) and
\[
 z(\beta R_e)=\int_{S^3}e^{\beta R_e u_0}\,du
              =2I_1(\beta R_e)/(\beta R_e).
\]
This formula at zero is defined by continuity (Haar measure is normalized). Its argument depends only on the exact bounded local loop cost \(E_e=36-R_e^2=\sum_{i<j}|v_{ei}-v_{ej}|^2\). Keep the unhit action unchanged on pages with a geometric seam. Let \(j_k>0\) be the ordered positive zeros of \(J_1\). The standard [Bessel product, DLMF 10.21.15](https://dlmf.nist.gov/10.21.E15), on the imaginary axis gives
\[
 z(x)=\prod_{k\ge1}(1+x^2/j_k^2).
\]
There are constants \(c_1,C_1>0\) such that \(c_1 k\le j_k\le C_1 k\) by the fixed-order [zero asymptotics, DLMF 10.21.19](https://dlmf.nist.gov/10.21.E19) and the finitely many initial zeros.

Take fixed \(R_0\ge6\) (use \(R_0=7\) to include small affine changes of weights). Write \(y=R^2/R_0^2\), \(t=2y-1\), and
\[
 q_k=\exp[-2\operatorname{arsinh}(j_k/(\beta R_0))],\qquad Q_m=\sum_{k\ge1}q_k^m.
\]
Indeed if \(\alpha=j_k^2/(\beta^2R_0^2)\), then \(1+2\alpha=(q_k+q_k^{-1})/2\). For each factor,
\[
 \log\frac{1+y/\alpha}{1+1/\alpha}
   =2\sum_{m\ge1}\frac{(-1)^{m+1}q_k^m}{m}[T_m(t)-1].
\]
For \(t=\cos\theta\), write \(1+2q_k t+q_k^2=|1+q_k e^{i\theta}|^2\) and expand the ordinary logarithm; the subtraction normalizes at \(t=1\). Because \(q_k\le C\min\{1,\beta^2/k^2\}\), \(Q_1\le C\beta\) for \(\beta\ge1\), and \(q_1<1\). This justifies the uniform sums and derivatives on \([-1,1]\) at each finite \(\beta\). In particular the **actual** normalized log star factor \(L_\beta(t)=\log[z(\beta R)/z(\beta R_0)]\) has the displayed series with every \(q_k^m\) replaced by \(Q_m\). Its signs alternate; this is not a positive independent-loop probability representation.

## 2. Polynomial conditioning and a short hybrid action

The pure degree-\(M\) anchored partial sum has log error bounded by \(4\sum_{m>M}Q_m/m\), hence by \(C\beta^2 e^{-cM/\beta}/(M+1)\): use \(Q_m\le Q_1q_1^{m-1}\), \(1-q_1\gtrsim\beta^{-1}\). Conversely any degree-\(M\) polynomial \(P\) on the full interval has
\[
 \|P-L_\beta\|_\infty\ge Q_{M+1}/(M+1)\ge q_1^{M+1}/(M+1).
\]
The polynomial contributes zero Chebyshev coefficient of degree \(M+1\), and that coefficient of any continuous error has absolute value at most twice its supremum norm (integrate the cosine against the error). This proves, at \(\beta\asymp\log(1/a)\), the \(\Omega(\beta\log(1/a))\) degree obstruction when asking a pure polynomial for any fixed-power-in-\(a\) uniform error; merely approximating raw typical configurations imposes a different requirement.

Instead keep \(K=\lceil\beta\rceil\) exact local factors in the action:
\[
 S_{K,M}(t)=
 \sum_{k\le K}\log\frac{j_k^2+\beta^2 R^2}{j_k^2+\beta^2R_0^2}
 +2\sum_{m=1}^M \frac{(-1)^{m+1}(T_m(t)-1)}{m}
                       \sum_{k>K}q_k^m .
\]
Each kept factor is a strictly positive polynomial weight in \(R^2\); its log is not replaced by an affine approximation. The coefficient tail is a convergent one-dimensional sum (it can be evaluated to any precision; errors below refer to the exact series coefficients). Here \(q_{K+1}\le q_*<1\) uniformly, so for orders \(s=0,1,2\) of \(t\)-differentiation,
\[
 \max_s\| \partial_t^s(S_{K,M}-L_\beta)\|_\infty
       \le C\beta(M+1)^3 q_*^M.
\]
Use the uniform Markov bounds \(\|T_m^{(s)}\|_\infty\le m^{2s}\) and the geometric tail. The exact source of the gain is retaining the first near complex singularities, not increasing a configuration-dependent Taylor cutoff. The number of terms is \(O(\beta+\log[N/\epsilon]+\log(2+\beta))\) for \(N\) stars and desired full log error \(\epsilon\), with fixed power choices for \(\epsilon\) below. A finite truncation of the remaining root sum itself can also be bounded: for \(k>L\) sufficiently large relative to \(\beta\), \(q_k\le C\beta^2/k^2\), and the \(m\)-th tail is at most \((C\beta^2)^m L^{1-2m}/(2m-1)\) after an immaterial integer adjustment. The term count concerns the local action representation, not the arithmetic complexity of evaluating its coefficients. No claim of machine computation at arbitrary precision from a fixed root cutoff.

For affine local Wilson variations replace \(R^2\) by \(\left|\sum_i(1+u a_i+v b_i)v_i\right|^2\) with deterministic bounded real weights, reference \(\beta\) fixed. Choose a fixed parameter box for which this radius is \(\le R_0\). Its first and second derivatives are bounded polynomials on the compact product, including zero radius. The estimates therefore also compare local log derivatives in \(u,v\), with no division by the radius. The scalar normalization at \(R_0\) is fixed; the test does not alter the native calibration or use a log-coupling chain rule in place of the literal affine one.

## 3. Entire finite volume and physically weighted observables

Take the product of the hybrid weights, together with the original untouched seam factors, on the **same field variables**. Denote the exact restricted law by \(P\), the comparison by \(\widetilde P\). A deterministic star log error \(\eta\) gives \(D=N\eta\) on the entire unnormalized log density, including highly curved configurations; after normalization,
\[
 e^{-2D}\le d\widetilde P/dP\le e^{2D}.
\]
If the discarded-link law is needed, attach its **exact** conditional distribution to each retained configuration on both sides; the same likelihood ratio then holds on the full joint law. This is why the comparison does not contradict the earlier dictionary obstruction. Any common nonnegative integrable weight of positive expectation, including the squared projected native source, changes the bound to \(e^{\pm4D}\) after re-normalization. No total-variation estimate with uncontrolled relative rare weights is used.

For a signed integrable fixed mark \(F\), \(|\widetilde E F-E F|\le(e^{2D}-1)E|F|\). Differences of connected two-mark expectations are bounded by
\[
 (e^{2D}-1)\big[E|FG|+(1+e^{2D}) E|F| E|G|\big],
\]
using the actual normalized constants, not just a bound on the partition sum. With the literal fixed-page polynomial source envelope, choosing \(D\le a^L\) with \(L\) larger than the combined source powers pays the physical absolute error to any prescribed mesh power. This works before changing roles of two sources, with all exceptional configurations kept. In the same way the uniformly small first/second log derivative errors pay their finite-volume sums; if computing derivatives of marked expectations, the additional covariance with the original finite-volume score is polynomially bounded in \(N,\beta\) and a further finite power of \(a\) in \(D\) pays it. This statement holds for the frozen marks under the specified local affine perturbations, not for differentiating an unverified physical renormalization map. For \(N=O(a^{-4})\) and \(\beta\asymp\log(1/a)\) the promised orders follow. Repeated real-space elimination of the new interaction has not been proved, and neither approximant is asserted reflection positive as a separate theory.

## 4. A positive mixture genuinely misses the exact local action

For \(R_0=6\) use \(E=36-R^2\). The actual log star weight has
\[
 \partial_E^2\log z(\beta\sqrt{36-E})
    =-\sum_{k\ge1}\left[36-E+j_k^2/\beta^2\right]^{-2}<0.
\]
For \(0\le E\le2/\beta\) its negative is bounded below by \(c\beta\) for sufficiently large \(\beta\), using \(k\le\lfloor\beta\rfloor\) and \(j_k\le C_1k\). These radii are possible for actual retained stars (turn one of six staples slightly; that staple's middle link is private to it among the six). Thus the log value at \(E=1/\beta\) exceeds the mean of the endpoint logs by at least \(c'/\beta\). Every positive scale mixture \(\int e^{-\gamma E}\,d\lambda(\gamma)\) with finite positive values has a **convex** log by Hölder, also when \(\gamma\) is allowed to be real. Its uniform log error on just these three thermal points is at least \(c'/(2\beta)\). An overall normalizer does not change this obstruction. It does not exclude arbitrary positive formulations with auxiliary gauge interactions; it rejects representing this exact factor as a positive mixture of *linear* self-contained loop energy prices.

The [fixture](verify-wilson-retained-bessel-hybrid.mjs) checks 8,073 exact rational single-factor reparametrizations and 110 numeric assertions using independent angular \(J_1\) root estimates, positive-series \(I_1\) values/derivatives, a cosine-coefficient recovery and thermal midpoint tests. For example at \(\beta=31,\ R_0=7\), order 36 pure truncation erred by about 0.357 on the sampled interval while the hybrid value error was below \(4\times10^{-13}\); rounded derivative checks are reported by the script, not used as certified constants. No separate mathematical referee, proof of statistical precision for a Wilson simulation, physical infrared inequality, or qualified native mass-gap advancement follows.

**Next decisive investigation:** exploit the signed local interactions and original compact gauge constraints in this controlled retained action to price a source-specific **connected** covariance. Do not replace them by linear positive mixtures, presume a new global cluster expansion, or spend another cycle optimizing a uniform approximation already capable of paying physical source scales.

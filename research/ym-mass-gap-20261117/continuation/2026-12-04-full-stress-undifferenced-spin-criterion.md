# Exact spin criteria for the undifferenced physical inverse-seven stress test

December 4, 2026 UTC · Track A / C–D1 · extends the [physical contrast estimate](2026-12-04-full-stress-physical-contrast.md) at `6685f306b67a489c351186e5c96cfa13a2add4a4`. Consequences of the assessed positive conserved continuum stress decomposition, not a Wilson source identification.

For a finite sum of real symmetric stress contractions with real Schwartz spatial profiles, let \(C(\mathbf k)=\sum_\ell c_\ell\hat f_\ell(\mathbf k)\), and \(c=C(0)\). Choose a real Schwartz \(g\) of integral one. Subtract \(c\,g\). The remainder is compensated and has finite inverse-seven norm (expand in a fixed tensor basis and apply the physical contrast estimate). By the triangle inequality on bounded spectral cutoffs, the original source and \(c\,g\) have finite positive-delay inverse-seven norms simultaneously. This is not subtraction of two infinite responses and does not presume orthogonality.

On the massive shells write \(\mathbf k=\sqrt{s}\,\mathbf u\). With \(r=|\mathbf u|\), the spin-\(i\) positive kernel for \(c\,g\) is \(s^{-5/2}\) times
\[
 \int \frac{A_i(c,\mathbf u)\,|\hat g(\sqrt s\,\mathbf u)|^2 e^{-\tau\sqrt{s(1+r^2)}}}{2(1+r^2)^4}\,d^3u .
\]
Here \(A_0\) is the squared trace of the spatial rest-frame matrix divided by three; \(A_2\) is its squared traceless norm. The frame bound \(A_i\le C\|c\|^2(1+r^2)^2\) provides the integrable dominator \(C(1+r^2)^{-2}\) in three dimensions. Dominated convergence gives the coefficient \(K_i\) by setting the profile and delay factors to one. For a visible spin sector, \(K_i>0\) gives a two-sided comparison at small \(s\); for an invisible sector \(A_i\) vanishes identically. High invariant masses are paid by positive delay and the inherited tempered annulus bound.

## Exact coefficients for arbitrary contraction

Write \(\alpha=c_{00}\), \(v_i=c_{0i}\), \(c_{ij}=b\delta_{ij}+D_{ij}\) with \(\operatorname{tr}D=0\), and set \(A=\alpha+b\). Use Euclidean norms on \(v,D\). In direction \(n=\mathbf u/r\) use the longitudinal frame \((r,\sqrt{1+r^2}\,n)\) and pure transverse vectors. Let \(d=n^TDn\), \(v_n=v\cdot n\). The boosted spatial trace is \(3b+r^2(A+d)+2r\sqrt{1+r^2}\,v_n\).

In the spherical average, the scalar, vector and traceless contributions have zero mutual cross terms by parity and the second and fourth spherical moments. In particular \(\langle d^2\rangle=2\|D\|_F^2/15\), \(\langle \|Dn\|^2\rangle=\|D\|_F^2/3\), \(\langle v_n^2\rangle=\|v\|^2/3\). The averaged actual spin coefficients are
\[
\begin{aligned}
 \overline A_0&=(3b+r^2A)^2/3+(2r^4/45)\|D\|_F^2+
 (4r^2(1+r^2)/9)\|v\|^2,\\
 \overline A_2&=(2r^4/3)A^2+
 (1+2r^2/3+4r^4/45)\|D\|_F^2+
 (8r^2(1+r^2)/9+4r^2/3)\|v\|^2 .
\end{aligned}
\]
For the second formula, the scalar traceless part is \(r^2 A(nn^T-I/3)\). The vector part has longitudinal entry \(2r\sqrt{1+r^2}v_n\) before trace removal and mixed entries \(rv_\perp\). For the traceless spatial part use \(RDR\) with \(R^2=I+r^2nn^T\); its squared norm is \(\|D\|_F^2+2r^2\|Dn\|^2+r^4d^2\), from which \(r^4d^2/3\) is subtracted. The three radial moments against \(d^3u/[2(1+r^2)^4]\), of \(1,r^2,r^4\), are \((\pi^2/16)(1,1,5)\) by \(r=\tan\theta\). Thus
\[
\begin{aligned}
 16K_0/\pi^2&=3b^2+2bA+5A^2/3+2\|D\|_F^2/9+8\|v\|^2/3,\\
 16K_2/\pi^2&=10A^2/3+19\|D\|_F^2/9+20\|v\|^2/3 .
\end{aligned}
\]
\(K_0\) is positive definite; \(K_2\) vanishes exactly for Minkowski metric multiples (\(A=D=v=0\)). For \(T^{00}\), \(K_0=5\pi^2/48\), \(K_2=5\pi^2/24\). For the trace \(K_0=3\pi^2/16\), with \(\sigma=3\rho_0\), and \(K_2=0\). All constants precede any Fourier measure factors.

On a null shell the angular average of \(|c((1,n),(1,n))|^2\) is \(A^2+2\|D\|_F^2/15+4\|v\|^2/3\). For nonmetric \(c\) it is strictly positive. Since \(\hat g(0)=1\), this yields a divergent \(r^{-2}\,dr\) integral at zero whenever \(\rho_{\rm null}>0\). The null term vanishes for metric multiples. No assertion is made that a null coefficient is present.

## Exact criterion and consequence for the project

* \(c=0\): the compensated estimate already pays the norm.
* Nonzero metric \(c\): the norm is finite exactly when the scalar invariant inverse-five-halves moment is finite.
* Nonmetric \(c\): the norm is finite exactly when **both** positive massive invariant measures have finite inverse-five-halves moments **and** \(\rho_{\rm null}=0\).

In particular, a nonzero \(T^{00}\) coefficient cannot be made trace-only by adding a trace. A nonzero purely spatial coefficient also sees both massive channels and any null contribution. Any attempt to identify the normalized magnetic mark with an energy-density/trace combination must first establish that identification and its integrated coefficient; a scalar Ward argument alone is not enough for the generic nonmetric test. No result about a finite Wilson period, D1 closure, or mass gap.

The independent internal referee checked the shell scaling, frame and spherical-moment formulas, null classification and physical interpretation. [Fixture](verify-full-stress-undifferenced-spin-criterion.mjs) ran 52,164 exact coefficient and norm assertions. No external peer review or originality conclusion.

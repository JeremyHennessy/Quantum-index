# Wilson temporal score as a bounded kinetic defect, with a vacuum-weighted nonlinear debit
December 19 UTC · Track A C/D1 · exact compact SU(2) transfer, all spins and volumes

The [full-transfer log bound](2026-12-19-wilson-coupling-score-transfer-log.md) used the absolute transfer logarithm. The [vacuum edge split](2026-12-19-wilson-vacuum-relative-edge-debit.md) isolated the surviving vacuum-conditioned temporal source. A different comparison below replaces the temporal derivative by the bounded kinetic defect \(I-K\), with an explicit **quadratic plus inverse-coupling relative error, uniform in the number of spatial links and without cutting any spin**. In the exact vacuum response the leading term then becomes a nonlinear spatial multiplication observable at the original coupling. The error has a state-weighted bound in terms of that vacuum's spatial action and the exact top eigenvalue. Neither that error nor its leading scalar term is claimed physically small.

## 1. An all-product relative estimate, rather than an expansion on fixed carriers

Use exact one-link \(k_m(z)=I_m(z)/I_1(z)\), \(\ell_m=-\log k_m\), \(s_m=\partial_{\log z}\log k_m\), \(u_m=\partial_{\log z}\log I_m\), \(U_m=u_m+u_1\), \(d_m=m^2-1\). As before \(\dot u_m=z^2+m^2-u_m^2\ge0\) by the positive series, and \(d_m/U_m\le s_m\le d_m/(U_m-2)\) for \(m>1\), with \(0\le s_m\le2\ell_m\). This uses the [Bessel differential equation and positive series](https://dlmf.nist.gov/10.25), with Haar-normalized Wilson eigenvalues, not a heat-kernel replacement.

Suppose \(z\ge4\) and \(\ell_m(z)\le1\). Since \(u_m(t)\le\sqrt{t^2+m^2}\le t+m\) and \(u_1(t)\le t+1\), the lower barrier integrated just from \(z\) to \(2z\) gives
\[
 1\ge\ell_m(z)\ge\frac{d_m\log2}{4z+m+1},
 \qquad m^2\le20z .
\]
The latter follows from \(\log2>2/3\), \(3m/2\le m^2/2+9/8\), and \(z\ge1\). For all \(t\ge z\), \(u_1(t)\ge t-1\): \(b(t)=t-1\) is a Riccati subsolution beginning at 1, since \(\dot b=t\le t^2+1-b^2=2t\). Also \(u_m\ge u_1\); the square-root upper bounds and \(m^2\le20z\) then give \(2t-2\le U_m(t)\le2t+11\). Both barriers yield
\[
 |s_m(t)-d_m/(2t)|\le3d_m/t^2,\qquad
 |\ell_m(z)-d_m/(2z)|\le(3/2)d_m/z^2.
\]
The lower barrier integrated to infinity also gives \(\ell_m(z)\ge d_m/(5z)\). Combining proves \(|s_m(z)-\ell_m(z)|\le23\ell_m(z)/z\) whenever \(\ell_m(z)\le1\), and the same statement for \(1\le z<4\) follows from \(0\le s_m\le2\ell_m\); the trivial label is exact.

Now in a tensor label, with any number of spatial links, put \(q=\sum_\ell\ell_{m_\ell}\), \(s=\sum_\ell s_{m_\ell}\), \(L_K=I-K\). If \(q\le1\) the above one-link estimate sums without counting links, and
\[
 |e^{-q}s-(1-e^{-q})|\le23q/z+q^2/2 .
\]
Here \(1-(1+q)e^{-q}=\int_0^q t e^{-t}\,dt\), and \(1-e^{-q}\ge q/2\). If \(q>1\), both numbers inside the absolute value lie in \([0,1]\) since \(s\le2q\); use \(1\le3(1-e^{-q})^2\). Thus after taking any physical gauge-invariant restriction there is the **commuting exact spectral comparison**
\[
 \boxed{\quad -B\le \dot K-L_K\le B,\qquad
                 B=3L_K^2+(46/z)L_K .\quad}
\]
This does not assume that low *physical* energy implies low electric \(q\). The large-\(q\) part is included by a bounded, nonperturbative inequality, not discarded.

## 2. Leading term and a vacuum-weighted error at the true Wilson coupling

On the actual physical Gauss space put \(M=e^{-kW/2}\), \(T=MKM\), \(T\Omega=\lambda_0\Omega\), \(\|\Omega\|=1\). In \([T,\cdot]\) spectral coordinates, the exact transfer derivative and placement are those of the [native boundary identity](2026-12-19-wilson-boundary-clock-subtraction.md). Here \(\dot K\) uses the **negative** temporal deficit modulo a stationary scalar. Define
\[
 R=M\dot K M,\quad E=M(\dot K-L_K)M,\quad R=M^2-T+E .
\]
The two site-centered marks use the original magnetic \(T(kW)T\) and temporal \(\pm\{T,R\}/2\); using both signs includes the same-sign Euclidean scalar and the anisotropy source. Between distinct transfer energies \(T_{ab}=0\). Hence in a vacuum row of the exact normalized two-step mark, with \(x_b=-\log(\lambda_b/\lambda_0)>0\) and original \(1/\sqrt V\) spatial normalization, the full entry is
\[
 F_{0b}^{\pm}={1\over\sqrt V}\left[
 (kW)_{0b}\ \pm\frac{1+e^{x_b}}{2\lambda_0}
                \big((e^{-kW})_{0b}+E_{0b}\big)\right].
\]
In particular the leading exact vacuum reduction is to a **nonlinear** spatial function and the measured placement multiplier. It is not justified to Taylor-expand \(e^{-kW}\) at extensive physical volume or to equate the sign choice by a stationary subtraction. It includes the opposite signs with their in-band cross terms unchanged.

Write \(g=M\Omega\), \(b(x)=1-\lambda_0 e^{kW(x)}\). There is an exact vacuum relation \(L_K g=b g\) by the true top eigenrelation. It gives
\[
 \langle g,B g\rangle=3\|b g\|^2+(46/z)\langle g,b g\rangle .
\]
Here \(b\) need not be pointwise positive; the last scalar product is nonnegative by \(L_K\ge0\). For the physical transfer band \(0<x_b\le L\), let \(\Pi\) project onto its entire space. Factor \(\dot K-L_K=B^{1/2}B_* B^{1/2}\) with \(\|B_*\|\le1\) by the diagonal estimate. Since
\[
 MBM\le(3+46/z)M L_K M=(3+46/z)(M^2-T)
             \le(3+46/z)(I-T),
\]
one obtains the following row error for the squared **norm** of the original placed source's error:
\[
 \big\|\Pi F_{\rm err}^{\pm}\Omega\big\|^2
 \le \frac{(1+e^L)^2}{4V\lambda_0^2}
       (3+46/z)(1-\lambda_0e^{-L})
       \big[3\|b g\|^2+(46/z)\langle g,b g\rangle\big].
\]
The notation denotes the vector of error entries in that band; no unbounded global normalized insertion is needed. This pays all kinetic labels of the vacuum-weighted source via transfer forms and exact spatial expectations. It is not a bound on the dominant retained spatial function or on the mixed signed correlation between that function and the error. The full source comparison uses the triangle inequality in the actual spectral vector, or keeps that cross term explicitly.

## 3. An ordered Hamiltonian calibration on the *full* exact soft vacuum band

There is a concrete regime where the error provably vanishes without truncating electric or magnetic eigenstates. On a fixed finite spatial regulator put \(z=1/h\), \(k=h\kappa\) for fixed \(\kappa>0\), and select **all** true physical vacuum-relative transfer energies \(0<x_b/h\le B_0\), so \(L=hB_0\). Write \(W_{\max}=\|W\|_\infty\). The trial vector \(M^{-1}1/\|M^{-1}1\|\) in the actual physical space gives
\(\lambda_0\ge\|M^{-1}1\|^{-2}\ge e^{-kW_{\max}}\) because \(K1=1\). It follows that \(1-\lambda_0e^{-L}=O(h)\), \(\lambda_0^{-1}=1+O(h)\), and
\(\|b\|_\infty\le e^{kW_{\max}}-1=O(h)\). Also \(\langle g,bg\rangle=\langle\Omega,M^2\Omega\rangle-\lambda_0=O(h)\) by \(M^2\le I\). Thus the displayed error bound is \(O(h^3)\) in **squared** norm at this fixed regulator. The deterministic spatial multiplier obeys \(\|e^{-kW}-I+kW\|_\infty=O(h^2)\), and the spectral multiplier \((1+e^{x_b})/(2\lambda_0)\) differs from 1 by \(O(h)\) uniformly on the chosen band. The identity has zero entries to all the measured positive-frequency states. In vector norm on the exact \(h\)-dependent complete band this gives
\[
 \left\|h^{-1}F^+_{\rm band}\Omega\right\|=O(\sqrt h),\qquad
 \left\|h^{-1}F^-_{\rm band}\Omega-\Pi\,{2\kappa W\over\sqrt V}\Omega\right\|
   =O(\sqrt h).
\]
Recall \(R\) is the **negative** Euclidean temporal deficit, so \(F^+\) is the anisotropy direction and \(F^-\) the same-sign Euclidean scalar. These are estimates on the exact transfer's own projected state and vacuum, not convergence of its projectors to those of a continuum Hamiltonian. The constants may depend on \(W_{\max}\), \(\kappa\), \(B_0\) and \(V\). In contrast to the earlier smooth-vector clock expansion, no Sobolev cutoff or finite carrier support is needed for these projected error estimates; conversely they do not resolve the next \(h^2\) clock coefficient.

## 4. Research consequence and falsification boundary

This advances the interacting surviving vacuum-source comparison, because the volume-uniform replacement does not rely on perturbing individual high-spin modes or deleting them. Its explicit error can still be large: \(\lambda_0\) is the **absolute** top eigenvalue in the Wilson convention, the explicit \(b\) uses the total action, and a macroscopic vacuum may make the right side ineffective. Simply redefining \(\lambda_0=1\) changes the identity and is not legitimate. A spatially connected, source-weighted bound, or a controlled local substitute for the extensive absolute debit, is still needed at fixed physical separation. A gapped extensive system can also have small absolute \(\lambda_0\), and the [gapless Maxwell scalar control](2026-12-19-maxwell-signed-exterior-rest-gram.md) rejects a purely clock/normalization argument. This proof does not control the complete thermal common-energy problem, remove hidden states or coherent/exceptional contributions, establish the inverse-\(5/2\) moment, or turn it into a mass gap.

[Fixture](verify-wilson-kinetic-defect-vacuum-source-2026-12-19.mjs) independently checks positive-series values over low/high total kinetic budgets, including the cutoff boundary. The bounds above are analytic; the grid is not a substitute for the all-label proof.

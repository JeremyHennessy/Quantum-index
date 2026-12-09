# Centered logarithmic Wilson magnetic mark: quadratic detuning and a controlled nonlinear remainder

December 9 UTC · Track A D1/C. On one actual full compact Wilson page, a symmetric finite difference of a reference-polar magnetic logarithm has a gap-independent, second-order-in-amplitude remainder. After subtraction of the actual site multiplier, its linear part has a **quadratic** physical-frequency gain, with no common-energy ceiling or shortened period. The nonlinear remainder is paid in operator norm, not asserted to carry an energy difference. A fixed three-level negative control shows why detuning cannot generically be attached to that remainder.

## 1. A Wilson perturbation and the exact polar comparison

Let \(A\) be the positive injective true gauge-projected transfer on a finite compact Wilson slice, normalized by its reference top eigenvalue, with \(Z_N=\operatorname{Tr} A^N\) in the original period. Let \(V\) be a bounded real gauge-invariant spatial plaquette multiplier or a bounded weighted combination of such multipliers. Perturb these spatial action coefficients by \(sV\) on the same page, keeping every other Wilson coupling. The exact perturbed site transfer with the **unchanged** reference scalar is \(A_s=e^{sV/2}Ae^{sV/2}\). Put
\[
 Q_s=A^{1/2} e^{sV} A^{1/2}.
\]
This is unitarily equivalent to \(A_s\) via the polar factor of \(e^{sV/2}A^{1/2}\), which has trivial kernel and dense range. To preserve the reference source and frequency basis we work explicitly with \(Q_s\), **not** the site operator with the changing polar factor discarded. Shifts by perturbed vacuum-normalizing scalars would add only the identity. This uses the actual Wilson transfer [construction](https://bib-pubdb1.desy.de/record/396349). The following inequality is useful in a genuine local \(V\) norm; for a growing spatial sum its extensive norm must still be paid.

## 2. Uniform relative logarithm expansion at the accumulation point zero

Write \(D_s=e^{sV}-1\), \(X_t=A^{1/2}(A+t)^{-1/2}\), \(Y_t=A^{1/2}(A+t)^{-1}\), and \(J_t=X_t^2\). On the positive support, \(0\le J_t\le1\) and the spectral theorem gives \(\int_0^\infty Y_t^2\,dt=1\) in the strong operator sense. If \(\mathcal L(D)=\log[A^{1/2}(1+D)A^{1/2}]-\log A\), the exact [logarithmic resolvent formula](https://pure.royalholloway.ac.uk/ws/portalfiles/portal/23156976/QSD_v2.pdf#page=7) and Neumann series yield
\[
 \mathcal L(D)=\mathcal A(D)-\mathcal B(D,D)+R(D),\qquad
 \mathcal A(D)=\int Y_t D Y_t\,dt,\quad
 \mathcal B(D,E)=\int Y_t D J_t E Y_t\,dt .
\]
Each \(j\)-linear series term has operator norm at most the product of the factor norms: for the quadratic form between test vectors apply Cauchy–Schwarz to the two outer \(Y_t\) vectors and use \(\|J_t\|\le1\) between. For \(\|D\|<1\), \(\|R(D)\|\le\|D\|^3/(1-\|D\|)\). These operator bounds do not require a positive lower spectral endpoint of \(A\). The positive resolvent formula can first be used for both operators plus the same \(\varepsilon>0\), which gives the identical integrals over \(t\ge\varepsilon\); the weak forms have limits by the square-integral budget. This defines the bounded difference on the common log domain and its unique bounded extension. In particular the domains agree: strong convergence on the log domain of either side and the uniform difference bound give uniform squared norms of regularized logs of the other; spectral Fatou places the vector in that log domain. An overall common rescaling can keep both spectra below one while taking this argument, without changing the relative logarithm.

Put \(x=|s|\|V\|\le1/4\). The exponential gives \(\|D_s\|\le2x\), \(\|D_s-sV\|\le x^2\), \(\|D_s-sV-s^2V^2/2\|\le x^3\). The bilinear replacement \(\mathcal B(D_s,D_s)\to s^2\mathcal B(V,V)\) costs at most \(3x^3\) and the Neumann tail at most \(16x^3\). Thus the even quadratic term is the same on both sides, and
\[
 \left\|\frac{\log Q_s-\log Q_{-s}}{2s}-\mathcal A(V)\right\|
 \le 20s^2\|V\|^3,\quad s\ne0.
\]
This is a relative magnetic perturbation bound in the full interacting reference page; it is not a Taylor remainder whose constant diverges with the smallest retained eigenvalue.

## 3. The actual original-period positive-frequency estimate

In the actual \(A\) eigenbasis, \(E_i=-a^{-1}\log\lambda_i\) and \(\mathcal A(V)_{ij}=\phi(a(E_i-E_j)) V_{ij}\), where \(\phi(z)=z/(2\sinh(z/2))\) with \(\phi(0)=1\). This follows by integrating the scalar two-resolvent factor; it is even in frequency. For \(|z|\le a\Omega\), \(0\le1-\phi(z)\le z^2\cosh(a\Omega/2)/24\), by integrating the second-order bound on \(\cosh\). For the residual
\[
 F_s=(\log Q_s-\log Q_{-s})/(2s)-V
\]
and the positive forward thermal seminorm \(\|F\|_{\Omega,N}^2=Z_N^{-1}\sum_{0<E_j-E_i\le\Omega}\lambda_i^N |F_{ji}|^2\), the two preceding controls give
\[
 \|F_s\|_{\Omega,N}
 \le (a\Omega)^2\cosh(a\Omega/2)\,\|V\|/24+20s^2\|V\|^3 .
\]
In particular no smaller heat trace, hard common-energy cap, or inverse rare density occurs. This is a genuine band estimate for a specified reference-polar, centered magnetic contrast; it does not identify the complete physically normalized native stress with \(F_s\).

## 4. Sharp obstruction to an automatic detuning factor on the nonlinear part

In a finite comparator use \(A_0=\operatorname{diag}(1,1,q)\) with \(q=1/1024\), \(V_{13}=V_{23}=V_{31}=V_{32}=V_{33}=1\) and all other entries zero. In the symmetric low vector and high vector the coupling is \(g=\sqrt2\) and the high diagonal is one; the antisymmetric low vector decouples. The cubic coefficient of the symmetric low diagonal of \(\log Q_s\) is
\[
 2(1/6-I_1+I_2),\qquad I_j=\int_0^\infty (1+t)^{-2}(q/(q+t))^j\,dt.
\]
Indeed the three terms \(\mathcal A(V^3)/6\), \(-[\mathcal B(V,V^2)+\mathcal B(V^2,V)]/2\), and the third Neumann term on the two-leg intermediate high path give exactly these three terms. Splitting at \(\sqrt q\) bounds \(I_1\le2\sqrt q=1/16\), so the cubic coefficient for the \(12\) entry is at least \(5/48\). Give the second low eigenvalue a strictly positive splitting by changing it to \(e^{-a\delta}\). In the fixed coordinate eigenbasis the coefficient is continuous as \(\delta\downarrow0\); the \(12\) site and linear entries remain zero. Thus for a fixed sufficiently small nonzero \(s\), the nonlinear \(12\) residual is nonzero in arbitrarily small **positive** Bohr windows. This comparator is not asserted to be a spatially local Wilson source. It pins the additional requirement: the actual \(V\) and its repeated intermediary visits must exclude this high-intermediate return, or the complete stress reconstruction must supply another cancellation.

The [diagnostic](verify-wilson-centered-log-magnetic-detuning.mjs) checks 2,505 filter cases, 315 norm and centered-remainder checks using an independent two-by-two eigenvalue formula, and five high-intermediate coefficient diagnostics. Constants above follow analytically; numerical checks are not interval proofs. The missing native inverse-5/2 moment, covariance decay and physical gap remain open. Independent review pending.

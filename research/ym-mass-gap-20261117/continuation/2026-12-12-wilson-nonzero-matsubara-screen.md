# Finite-period screening of the nonzero Wilson Matsubara sectors

December 12, 2026 UTC · Track A C/D1 · exact base bf46f78820e2b36214edf79b72992f6cf2c90dc8 · research only.

**Result.** For the actual time-refined periodic SU(2) Wilson Gibbs state, the connected cross-covariance of two separated signed Hamiltonian cells, after subtracting its **imaginary-time average**, has a summable spatial envelope at each bounded original physical period in the stated spatial-refinement regime. The envelope is at the finite-temperature length \(B\bar c/(2\pi)\), where \(\bar c\) is the coarse rotor speed bound. This applies to the full sum of nonzero Euclidean time harmonics in **cell units**; it neither requires nor establishes a physical mass gap. The static component is not bounded. It is not the same as subtracting only exactly zero Bohr transitions.

## 1. Exact nonzero harmonic in the unchanged law

Use the qualified tori and bounded cell speed of the [physical outer-cone commutator theorem](2026-12-12-wilson-refined-outer-cone.md), including time-continuum-first, bounded \(\log b/L\), and \(\log b=o(1/\ell)\). Take fixed \(B>0\) (the estimates are uniform for B in a fixed compact positive interval), and any constant \(\bar c>0\) upper bounding \(3.642\,\ell\sqrt{\gamma/\kappa}\). Let F,G be genuine fixed supported signed Hamiltonian cells with centers separated by torus distance d and disjoint microscopic supports. Put \(C(t)=\operatorname{Tr}\rho_B[F(t),G]\) and
\[
 K(\tau)=\operatorname{Tr}\rho_B e^{\tau H}F e^{-\tau H}G-\langle F\rangle_B\langle G\rangle_B,
 \qquad M_n=\int_0^B e^{i\nu_n\tau}K(\tau)\,d\tau,\quad \nu_n=2\pi n/B .
\]
The expression for \(K\) is the normalized Euclidean trace defined by its weighted closure. With \(\omega=E_j-E_i\), \(\rho_i=e^{-BE_i}/Z\), the Lehmann pair has numerator \(W_{ij}=(\rho_i-\rho_j)F_{ij}G_{ji}\). For \(n\ne0\), exact time integration gives \(M_n=\sum_{ij}W_{ij}/(\omega-i\nu_n)\) and
\[
 M_n=i\,\mathrm{sgn}(n)\int_0^\infty e^{-|\nu_n|t} C(\mathrm{sgn}(n)t)\,dt .
 \tag{1}
\]
This is the usual [thermal response relation](https://doi.org/10.1143/JPSJ.12.570), with the sign and original period displayed. The sum of \((\rho_i+\rho_j)|F_{ij}G_{ji}|\) is finite by the two true Gibbs second moments; intermediate Euclidean weights \(\rho_i^{1-\tau/B}\rho_j^{\tau/B}\) are bounded by \(\rho_i+\rho_j\). These bounds justify the exchanges for an unbounded cell and continuity including the endpoints. The exact equal-time commutator is zero by disjoint raw supports and remains zero upon physical projection. Neither eigenstates nor high common energies are removed in (1).

## 2. Bound all harmonics, not just each fixed index

Let \(c_0>0\) be the decay constant of the outer estimate and set \(A=c_0\bar c/\ell\), \(T=(d-3\ell\log b/c_0)_+/\bar c\). The balanced norm controls \(C\) by pairing with \(\rho_B^{1/2}\), of Hilbert–Schmidt norm one. For \(t\ge0\) in either time direction this gives
\[
 |C(\pm t)|\le C_0\min(1,e^{-A(T-t)}).
\]
In addition, the [mixed cell-clock commutator theorem](2026-12-12-wilson-mixed-cell-derivatives.md) pays one exact real-time derivative in two-sided Gibbs \(S_4\) at cost \(C/\ell\). With the uncut product Hölder rule and \(C(0)=0\), this gives \(|C(\pm t)|\le C|t|/\ell\). It follows either by spectral integration on energy cores or by continuity of the weighted derivative under thermal real-time conjugation; it is not an operator-norm claim. Thus for \(\nu=|\nu_n|>0\),
\[
 |M_n|\le C\min\left\{
 \frac1{\ell\nu^2},\
 \frac{e^{-\nu T}}{\nu}+
 \begin{cases}
 \dfrac{e^{-\nu T}-e^{-AT}}{A-\nu},&\nu\ne A,\\ T e^{-AT},&\nu=A.
 \end{cases}\right\}.
 \tag{2}
\]
The second term is the actual integrated coarse-cone envelope, not a claim of spacelike exponential equilibrium covariance before Laplace transformation.

For a fixed nonzero physical separation, \(T\to d/\bar c>0\) (or use its uniformly positive lower bound if the centers vary). The Fourier series for \(K(\tau)-B^{-1}\int_0^B K\) is absolutely convergent at each regulator by the first term of (2). The equal endpoints match because \(F,G\) commute there. For \(\nu\le A/2\) the second term is at most \(2e^{-\nu T}/\nu\). Summing the two signs divided by B gives a universal multiple of \(-\log(1-e^{-2\pi T/B})\). For \(A/2<\nu<2A\), bound each by \((T+\nu^{-1}) e^{-AT/2}\); there are \(O(1+B A)\) such frequencies. For \(\nu\ge2A\), use \(3e^{-AT}/\nu\) through index \(N_*=\lceil e^{A T}/\ell\rceil\) and \(C/(\ell\nu^2)\) above it. The high sum after division by B is \(O((1+A T+|\log\ell|)e^{-AT})\) for B in a compact positive interval. These contributions disappear in the spatial-refinement limit. Consequently along the specified refinement at fixed physical distance \(d>0\),
\[
 \limsup_{\ell\to0}\ \sup_{\tau\in[0,B]}
 \left|K(\tau)-\frac1B\int_0^B K(s)\,ds\right|
 \le C\left[-\log(1-e^{-2\pi d/(B\bar c)})\right].
 \tag{3}
\]
No spatial distributional limit of the full covariance is assumed. For distances bounded away from zero the envelope is summable at large distances at fixed B. Equation (3) is about the cell correlation, without multiplying by possibly divergent physical stress renormalizations.

## 3. Static, zero Bohr, and vacuum are three different questions

The omitted zero **time harmonic** contains both the equals-energy plateau and the time averages \((\rho_i-\rho_j)F_{ij}G_{ji}/\omega\) of nonzero Bohr pairs. Thus (3) does not give a bound on the time average after just deleting exact degeneracies, and it does not swallow the [nonstatic rotor cusp](2026-12-11-wilson-rotor-nonstatic-cusp.md), whose subtraction is a different operation. A two-level purely offdiagonal mark already has no equal-energy matrix element but a nonzero τ-average. As an explicit neutral gapless control, continuum transverse Maxwell gives the magnetic spatial Fourier tensor proportional to \((p^2\delta_{ij}-p_ip_j)/(p^2+\nu_n^2)\); nonzero \(n\) yields derivatives of the Yukawa kernel while \(n=0\) has noncontact derivatives of \(1/(4\pi d)\). Thus finite-temperature screening of nonzero harmonics alone gives no mass generation. The length in (3) grows with B, and controlling the \(B\to\infty\) physical limit, the low positive stress spectral measure, the inverse-5/2 moment and a dense-family threshold still requires a different estimate. The isolated progress is the genuine finite-temperature nonzero time component of the original interacting signed cell law.

[Structural checks](verify-wilson-nonzero-matsubara-screen.mjs): 120 exact algebra-orientation cases, 140 convolution cases including resonance, and 140 band fixtures. They support the estimate's algebra and its sign conventions, not a numerical continuum mass gap.

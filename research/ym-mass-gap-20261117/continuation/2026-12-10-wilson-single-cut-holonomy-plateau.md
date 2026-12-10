# A complete Wilson collar cannot erase the unprojected thermal holonomy plateau

December 10, 2026 UTC · Track A C/D1 · base 5ba12b8dd3d56c1e4b015ca66e06c0b71fa603ec.

**Result.** In the original compact periodic two-dimensional SU(2) Wilson law, one *actual retained slice*, through its spatial holonomy, sees a centered ordinary plaquette action mark in its classical continuum scaling. The squared conditional mean has a strictly positive fixed-area continuum limit, with an explicit lower bound independent of how many outward collar rungs are traversed before the period wraps. Yet the same reflected source's **entire positive-frequency measure is exactly zero**, not just small. At large physical area the one-cut squared mean and the actual off-contact plateau have different Boltzmann exponents. Thus a collar estimate on the unprojected conditional mean cannot be required to vanish under refinement at fixed physical period, or identified with an estimate on the positive-frequency response. This is a nonperturbative comparison that separates two targets, not a bound in the four-dimensional theory.

## 1. Exact one-cut predictor without changing the Wilson measure

Take the homogeneous isotropic space-time torus, with L spatial links, N time steps, M=LN plaquettes, and weight exp(β cos θ) per plaquette. Work on the physical class-function Hilbert space of the circle holonomy U, with normalized Haar measure, highest weight n≥0, and characters χ_n. As shown in the [exact two-dimensional Wilson insertion](2026-12-03-compact-2d-plaquette-source-bohr-control.md), a plaquette factor acts diagonally, with vacuum-relative coefficients r_n=I_(n+1)(β)/I_1(β). The derivative of the original plaquette factor inserts cos θ at that one face. Compare the original Wilson torus character expansion in [Kiskis, Narayanan and Sigdel, §II, equations (19)–(21)](https://arxiv.org/pdf/1403.1770#page=7) and the independently established heat-kernel comparison of [Menotti and Onofri](https://doi.org/10.1016/0550-3213(81)90560-5). We do not substitute the heat-kernel action at finite mesh.

Define the original centered mark F=β²(cos θ_p−E cos θ_p), the relative sector score m_n=β² ∂_β log r_n, probabilities π_n=r_n^M/Σ_k r_k^M, and mean m̄=Σπ_n m_n. The prefactor β² is proportional to a⁻⁴ when β=κ/a², precisely the ordinary scaling of the quadratic action per area squared here. It is not the selected four-dimensional physical stress normalization. For a bounded class function G on any retained spatial cut strictly separated from the marked time step, the trace with one diagonal action insertion gives
\[
 E[F G(U)] = \int G(U)\sum_n\pi_n(m_n-\bar m)\chi_n(U)^2\,dU,\qquad
 E[G(U)] = \int G(U)\rho(U)\,dU,\qquad
 \rho=\sum_n\pi_n\chi_n^2 .
\]
In the marked trace the intervening factors are diagonal and need only cycle up to G; they contribute the original full power M. It follows, for *this* exact single retained slice,
\[
 H(U)=E[F\mid U]=\frac{\sum_n\pi_n(m_n-\bar m)\chi_n(U)^2}{\rho(U)},\qquad
 B_{\rm single}=E[H^2].
\]
The positive mixture in this expression is a one-cut diagonal identity, not an assumed positive signed two-source configuration measure. No positive-frequency projection was applied to the mark.

Clebsch–Gordan gives χ_n²=Σ_(k=0)^n χ_(2k), so E[χ_(2k)(U)]=π{n≥k}, and E[F χ_(2k)(U)]=Σ_(n≥k)π_n(m_n−m̄). In particular the fixed **center-even** test χ₂ has E[Fχ₂]=π₀ m̄, since m₀=0. Its second moment equals 1+π{n≥1}+π{n≥2}≤3, by χ₂²=1+χ₂+χ₄. Thus
\[
 {\rm Var}(E[F\mid\mathcal E])\ \ge B_{\rm single}\ \ge
 \frac{(\pi_0\bar m)^2}{3}\ \ge\frac{(\pi_0\pi_1m_1)^2}{3}
\]
whenever the retained exterior \(\mathcal E\) contains such a slice. The first step is nested conditional expectation; it needs neither two-cut independence nor independence of exterior means. Center parity does not suppress the witness. If evolving distinct source slabs are separated by complete cuts, conditional covariance between their individual local marks is zero by Wilson locality; the actual off-contact covariance of identical marks is the positive thermal plateau \({\rm Var}_\pi m\). This is distinct from the one-cut prediction norm.

## 2. Take the physical refinement limit with the whole Gibbs sum

Let La→ℓ>0, Na→P>0, β=κ/a², \(t= \ell P/\kappa\), and \(\lambda_n=n(n+2)\). By fixed-index large-argument Bessel expansion, \(\beta\log r_n\to-\lambda_n/2\) and \(m_n\to\lambda_n/2\). An all-mode domination is needed because neither the score nor the character is uniformly bounded in n. Here are elementary controls using [NIST DLMF recurrences](https://dlmf.nist.gov/10.29) and [fixed-order expansion](https://dlmf.nist.gov/10.40).

Set \(R_\nu=I_{\nu+1}/I_\nu\) for integers \(\nu\ge1\). Its equation is \(R_\nu'=1-(2\nu+1)R_\nu/\beta-R_\nu^2\). The small-β series starts with β/(2ν+2), so \(0<R_\nu<1\) and \(R_{\nu+1}<R_\nu\): at the first equality with 1 or with \(R_\nu\), the corresponding derivative has the strict wrong sign for a crossing. Also \(R_\nu'>0\): at any first zero of this derivative, \(R_\nu''=(2\nu+1)R_\nu/\beta^2>0\), inconsistent with reaching zero from above. Consequently \(r_n\le R_1^n\), and \(m_n=\beta^2\sum_{\nu=1}^n R_\nu'/R_\nu\ge0\).

To control the score, set \(u_\mu=\beta I_\mu'/I_\mu=\mu+\beta R_\mu\) and \(M_n=\beta(u_{n+1}-u_1)=m_n\). The Bessel equation implies
\[
 M_n'=\lambda_n-\frac{u_{n+1}+u_1-1}{\beta}M_n .
\]
For β≥1, \(u_{n+1}\ge u_1\) by the preceding positive derivative and \(u_1\ge1+\beta R_1(1)\). At β=1, \(0\le M_n\le n+1\le\lambda_n\) for n≥1. The scalar differential inequality then gives \(M_n\le C\lambda_n\) for all n, β≥1, with \(C=\max(1,[2R_1(1)]^{-1})\). No large-index Bessel expansion is required.

The geometric bound \(r_n^M\le (R_1^M)^n\) with \(R_1^M\to e^{-3t/2}<1\), the score bound, and \(|\chi_n|\le n+1\) dominate all needed series uniformly on U. The denominator \(\rho\ge\pi_0\) has a positive lower bound near any fixed \(t>0\). Dominated convergence therefore gives the full limit with probabilities \(p_n=e^{-t\lambda_n/2}/\sum_k e^{-t\lambda_k/2}\), scores \(m_n^\infty=\lambda_n/2\), and uniform convergence of the numerator and denominator. In particular
\[
 \liminf_{a\downarrow0}\inf_{\text{admitted collars}}
 {\rm Var}(E[F\mid\mathcal E])\ \ge\
 \tfrac34\,p_0^2p_1^2>0 .
\]
This follows from \(m_1^\infty=3/2\), not a low-mode assumption: all Gibbs modes remain in the exact law. For the antipodal reflection anchor with one plaquette each side and original collar before overlap, \(B_0={\rm Var}_\pi m\), bounded at fixed \(t\) by the same domination. A contraction with a fixed fractional gain independent of mesh per layer, iterated over Θ(a⁻¹) rungs, is therefore impossible in this model. The result does not exclude a physical-length rate \(1-ca\), nor does it apply to any collar without the declared complete retained slice.

## 3. Large area separates the two targets, and plateau subtraction really matters

In the already taken continuum limit, put \(x=e^{-3t/2}\). The uniform estimates on the characters and quadratic scores give
\[
 \rho=1+x\chi_2+O(e^{-3t}),\qquad
 \sum_n p_n(m_n^\infty-\bar m^\infty)\chi_n^2
    =\tfrac32 x\chi_2+O(e^{-3t}).
\]
Here n≥2 costs \(e^{-4t}\) or smaller and the normalization has an \(O(x^2)\) correction. Haar orthogonality gives \(E[H^2]=\tfrac94 e^{-3t}[1+O(e^{-3t/2})]\), whereas the full separated thermal plateau is \(\tfrac94 e^{-3t/2}[1+O(e^{-3t/2})]\). A one-cut norm is not a substitute for estimating the two cut means together; even the exponents differ. These are large-area asymptotics *after* the physical refinement limit, not a claim at fixed t that the retained contribution goes away.

Because the action insertion is exactly energy-diagonal on the full two-dimensional transfer space, the positive-frequency physical spectral weight is zero at every finite regulator and original period. A strictly positive vacuum gap is compatible with the obstruction. Unlike the transverse Maxwell control, this is a compact positive-gap example where the *only* surviving signal is a thermal plateau. It neither falsifies spatial decay in the native positive-frequency four-dimensional stress nor says anything about a common threshold, log-soft spectra, or hidden states there. The decisive next test is a Wilson source estimate applied to the original-period **noncommuting** magnetic transitions, with the actual diagonal part explicitly separated and its contribution to the chosen observable correctly handled. Euclidean collar width, including its exact information budget, cannot certify that separation.

## Verification

The derivation uses exact fusion and the original compact transfer, together with all-mode domination proved above. The [reproduction script](verify-wilson-single-cut-holonomy-plateau.mjs) checks 2,601 exact polynomial coefficients for χ_n²; compares positive Bessel series and independent Fourier integration for 63 (β,n) choices; and compares finite-Wilson and continuum prediction norms on 18 bounded cases by independent numerical Haar integration. For t=1, the continuum one-cut norm is about 0.0610043 and the connected plateau about 0.5558011. The numerical tests are diagnostics, not the all-mode theorem or an independent referee decision. No novelty claim.

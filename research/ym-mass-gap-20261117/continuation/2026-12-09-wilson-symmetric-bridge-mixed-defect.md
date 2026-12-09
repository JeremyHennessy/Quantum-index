# A true midpoint gives a quadratic symmetric endpoint gain, but an actual Wilson bridge has a mixed defect

December 9 UTC · Track A C/D1. The [odd bridge triangle](2026-12-09-wilson-bridge-triangle-detuning.md) gave a single detuning factor on the time-odd endpoint difference. This note treats the symmetric bridge itself. An endpoint-additive symmetric bridge admits a quadratic gain after subtraction of a specified **true original-transfer midpoint**. A mixed four-corner defect measures the unpaid bridge remainder in the original period. An explicit compact Wilson plaquette, first on its exact kinetic page and then at nonzero spatial coupling by continuity, proves that the mixed remainder cannot be dropped generically.

## 1. A quantitative mixed-endpoint reduction

Use the same original-period path kernels, \(A=T/\|T\|\), \(Z_N=\operatorname{Tr} A^N\), even block width \(\ell=2r\), and \(L=\ell a_t\). Work on a fixed finite nonaliasing spatial regulator in the positive physical support. The actual symmetric two-endpoint law is
\[
 d\nu(x,y)=Z_N^{-1}A^\ell(y,x)A^{N-\ell}(x,y)\,dx\,dy.
\]
For the real reflection-even bridge mean \(m(x,y)=\mathbb E[G\mid x,y]\), choose any full-support fixed reference law \(\pi\) of one configuration (such as reference gauge-Haar) and write
\[
 h(x)=\int m(x,z)\,\pi(dz),\quad \mu=\int h(w)\,\pi(dw),\quad f(x)=h(x)-\mu/2 .
\]
Then
\[
 m(x,y)=f(x)+f(y)+R(x,y),\quad
 R(x,y)=\int [m(x,y)-m(x,z)-m(w,y)+m(w,z)]\,\pi(dw)\pi(dz).
\]
Denote the bracket by \(D_m(x,y;w,z)\). Conditional Jensen gives
\(\|R\|_{L^2(\nu)}\le\|D_m\|_{L^2(\nu\otimes\pi^2)}\).
Only the outer pair is in the physical block law; reference sampling of the two comparison arguments assumes **no** factorization of physical slices. This is a measurable sufficient test for a small endpoint-mixed remainder, not a conclusion that the remainder is small.

The block operator of \(f(x)+f(y)\) is \(B_f=A^\ell M_f+M_f A^\ell\). Subtract the specified true midpoint insertion \(B_{\rm mid}=2A^rM_f A^r\). Both use all original Wilson halves. For the midpoint-conjugated arrays, with \(\omega=E_n-E_m>0\), one has exactly
\[
 b_f(n,m)-b_{\rm mid}(n,m)
     =2\left(\cosh(L\omega/2)-1\right)(M_f)_{nm}.                 \tag{1}
\]
There is no common-energy cutoff. At fixed \(L\) the defect is quadratic in detuning. In particular over \(0<\omega\le\Omega\), its squared weight with multiplier \(\omega^{-4}\) is bounded by
\[
 \frac{L^4}{16}\cosh^2(L\Omega/2)\,
 \frac{\operatorname{Tr}(A^N M_f^*M_f)}{Z_N}.
\]
Use \(2(\cosh u-1)\le u^2\cosh u\) and the original thermal norm. This result requires an actual bounded physical normalization of \(f\) to pass across pages. The subtraction leaves \(2M_f\) as an ordinary midpoint source and says nothing by itself about its low-frequency weight.

The earlier [even midpoint obstruction](2026-12-09-wilson-even-midpoint-detuning.md) concerns the actual symmetric-site insertion and \(M_sK^{1/2}VK^{1/2}M_s\), a **kinetic** midpoint. That operator is not \(T_s^{1/2} M_V T_s^{1/2}\) at nonzero \(s\), and the substitution cannot borrow the factor in (1). The previous ratio and inverse-weight countertest remain intact.

By the [original-period bridge bound](2026-12-09-wilson-bridge-triangle-detuning.md), for a bounded nonnegative \(w\) supported on \(0<\omega\le\Omega\) and \(N\ge2\ell+s\),
\[
 \mathcal W_w(b_G-2M_f)^{1/2}
 \le 2(\cosh(L\Omega/2)-1)\mathcal W_w(M_f)^{1/2}
   +e^{(\ell+s)a_t\Omega/2}\sqrt{\|w\|_\infty}\,\|D_m\|_{L^2(\nu\otimes\pi^2)}. \tag{2}
\]
Neither (2) nor time reflection supplies an inverse weight for the mixed defect. This source-side remainder must be paid using the native law.

## 2. Exact compact witness that forces a mixed bridge

Use the ordinary Wilson pure kinetic physical transfer on a finite spatial lattice with a simple square of four distinct edges. The temporal coupling \(b\) is positive. In the reference Haar physical space put \(\psi_n(x)=\chi_n(U_\square(x))\) (highest-weight \(n\) SU(2) character). These unit singlets are kinetic eigenvectors with \(\lambda_n=(I_{n+1}(b)/I_1(b))^4\), since four edges carry label \(n\) and gauge projection fixes the loop. The vacuum \(\psi_0=1\) has eigenvalue 1. The normalized Haar trace of the square furnishes the literal spatial multiplication source \(V=M_{\chi_1}\) (a factor \(1/2\) converts to the usual Wilson face trace). The midpoint insertion has array \(b_G=V\).

Compare any real symmetric endpoint-additive bridge \(f(x)+f(y)\) in the very same physical kernel. On three particular real matrix entries write \(a_{ij}=\langle\psi_i,M_f\psi_j\rangle\), \(c_{ij}=2\cosh\!\big(r\log(\lambda_i/\lambda_j)\big)\). The SU(2) identity \(\chi_1\chi_2=\chi_1+\chi_3\) gives \(a_{12}=a_{01}+a_{03}\) for arbitrary \(f\), even if \(f\) is not a function of the square alone. The source entries \(V_{01},V_{03},V_{12}\) are respectively \(1,0,1\). The residual entries \(\rho_{ij}=V_{ij}-c_{ij}a_{ij}\) therefore satisfy the exact certificate
\[
 \rho_{12}-\frac{c_{12}}{c_{01}}\rho_{01}
             -\frac{c_{12}}{c_{03}}\rho_{03}=1-\frac{c_{12}}{c_{01}}.             \tag{3}
\]
This binds the two consecutive spin edges to an independently visible vacuum-to-spin-three matrix element. In particular
\[
 \max(|\rho_{12}|,|\rho_{01}|,|\rho_{03}|)
 \ge \frac{c_{12}/c_{01}-1}{1+c_{12}/c_{01}+c_{12}/c_{03}}
 \quad\text{if } c_{12}>c_{01}.                                                \tag{4}
\]

This strict inequality holds, for example, for every \(0<b\le1\). The [positive Bessel series](https://dlmf.nist.gov/10.25.E2) bounds each \(I_j\) between \((b/2)^j/j!\) and that number times \(\exp(b^2/[4(j+1)])\). Consequently \(I_3 I_1/I_2^2\le(2/3)e^{b^2/8+b^2/16}<1\); also \(I_2/I_1\le(b/4)e^{b^2/12}<1\). Thus \(\lambda_2<\lambda_1^2<1\), \(E_2-E_1>E_1-E_0>0\), and \(c_{12}>c_{01}\) for \(r\ge1\). No spin list outside these verified characters is assumed. At the kinetic page (3) rules out every endpoint-additive bridge for this literal source. Applying the original-period bridge bound to the residual (R) alone, in a forward band containing these finite strictly positive differences, gives a positive fixed-regulator lower bound on \(\|D_m\|_{L^2(\nu\otimes\pi^2)}\) for the chosen \(\pi\) (constants can depend on \(b,r,N\) and the finite lattice).

Now introduce a true nonzero compact spatial Wilson coupling \(s>0\), with \(T_s=e^{sV_{\rm all}/2}Ke^{sV_{\rm all}/2}\). At fixed finite regulator the gauge-projected kernels for \(A_s^r\) and \(A_s^{2r}\) are continuous in configurations and \(s\), and the latter is strictly positive with a positive minimum for \(s\) near zero. This follows by compactness, strict positivity of the original Boltzmann densities, and continuity of the normalizing operator norm. Hence the true midpoint bridge for this fixed plaquette, the mixed defect as a continuous four-variable function, and its \(\nu_s\)-weighted norm are continuous at \(s=0\). The **nonzero** mixed defect persists for sufficiently small \(s>0\) at this fixed \(b,r,N\). This is an actual interacting anisotropic witness, not an assertion uniform in volume, or a claim for the continuum isotropic coupling.

## 3. Decision and limits

We now have an exact quadratic gain for the qualified **additive** time-even endpoint part and a test showing that a genuine even compact bridge can fail that condition. The surviving even component is not a generic endpoint term. Only a source-specific demonstration that the complete normalized native insertion has small mixed defect could use (2) to reduce its spectral problem. Nor does (1) extinguish the specified midpoint insertion \(2M_f\), provide the inverse-fifth frequency scale for the total source, or establish a physical threshold. Keep the previous coherent-field, rare-relative, gapless, and hidden-state controls. This is analytical fixed-regulator work, not independent review or a manuscript change.

[Checks](verify-wilson-symmetric-bridge-mixed-defect.mjs) cover the mixed endpoint identities and Jensen bound on positive finite kernel pages, exact-form cosh comparison against actual powers of the same kernel, the Bessel coefficient check, and the three-entry residual certificate. Floating point comparisons are not rigorous interval proofs; the inequalities above are analytical.

Fixture totals: 414720 mixed differences, 1620 Jensen checks, 25920 amplitude comparisons, 96 Bessel diagnostics, 3840 three-entry certificate checks.

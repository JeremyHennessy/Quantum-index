# Positive gauge-invariant loop-polynomial approximation of the original signed Wilson predictor

Track A C/D1. Original compact isotropic SU(2) Wilson law on the even torus at the [preceding exponential moment regime](2026-12-17-wilson-staple-exception-chessboard.md). Base e6ce49330cd01ea488e9f3e4e32c622c7fd130cc. This converts the remaining *ordinary* signed predictor into a genuinely finite local loop-polynomial problem at controlled integrated precision; it does not contract its common mode.

## 1. Exact predictor and the positive polynomial

For one free link and its true exterior put \(W=6\beta\), \(c=\sum_i\beta s_i\), \(\kappa=|c|\), \(v=\sum_i b_i s_i\), \(B=\sum_i b_i\), and \(\lambda=\max_i|b_i|/\beta\). The \(s_i\) are actual unit quaternion staples. The original mark is \(M_b=\sum_i b_i(1-s_i\cdot x)\). Introduce
\[
 z=1-\kappa^2/W^2,\quad R=(v\cdot c)/W,\quad
 F(z)=W\,m(W\sqrt{1-z})/(W\sqrt{1-z}),
\]
with the quotient defined at \(\kappa=0\) by Haar continuity and \(m=(\log Z_{\rm Haar})'\). Then \(\mathbb E(M_b\mid{\cal E})=B-RF(z)\). Neither \(B\) nor \(R\) is clipped or replaced by an unsigned trace. Both \(z\) and \(R\) are affine in the literal closed two-staple loop traces \(s_i\cdot s_j\); they are gauge invariant. Thus the following polynomial remains supported on the same exterior edges, even at high degree.

[DLMF 10.21.15](https://dlmf.nist.gov/10.21.E15) gives the product for \(J_1\) with positive zeros \(j_\ell\); applied at imaginary argument and differentiated it gives
\[
 F(z)=2W\sum_{\ell\ge1}\frac{1}{j_\ell^2+W^2(1-z)}
     =\sum_{k\ge0}\alpha_k z^k,\qquad
 \alpha_k=2W\sum_{\ell\ge1}\frac{1}{j_\ell^2+W^2}
                  \left(\frac{W^2}{j_\ell^2+W^2}\right)^k .
\]
The differentiation is justified locally by the standard \(j_\ell\asymp\ell\) fixed-order [zero asymptotics](https://dlmf.nist.gov/10.21.E19); at \(z=1\) use nonnegative summation and continuity. All coefficients are positive, nonincreasing and at most \(F(0)=m(W)\le1\); \(\sum_k\alpha_k=F(1)=W/4\) because the Haar variance of one quaternion coordinate is \(1/4\). This is positivity in the normalized curvature variable \(z\), **not** entrywise positivity after expanding into spin networks or isolated Wilson traces.

For \(n\ge1\) define \(F_{<n}(z)=\sum_{k<n}\alpha_kz^k\), \(\mu_n=B-RF_{<n}(z)\). On the *whole compact interval* the geometric tail of each pole yields
\[
 0\le F(z)-F_{<n}(z)\le z^n F(z),\qquad
 |\mathbb E(M_b\mid{\cal E})-\mu_n|\le z^n |RF(z)|\le \lambda W z^n .
\]
The last step is the actual marked mean bound \( |RF(z)|=|(v\cdot\widehat c)m(\kappa)|\le|v|\le\lambda W\), including zero by continuity. In particular the sign of the nonconstant scalar-amplitude contribution is preserved even for nonuniform signed \(b_i\). No new drift, law replacement or subtraction of the retained common mode is involved. The coefficient sum of the approximant is at most \(\min(n,W/4)\) in this normalization, before expanding powers of \(z\).

## 2. Large-degree error without a global good-field event

Write \(\Delta=W-\kappa\) so \(z\le2\Delta/W\). With a fixed \(t\in(0,1/4)\), the previous actual-law estimate gives \(\mathbb E e^{t\Delta}\le K_t^6=:K\). Hence for integer \(p,n\ge1\),
\[
 d_{p,n}:=\|\mathbb E(M_b\mid{\cal E})-\mu_n\|_p
 \le\lambda W\min\!\left(1,\ K^{1/p}
                 \left(\frac{2pn}{tW}\right)^n\right).
\]
This follows from \(y^{pn}\le(pn)!\,t^{-pn}e^{ty}\) and \((pn)!\le(pn)^{pn}\). At fixed \(p\), choosing \(n=\lfloor tW/(4p)\rfloor\) for large \(W\) gives \(O(\lambda W e^{-c_p W})\); at each fixed \(n\) it gives the explicit inverse-power error. Neither rate silently assumes that every star on the torus is small. For any exterior factor \(A\in L^{p/(p-1)}\), the actual product error is bounded by \(\|A\|_{p/(p-1)} d_{p,n}\), not a bound that drops \(A\). For many marked stars the linear sum of their debts bounds the error of the sum with all original coefficients. In the logarithmic mesh path the exponential rate only pays a *specified* power of mesh error: neither arbitrary inverse mesh coefficients nor relative precision of an arbitrarily small signal are free.

For two original marks supported at different free links of a face-separated set, their conditional covariance is exactly zero. Include any exterior-only source terms verbatim and use the degree-\(n\) replacement for each incident mark. Let \(Q_i\) be these finite exterior polynomials and \(d_i\) the respective \(L^2\) debts from the inequality. Then with centered \(Q_i^\circ\),
\[
 \big|\operatorname{Cov}(M_1,M_2)-\operatorname{Cov}(Q_1,Q_2)\big|
 \le d_1\|Q_2^\circ\|_2+d_2\|Q_1^\circ\|_2+d_1d_2.
\]
The claim extends with the exact conditional covariance term retained if the free choices do not make it zero. This pays the localized nonlinear readout approximation over actual periodic Wilson fields, **including** rare exteriors. It is not a bound on the polynomial covariance itself.

## 3. Comparison and adversarial scope

The [December 10 retained Bessel hybrid](2026-12-10-wilson-retained-bessel-hybrid.md) estimates a **log action** and derivatives in uniform norm by retaining exact rational factors; its uniform pure-polynomial obstruction is not contradicted. Here the target is the actual signed **conditional source**, the norm is source-weightable \(L^p\) in the *unchanged* law, and no exact poles are needed for the finite representation. The [December 16 signed staple comparison](2026-12-16-wilson-signed-staple-prediction.md) paid its local marked error at first order using \(\Delta\); here one can pass to the full signed polynomial with a quantitatively stronger, arbitrarily high fixed order or an exponential-in-\(\beta\) integrated debit. Neither comparison includes the complete kinetic stress mark. Growing order does not itself control the sum of signed individual loop-word covariance bounds: taking absolute values after expanding powers may incur a different coefficient cost. A shared massless Gaussian curvature mode, a hidden neutral mode, or a logarithmic soft spectral tail can survive local polynomial accuracy. No change to the physical inverse-\(5/2\) moment, continuum identification or spectral threshold.

[Fixture](verify-wilson-positive-staple-loop-polynomial-2026-12-17.mjs) reconstructs the Taylor coefficients by independently dividing two entire Haar-moment series, then checks the inequality against direct Haar quadrature (99 coefficient, 486 tail and 1,458 signed-factor comparisons). These are bounded numerical cross-checks, not the proof of uniformity or external review.

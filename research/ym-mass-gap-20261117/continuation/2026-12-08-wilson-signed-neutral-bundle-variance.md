# Signed balance enlarges the conditional Wilson tilt window, but a fourth cumulant survives

December 8 UTC · Track A C/D1 · actual compact isotropic SU(2), selected guarded Wilson probe. The [same guarded neutral bundle](2026-12-08-wilson-neutral-bundle-connected-zeros.md) had original conditional zeros at order 1/k per channel when all k weights had the same sign. Here a genuine signed balance (sum of weights zero) improves the zero-free scale to 1/sqrt(k). A nonconstant conditional variance prevents any further improvement for the displayed balanced channel. Its real fourth cumulant, including its exact sign changes in finite bundles, is an independent diagnostic. This is neither the unmodified stress trace nor its physical spectral gap.

## 1. Zero-free window for any real zero-sum weights

Use unmodified Wilson law on the original regulated page and exactly the qualified private-pivot bundle of the cited result. Let \(\mathcal H\) be its actual exterior, epsilon the uniform density error to independent normalized Haar corridors (including both common endpoint holonomies), and
\[
P_j=\chi_1(G_0^{-1}H_j)\chi_1(H_j^{-1}G_1),\quad
Z_{\mathcal H}(z)=E_W[\exp(z\sum_j w_jP_j)\mid\mathcal H].
\]
The \(w_j\) are real, \(\sum_j w_j=0,\ S_2=\sum_jw_j^2>0\). In the reference Haar law, conditioned on the endpoints at \(y=\operatorname{Re}(G_0^{-1}G_1)\), the \(P_j\) are independent, bounded by 4, and each has mean \(y\) and variance \(V(y)=(2+y^2)/3\). Use the anchored analytic logarithm
\[
\ell_y(t)=\log E_0[e^{tP}\mid y]=ty+O(|t|^2)
\]
uniformly in \(y\) in a small fixed disk: boundedness keeps the expectation uniformly close to one, and Taylor/Cauchy bounds keep the remainder uniform. For \(|z|\le c/\sqrt{S_2}\), each \(|zw_j|\le c\). Sum the conditional logs. The entire linear term cancels and the remaining sum has modulus \(\le C |z|^2S_2\). Thus \(|Z_0(z)-1|\le \exp(C|z|^2S_2)-1\). The actual law changes this expectation by no more than
\[
\epsilon E_0|e^{z\sum w_jP_j}|=\epsilon Z_0(\operatorname{Re}z)
\le\epsilon\exp(C|z|^2S_2).
\]
The equality uses the real weights and real marks. With \(c\) suitably small and \(\epsilon\le1/4\), the two bounds put \(Z_{\mathcal H}\) strictly inside a disk around one not meeting zero. There is no cost exponential in \(\sum|w_j|\), no signed-average assumption on the retained exterior, and no change to the original physical transfer. Absent the weight constraint, this argument cannot remove the linear exterior response.

## 2. Matching upper limit on that zero-free scale

Let \(k\) be even, half \(w_j=+1\), half \(-1\), and put \(z=s/\sqrt{k}\). For bounded complex \(s\) the exact sign pairs cancel **all** odd powers in each reference conditional logarithm. Hence
\[
\frac{k}{2}\{\ell_y(s/\sqrt{k})+\ell_y(-s/\sqrt{k})\}
=\frac{s^2}{2}V(y)+O_R(k^{-1}),
\quad |s|\le R .
\]
The remainder is uniform, obtained from the uniform analytic disk and the even Taylor terms of order four and higher. The actual law perturbation follows from the same bound for \(\operatorname{Re}s\), not the crude \(\exp(4R\sqrt k)\) pointwise bound. Write
\[
Z_{\mathcal H}(s/\sqrt{k})
=e^{s^2/3}L(s^2/6)+O_R(k^{-1}+\epsilon),
\quad L(t)=E_0 e^{ty^2}.
\]
Here \(y^2\) has the Beta(1/2,3/2) law since \(y\) is semicircle. Its \(j\)-th moment is \((1/2)_j/(2)_j\), so the series verifies \(tL''+(2-t)L'-L/2=0\). \(L(0)=1\) and its variance \(1/16\) is nonzero. If L had no zeros, it would have an entire logarithm g with g(0)=0. On a radius-R circle, Re g≤R because |L(t)|≤exp(|t|), and its mean is zero. Its absolute integral is therefore at most 4πR. The positive n-th Fourier coefficient of Re g on the circle is R^n times the Taylor coefficient of g divided by two. For n≥2, let R→∞ to show those coefficients vanish. This proves the needed zero-free corollary directly (compare [Hadamard factorization, Theorem 3.15](https://people.math.harvard.edu/~ctm/home/text/class/harvard/213a/23/html/home/course/course.pdf#page=81)). Then g would be linear, contrary to its nonzero second derivative. Thus there is at least one finite nonzero zero \(t_*\). It is simple: simultaneous \(L(t_*)=L'(t_*)=0\) at the ordinary point \(t_*\ne0\) would force the identically zero ODE solution. Any \(s_*\) with \(s_*^2=6t_*\) is then a simple zero of the limiting \(s\) function. On a small fixed circle around it Rouché gives one zero \(s_k\) for every original conditioned law in the qualified geometry once \(k\to\infty,\epsilon\to0\). The simple root and the uniform remainder also give \(s_k=s_*+O(k^{-1}+\epsilon)\). So the actual per-channel tilt \(s_k/\sqrt{k}\) is of order \(k^{-1/2}\), matching the order of the lower bound along this sign-balanced line (not an isotropic complex polydisc). It is a zero of an **auxiliary conditional partition function**, not the location of a physical excitation.

## 3. A real fourth-cumulant obstruction and its exact finite-size sign

Independently of complex asymptotics, the quaternion formula \(P=4x_0(yx_0+\sqrt{1-y^2}\,x_1)\) gives the third and fourth raw conditional moments
\[
E_0[P^3|y]=3y+2y^3,\qquad E_0[P^4|y]=(6+48y^2+16y^4)/5.
\]
Use \(E x_0^{2a}x_1^{2b}=(2a-1)!!(2b-1)!!/[2^{a+b}(a+b+1)!]\) on \(S^3\); monomials odd in either coordinate vanish. Subtract the conditional mean and three times the squared variance. The fourth conditional cumulant is \(-2(1-y^2)^2/15\). Let \(A_k=k^{-1/2}\sum_j w_jP_j\). Its reference conditional mean is zero for every \(y\), variance \(V(y)\), and fourth conditional cumulant \(k^{-1}\kappa_4(P|y)\) by conditional independence. Consequently its reference **ambient** fourth cumulant is
\[
\kappa_4(A_k)=3\operatorname{Var}(V)+\tfrac1k E_0[\kappa_4(P|y)]
= \frac{1}{48}-\frac{1}{12k}=\frac{k-4}{48k},
\]
using \(E y^2=1/4,E y^4=1/8\); the ambient variance is exactly \(3/4\). This calculation comes from the direct fourth moment \(E[\kappa_4(A_k|y)+3V(y)^2]\), not from termwise guessing a sign. At \(k=4\) the ambient cumulant really vanishes; at \(k=2\) it is negative; for even \(k\ge6\) it is positive. Taking the fourth derivative of the actual minus reference anchored logs on a fixed small \(s\) circle (Section 1, \(S_2=k\)) bounds the actual error by \(C\epsilon\), uniformly in all original exteriors. At even \(k\ge8\) the real connected coefficient stays bounded away from zero whenever \(\epsilon\) is small enough. A first-order cancellation does not pay the scalar variance fluctuations responsible for that coefficient.

## 4. Scope and a specific remaining mechanism

The full native signed observable is unchanged. If an already qualified native insertion is multiplied by this real exterior-measurable fourth cumulant divided by the nonzero reference value for even \(k\ge8\), the [native antipodal guard estimate](2026-12-08-native-antipodal-guard-forward-bohr-bound.md) charges the difference by \(O(\epsilon)\) times the original physical-window four-source/pad norm. This uses the same measured staple halo and never applies a positivity assertion to a complex Gibbs law. It demonstrates survival for this dressed diagnostic, not any identification of the actual native source with it. It is a neutral response even when all odd common-endpoint responses are canceled; the limiting cumulant can already be produced by a reference mixture of independent Gaussians. Thus it cannot certify mass generation, and neither logarithmically soft nor hidden physical states are excluded. The next concrete condition to look for in actual signed source pairs is cancellation or source-weighted suppression of the **conditional variance**, not just of the mean or of one angular label. Broader infrared upper bounds, the first inverse-5/2 stress moment and a common threshold remain unresolved.

[Reproducible exact checks](verify-wilson-signed-neutral-bundle-variance.mjs) corroborate 2,166 quaternion moment identities, 151 beta moments, 11,552 product moment checks, 500 exact finite sign checks and 151 ODE coefficients. The complex zero bounds are analytic, not inferred from finite checks. Separate mathematical referee pending.

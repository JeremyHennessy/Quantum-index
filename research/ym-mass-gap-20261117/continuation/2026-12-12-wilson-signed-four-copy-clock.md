# The full hot Wilson clock has a four-copy, original-period source bound

December 12, 2026 UTC · Track A C/D1 · base 268529bea22a9e755e6bde049d0ae03ab4251869 · research only.

**Result.** At the unmodified interacting isotropic Wilson law, the whole signed source has an all-energy clock comparison using its exact separated two- and **four-copy** measurements at the original period. The extra four-copy norm costs only its **logarithm** after optimizing an actual positive heat allocation. It does not require estimating separate electric and magnetic summands, square moments at coincidence, an inverse heat or a high common energy cutoff. This pays an \(O(\beta^{-1})\) vanishing clock derivative for bounded-strength sums of actual bare \(\beta h\) temporal and spatial marks at fixed guards and resolution. For the selected physical scalar the result is conditional: its original separated two-copy budget and subexponential fourth-norm growth in \(\beta\) must still be proved. No cancellation between the physical electric and magnetic coefficients, anchor-covariance bound for that scalar, or absolute shell estimate is claimed.

## 1. Original source, period and the price of a real-time seam

Use the true physical Gauss support of the original compact SU(2) Wilson transfer, \(H=-a^{-1}\log A,\ Q_t=e^{-tH},\ B=Na=4\tau,\ Z=\operatorname{Tr}_{\mathrm{ph}}Q_B\). A common scalar normalization cancels. Take the [qualified original pages and actual Wilson single-face exponential moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) at \(\beta\ge1\), and \(4\mid N\); the [native scale](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Lattice/Scale.lean) gives divisibility by four, not general divisibility by the source length or by eight. Let \(W=\sum_p c_p h_p\) be a real spatial seam tilt with \(K=\sum_p|c_p|\) uniformly bounded, where \(h_p=1-\Re\operatorname{Tr}U_p/2\). The native marginal, Minkowski and \(x^p\le (p/(e c))^p e^{cx}\) give
\[
  \left(Z^{-1}\operatorname{Tr}|W|^p Q_B\right)^{1/p}
       \le C K\min(p/\beta,1)\qquad(p\ge2).
\]
Here \(W\) is multiplication on the gauge-invariant slice and the original trace equals the actual bare site marginal. Real-time \(\alpha_v(W)=e^{ivH}We^{-ivH}\) preserves this moment. By the [Araki–Lieb–Thirring trace inequality](https://doi.org/10.1007/BF01045887) with exponent \(p/2\), for any \(d=B/p\) and either order,
\[
  Z^{-1/p}\|\alpha_v(W) Q_d\|_p,\quad
  Z^{-1/p}\|Q_d\alpha_v(W)\|_p
       \le C K\min(B/(\beta d),1).                             \tag{1}
\]
Apply it to \(Q_d |W|^2 Q_d\) followed by the \(p/2\)-th moment, never to a signed positive-power premise. Operator norms are finite at each regulator; one can prove the trace inequality on finite spectral sections, compressing the positive \(|W|^2\) and passing by trace ideals and strong bounded spectral calculus. This is the known same-period seam moment of the [thermal debit](2026-12-12-wilson-four-seam-thermal-debit.md), not the novel step. No uniform low-temperature heat-trace ratio enters.

Let \(D_F\) be the [exact marked core](2026-12-11-native-temporal-gauge-marked-core.md) for the **complete signed cylinder** \(F\) of actual duration \(d_0\in a\mathbb Z_{\ge0}\); this includes every native polynomial coefficient and its physical prefactor. Do not insert internal Gauss projections inside the core. Set \(Y=Z^{-1/2}Q_s D_F Q_r\), where \(s+d_0+r=B/2\) are the actual nonnegative original times and \(\rho=\min(s,r)>0\). The construction also applies when F is one exact spatial momentum packet, with that projection included in the signed cylinder. For a momentum-dependent cone center the statement is sectorwise and requires a translation-invariant tilt; there is no claimed uniform bound for summing many sectors. Write
\[
 {\cal A}_q(u,v;F)=Z^{-1/q}\|Q_u D_F Q_v\|_q ,
     \qquad u+v+d_0=B/q .
\]
This is a signed operator norm after all source interference, not a sum of component norms.

## 2. Exact fraction of just one original blank; all energy pairs retained

For two true real-time rotations \(Y_i\) of \(Y\), the crossed clock term is the trace
\[
 C_v=\operatorname{Tr}\big(\alpha_v(W)(Y_2Y_1^*-Y_1^*Y_2)\big).
\]
There is no estimate on the real-time locality of \(W\) in what follows. Take any \(0<d\le \rho/2\), \(p=B/d\), \(1/q=1/2-1/p\). In the first term, split only the **already present** \(Q_s=Q_d Q_{s-d}\) following the seam. In the second, split only the \(Q_r\) at the start of \(Y_1^*\). Schatten Hölder with exponents \(p,q,2\), normalization \(Z^{-1/p-1/q-1/2}=Z^{-1}\), adjoint and covariance under the true rotations give
\[
 \boxed{\
 |C_v| \le CK\min(B/(\beta d),1)\,\|Y\|_2
 \left[{\cal A}_q(s-d,r;F)+{\cal A}_q(s,r-d;F)\right].
 \ }                                                               \tag{2}
\]
Not a time displacement of either mark: the arguments in the norms are a proof-only splitting of the exact heat already inside each occurrence. One companion in each term is the complete original \(S_2\) packet. Unlike the [microscopic energy price](2026-12-12-wilson-microscopic-source-clock.md), this has no \(\exp(aH/2)\) endpoint factor and leaves no common-hot part outside its bound. Unlike the [one-link crossed KMS estimate](2026-12-12-wilson-charged-electric-kms.md), it does not need to separate endpoint commutators or estimate calibrated coefficients individually. It does not assert such estimates for arbitrary tilts.

At \(\theta=0\) the existing exact log-clock derivative is \(-\tau^{-1}\int \alpha_{\tau w}(W)\,p_{\log}(w)\,dw\), with a positive probability kernel \(p_{\log}\). With \(g\) a real smooth compactly supported test and constant center \(\omega_*\), write \(J=\langle Y,g^2((R_H-L_H-\omega_*)/\delta)Y\rangle_2\). In the clock derivative keep \(Y\) frozen. Differentiate the Fourier representation of \(g^2\) using the bounded log-clock derivative in unitary Duhamel form. The two \(Y_i\)'s are exactly the true rotated copies in (2); the scalar center phase has norm one. Equivalently apply this in the momentum sectors and use the unitary momentum phase, commuting with the momentum-preserving seam; this leaves the bounds unchanged if only one sector is retained. Consequently the right side of (2) times \(c_{g^2}/(\tau\delta)\), \(c_{g^2}=(2\pi)^{-1}\int |t\,\widehat{g^2}(t)|dt\), bounds \(|\dot J_{\rm clock,0}|\). No energy window has been imposed on either endpoint. This is the squared readout derivative, not a corresponding bound on its root near zero.

## 3. The debit can be paid by four actually separated copies

Assume \(d_0\le B/8\) and \(a\le \rho/16\). For \(j=2,4\) define \({\cal M}_j\) as the maximum of \({\cal A}_j(t,B/j-d_0-t;F)\) over \(t\in a\mathbb Z\) with both blank times at least \(\rho/16\). In particular \(\|Y\|_2\le{\cal M}_2\) when its actual blank times are lattice times. These are at the original **common** \(B\). Specifically, each \({\cal A}_j^j=Z^{-1}\operatorname{Tr}[(P^*P)^{j/2}]\), \(P=Q_t D_F Q_{B/j-d_0-t}\). The numerator is the original path integral of two or four actual alternating \(F\)/reflected-conjugated \(F\) on nonoverlapping cores, with gaps twice the declared blanks. This follows by the exact Gauss-authenticated mark/adjoint formula on each body; it does not replace \(F\) by its modulus to define the budget. Reflection of the whole core is necessary for nonsymmetric time-spanning marks. No coincident score or modified period is measured.

For \((u,v)=(s-d,r)\) or \((s,r-d)\), let \(L_j=B/j-d_0\) and \(u_j=L_j u/(u+v),\ v_j=L_j v/(u+v)\). Here \(q\in[2,4]\): \(d\le \rho/2\le B/8\) suffices. Set \(\vartheta=4d/B\) so \(1/q=(1-\vartheta)/2+\vartheta/4\). By construction \(u=(1-\vartheta)u_2+\vartheta u_4\) and similarly for \(v\). First interpolate each endpoint \(j\) **at fixed \(j\)** between its nearest legal integral splits (both guard lengths lose at most \(a\)). They are admissible since \(u,v\ge\rho/2\), \(L_j/(u+v)\ge (B/8)/(B/2)=1/4\), and therefore even the rounded times are at least \(\rho/16\). The second interpolation changes both times and exponents. In both steps the analytic strip is \(Q_{u(z)}D_FQ_{v(z)}\) with affine exponents; all purely imaginary extra factors are unitaries on independent sides. Multiply by \(Z^{-(1-z)/2-z/4}\) in the second interpolation, so the normalization is exact. Ordinary Schatten complex interpolation thus gives
\[
 \boxed{\quad {\cal A}_q(u,v;F)\le {\cal M}_2^{\,1-\vartheta}{\cal M}_4^{\,\vartheta}.\quad}  \tag{3}
\]
For an infinite-rank compact transfer, apply finite spectral projections of \(H\) to the analytic family first. Positive real guards make all norms finite; compressions commute with the heat and converge in the relevant finite Schatten class. One may take only the two nearest admissible lattice positions at each endpoint instead of a maximum. This argument does not require \(d_0/a\) to divide \(N\), or fractional-time heat to be a positive path kernel. The fractional heat is used only inside the Hilbert-space proof.

If \({\cal M}_2=0\), injectivity and dense range of the heat imply the signed core is zero; otherwise let \(\ell=\log_+({\cal M}_4/{\cal M}_2)\) and choose \(d=\min(\rho/2,B/[4(1+\ell)])\). Then \(\vartheta\ell\le1\) and \(B/d\le 2B/\rho+4(1+\ell)\). From (2)–(3) obtain
\[
 \boxed{\quad
 |\dot J_{\rm clock,0}|
 \le \frac{C K c_{g^2}}{\tau\delta\,\beta}\,
       \|Y\|_2 {\cal M}_2
       \left[1+\frac{B}{\rho}+\log_+\!\frac{{\cal M}_4}{{\cal M}_2}\right].
 \quad}                                                             \tag{4}
\]
In particular, for fixed \(B/\rho\) and \(\tau\delta\) bounded below, bounded \({\cal M}_2\) and \(\log_+{\cal M}_4=o(\beta)\) suffice for the clock contribution to vanish. Use \(x^2\log_+(1/x)\) bounded near zero if \({\cal M}_2\) is not bounded below. This is weaker than assuming a uniformly bounded fourth norm, and uses no \(q>8\) core bound. A bare estimate on \({\cal M}_4\) polynomial in \(1/a\) at \(\beta\asymp\log(1/a)\) would **not** imply vanishing. The \(B/\rho\) cost is real in this argument; do not use (4) at growing periods with fixed guards without checking their ratio.

## 4. Genuine interacting electric–magnetic benchmark and falsification

For the actual Wilson one-strip temporal \(D_F=\beta\Pi_0 J_e\Pi_0\) and magnetic \(D_F=\beta h_p A\) or \(\beta A h_p\) (use the \(F^*\) reversal), every two- and four-copy signed norm is bounded at the **true** period. The actual repeated path marks are \(\beta h_p\), whose \(j\)-th marginal absolute moments for fixed \(j=2,4\) are uniformly bounded by the original native exponential moment. Classical Hölder over the \(j\) marks proves the bound with no independence hypothesis even if two marks share local links; combined strips need no relative weakened-action or charged partition estimate for this step. Apply Minkowski for a signed linear combination of fixed total coefficient strength. More generally a fixed bounded stencil obeying \(|F|\le C_F\exp(u\beta\sum_{p\in I}h_p)\) with \(4u\) in the original joint exponential range obeys \({\cal M}_j\le C_F C^{|I|/j}\) for the stated copy numbers after increasing the fixed constant if needed. To see this, apply ordinary Hölder over the copies and bound each \(j\)-th power by the original joint distinct-face moment on that copy. This prices a genuinely interacting complete electric–magnetic *bare* packet at a vanishing \(O(K/(\beta\tau\delta))\) when \(B/\rho\) is bounded, not just the previous bounded primitive comparison. It does not pay the scale-dependent physical native coefficients or an extensive Fourier sum by itself.

The old two-copy anchor alone cannot replace the debited norm in (2). On a comparator with \(H=\operatorname{diag}(0,M,M+\varepsilon)\), \(W=|2\rangle\langle2|\), take a signed anchored packet \(Y=Z^{-1/2}|2\rangle\langle1|\), using \(D_F=\exp(s(M+\varepsilon)+rM)|2\rangle\langle1|\) when \(d_0=0\). The genuine Bohr magnitude is \(\varepsilon\), the normalized two-point anchor stays near one, and the crossed trace is \(1/Z\). In (2) the hot-side debit grows as \(e^{d(M+\varepsilon)}\), exactly cancelling the moment factor \(e^{-d(M+\varepsilon)}\). Taking \(M\to\infty\) with \(\varepsilon\downarrow0\) makes the unconditional seam moment arbitrarily small with unchanged source-projected response. This is an abstract hot source, **not** the native Wilson source or vacuum gap; it forbids the bare general argument with two original \(S_2\) norms alone. It also explains why (4) keeps a logarithm of the higher-source moment. An independent spectator can instead be removed exactly by the signed trace before any norm; the bound itself uses the unchanged true \(Z\) and never penalizes the dimension of that spectator. Neither the ALT estimate nor the Hölder geometry discriminates gapless Maxwell or logarithmically improved soft tails, removes hidden neutral excitations, or pays a relative small Wilson loop divided by a perimeter factor.

**Verification.** [Executable fixtures](verify-wilson-signed-four-copy-clock.mjs) check exact original-period/guard arithmetic, both trace orientations against direct complex two-by-two multiplication with independent singular norms and real-time rotations, the two interpolation steps, genuine signed even-power normalization, and the hot countercontrol. These support the analytical trace/strip proof, not a new physical simulation or external referee review.

**Next decisive step:** obtain a normalized two/four-copy bound for the actual calibrated signed stress strong enough on the mesh-first physical annulus, tracking exterior means and the marked-anchor term. A vanishing relative clock derivative cannot substitute for an absolute timelike upper, the first inverse-5/2 moment, null exclusion, or a common positive threshold. Do not infer a finite tilt comparison from (4), which uses the unmodified law and its native pressure at \(\theta=0\).

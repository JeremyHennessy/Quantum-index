# Unweighted linkwise center projection loses the native Wilson endpoint signal

December 19 UTC · Track A C/D1 · actual compact isotropic SU(2) Wilson law, periodic original spacings and side lengths multiples of eight. We test an apparently stronger use of the even winding sector: replace each full endpoint by the ordinary, unweighted Haar projection onto functions of its SO(3) links. This exponential-loss estimate is for that **operator projection**. It does not object to taking a conditional expectation under the actual Wilson law, and it does not prove an infrared improvement for the unaltered source.

## 1. Independent flip sites in one physical time slice

On one spatial slice write \(V_s=L_1L_2L_3\). For each \(x\) with second coordinate even, select the direction-one link through \(x\), and its \((1,2)\) plaquette \(p_x\) based at \(x\). There are \(J=V_s/2\) selections. Each marked plaquette contains *exactly one* selected link: its other direction-one link starts at \(x+e_2\), which has odd second coordinate, and its remaining two links point in direction two. Selections can have overlapping untouched links; no probabilistic independence is needed.

For a set \(S\) of selected links let \(U_S\) denote their center-sign flip, acting on one endpoint only. These are commuting Haar-unitary involutions and commute with the physical site Gauss action. Their average \(Q_J=2^{-J}\sum_S U_S\) is the orthogonal projection onto functions even in the selected endpoint links. Let \(Q_{\mathrm H}\) be the orthogonal projection averaging every spatial link center sign, so \(Q_{\mathrm H}\le Q_J\). Gauge invariance holds throughout; the magnetic action is *not* invariant under an individual link flip. Do not substitute the winding-character projector from the [prior cycle](2026-12-19-wilson-winding-marked-transfer.md) for \(Q_{\mathrm H}\).

Use the [original Wilson negative-face estimate](2026-12-19-wilson-ambient-sign-screening.md): any specified set of \(\ell\) distinct faces is simultaneously negative with probability at most \(u_\beta^{\lceil\ell/K_0\rceil}\), \(K_0=1536\), \(u_\beta=\min(1,C\beta^{1536}e^{-\beta})\). The bound holds at the original period, and is uniform in period and finite spatial lattice. At fixed spatial regulator its same-slice version also holds in the Wilson vacuum by taking \(N\to\infty\) through multiples of eight; the transfer is compact positive with simple top, and the positive diagonal trace states converge on bounded multiplication operators. The vacuum limit in this statement is not interchanged with refinement.

## 2. Sign-pattern Hellinger bound using the true marginal

Let \(K(x,y)=T^{N/2}(x,y)\) be the positive physical Wilson half-period kernel, \(N\) a multiple of eight, with \(Z_N=\|K\|_{\rm HS}^2\). The marginal of \(K^2/Z_N\) understood as a **pointwise** kernel square is the Wilson single-slice law, in either coordinate. Equivalently the density is \(T^N(x,x)/Z_N\), where this power is an operator product. Fix \(S\) of size \(m\) and partition endpoint \(x\) by the exact negative subset \(A\subset S\) of those marked faces. Sets of exactly zero trace are Haar null (each individual plaquette conditional on three of its distinct links is Haar); they do not affect the partition. The flip \(U_S\) takes the pattern \(A\) bijectively to \(S\setminus A\). Haar change of variables and Cauchy–Schwarz on that part of \((x,y)\) give
\[
 {1\over Z_N}\int_{\text{pattern }A} K(x,y)K(U_Sx,y)\,dx\,dy
 \le \sqrt{\pi_N(A\ {\rm negative})\,\pi_N(S\setminus A\ {\rm negative})}
 \le u_\beta^{m/(2K_0)} .
\]
The first bound uses exact patterns before enlarging the two events to simultaneous negativity. Sum over all \(2^m\) patterns. With \(\epsilon_\beta=2u_\beta^{1/(2K_0)}\) and \(\alpha_\beta=(1+\epsilon_\beta)/2\), assume \(\epsilon_\beta<1\). Then
\[
 {|\langle K,U_SK\rangle_{\rm HS}|\over Z_N}\le\epsilon_\beta^{m},
 \qquad
 {\operatorname{Tr}(Q_{\mathrm H}T^N)\over\operatorname{Tr}(T^N)}
 ={ \|Q_{\mathrm H}K\|_{\rm HS}^2\over Z_N}
 \le\alpha_\beta^{\,J}.
\]
The last inequality uses the positive Haar-average projection and the binomial sum over selected flips; the trace may be taken on the physical subspace since all these flips commute with Gauss. Nonnegative transfer powers and the exact positive integral kernel are the usual [Wilson transfer construction](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf). This estimate keeps all common thermal energies and all backgrounds. Taking \(N\) through its allowed multiples gives the genuine vacuum bound \(\|Q_{\mathrm H}\Omega\|^2\le\alpha_\beta^J\), not a comparison with a chosen bare vacuum.

## 3. The exact eight-mark numerator obeys the same endpoint loss

Let \(D\) be any original half-period marked kernel for which \(|D(x,y)|\le B K(x,y)\) pointwise and \(B\) retains the full source normalization. For the [exact eight-mark numerator](2026-12-19-wilson-bandpass-bridge-forward-moment.md) \(D=C_k\), take \(B_k\) to be the supremum bound on the sum of its actual signed plaquette insertions on a path. The integrand is the same unmarked positive Wilson weight, so the bound follows directly by the triangle inequality **for the envelope only**; we do not change any sign in \(C_k\). Signed cross terms remain in the Hilbert–Schmidt norm. \(B_k\) can be bounded by summing the absolute original coefficients times the plaquette deficit cap; it need not be uniform in mesh or volume.

For either endpoint the integrand under the signed-kernel overlap is absolutely dominated by \(B^2 K(x,y)K(U_Sx,y)\) (or the identical estimate using \(y\)). Thus
\[
 \frac{\|Q_{\mathrm H}D\|_{\rm HS}^2}{Z_N},
 \quad \frac{\|D Q_{\mathrm H}\|_{\rm HS}^2}{Z_N}
 \ \le\ B^2\alpha_\beta^{\,J}.
\]
The four operator quadrants from \(Q_{\mathrm H}\) are orthogonal in the Hilbert–Schmidt space. Consequently
\[
 0\le\frac{\|D\|_{\rm HS}^2-\|(1-Q_{\mathrm H})D(1-Q_{\mathrm H})\|_{\rm HS}^2}{Z_N}
 \le2 B^2\alpha_\beta^{\,J}.
\]
In particular the *discarded* two-endpoint block, not the Haar-even block, carries the complete \(C_k\) bridge norm up to this additive debit. For finitely many native dyadic windows, their weighted total debit is at most \(2\alpha_\beta^J\sum_k(hk)^5B_k^2\), without merging distinct periods. Along logarithmic coupling at fixed positive spatial size this beats polynomial coefficients and clock factors as soon as \(\epsilon_\beta\) is bounded strictly below one. If normalization grows faster or the true signal itself is smaller, no relative conclusion follows. The same single-endpoint argument applies to the true vacuum vector from a bounded original \(r\)-step source kernel \(M\) with \(|M|\le B T^r\): \(|\lambda_0^{-r}M\Omega|\le B\Omega\), and its \(Q_{\mathrm H}\) projected squared norm is at most \(B^2\alpha_\beta^J\).

## 4. Decision and a nontrivial negative control

This disproves using bare per-link Haar-even compression as a faithful low-energy quotient of the interacting theory: it nearly removes even the vacuum and can have exponentially small overlap with the original signed score. It does **not** bound the even-winding source, does not contradict the [Wilson-weighted local marker replacement](2026-12-19-wilson-projected-bridge-collar.md), and does not estimate the actual size of the surviving bridge score. A faithful quotient must retain the vacuum density, for example via the isometry \(If=\Omega(f\circ Q)\) from its actual projected vacuum measure. Even then one must establish its dynamical defect and connected source decay: if \(P=T/\lambda_0\), \(I^*P^2I-(I^*PI)^2=I^*P(1-II^*)PI\) is positive and can be nonzero. Do not assume it is a semigroup or bound that defect by ordinary Haar overlap.

The loss is compatible with a **gapped extensive** model: on each two-point factor take the positive transfer \(vv^*+\delta I\), \(v=(a,b)\) with \(a>b>0\) and \(\delta>0\), and tensor arbitrarily many copies. The vacuum overlap with all-even bare flip projection is exactly \(((a+b)^2/(2(a^2+b^2)))^J\) while the true excitation threshold is the constant \(\log((a^2+b^2+\delta)/\delta)\) in unit step. Tensoring instead a neutral free Maxwell or logarithmically softened gapless factor preserves its spectral weight and the same bare overlap bound. Hidden neutral states, coherent curvature, the meaning of the signed cancellations and rare-event relative amplification therefore remain constraints. No inverse-\(5/2\) moment, positive scalar threshold, or common dense-family gap follows.

The [exact verifier](verify-wilson-haar-even-endpoint-loss-2026-12-19.mjs) checks periodic anchor geometry, the independent biased-product Hellinger calculation, genuinely signed finite kernels and both endpoint projection quadrants. It does not replace the Wilson measure comparison or count as external review.

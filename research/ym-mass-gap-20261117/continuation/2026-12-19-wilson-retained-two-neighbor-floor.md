# The retained exterior necessarily carries a fixed fraction of the native magnetic one-step form

December 19 UTC · Track A C/D1 · fixed spatial regulator and vacuum limit at the original time step. The [collective magnetic innovation](2026-12-19-wilson-collective-magnetic-innovation.md) conditioned away selected time-zero links only. This cycle tests a concrete mechanism: could its retained mean be an arbitrarily small one-step correction? **No**, already in the actual native spatial-mark law. The sharp universal fraction is \((3-\sqrt2)/4\).

## Exact two-anchor projection

Let \(P\) be the vacuum-transformed positive one-period transfer, selfadjoint on the stationary state law with spectrum in \([0,1]\). This uses the original positive Wilson transfer, not a Monte Carlo update kernel; see [Lüscher, 1977](https://bib-pubdb1.desy.de/record/396349). On a fixed finite spatial regulator one takes the temporal vacuum limit first. The normalized positive kernel with stationary density \(\Omega^2\) gives the two-sided stationary Markov path \(X_j\); restrict to gauge-invariant slice functions. For real \(f\in L^2\) write \(f_j=f(X_j)\) and \(Y=f_1-f_0\). Let H contain both complete unmasked slices at times \(-1\) and \(1\), as in the previous one-layer comparison, and let A be the closed sum of their single-slice \(L^2\) spaces. Then \(A\subseteq L^2(H)\).

The odd time-reflection part \(O_f=(f_1-f_{-1})/2\) is already in A. For any slice function \(g\) write \(S_g=(g_1+g_{-1})/2\). Stationarity, reversibility and the two-step Markov identity give
\[
\langle S_b,S_g\rangle=\tfrac12\langle b,(I+P^2)g\rangle,\qquad
\langle S_f-f_0,S_g\rangle=\tfrac12\langle f,(I-P)^2g\rangle.
\]
Even and odd linear anchor spaces are orthogonal. Since \(I+P^2\ge I\), the even projection is \(S_b\) with \(b=(I+P^2)^{-1}(I-P)^2 f\). This argument does not require a bounded inverse for \(I-P\). The sum \(O_f+S_b\) is the exact projection \(\Pi_A Y\), also when one takes the closure of A. Additivity here does not claim that the nonlinear conditional expectation on both complete slices equals the projection onto additive functions of those slices.

## Explicit floor and its sharpness

For the spectral measure \(\mu_f(d\lambda)\) of P,
\[
\|\Pi_A Y\|^2=\tfrac12\int\left[(1-\lambda^2)+(1-\lambda)^4/(1+\lambda^2)\right]\mu_f(d\lambda),\qquad
\|Y\|^2=2\int(1-\lambda)\mu_f(d\lambda).
\]
Consequently \(\|\mathbb E[Y\mid H]\|^2 \ge \|\Pi_A Y\|^2\), and the ratio in an individual nonstationary band is bounded below by the infimum there of
\[
r(\lambda)=\frac{1-\lambda+2\lambda^2}{2(1+\lambda^2)}.
\]
No smallness assumption is used. The stationary atom contributes zero to both norms. The exact identity
\[
2(1+\lambda^2)\big[r(\lambda)-(3-\sqrt2)/4\big]
 =\tfrac{1+\sqrt2}{2}\big[\lambda-(\sqrt2-1)\big]^2
\]
proves the stated floor, including the gapless endpoint by continuity. To check that a better universal constant cannot follow from positive reversible structure alone, take the symmetric two-state Markov chain with states \(a,b,c=\pm1\) at times \(-1,0,1\), one-step transitions \((1+\lambda ab)/2\), and \(f(a)=a\). Its conditional middle mean is \(\lambda(a+c)/(1+\lambda^2ac)\), which is \(\lambda(a+c)/(1+\lambda^2)\) on equal-sign endpoints and zero otherwise. Thus the two-anchor projection equals the full conditional predictor if H is all times other than zero. Its squared-norm ratio is exactly \(r(\lambda)\), and \(\lambda=\sqrt2-1\) attains the universal bound, in a strictly gapped comparison. This sharpness is **not** asserted in Wilson.

For the native one-step soft band \(0<\omega\le\eta\) with \(\lambda=e^{-h\omega}\), apply the same argument to the slice function obtained by projecting f onto the band as an element of the vacuum state \(L^2\) space. Both unmasked anchor slices still evaluate this function. Since \(1-\lambda\le h\eta\) and \(r=1/2-\lambda(1-\lambda)/(2(1+\lambda^2))\), the exterior carries at least \(1/2-h\eta/4\) of that one-step form. This is a spectral projection of a slice function, **not** an assertion that an arbitrary filtered many-time Wilson source is measurable on the two anchor slices.

## Consequence for the actual magnetic substitution

For the original spatial rest marks D and A, the previous volume-uniform one-step lower bound therefore forces a retained mean squared norm at least \(c(1+\beta)^{-2}\) in the exact same one-sided layer decomposition. For Q the floor is relative to Q's own full form and gives no absolute upper bound: the conditioned variance can be small even when a fixed fraction or most of Q's signal sits in the outside variables. Making that variance estimate sharper cannot justify dropping the retained contribution. The bound gives no absolute Wilson spectral weight or lower edge. It holds equally in positive-transfer gapless comparators, including the regularized Maxwell slice formulation; it cannot distinguish a physical gap, log-soft behavior, hidden neutral weight, coherently retained curvature or an extensive gapped system. It does not pay rare-field normalization or mixed electric–magnetic terms in the complete signed native stress. The next mechanism must directly use the original signed stress dynamics, not try to improve the one-sided layer innovation ratio.

[Exact check](verify-wilson-retained-two-neighbor-floor-2026-12-19.mjs): 7260 rational two-state transition matrices, 58080 path weights and 7260 sharp bound comparisons checked in integer arithmetic. The positive operator identities and Wilson applicability are analytic rather than inferred from these checks.

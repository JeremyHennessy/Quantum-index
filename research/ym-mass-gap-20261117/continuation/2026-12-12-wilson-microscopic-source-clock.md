# Actual Wilson source-weighted seam control costs one microscopic step

December 12, 2026 UTC · Track A C/D1 · base 8502655db9f7eb43be268220093695c633333bfc · research only.

**Result.** On the actual interacting isotropic SU(2) Wilson pages that have the native one-face pressure bound, a bounded spatial average of bare plaquette prices has a genuinely source-weighted terminal estimate through the exact four-seam interpolation. At either terminal, **one microscopic step** of physical energy weighting pays the entire real-time rotated seam moment at scale \(O(\beta^{-1})\) in root mean square. There is no \(B/R\) thermal moment, shortened-period normalization, or reallocation of the forward guard. In the signed shell derivative the estimate can be put on the **observed side only**, so the other factor still carries every original common thermal energy. For \(\tau\delta\gtrsim1\), the cold-side clock debit is \(O(\beta^{-1})\) even for long periods. Together with the existing bare thermal tail, this pays the entire anchor derivative and leaves a bound involving only the unweighted original hot-tested component, not its one-step energy moment. The absolute native shell weight still has no upper bound from this comparison.

## 1. Keep the actual compact actions and the original signed insertion

Let \(A\) be the original one-step positive injective physical Wilson transfer divided by its operator norm, \(a\) its physical step, and \(h\ge1\) an integer. Set \(\tau=ha\), \(C=A^{h/2}\), and leave the physical period at \(B=4\tau\). Use the [existing exact four-seam interpolation](2026-12-12-wilson-four-seam-thermal-debit.md):
\[
 T_\theta=C e^{\theta W} C,\qquad M_\theta=C e^{\theta W}D,\qquad
 z_\theta=Z_\theta^{-1/2}e^{-L H_\theta}M_\theta e^{-R H_\theta},
 \quad 0\le\theta\le1,\qquad L+R=\tau.
\]
Here \(H_\theta=-\tau^{-1}\log T_\theta,\ Z_\theta=\operatorname{Tr}T_\theta^4\), \(D\) is the complete unchanged signed source body, and \(R,L>0\) need not grow proportionally to the period. The notation \(D\) is reserved for the mark; no spectral truncation is imposed on it. Gauge-invariant multiplication \(W=\sum_p c_p h_p\) is real with \(\sum_p|c_p|\le K_0\), where \(h_p=1-\frac12\mathrm{Re}\,\mathrm{Tr}\,U_p\) are actual spatial plaquette prices at the seam. The typical case is a nonnegative spatially invariant average of fixed total strength. \(W\) is the *comparison tilt*, not a replacement for the physically normalized signed trace. The pressure bound below is at the original isotropic action and is not assumed for coarse seam laws.

Write \(\Lambda_\theta=\|T_\theta\|\), \(K_\theta=H_\theta+\tau^{-1}\log\Lambda_\theta\ge0\), and let \(U_\theta\) be the unitary polar map from the transfer to the seam:
\[
 e^{\theta W/2}C=U_\theta T_\theta^{1/2},\qquad
 \widehat A_\theta=U_\theta(T_\theta/\Lambda_\theta)U_\theta^*
      =\Lambda_\theta^{-1}e^{\theta W/2}A^h e^{\theta W/2}.
\]
The source still uses \(Z_\theta\), not \(\Lambda_\theta^4\). Vacuum-relative \(K_\theta\) is used only to specify the extra energy weight and does not shift any Bohr frequency. The transfers are on the same original finite spatial physical space including the Gauss restriction; see [Lüscher's positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349) for the original setting.

The needed quantitative input is the one-face case of the [interacting local pressure/low transfer band theorem](2026-12-02-actual-low-transfer-band-local-action-tails.md). On its qualifying periodic spatial pages at \(\beta\ge1\), lower the selected face action on every slice by a fixed fraction \(\epsilon>0\) within the proved chessboard range. In the original normalization \(e^{\epsilon\beta h_p/2}A e^{\epsilon\beta h_p/2}\) is the actual thin perturbed transfer divided by the original Perron norm, so
\[
   \|G_p A G_p\|\le C_0,\qquad G_p=e^{\epsilon\beta h_p/2}.
   \tag{1}
\]
This is an operator input, uniform in the allowed volume and face, not a bound on an unmarked rare event alone. Compatible pages and original anisotropy assumptions are exactly those in that theorem. No estimate on the original four-cell heat trace relative to a shorter period is invoked.

## 2. Pull a single thin step through the full coarse seam

Let \(V_\theta=e^{\theta(W-\inf W)/2}\ge I\). By \(T_\theta\ge e^{\theta\inf W}A^h\), \(\Lambda_\theta\ge e^{\theta\inf W}\). Consequently
\[
  \widehat A_\theta^{1/h}
  \ \le\ (V_\theta A^h V_\theta)^{1/h}
  \ \le\ V_\theta A V_\theta.                                      \tag{2}
\]
The first step is operator monotonicity of fractional powers. For the second, \(V_\theta^{-1}\) is a contraction and the power \(x^{1/h}\) is operator concave and zero at zero. Apply the contraction form of the [Hansen–Pedersen Jensen inequality](https://arxiv.org/abs/math/0204049) to \(V_\theta A^h V_\theta\) and conjugate back.

An independent resolvent derivation fixes the order without assuming the operators commute. Write \(X=V B_0 V\) with \(V\ge I\), \(B_0=A^h\). For \(s>0\),
\[
 V^{-1}X(X+sI)^{-1}V^{-1}
 =\frac{B_0-B_0(B_0+sV^{-2})^{-1}B_0}{s}
 \ \le\ B_0(B_0+sI)^{-1}.
\]
This follows from \(V^{-2}\le I\) and inverse order; the identity follows by factoring \(X+sI=V(B_0+sV^{-2})V\) and expanding the noncommutative parallel sum. Integrate against \(\sin(\pi/h)s^{1/h-1}/\pi\) for \(h>1\), using the standard positive resolvent integral for fractional powers (spectral theorem and scalar beta integral). At \(h=1\) the second inequality is equality. This proof does not require bounded inverses of the compact transfers; only positive shifted inverses occur. In particular, applying the inequality with the inverse orientation of the seam contraction would be wrong even for scalars.

Since \(G_p\) and \(V_\theta\) are commuting gauge-invariant multiplications, (1)–(2) give the one-step seam estimate
\[
 \|G_p\,U_\theta e^{-aK_\theta/2}\|^2
    =\|G_p\widehat A_\theta^{1/h}G_p\|
    \le C_0\,e^{\theta\,\mathrm{osc}(W)} .
\]
The elementary bound \(x\exp(-\epsilon x/2)\le 2/(e\epsilon)\) at \(x\ge0\) now pays each price; taking the triangle inequality before the sum gives, for \(\widetilde W_\theta=U_\theta^* W U_\theta\),
\[
 \boxed{\ \|\widetilde W_\theta e^{-aK_\theta/2}\|
    \le \frac{2 K_0\sqrt{C_0}e^{\theta\,\mathrm{osc}(W)/2}}{e\epsilon\,\beta}
    =:\frac{C_W}{\beta}. \ }                                       \tag{3}
\]
Here \(\mathrm{osc}(W)\le 2K_0\); one may use its uniform upper bound at \(\theta=1\) in the definition of \(C_W\). Inequalities (2)–(3) hold for the genuine polar state of the seam, not a thin-step state relabeled as the coarse eigenstate. The estimate allows all exterior fields and has no uniform pointwise smallness premise about \(W\).

## 3. Actual endpoint probabilities and the signed clock contraction

For any Hilbert–Schmidt anchor \(y\), conjugating by real-time powers of \(H_\theta\) preserves the norms carrying the thin energy weight. Thus for every \(v\in\mathbb R\)
\[
\begin{split}
 \|W U_\theta e^{ivH_\theta}y\|_2
       &\le (C_W/\beta)\|e^{aK_\theta/2}y\|_2,\\
 \|y e^{ivH_\theta}U_\theta^* W\|_2
       &\le (C_W/\beta)\|y e^{aK_\theta/2}\|_2 .
\end{split}                                                       \tag{4}
\]
The formula applies on the indicated weighted domains, or is an extended upper bound if those norms are infinite. Squares are the actual unnormalized log-polar endpoint moments of \(W\). For the comparison of clocks we may use \(W\), without subtracting the ordinary Gibbs mean: any scalar part of \(\dot H_\theta\) drops from \(R_{\dot H_\theta}-L_{\dot H_\theta}\). This does not authorize ignoring the scalar normalization derivative of the source anchor itself. For a normalized anchor the ratios in (4) are literal moments against the two [positive terminal probabilities](2026-12-12-wilson-near-cone-rare-seam-guard.md).

Use the exact log derivative of the four-seam law:
\(\dot H_\theta=-\tau^{-1}\int \alpha_{\tau s}(\widetilde W_\theta)\,\pi/[2\cosh^2(\pi s)]\,ds\), with \(\alpha_u\) original physical unitary conjugation; the sign of \(s\) is immaterial. In the Hilbert space of Hilbert–Schmidt marks let \(\mathscr L_\theta=R_{H_\theta}-L_{H_\theta}\) and \(F_\theta=f((\mathscr L_\theta-\omega_0(p))/\delta)\) for real smooth compactly supported \(f\). Take spatial translation invariance of \(W\) if using a momentum annulus and multiply the original \(z_\theta\) by the fixed \(\sqrt{\chi(p)}\) to obtain \(x\); without it, use a fixed scalar \(\omega_0\). The derivative \(\dot F_\theta\) with \(x\) frozen is self-adjoint on Hilbert–Schmidt space, since every \(F_\theta\) is and the bounded log perturbation provides the Fourier-Duhamel derivative. Both time evolutions in that Duhamel formula commute with left and right functions of the current \(K_\theta\). Applying (4) under the true positive logistic average gives
\[
 \|\dot F_\theta y\|_2\le
 \frac{c_f C_W}{\tau\delta\beta}
   \big(\|e^{aK_\theta/2}y\|_2+\|y e^{aK_\theta/2}\|_2\big),
 \quad c_f=(2\pi)^{-1}\int_{\mathbb R}|t\widehat f(t)|\,dt.         \tag{5}
\]
All step and inverse-time factors are physical, including the coarse \(\tau^{-1}\), the window \(\delta^{-1}\), and the genuinely thin \(a\) in the weights. This estimate is nonperturbative in the depth \(h\).

Now put \(b=F_\theta x\), with the Fourier test restricted to an original frequency band \(|E_i-E_j|\le\Omega\) for the chosen momenta; for instance \(\Omega\) is finite for a fixed momentum annulus and \(\delta\le1\). At each \(\theta\), let \(b_{\le M}\) be the part of this *tested* vector with \(\min(E_i,E_j)\le M\) in vacuum-relative energies and \(b_{>M}=b-b_{\le M}\). All frequencies and the complete source continue to determine \(x\). In the derivative of the squared readout, partition only its clock summand:
\[
 \partial_\theta\|b\|_2^2
   =2\operatorname{Re}\langle b,\dot F_\theta x\rangle
     +2\operatorname{Re}\langle b,F_\theta\dot x\rangle .
\]
By self-adjointness move \(\dot F_\theta\) onto \(b_{\le M}\), whose two energies are both \(\le M+\Omega\). This yields the **one-sided** bound
\[
 \boxed{\quad
 |2\operatorname{Re}\langle b_{\le M},\dot F_\theta x\rangle|
 \le \frac{4 c_f C_W e^{a(M+\Omega)/2}}{\tau\delta\beta}
       \|b_{\le M}\|_2\|x\|_2.\quad}                               \tag{6}
\]
No derivative of a moving hard projector was taken: this is a pointwise decomposition of a derivative of the full readout. It neither discards high-source-to-low-test transitions nor projects the two sides of the signed comparison before differentiation. Formula (6) is uniformly small in \(\beta\) for \(a M\) bounded and \(\tau\delta\) bounded below, including \(R\) fixed while \(\tau\to\infty\) and a shrinking window \(\delta\asymp\tau^{-1}\), conditional on an original normalized source budget. In contrast, treating both ends by the thermal collar alone would need a moment order proportional to \(\tau/R\). The alternative whole-clock estimate uses the actual one-step moments of \(b\) or \(x\) in (5), with no artificial thermal normalization. It is not claimed that such source-specific moments are controlled throughout the physical limit.

## 4. The full finite comparison reduces to an unweighted hot-tested debit

On the intersection of these pages with the [original finite-period bare one-face tail](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md), the full signed anchor derivative is also paid without assuming \(R/\tau\) is bounded below. Let \(v=W-\pi_\theta(W)\), \(m_{\theta,p}=\|v\|_{L^p(\pi_\theta)}\), and \(S_\theta=\|Z_\theta^{-1/8}e^{\theta W/2}D\|_8\) as in the prior finite comparison. Its exact same-period heat and core bounds give
\[
 \|x\|_2\le S_\theta,\qquad
 \|\dot x\|_2\le S_\theta[m_{\theta,8}
        +(L/\tau)m_{\theta,B/L}+(R/\tau)m_{\theta,B/R}].
\]
The original bare tail pays \(\|h_p\|_{L^p(\pi_0)}\le C\min(p/\beta,1)\). The four true seam changes are bounded-strength multiplications, so the path Radon–Nikodym derivative is bounded by \(e^{4\mathrm{osc}(W)}\), independent of \(h\) and the volume. The triangle inequality over the plaquette prices and centering therefore give \(m_{\theta,p}\le C(K_0)\min(p/\beta,1)\), uniformly also for signed coefficients with total absolute weight bounded by \(K_0\). Since \(B=4\tau\), \((s/\tau)m_{\theta,B/s}\le 4C(K_0)/\beta\) for *both* \(s=L,R\), even as \(R/\tau\to0\). Hence \(\|\dot x\|_2\le C(K_0)S_\theta/\beta\). This step uses the pre-existing thermal estimate with its small heat-derivative factor; it does not attempt to apply the same cancellation to the clock.

For the remaining clock pairing on \(b_{>M}\), the elementary bounded log-derivative estimate is \(\|\dot F_\theta\|_{2\to2}\le 2c_f\|W\|_\infty/(\tau\delta)\). With \(J_\theta=\|F_\theta x\|_2^2\), combining the anchor estimate, (6) and that bounded derivative gives
\[
 |\dot J_\theta|
 \le C S_\theta\left[
   \frac{\|b\|_2}{\beta}
   +\frac{e^{a(M+\Omega)/2}\|b_{\le M}\|_2}{\tau\delta\beta}
   +\frac{\|b_{>M}\|_2}{\tau\delta}\right].                       \tag{7}
\]
Constants can depend on the declared bounded tilt, bare moments, and fixed filter, not on the short guard or coarse depth. This is a finite comparison on integrating \(0\le\theta\le1\). It requires an original normalized separated source budget \(S_\theta\) just as before; the prior inner-blank comparison derives it from one original-law budget only where its hypotheses are met. There is no claim that either \(S_\theta\) or the hot term is uniformly bounded/small in the full ordered limits. In particular the hot term in (7) currently uses the elementary operator bound instead of a spectator-canceling one. The gain is that only an *unweighted* norm of the original hot component **after** the actual frequency test is needed there. A bound for the original unfiltered hot population, shortened-period partition, or unrestricted energy moment is sufficient but not necessary. If \(S_\theta\) is bounded, \(\tau\delta\) is bounded below, and \(a(M+\Omega)\) is bounded, a cutoff with uniformly vanishing \(\|b_{>M}\|_2\) thus genuinely prices the entire comparison.

## 5. Necessary falsifications and precise remaining obligation

- **Rare normalized source.** The previous strictly positive four-state seam model still falsifies paying this with bounded ordinary Gibbs moments. If the rare-site price \(P\) in that model is read as \(h_p\), (1) would require \(e^{\epsilon\beta}\langle1|e^{-aH_x}|1\rangle=O(1)\); the matrix element tends to \(e^{-a q_x}\) and the uniform claim fails. The exact interacting one-face input is what forbids that rare-site amplification for the admitted thin-energy part. We have not shown that (1) alone forbids all concentration on energies outside that part.
- **Extensive genuinely gapped spectators.** Tensor the actual marked component with \(m\) independent copies of a compact, positive Wilson spectator with a definite finite-regulator gap and at least one excitation. The literal source tensors with identity in the core; its unweighted normalized correlation and separated-source norms retain the unchanged spectator cancellation. The additional *right* squared norm in (5), before any spectral test, gains the \(m\)-th power of \(\operatorname{Tr}A_{\rm spec}^{4h-1}/\operatorname{Tr}A_{\rm spec}^{4h}>1\), with \(\|A_{\rm spec}\|=1\). This holds identically for the left norm. Thus the thinner single-step weight does not justify an extensive heat-trace hypothesis. Such spectators could also move an unchanged source wholly above any fixed total energy cutoff in probability. One must pay the tested hot piece by a **source-local** estimate or retain the signed crossed cancellation, not by assuming global bounded heat capacity.
- **Massless, logarithmically soft and hidden states.** The root and clock inequalities do not require a spectral gap. Transverse Maxwell is not excluded by an upper bound on change with a seam tilt: a surviving independent soft factor can carry arbitrarily small energy without any contribution to a perturbation in the active factor. The same limitation applies to logarithmically improved gapless spectra and to states with no scalar overlap. No inverse moment follows from (6); even setting \(W=0\) makes the debit exactly zero while leaving the original spectral measure unchanged.
- **Coherent and signed neutral dynamics.** All exterior means, the exact originally signed core and its phase interference stay in \(x\); no perimeter division, clipping, entrywise magnetic positivity, or small-curvature approximation was used. The estimate for the cold projection is not a bound on the covariance of retained exterior means. Magnetic signed cycles and concentrated upper-spectrum source directions can therefore still survive. No inference about absolute scalar response is justified by the fact that its clock correction can be small.

**Next decisive estimate.** Use the explicit one-step source weight in (5) or the signed crossed form to bound the native tested hot contribution without charging spectators. Keep the independently required separated source budget, and obtain an actual upper bound on the original timelike shell or ambient neutral covariance. The inverse-5/2 stress moment, null exclusion, common dense-family threshold and continuum construction remain open.

[Reproduction](verify-wilson-microscopic-source-clock.mjs): 4,800 exact rational resolvent cases, 448 noncommuting fractional roots, 448 seam-weighted and 448 thin-clock checks, 2,240 real-time phase checks and 64 spectator controls. These are independent internal checks of the analytic mechanism, not four-dimensional numerical experiments, external peer review or scientific-priority evidence.

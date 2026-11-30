# Which part of the actual trace can saturate its midpoint bound?

**2026-11-30. Ordered Wilson limits, same real reflected trace packet. A sharper bound and a phase-mixing warning, not a gap theorem.**

The [inverse-square midpoint bound](2026-11-30-periodic-midpoint-unconditional-polynomial.md) charged the entire unfiltered separated signal. Only its non-decaying part can pay that rate in the ordered limits. Moreover exact zero-frequency weight can be removed before applying the bound. This leaves a specific question about *near-zero but nonzero* finite-period transfer frequencies.

## Statement and proof

Use the previous periodic transfer conventions. At each cutoff and period subtract the real one-point mean from the packet, equivalently replacing its self-adjoint block B by B minus the mean times the free block T^b. This does not change H at any separation: each difference in the unfiltered two-point function is the same constant, and the inserted free block changes only the zero-frequency sector. Call the new separated correlation C_c. Its nonnegative measure at the fixed baseline t_0 is ν(dω) = cosh(Dω) μ_c(dω), with D the distance of t_0 from the free-corridor midpoint. Define z = ν({0}), including **all** exact equal-energy matrix elements, not just the vacuum. Thus for any grid-valid 0 ≤ s ≤ D,
\[
 C_c(t_0+s)-z
 =\int_{\omega>0}\frac{\cosh((D-s)\omega)}{\cosh(D\omega)}\,d\nu
 \ \ge\ e^{-s\delta}\nu((0,\delta]).
\]
The pointwise inequality follows by writing the ratio as
\(e^{-s\omega}(1+e^{-2(D-s)\omega})/(1+e^{-2D\omega})\).
Fixed physical times and fixed spacing Δ can be matched by the grid as in the separated calibration; equivalently one may take convergent grid representatives of the already separated tests.

Write
\[
 P=\lim_{s\to\infty}C_{c,\infty}(t_0+s),\qquad
 Z_*=\liminf_{p\to\infty}\liminf_{N\to\infty}z_{N,p}.
\]
The first exists: for each pair of fixed separated times positivity orders the two C_c values once the period is large enough, and this survives the two limits. The second is between 0 and P, since z ≤ C_c(t_0+s) for every fixed s at large period. The required fixed noncontact ordered limits for C_c use the same two-point limits as in the preceding note plus the one-point limit. Then, with the same nearest grid midpoint t* and the same fixed second difference,
\[
 \limsup_{p\to\infty}\limsup_{N\to\infty}
 D_{N,p}^{2}H_{N,p}(t^*) \ \le\ K\Delta^2(P-Z_*),
 \qquad K=\max_{x\ge0}\frac{x^2}{\cosh x}.
\]
Indeed the midpoint multiplier against ν is
\(2(\cosh(\Delta\omega)-1)\cosh(\epsilon\omega)/\cosh(D\omega)\).
For each fixed δ>0 its D²-scaled supremum on ω≥δ tends to zero; the separated C_c(t_0) bounds the available mass in the ordered limits. For the whole line the scaled supremum tends to KΔ²: put x=Dω, use local uniform convergence and the cutoff-uniform tail envelope \(2\Delta^2x^2 e^{-x/2}\) when \((\Delta+\epsilon)/D\le 1/2\). The unique positive maximizer solves x tanh x=2 and K≈1.06444415665. Combining with the low-frequency estimate first at fixed s and δ, then sending δ down to zero and s to infinity, gives the bound without exchanging a moving-time limit with the UV limit. The positive fixed H(t_0) likewise allows a normalized version, dividing the right-hand side by H_\infty(t_0).

## What this does and does not reduce

If the actual centered mixed trace clusters (P=0), this improves the prior O(D^-2) midpoint to o(D^-2), with no need for a clustering rate. If P>0, the same improvement follows if that entire plateau is accounted for by exact equal-energy finite-period weight. Exact diagonal subtraction is an identity, **not** evidence that the latter condition holds.

Do not insert the selected-phase centering in place of mixed centering. The [pinned public statement, Reconstructed.mixture and TraceTest.centered](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/ChallengeSpec.lean#L117-L174) mixes character-dependent correlations for the unselected Wilson limit and centers the stress trace in the selected vacuum. Even with clustering in each phase, a mixture can retain the variance of the phase-dependent one-point means after subtraction of the common mean. Positivity, monotone convergence under the integrable separated first correlation, and the phase spectral theorem give that variance formula when the phasewise reflected trace correlators have the corresponding vacuum limits. No equality of all phase means or lower estimate on actual z has been established here.

**Why the distinction matters.** Positive spectral examples with identical fixed-separation limit \(P+e^{-s}\) can put their plateau mass P at ω=0 at every period, or at ω=x_*/D, where x_* maximizes K. Use weights at t_0, with the remaining unit mass at ω=1 in both examples. In the first case the plateau contributes nothing to H; in the second it contributes \(D^2H(t^*)\to K\Delta^2P\). A fixed positive curvature baseline can be kept in both cases. Stable numerical checks at D=20,100,1000,10000 with Δ=P=1 give 1.0653922, 1.0644820, 1.0644445, 1.0644442 in the drifting case. These are exact positive cosh-measure examples, not claims about the Wilson transfer spectrum. Even an apparently gapped fixed-delay curvature cannot distinguish a plateau of the first type from the second.

**Next Wilson input:** determine whether the actual trace one-point expectation is character-independent. If not, identify which finite-torus transfer terms carry the mixed plateau, testing exact-zero versus frequencies of order 1/D. Neither the refined bound nor either conditional improvement gives exponential decay or a Yang–Mills mass gap.

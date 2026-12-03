# A local energy-charge route to the first missing trace moment

2026-12-01. The projected charge criterion is exact in the assessed continuum phases; the full mixed measurement below is sufficient only. No new estimate of its Wilson rate is claimed.

## Use the actual normalized charge, rather than an increasingly boosted source

At [the construction pin](https://github.com/yang-mills-group/OpenAI-YM-20261028/tree/3456e5e75cf8d4cd558955a5c7638fba2d68f464), [Charge.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/EveryPhase/Charge.lean#L37-L91) uses a real compact time profile of integral one and a compact spatial cutoff equal to one on a causal reservation. Its [local_action](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/EveryPhase/Charge.lean#L139-L173) identifies the localized charge commutator, with its exact translation normalization and arbitrary exterior word vectors. [Implement.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/EveryPhase/Implement.lean#L38-L90) extends the derivation to words and retains the actual tensor data in every phase. This is the normalized Ward action, not a bound on the vacuum fluctuations of the approximating local charges. For background on the distinction, see [Buchholz et al., charge delocalization](https://arxiv.org/abs/hep-th/0011015), concerning electric charge, not this stress-moment calculation.

Fix in physical units a real smooth compact spatial function g equal to one around the origin, and a nonnegative smooth compact time function f of integral one, with support sufficiently short that |f̂(E)| is bounded below for |E|≤2. Define g_R(x)=g(x/R), R≥1. On any fixed compact word, the causal reservation condition for the translation charge Q_R=T_{00}(f g_R) holds for all sufficiently large R. For example, one may choose a real smooth radial g with zero spatial integral, by subtracting a disjoint outer bump: g still equals one on a growing central ball. No sign condition on g occurs in the reservation.

As in [the projected scalar stress measure calculation](2026-12-01-first-missing-trace-moment-boosted-test.md), let σ denote the trace invariant-mass-squared measure in one phase, and λ=s⁻²σ on 0<s≤1. Project Q_RΩ onto the translation-cyclic scalar trace space and to 0<s≤1. The scalar coefficient of T_{00} relative to the trace is −|k|²/(3s); the trace has no nonzero null orbit and the projection here excludes the vacuum. The squared norm S_R of this projection is, with a consistent fixed Fourier normalization,
\[
 S_R=\frac{1}{18R}\int_{(0,1]} \lambda(ds)
 \int_{\mathbb R^3} \frac{|q|^4|\widehat g(q)|^2
            |\widehat f(\sqrt{s+|q|^2/R^2})|^2}
             {\sqrt{s+|q|^2/R^2}}\,d^3 q .
\]
Indeed \(\widehat g_R(k)=R^3\widehat g(R k)\), and the squared Fourier factor, d³k and |k|⁴ give R⁶R⁻³R⁻⁴=R⁻¹. This requires no boost or time interval growing with R.

The ratio \(\sqrt{s+R^{-2}}/\sqrt{s+|q|^2R^{-2}}\) is bounded above by max(1,1/|q|) and is bounded below on any compact q annulus away from zero. Since a nonzero compact g has analytic Fourier transform, an annulus in 0<|q|<1 has positive integral of |ĝ|². The narrow f then gives a positive uniform lower multiplier there. Consequently, with constants depending only on the chosen profiles,
\[
 S_R\asymp R^{-1}\int_{(0,1]}(s+R^{-2})^{-1/2}\lambda(ds).
\]
In particular S_R=o(1) by dominated convergence against finite λ. By dominated convergence when the inverse moment is finite, and Fatou when it is infinite, the extended limit is
\[
 \lim_{R\to\infty} R S_R
  = \frac1{18}\Big(\int |q|^4|\widehat g(q)|^2d^3 q\Big)
      \int_{(0,1]}|\widehat f(\sqrt{s})|^2 s^{-1/2}\lambda(ds)
\]
in [0,+∞]. Thus \(S_R=O(R^{-1})\) if and only if the missing third spatial derivative is finite. For example the previously identified comparator Λ(s)=√s gives \(S_R\asymp(\log R)/R\); the slower comparator Λ(s)=1/(1+log(1/s)) gives \(S_R\asymp1/\log R\), by splitting at R⁻² for the lower estimate and at R⁻¹ for the upper estimate. Both vanish without satisfying the needed rate. The calculation applies to the mixture after integrating the positive measures; it does not deduce a uniform-in-phase moment.

## A genuine separated Euclidean sufficient test without any vacuum subtraction

Choose the signed g above with integral zero. Every phase vacuum mean of the smeared T_{00} then vanishes exactly by translation invariance; there is no need to difference in time and accidentally suppress the desired soft weights. Use a nonnegative smooth unit-integral Euclidean time profile a supported in [δ,D] with δ>0, and reflect the full T_{00} packet about time zero. \(T_{00}\) has even time-reflection parity and the two temporal indices give \(M_{00}=T_{00}\) in [the pinned Wick conventions](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/EveryPhase/Tensor.lean#L19-L27). The scalar soft part of the reflected correlation \(C^E_R\) has the same formula with \(|\widehat f(E)|^2\) replaced by \(|\int a(t)e^{-Et}dt|^2\). The latter is bounded above globally and bounded below on the same compact energy range used above. Positivity of the full reflected correlation therefore gives the sufficient condition \(C^E_R\le C/R\). This would bound the scalar soft component even if one could not compute the nonlocal projection directly. The actual compact pair has support away from coincidence; for each fixed R it is an allowed separated test in the [assessed Wilson hierarchy, §4.3 and §5](https://alexisdpc.github.io/yang-mills/references/assessment-1-2026-11-10.pdf). Keep the prescribed mesh-then-volume order at each fixed R. This does not authorize exchanging those limits with R→∞, nor is the Euclidean time-smeared vector itself the Minkowski local charge commutator.

## Why the readily measurable full rate is strictly stronger

An ordinary local massless free real scalar provides a normalized-translation control, unlike the previously used generalized-free tensor without a generator. Start with the canonical normally ordered stress tensor and add a nonzero real multiple of the identically conserved tensor \((\eta_{\mu\nu}\Box-\partial_\mu\partial_\nu)\phi\). Its linear contribution to T_{00} is \(-\nabla^2\phi\); in Q_R integrate by parts to obtain a smear of \(\phi\) supported where \(\Delta g_R\) is nonzero. That shell is spacelike to the fixed local word once the cutoff radius is admissible. Thus the added term does not change the normalized local translation commutator. Its trace is \(\Box\phi=0\); the nonzero canonical trace is \(-\frac12\Box:\phi^2:\), whose λ is proportional to constant Lebesgue density near zero by two massless particle phase space. To see the constant, in the timelike rest frame the two spatial momenta are opposite and the radial \(r^2\,dr\) cancels the two 1/r factors, leaving the energy delta \(\delta(\sqrt{s}-2r)\) with fixed Jacobian. The scalar inverse half-moment is finite.

Yet the improvement adds a one-particle null contribution to the full T_{00} local charge, disjoint from the quadratic two-particle contribution. Its squared norm converges to a strictly positive constant times \(\int |q|^3|\widehat g(q)|^2d^3q\). This follows from the same scaling with E=|k| and \(\widehat f(0)=1\); the Euclidean reflected multiplier has the same limit at E=0. In particular, even with a normalized local translation generator, this readily measured full \(O(1/R)\) sufficient test is not necessary. This is a different, ordinary free-field control, not the calibrated Wilson tensor, and does not exclude the scalar estimate in Yang–Mills.

## Decision

The first missing inverse moment now has a test based on large smooth spatial charges at fixed, separated physical times, avoiding a varying boost and eliminating phase means without a time difference. Source geometry and the projected scaling were independently checked; 125 numerical kernel-ratio checks agree to floating-point accuracy. No value or rate for the Wilson correlation has been inferred. The next question is whether the Wilson construction has either a radius-uniform \(1/R\) estimate for the full signed charge correlation or a positive scalar-sector isolation that is qualified before the R limit. The normalized local commutator alone is not such a bound. Even the missing moment, if proved, would be a finite trace derivative, not a mass gap.

# Exact moment matching suppresses the conditional mean discrepancy of a nonlinear block

2026-12-02 UTC. A full-strength, actual one-block comparison against a positive capped law. The gain is relative to the surrogate's **single-edge total variation cost**, not relative to the normalized physical trace.

Fix a specified earlier curved predictor Q with common quiet routes inside half a fixed small comparison margin. Use the source F that is the expected normalized trace of one predicted plaquette after the actual site/bond tag draws, conditional on the inherited field U. The expectation is bounded everywhere. On the quiet chart the selected branches are deterministic and F is the analytic scalar of the [uniform polynomialization](2026-12-02-quiet-analytic-predictor-growing-moment-match.md). Full-strength immediate output noise, if included, multiplies this source expectation by its fixed fundamental moment to the fourth power; it is unchanged in the two comparisons.

Let \(\mu,\nu\) denote the actual central noise and the positive capped matching law of that calculation, with fixed cap chord \(u\) smaller than a small fraction of the chart margin, and matching degree K to be chosen. Couple each fine edge maximally and independently between the two laws; write \(d=\|\mu-\nu\|_{\rm TV}\). The marginal densities differ only above the cap and on the small price body \(y=\lambda x\in[1,2]\). On a mismatch the capped value is necessarily in that core; the original value can be larger. The body correction is eventually less than half its actual density there, so the capped marginal is bounded above by \(1.5\mu\), with the Gaussian chord upper and sub-Gaussian coordinate bounds uniform. Its fundamental mean is exactly the same when \(K\ge1\).

Use the same chosen fine gauge for the two locally inherited fields \(U=WQ\), \(\widetilde U=\widetilde W Q\). Denote by C an actual mismatch in the full deterministic predictor footprint, and by A an escape of either field from the quiet chart. On \(C^c\) the actual readings and all polynomials are identical. For a particular marked mismatched edge, the chance its original value exceeds a fixed fraction of the margin is at most \(Ce^{-c\lambda\delta^2}\), where \(\delta\) denotes that fixed margin up to constants. Otherwise condition on the two marked values. Their fixed factors in any simple route have small chord; all other marginal noises are independent with unchanged central laws. The [paired route pricing argument](2026-12-02-paired-route-exception-pricing.md) and product concentration apply to both sides, so
\[
 \Pr(A\cap C\mid Q)\le CH^4e^{-c\lambda\delta^2}
                +CH^{12}d\,e^{-c\lambda\delta^2/H}.
\]
This upper uses the actual discrepancy event, not the generally much larger chart failure probability alone. All required routes include the connectors, and \(\lambda/H\) is assumed large enough for the stated margin.

Conditional on Q, the total route-degree K polynomial \(P_{\le K}\) has identical expectations under the two laws by exact per-edge matching, without conditioning on the noise-dependent good event. Thus
\[
 E[F(U)-F(\widetilde U)\mid Q]
   =E[(F-P_{\le K})(U)-(F-P_{\le K})(\widetilde U)\mid Q].
\]
On \(C\cap A^c\) the right side integrand is bounded by \(Cq^{K+1}\) for some fixed \(q<1\), with probability at most \(CH^4d\). On the paired escape the integrand is bounded by \(CC_0^K\) using the globally bounded polynomial growth envelope plus the actual bounded F. Choose
\[
 K=\left\lfloor\min\{\kappa\lambda/\log\lambda,\ c_*\lambda/H\}\right\rfloor,
 \qquad 0<\kappa<x_0=u^2/2,
\]
and choose \(c_*>0\) sufficiently small compared to the chart tail and \(\log C_0\). Then \(C_0^K e^{-c\lambda\delta^2/H}\le e^{-c'\lambda/H}\); also \(C_0^K=e^{o(\lambda)}\). With fresh constants,
\[
 \big|E[F(U)-F(\widetilde U)\mid Q]\big|
 \le CH^{12}d\,e^{-c K}+CH^4e^{-c'\lambda\delta^2}.
\]
This can improve on paying the footprint's total variation outright **for this matched law in the specified quiet comparison**. It is not claimed to outperform every unmatched clipping rule: the law used here has its own \(d\) and changing K also changes that law. It bounds a conditional *mean*, not the paired random difference itself. For a nonquiet Q the trivial paired mean bound \(CH^4 d\) still applies, but no stronger weighted expectation over the full prior is proved.

This bypasses the blanket chart escape and zeroes the leading polynomial difference in an actual nonlinear source. The next needed estimate is a useful counterpart for the masked and forced physically normalized trace and for errors propagated through arbitrary terminal depth. No such upgrade follows from this local expected plaquette result; long-loop relative amplification can still occur for unmatched clipping, and no interacting decay, mass generation or dense-state claim follows. Independent internal review checked the pairing, exact cancellation and exponent choices.

# Exact thermal Wick subtraction still leaves a continuous soft quartic channel

December 4, 2026 UTC · Track A / D1 · base `dabdbfaa2c5d61ab9c52065d3514d7ae58525733`. Follow-up to the [mismatched spatial and temporal regressions](2026-12-04-maxwell-spatial-temporal-quartic-regression-mismatch.md). This comparator makes the **stronger** subtraction exactly: use true thermal Wick order to remove all quadratic chaos. At exact zero spatial momentum, a pure quartic still has a continuous regular thermal scattering contribution down to zero frequency. The patch has a controlled, vanishing contribution to the resolved statistic as the period grows, distinct from its divergent fixed-period unregularized inverse moment. Additive research supplement; no replacement of the last scheduled receipt.

## 1. Original periodic curvature measure and quartic signal

Use unit-mesh free noncompact Maxwell, a spatial curvature F_12 of one color, and fixed integer period N, taking the spatial thermodynamic limit first. Work on gauge-invariant curls. Write q_i=2sin(p_i/2), E(p)=2asinh(|q|/2), b(p)=(q_1²+q_2²)/(2sinh E(p)), and n_i=(exp(N E_i)−1)⁻¹. The exact periodic curvature propagator at momentum p is the standard two-exponential periodic image sum b[(1+n)e^(−tE)+n e^(+tE)] for 0≤t≤N. This follows from inversion of the same Gaussian temporal difference operator at the original period. The underlying dispersion is not a replacement of the thermal state by a vacuum.

Let W(x)=:F_12(x)^4: with the **original-period** one-face variance used in the Wick polynomial. Its covariance is 24 times the fourth power of the curvature covariance. Expand that power and sum over spatial displacements. In the two-positive/two-negative temporal exponential term label the two negative legs by reversed spatial momentum (the amplitude and dispersion are even). At zero total momentum the resulting signed-frequency push-forward has coefficient 144 and weight
```
b_1 b_2 b_3 b_4 (1+n_1)(1+n_2)n_3 n_4 dp_1 dp_2 dp_3/(2π)^9,
p_4=p_1+p_2−p_3,     Δ=E_1+E_2−E_3−E_4 .
```
The other terms are nonnegative in their own push-forwards. Exchanging incoming and outgoing gives the partner frequency −ω with weight e^(−Nω) times the weight at +ω. This detailed-balance relation follows directly from n/(1+n)=e^(−NE), with unit Jacobian of the exchange. It applies to the exact original law and to any chosen chart-plus-mirrored-partner restriction.

## 2. Regular resonance and scale of its density

In the Brillouin interior choose p_1=p_3=(r,0,0), p_2=p_4=(0,r,0), 0<r<π/8. Then Δ=0 with every b_i positive. ∂Δ/∂p_(3,1)=−sin(r)/sinh E(p_1)≠0 because the p_4 derivative in that direction vanishes. The eight remaining coordinates together with Δ therefore give a regular chart. A small compact local patch with smooth positive cutoff near its center gives a continuous positive density for both signs of Δ near zero. This is more than an exact zero-frequency atom: for each fixed original N after the spatial thermodynamic limit the positive raw density on a sufficiently small interval is bounded from below, and any inverse-frequency moment with exponent at least one there diverges. At finite spatial volume the momentum measures are discrete and this conclusion does not follow.

For large N use r=1/N and rescale p_i=u_i/N on a common small patch. Then N E(u/N)→|u| in C¹ on this patch (all momenta stay away from the rescaled origin). The nonzero resonance derivative is uniformly bounded away from zero. Bose occupation factors converge continuously to positive finite values; each b_i is Θ(N⁻¹) on the scaled support. Three independent momentum integrals cost N⁻⁹; four curvature multipliers cost N⁻⁴; converting density in NΔ to density in Δ restores N. A sufficiently small compact product window in the coarea coordinates gives a subdensity **Θ(N⁻¹²)** uniformly for 0<ω<c/N. For an assigned smooth chart cutoff the corresponding rescaled density has a finite, positive coarea limit on a smaller interval by the same coordinate change. These are partial-density assertions and only a lower bound for the whole free scattering measure. No claim that the entire pure quartic density has this global asymptotic is made.

## 3. Distinguish the resolved original-period test

For the instantaneous slice mark sampled every fixed b steps, take N=bM compatible and keep the original circle. Its paired time signal for a positive-frequency pair is r^m+r^(M−m), r=e^(−bω), including its actual coincident term. The discrete cosine sum for any nonzero node q=2(1−cos θ) is
```
(1−r^M)(1−r²)/[(1−r)²+r q].
```
The same-block term cancels in the negative third divided difference. With the four lowest nodes q_l and physical scaling b^7, this instantaneous-mark convention gives the positive kernel
```
K = b^7 (1−r^M)(1−r²)r³ / Π_l [(1−r)²+r q_l].
```
This is obtained directly from the two orientations, not by identifying the instantaneous mark with an arbitrary h-step padded packet. For v=Nω in a fixed positive compact interval its multiplier divided by N^7 tends uniformly to
```
2v(1−exp(−v)) / Π_(l=1..4) [v²+(2πl)²].
```
Therefore on a fixed interior scaled bin 0<v_1≤Nω≤v_2<c, the selected chart contribution to this *resolved* original-period response is **Θ(N⁻⁶)**: kernel N^7, density N⁻¹² and bin width N⁻¹. This is a positive contribution tending to zero, not a lower bound diverging with N and not a global upper estimate. At any fixed finite N the resolution removes the low-frequency divergence of this patch (the kernel vanishes quadratically at zero); the raw unregularized inverse moment is a different object.

The positive thermal scattering continuum here survives at exact zero spatial momentum with **complete** Wick removal of lower chaos. It is distinct from the previous two-mode rectangle example whose zero-momentum scattering is an atom. It does not force divergence along a vacuum-first limit or establish the behavior of the complete resolved statistic. It is also not a statement about the literal compact Wilson stress trace or the native invariant measure. The remaining original-law research obligation is to justify the ordered vacuum/period passage for the actual native source or price its interacting near-degenerate thermal weights; exact common subtraction or zero momentum alone is insufficient.

Independent reproduction with [fixture](verify-maxwell-pure-quartic-thermal-zero-momentum.mjs) passed 5,400 exact rational paired-kernel checks, six momentum derivative calibrations and 72 finite lattice scaling comparisons. Initial small-M numerical tolerances were adjusted to the declared grid-scale accuracy; the final exact identities and analytic N scaling supply the proof. A separate internal reader checked the detail balance, coarea derivative and resolved exponent. No external review, deployment or frozen manuscript edit.

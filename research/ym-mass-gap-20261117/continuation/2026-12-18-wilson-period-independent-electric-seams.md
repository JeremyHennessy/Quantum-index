# Period-independent electric-tail bounds on the original Wilson seams

December 18 UTC · Track A. Same finite cubic compact SU(2) Wilson transfer and the same Gauss projection as [the integer-period estimate](2026-12-18-wilson-native-step-electric-source-tail.md). The previous absolute Taylor expansion paid Nqb for the entire time circle. Here the ratio is bounded **pointwise in the unmarked exterior**, then integrated against the actual positive Wilson law. Constants have no dependence on integer period N or spatial volume. No physical spectral gap is used or proved.

## 1. Kinetic midpoint: replace exactly one temporal kernel

In temporal gauge represent the physical trace of (KM)^N by positive one-link convolution kernels K_e, spatial multipliers, and an average of the time-boundary gauge twist over all vertices. A degree projection Q_k=1_{n_e≥k} at a kinetic midpoint commutes with K. By cyclicity it replaces only that temporal kernel by Q_k K_e; all other factors, including Gauss averaging, are identical. At twisting boundaries the endpoint is gauge translated; the same uniform sup estimate still applies. With c_β=∫exp(β A(g))dg, A(g)=Re Tr(g)/2, the kernel on that link is exp(β A(uv^−1))/c_β. By its Peter–Weyl expansion, characters bounded by their dimensions, min K_e=e^(−β)/c_β and c_β≤e^β,
```
|(Q_k K_e)(u,v)| / K_e(u,v)
 ≤ e^(2β) Σ_{n≥k}(n+1)^2 λ_n(β) =: ε_K(k).
```
Thus the normalized projected trace is nonnegative and at most ε_K(k). This proof works also for N=1 and for repeated distinct kinetic kernels: pointwise ratios multiply before integration. If a measurable signed factor h depends on the retained variables, the absolute integral of the modified expression is at most product ε_K times the original marginal integral of |h|. This is not a signed relative error divided by a potentially tiny marked expectation. It is a weighted absolute inequality in the original law.

## 2. Magnetic midpoint: integrate the two actual half-staples

For N≥2 freeze all variables except the occurrence of spatial link e on one time slice, including both neighboring slices, the time-boundary gauge twist, and all other links on the marked slice. On inserting Q_k only this occurrence is doubled with its projection kernel; the other coordinates remain identified. Each side receives exactly one neighboring time kernel and half the original spatial weight on this slice. Dropping common positive constants, the two functions of that link are
```
f_−(u)=exp(ξ_−·u),  f_+(u)=exp(ξ_+·u),  u∈S³≃SU(2),
|ξ_±|≤x_s=β+qb/2.
```
Every incident plaquette contains e only once, and traces with fixed left/right transporters (including a twist) are linear real quaternion functionals of norm at most one. For N=2 the two neighbors may be the same retained slice; conditioned factors remain valid. For N=1 the endpoints of the sole temporal kernel can be the two split variables, so this second proof is not used there. Equivalently, the argument can be made in a positive pre-temporal-gauge formulation by conditioning on all temporal transporters.

The unmodified conditional integral is ∫f_−f_+du≥1 by Jensen and ∫u du=0. Constants dropped on either side cancel in the ratio. The modified integral is ⟨f_−,Q_k f_+⟩; use Q_k=Q_k*Q_k, not a positivity assumption about its coordinate kernel. Taylor powers of ξ·u of order r lie in the n≤r subspace by tensor powers of the fundamental representation. Therefore
```
|⟨f_−,Q_k f_+⟩| / ∫f_− f_+ du ≤ (Σ_{r≥k} x_s^r/r!)² =: ε_M(k).
```
Here the square is essential: both half-staples have the same high-degree requirement. All discarded factors are positive and independent of the split link variable, so replacing one site's integral and integrating yields the exact original trace bound, with any integrable exterior |h| allowed as above. A selected collection of magnetic link occurrences can be treated simultaneously where no original plaquette or cut temporal link couples two selected variables (fix twist variables first); then the conditional integrals factor and the ratios multiply. Adjacent selections with shared action factors are not claimed to factor. Gauss averaging, retained exterior correlations and all common thermal energies remain present.

## 3. Refinement consequence for the cutoff error, not for the signal

The prior [original-step derivation](2026-12-18-wilson-native-step-electric-source-tail.md) gives λ_n≤(β/2)^n/(n+1)!. For k≥max(1,2β), the ratio of consecutive upper terms (n+1)(β/2)^n/n! is at most β/(n+1)≤1/2. Hence ε_K≤2(k+1)e^(2β)(eβ/(2k))^k. For k≥max(1,2x_s), likewise ε_M≤4(e x_s/k)^(2k). At β,b=O(log(1/a_lattice)), choose k ≥ C_p[1+β+qb+log(1/a_lattice)] with sufficiently large C_p; both errors are O(a_lattice^p) for every prescribed p, **uniform in the number of lattice time steps and spatial volume**. This also controls polynomial degree moments by summing successive bounds, and any fixed polynomial loss from physical mark coefficients or a polynomial number of local terms can be paid by choosing p first. For the continuous-time limit at fixed spatial regulator β may diverge much faster and this logarithmic mesh conclusion does not apply. For simultaneous interacting marked variables we still require appropriate paired support or another comparison.

This closes the artificial full-period growth of the per-link cutoff estimate. It does not give smallness of the surviving normalized neutral spectral window, relative accuracy of a signed near-cancellation, an inverse fifth moment or a common mass gap. The method is compatible with a gapless transverse comparator, hidden low-energy sectors and arbitrary distributions of the retained exterior. Rare coherent exterior fields were not assumed small: the inequalities are pointwise in those fields. Pivot to the unchanged connected neutral signal rather than refining these cutoff constants. [Priority comparison](manuscript-partial-color/PAPER-I-CONDITIONAL-ELECTRIC-SEAM-PRIORITY-2026-12-18.md) and [exact checks](verify-wilson-period-independent-seams-2026-12-18.mjs).

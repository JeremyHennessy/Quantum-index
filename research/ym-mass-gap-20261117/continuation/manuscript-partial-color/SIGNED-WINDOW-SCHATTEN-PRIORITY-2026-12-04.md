# Signed Wilson windows: where the even Schatten restriction can and cannot be removed

December 4, 2026 UTC. Additive Track B audit. Base `fd2a81e9b3b957808328b0ab6c1b8733ea848a33`. The [frozen Wilson theorem](MANUSCRIPT.md#2-deletion-for-the-actual-compact-wilson-transfer) is unchanged. This separates established operator theory, a usable non-even window criterion, and a false generic shortcut. Neither the main manuscript's novelty status nor the mass-gap status changes.

## Primary precedents

[Barry Simon, *Pointwise Domination of Matrices and Comparison of I_p Norms*, Pacific J. Math. 97 (1981), pp. 471–475, equations (1)–(3)](https://msp.org/pjm/1981/97-2/pjm-v97-n2-p20-s.pdf#page=2) explicitly proves the even-p entrywise argument by expanding the alternating trace, and gives non-even counterexamples using a cyclic Fourier construction. [Lon Rosen, *Positive Powers of Positive Positive Definite Matrices*, Can. J. Math. 48 (1996), pp. 196–197, (1.2)–(1.3) and Theorem 1.2](https://doi.org/10.4153/CJM-1996-009-9) distinguishes the positive-minorant question (both entrywise nonnegative) from the signed minorant question and analyzes dimension restrictions for the former. [Weissenhofer, LAA 258 (1997), pp. 81–94](https://doi.org/10.1016/S0024-3795(96)00152-8) gives further finite-dimensional positive-minorant results; only the publisher abstract was accessible in this pass. The exact pointwise even-power tool used by our signed argument is established prior art. It is not a candidate original theorem or an adaptation of sequential measurement disturbance. The possible manuscript distinction is the Wilson estimate for the proper-color defect on the same original period, with complete source envelopes and clearances.

## A strict positive finite-control falsifier

For odd integer p≥3 and odd m>p, let C be adjacency of the cycle of length m. Choose 2cos(pi/m)<d<2, define A_0=dI+C and K=dI−C. Then A_0 is both entrywise nonnegative and positive definite; its least eigenvalue is d−2cos(pi/m). The signed minorant K has exactly one negative eigenvalue d−2, because the second largest eigenvalue of C is 2cos(2pi/m)<d. Also |K|=A_0 entrywise. There is no odd closed walk in the cycle shorter than m: an odd closed walk would either wrap (length at least m) or have equal numbers of +1 and −1 steps (length even). Hence expansion of (dI±C)^p gives Tr K^p=Tr A_0^p, whereas
```
||K||_(S_p)^p = Tr A_0^p + 2(2−d)^p > ||A_0||_(S_p)^p.
```
For p=3 take m=5,d=7/4, with exact cube excess 1/32. Add delta J to the envelope only, with J all ones and delta=1/100000. All entries of A=A_0+delta J are strictly positive, domination remains true, and only the constant eigenvalue moves, from 15/4 to 15/4+5 delta. Its cubic increase is less than .0022, still below 1/32. Normalize A and K by the same positive constant 15/4+5 delta. Then the envelope is a symmetric strictly positive Markov kernel and a positive definite operator. The value K_xy/A_xy after normalization is a bounded signed transition observable. Tensor powers give an unbounded ratio of odd Schatten norms, so no universal dimension-independent constant resolves a generic transfer-envelope argument. This is not claimed to realize the actual Wilson windows, with their geometry and stencil clearance. It is a control for the abstract reasoning alone.

## Two rigorously priced non-even options

Let A be the actual positive normalized Wilson transfer and Z_s=Tr A^s. Keep the original N and exact cuts.

**Factorized signed window.** If the actual signed kernel admits a factorization
```
K = A^a0 M_1 A^a1 ... M_t A^at,   a_i >= 0,  sum_i a_i = ell
```
with bounded operators M_j and the actual untouched step factors (matching slice or midpoint Hilbert spaces), then for **every** p=N/ell≥2 the bound is
```
||K||_(S_p) <= (product_j ||M_j||) Z_N^(ell/N).
```
Apply Schatten Hölder with each A^a_i at exponent N/a_i, interpreting a_i=0 as the identity in operator norm. Typical exact site insertions are multiplication operators on the physical slice by bounded gauge-invariant functions. A finite sum of such products costs the sum of their norm products. This allows mixed length windows without even replicas when the specific source has such an operator decomposition. A bounded pointwise envelope or a spanning temporal/gauge-dependent stencil does not imply the factorization, and a decomposition's coefficients may cost more than the sup norm of the original source. No such claim is made for the complete native stress trace.

**Envelope-only window.** If only |K|≤M A^ell is known, select adjacent even p_-<p<p_+, p=N/ell≥2, and t with 1/p=(1−t)/p_-+t/p_+. Interpolation of the singular-value sums between the two even trace estimates gives
```
||K||_(S_p) <= M Z_N^(ell/N) F,
F = Z_(ell p_-)^((1−t)/p_-) Z_(ell p_+)^(t/p_+) / Z_N^(1/p).
```
At an even endpoint F=1. In the periodic telescoping proof, multiply the existing sum of original-period blank defect costs by the product of these F's and the unchanged source envelopes. The interpolating cycles are an upper estimate (at other lengths); the final normalization and telescope stay at the original period. No marked rarity theorem on the artificial periods is needed for this step. Log convexity gives F≥1. At p=3 specifically F^6=Z_(2ell) Z_(4ell)/Z_(3ell)^2. The normalized toy spectrum (1, 1/2 repeated 2^(3ell) times) keeps Z_(3ell)=2 but gives F^6=(1+2^ell)(1+2^(-ell))/4, diverging. This disproves a volume-independent inference for the interpolation cost from the original partition alone; it does not say this bound is sharp for each given kernel.

## Disposition

We retain the frozen even-Schatten conditions for envelope-only signed windows unless an exact operator decomposition or a controlled thermal factor is provided. The factorized subclass extends the usable same-period calculation; this and the interpolation use standard trace ideal theory. Originality of the Wilson-specific proper-color suppression and its full signed-source applicability remains unresolved. Internal referee independently checked the odd-cycle and perturbation calculation and the thermal inflation benchmark. [Fixture](verify-signed-window-minorant.mjs) passed 72 odd-cycle, 10 strictly positive-envelope and 64 exact period checks. No external review, submission, or physical gap claim.

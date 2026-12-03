# Compare arbitrary extracted Wilson periods without matching scalar normalization

**2026-11-30. Exact Wilson reduction for the fixed spatial-difference trace. No rate for its signed response yet.**

The [two-bank Wilson seam identity](2026-11-30-wilson-period-doubling-seam-response.md) freezes the cutoff source while changing the geometry. There are two avoidable restrictions in the initial formulation: exact doubling of periods, and a common absolute normalization of the trace insertion. Neither is needed for the positive normalized trace comparison.

## Unequal handles still give one local seam

Take two independent rectangular Wilson tori at the same mesh and transverse dimensions, but with distinct positive normal widths \(P\) and \(Q\). Use widths of at least three lattice spacings to avoid degenerate faces. Cut one normal seam in each and attach old and crossed banks exactly as before. Both lower faces and both upper faces have identical transverse site sets; their normal coordinates and origins need not match. The alternate endpoints glue the two cut cylinders into a single circle of length \(P+Q\); no plaquettes inside either cylinder change. The first-label copy receives the two-packet insertion and the other need not carry one. The very same gauge-invariant local action and integrated covariance proof applies. For any larger lattice-compatible \(P'>P\), choose \(Q=P'-P\). Iterate across four axes for hypercubic endpoint periods \(P,P'\); transverse geometry changes during the sequence but each individual join has matching faces. The seams can remain far from the marks in the embedded small rectangle. This constructs comparisons between actual allowed endpoint periods at a common mesh even when there is no dyadic refinement; it does **not** give uniform response estimates over supplemental widths or intermediate rectangles.

## Remove the terminal factor from the actual matched mark

The pinned [Family.O and beta definitions](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Construction.lean#L24-L62) genuinely permit period-dependent terminal maps and Wilson coupling. For this one fundamental SU(2) trace, the [explicit scalar-plane calculation](2026-11-30-pinned-scalar-terminal-projective-test.md) gives an exact special simplification. At fixed N,
\[
 O_{N,p}(o)=k_{N,p}\,P_o+d_{N,p},
\]
with \(k_{N,p}\ne0\) real, \(d_{N,p}\) constant, and \(P_o\) the translated single local section polynomial, independent of p under a common local embedding. A spatial translation difference removes \(d_{N,p}\) at each anchor before any pairing. The same rounded fixed-grid packet can be embedded in all sufficiently large periods at this N: no renormalization of one stencil relative to the other is required.

Let \(X_S\) be the product of raw spatially differenced packets at the chosen separated lag, and \(X_0\) its product at a fixed positive separated calibration lag. On endpoint i let \(c_i=\mathbb E_i X_0>0\) and \(R_i=\mathbb E_i X_S/c_i\). For sufficiently late ordered tails the actual calibrated two-point function is positive. Since it is \(k_{N,p_i}^2 c_i\), the raw denominator is then positive although it can be tiny in cutoff units. The absolute \(k_{N,p_i}\) may differ between endpoints, but \(R_i\) is exactly the physical ratio on both. No equality or asymptotic bound on the terminal scalar \(\alpha_{N,p}\) is used. The same observation works with fixed curvature in the numerator if desired.

More importantly, no positive calibration on any interpolant needs to be proved. Set \(Y=X_S-R_1X_0\); this is one fixed signed combination along the entire path, with \(\mathbb E_1Y=0\). Then
\[
 R_2-R_1
   =c_2^{-1}(\mathbb E_2Y-\mathbb E_1Y).
\]
For the geometrical legs use the two-bank Wilson seam response for Y, one at a time. Retune β at fixed final geometry from \(\beta_{N,p_1}\) to \(\beta_{N,p_2}\) by integrating
\[
 \partial_\beta \mathbb E_\beta Y
   =\sum_{f\ {\rm all\ plaquettes}}\mathrm{Cov}_\beta(Y,\mathrm{tr}_{\rm norm}U_f).
\]
The section polynomial is held fixed in this formula. Its terminal normalization has already canceled from the two physical endpoints; differentiating it along a hypothetical tuned path is unnecessary. Divide once by \(c_2\) after summing the seam and bulk legs. Equivalently rescale Y by the fixed inverse raw endpoint calibration from the start. Intermediate laws need not possess reflection positivity or translation invariance, and the argument never divides by a possibly zero intermediate expectation. It also makes no assertion that raw variance is a valid substitute for the separated denominator.

The path now handles two concrete sources of ambiguity: arbitrary allowed period pairs and scalar mark changes. It leaves two real dynamical mechanisms to bound, a connected seam response and an extensive **coupling** response weighted by the actual difference in bare β. A leading logarithmic law for β alone does not make the latter product small through the mesh limit. A useful next obstruction test is whether the mixed subtraction \(X_S-R_1 X_0\) cancels enough of the bulk response or whether a separate quantitative control of the pinned volume retuning is indispensable. Neither the identity nor the calibration establishes that cancellation by itself. For a moving-window bound, the paired target lag must grow with the smaller period and the same stencil still has to stay clear of all join seams.

As an arithmetic control, a binary ring cut at one bond in a three-site and five-site component glues to the eight-site ring under the crossed substitution. Integrating the normalized covariance of a fixed signed calibration-subtracted observable reproduces the ratio difference, including a distinct coupling at the final endpoint and without any division inside either interpolation. This checks the algebra and unequal seam graph, not an SU(2) estimate.

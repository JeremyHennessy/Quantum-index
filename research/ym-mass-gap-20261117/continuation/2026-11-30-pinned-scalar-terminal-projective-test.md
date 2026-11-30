# The scalar terminal map leaves one running factor, removable from the mixed overlap test

**2026-11-30. Exact finite-cutoff formula for the pinned fundamental SU(2) scalar energy insertion. The separated test removes a normalization unknown, not the unsolved interacting mixed numerator.**

Use the [canonical grade-four energy token](2026-11-30-pinned-su2-trace-canonical-jet.md), with \(e\) the coordinate vector of the homogeneous quadratic weight-four radial jet and \(e_0\) the coordinate basis vector for the constant polynomial. Fix reference \(r=\mathrm{ref}(4)\), cutoff \(N\), physical period index \(p\), and let \(T=T_{N,p}\) be exactly the terminal map of the actual pinned history.

## Two-by-two restriction and the correct noise-threshold power

The real and signed covariance of T in [Insertion.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Insertion.lean#L103-L114) imply that T and its inverse preserve the real scalar plane \(\operatorname{span}\{e_0,e\}\). The exact unit transport in the same source, together with its bare/reference coordinate readout, gives \(T(a_N^4 e_0)=a_r^4 e_0\). There are therefore real \(b_{N,p}\) and \(\alpha_{N,p}\ne0\) with
\[
 T=\begin{pmatrix}
 (a_r/a_N)^4 & b_{N,p}\\
 0&\alpha_{N,p}
 \end{pmatrix}
\]
on this plane, in the displayed basis. The nonzero diagonal follows from invertibility of the restriction, not from a positive-sign transport theorem. Inverting,
\[
 T^{-1}e=\alpha_{N,p}^{-1}\big(e-b_{N,p}(a_N/a_r)^4e_0\big).
\]
The first grading of e is its engineering weight 4; the second grading is its number of jet factors, **2**, as in [Polynomial.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Labels/Polynomial.lean#L51-L60). [Reference.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Labels/Reference.lean#L58-L79) scales by the **second** grading, so the energy term gets \(\tau_N^{-2}\), not \(\tau_N^{-4}\), where \(\tau_N\) is the actual history threshold used in the bare cylinder. The constant gets no threshold scaling. Apply the [actual local section and cylinder formula](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Insertion.lean#L72-L88). Writing \(P_o(U)=\mathrm{SectionData.places}(e,o,U)\), one obtains pointwise
\[
 O_N(e,o;U)=
 \frac{a_N^{-4}\tau_N^{-2}}{\alpha_{N,p}}\,P_o(U)
 -\frac{b_{N,p}}{\alpha_{N,p} a_r^4}.
\]
Here P is a single **actual pinned link polynomial** translated to o, independent of the fine cutoff except for placement on its torus. It is the section's image of e, not an arbitrary Wilson action term or an extracted explicit table of coefficients.

Take any packet with total discrete weight zero, including the earlier trace time differences on a common grid. Its sum of the constant vanishes exactly. The matching scalar lift of the centered trace, with nonzero Ward multiplier c whenever the trace is nonnull, therefore yields
\[
 D_\Theta = k_{N,p} D_P,\qquad k_{N,p}=c\,a_N^{-4}\tau_N^{-2}/\alpha_{N,p},
\]
where \(D_P\) uses the **same** weights and raw section polynomial. The formula also applies with an explicit finite mean subtraction, using centered P. That subtraction is an algebraic normalization, not a mixing conclusion.

The general marked [column bounds](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Insertion.lean#L95-L113) only give
\[
 C_{r,N}^{-1}\le|\alpha_{N,p}|\le (a_r/a_N)^4 C_{r,N},\qquad
 C_{r,N}=\prod_{j=r+1}^N \mathrm{columns}(j).
\]
For the lower bound propagate back from T applied to \(T^{-1}e\); for the upper bound propagate forward from e. Reading only the \((4,2)\) coordinates can only reduce the coefficient \(\ell^1\) norm, since they exclude the unit coordinate. These bounds do not control a physical rate or the sign of \(\alpha\).

## A normalization-free mixed sign/size test with separated calibration

For the [reflection-odd mixed loop](2026-11-30-pinned-trace-odd-mixed-loop-test.md), use its actual coarse residual \(B^\perp=B-E[B\mid\mathcal H]\). A fine source difference minus its projection on \(\mathcal H\) pairs against \(B^\perp\) exactly as the original difference does. Choose *separate calibration packets* \(D_{\Theta,1},D_{\Theta,2}\), also zero-total, for which the genuine separated two-point calibration \(C_\Theta=E[D_{\Theta,1}D_{\Theta,2}]\) is positive. They may be a reflection-positive pair built from a difference wholly on one side of its cut. Do not use the odd numerator packet and its mirror for this calibration: its mirror is its negative and it straddles its center. For any fixed N,p with \(C_\Theta>0\), the exact finite statistic is
\[
 \frac{|E[D_\Theta B^\perp]|^2}{C_\Theta} =
 \frac{|E[D_P B^\perp]|^2}{E[D_{P,1}D_{P,2}]} .
\]
The right side removes both running normalization and Ward multiplier, retains the true Wilson/RG probability law, and does not divide by a coincident fine source variance. A strictly positive separated limiting calibration, if verified for the actual chosen calibration packets, then lets this ratio decide the magnitude of that mixed overlap along the same ordered limits. The normalization-free ratio does not determine an absolute sign; the sign or size of its mixed numerator remains to be evaluated under the interacting law. The ratio is not defined when the calibration vanishes, and no interchange or evaluation of its limits is asserted.

An exact rational triangular-matrix replay used mesh \(1/12\), reference mesh \(1/3\), threshold \(1/5\), \(\alpha=7/3\), \(b=11\). It verified inverse constant cancellation and \(\kappa=a_N^{-4}\tau_N^{-2}/\alpha=1555200/7\) (take c=1). The ratio from raw differences -3 and -8 was \(3/8\) before and after this normalization. This checks the arithmetic, not a realized renormalization map.

The missing concrete input is the exact evaluated link section of e, or a rigorously bounded replacement for its signed mixed moments under the interacting measure. Matching the fourth-order classical jet is not enough for that replacement. No proof of decay, a trace-sector gap, or the full mass gap follows.

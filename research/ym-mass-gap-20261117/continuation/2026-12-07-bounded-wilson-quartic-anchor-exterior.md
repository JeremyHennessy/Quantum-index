# Bounded nonlinear Wilson marks: canceling the quadratic overlap sharpens the exterior precision barrier

December 7 UTC · Track A C/D1. On the same ordered adjacent-path compact Wilson vacuum strip, bounded local action readouts whose quadratic response cancels exactly still exhibit a much larger conditional/exterior cancellation. The improved ambient scale is \(h^{-8}\), while each piece is of order \((\log h)^{-8}\). There is also a concrete accuracy requirement: to keep the improved scale when **both** local variance anchors can err, errors as large as \(h^{-2}\) are the crossover. The result concerns a specified bounded nonlinear source, not a new stress tensor.

## Actual mark and the exact linked calculation

At each selected face i use \(F_i=\beta(1-\operatorname{Re}U_i)\) and the bounded nonlinear mark \(e^{-F_i}+a_i e^{-2F_i}\). Work in the same natural exterior and [ordered compact chart](2026-12-07-acoustic-spatial-exterior-covariance-cancellation.md) as before. Let \(u_i=V_{ii}\) be the limiting single-color variance and \(c=V_{ij}\); \(u_i,u_j\) stay bounded above and below along interior fractions. The coefficients used below are deterministic functions of these finite-width reference variances, not fitted at an observed separation. The unperturbed Wilson law and exact normalized ground state are unchanged. For fixed h the bounded compact readout converges in the ground chart, and the two conditional covariance pieces converge by the same bounded marginal-density argument. No chart-uniform width extrapolation is used.

For a pair of isotropic three-color Gaussians with marginal variances \(u_i,u_j\) and per-color cross covariance \(b\), direct integration of the \(2\times2\) determinant gives, for the elementary marks \(e^{-s|X|^2/2}, e^{-t|Y|^2/2}\), the connected kernel
\[
[(1+s u_i)(1+t u_j)-st b^2]^{-3/2}
-[(1+s u_i)(1+t u_j)]^{-3/2}.
\]
For their two-term weighted combinations write \(K(b)\) for that connected kernel. Put
\[
 A_\ell(u,a)= (1+u)^{-3/2}\big[1/(1+u)\big]^\ell
             +a(1+2u)^{-3/2}\big[2/(1+2u)\big]^\ell .
\]
For small b the determinant series gives
\[
K(b)=\sum_{\ell\ge1}\frac{(3/2)_\ell}{\ell!}
                  b^{2\ell} A_\ell(u_i,a_i) A_\ell(u_j,a_j).
\]
This is convergent uniformly near zero for the bounded variance and coefficient range here; in particular the remainder after degree four is \(O(b^6)\).

The exterior contribution is *exactly* \(K(c-q)\) in the Gaussian ground chart, where \(q\) is the off-diagonal conditional residual of the two marked fields. To see why, keep the same exterior means for both endpoints but resample their residual noises **independently** when multiplying their conditional means. Each endpoint then has its original marginal covariance; their cross covariance is the covariance of the conditional means, \(c-q\). The product expectation is thus computed by the same determinant, with that one replacement. The average conditional contribution is \(K(c)-K(c-q)\). This couples the two terms before taking any small-source limit, rather than estimating the normalized conditional and exterior correlations independently.

## Exact quadratic cancellation and the anchor tolerance

Choose \(a_i=-[1/(1+u_i)^{5/2}]/[2/(1+2u_i)^{5/2}]\), and similarly for j. Then \(A_1=0\), and \(A_2<0\), since it is the first positive \(A_1\) summand times \(1/(1+u_i)-2/(1+2u_i)<0\). It is bounded away from zero on the permitted variance interval. Thus \(K(b)=\frac{15}{8}A_2(u_i,a_i)A_2(u_j,a_j)b^4+O(b^6)\) with positive leading coefficient. Using the previously proved \(c\asymp-h^{-2}\), \(q\asymp-(\log h)^{-2}\) at separated interior fractions gives ambient covariance \(\asymp h^{-8}\), exterior covariance \(\asymp(\log h)^{-8}\), and an opposite-sign conditional term with exactly the negated leading coefficient. Removing the quadratic overlap therefore does not legitimize separate absolute budgets.

For an explicit accuracy test use coefficients computed at \(\widetilde u_i=u_i+\delta_i\). Differentiation at fixed coefficient gives \(\partial_u A_1=-(5/2)A_2\); since \(A_1(\widetilde u_i,a(\widetilde u_i))=0\), Taylor expansion shows \(A_1(u_i,a(\widetilde u_i))=(5/2)A_2(u_i,a(u_i))\delta_i+O(\delta_i^2)\). The leaked quadratic covariance is therefore of order \(\delta_i\delta_j c^2\) when both small errors are present. To guarantee it is no bigger than the tuned quartic scale uniformly over both signed anchor errors, it suffices that \(|\delta_i\delta_j|\lesssim c^2\). This dependence is necessary in worst-case order: with errors of the same sign and \(|\delta_i\delta_j|\gg c^2\) the positive leaked term dominates. A common uniform uncertainty radius thus needs order \(h^{-2}\) or smaller, not just \(o(1)\). If one anchor is exact, there is no degree-two leakage merely from changing the other one; this limitation follows directly from the product of coefficients.

## Scope and checks

The independent fixture compares the determinant expansion with the directly subtracted elementary kernel, and checks the nonzero quartic coefficient, variance-anchor derivative and cancellation scale (1,024 checks). The nonzero constants are analytical. The approach applies to a nonlinear bounded **measurement**, not a nonlinear change of the Wilson dynamics, the signed normalized stress, or arbitrary terminal refinement. It displays a source-relative sensitivity, not a gap; a Gaussian or massless comparison can share the same mechanism. The next substantive step is to control the signed combination in an interacting law without assuming Gaussian conditional independence of its residuals.

[Independent fixture](verify-bounded-wilson-quartic-anchor-exterior.mjs).

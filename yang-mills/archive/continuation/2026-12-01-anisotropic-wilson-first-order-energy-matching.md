# First-order energy matching in an actual anisotropic SU(2) transfer

This is an interacting compact-link check around **zero spatial coupling at fixed temporal coupling**, not the isotropic weak-coupling limit. It follows the [quadratic lattice benchmark](2026-12-01-gaussian-zero-momentum-energy-counterterm.md) but uses genuine finite-volume Wilson kinetics and compact-loop characters.

Fix a finite spatial lattice and independent normalized one-link heat kernels of density proportional to \(e^{\beta x\cdot y}\) (composing with the gauge constraint on the invariant subspace). The product operator \(K_\beta\) has constant ground state. For a simple spatial loop of length m, \(H_m=\tfrac12\chi_1(U_C)\) is a normalized-trace character evaluation, centered under independent Haar. Each traversed edge carries one defining-representation matrix coefficient, so its eigenvalue under \(K_\beta\) is
\[
k_m(\beta)=r_1(\beta)^m,\qquad r_1(\beta)=I_2(\beta)/I_1(\beta).
\]
See the earlier [positive Wilson character calculation](2026-11-30-character-cutoff-transfer-spectrum.md); the multiplier here is applied once per edge of the loop. Distinct loop lengths give orthogonal eigendirections; \(0<r_1<1\) and \(r_1'>0\), the latter being the derivative of the one-link tilted Haar mean of the real trace, equal to its variance.

Let \(H=\sum_m t_m H_m\) represent one loop, or any fixed finite linear combination of simple loops by length with nonzero components in the selected eigenspaces. Use the anisotropic spatial action weight \(e^{\gamma H}\), ignoring constants, so
\[
T_{\beta,\gamma}=e^{\gamma H/2}K_\beta e^{\gamma H/2}.
\]
A single plaquette length 4 and uniform sums of plaquettes give the actual Wilson spatial action in this perturbation. Extra lengths below are diagnostics for adding an improved spatial loop to that action. At fixed \(\beta>0\), the compact transfer has simple isolated top eigenfunction \(\psi=1+O(\gamma)\), normalized with respect to Haar. First order perturbation and zero Haar mean give
\[
\log\psi=\gamma\sum_m t_m A(k_m) H_m+O(\gamma^2),
\qquad A(k)=\frac{1+k}{2(1-k)} .
\]
Indeed \(T_\gamma'(0)1=(I+K)H/2\), its constant expectation vanishes, and the first vacuum derivative is obtained by the inverse of \(I-K\) on the nonconstant components. Analytic expansion at fixed regulator justifies differentiating in temporal coupling on compact \(\beta\)-subintervals; no estimate uniform as the spatial gap shrinks is assumed.

Let \(E_j\) be the \(\beta\)-scaled summed temporal defect, and \(B_j=\gamma(\mathrm{constant}-H(X_j))\) the spatial defect. Center with respect to the anisotropic stationary law. The [vacuum derivative identity](2026-12-01-even-source-penalty-averaged-susceptibility.md) gives
\(b_E=-\beta(I-P)\partial_\beta\log\psi\)
for the one-sided centered temporal insertion. Constants from the normalization of \(K_\beta\) cancel. Thus \(b_E=-\gamma\sum_m t_m\,\beta k_m'/(1-k_m)H_m+O(\gamma^2)\).

For the reflection-even slice mark \((E_{j-1}+E_j)/2-cB_j\), conditioned on the rightmost endpoint \(X_{j+1}\), the centered endpoint vector is \((I+P)b_E/2-cP B\). Its first-order contribution in a length-m component is
\[
\gamma t_m\,k_m\,[c-c_m(\beta)]H_m,\qquad
c_m(\beta)=\frac{\beta k_m'(1+k_m)}{2k_m(1-k_m)} .
\]
Thus the plaquette-only first-order cancellation uses \(c_4(\beta)\), not an assumed equality of electric and magnetic coefficients at finite temporal coupling. The statement concerns the vacuum endpoint vector, not operator conservation or spatial locality of a correction at higher orders.

For a mixture with two loop lengths there is no single scalar c that cancels both first-order projections. Writing \(q=-\log r_1>0\), the coefficient is \(\tfrac12\beta(r_1'/r_1)m\coth(mq/2)\). At fixed \(\beta\), \(x\coth x\) is strictly increasing for positive x (since \(\sinh x\cosh x>x\)). Hence the coefficients are strictly ordered by loop length. The small-\(\beta\) limit is \(m/2\) from \(r_1\sim\beta/4\); the large-\(\beta\) limit is 1 at fixed m, from \(r_1=1-3/(2\beta)+O(\beta^{-2})\). Finite coupling matters even without continuum or stress renormalization.

Direct Bessel series values at eight positive temporal couplings (0.1 through 100) and lengths 4,6,8,10 verified the ordering in all 32 values; at \(\beta=1\) the first two numbers are 1.858556 and 2.770401. The proof does not depend on these numerics.

**Next test.** For genuine one-plaquette spatial Wilson, one scalar does suffice at first order. Compute the next \(\chi_2\) component of the compact vacuum and of the reflected electric endpoint projection. If a second independently tuned coefficient is needed even on that single plaquette, exact finite-spacing scalar matching fails before axial/disordered or isotropic questions enter. No mass-gap or continuum conclusion follows.

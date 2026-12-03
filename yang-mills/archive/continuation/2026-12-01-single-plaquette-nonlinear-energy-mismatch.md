# Scalar energy matching fails at second order on a compact Wilson plaquette

This extends the [first-order compact energy calculation](2026-12-01-anisotropic-wilson-first-order-energy-matching.md) to the first nonlinear coefficient. It is a bounded anisotropic, one-plaquette calculation. It neither matches the pinned continuum stress nor claims a mass gap.

Take the physical class-function sector of a single spatial square whose four links have independent temporal SU(2) Wilson heat kernels. Use \(\gamma H=\gamma\chi_1\) as its spatial Boltzmann exponent (using the normalized trace instead simply rescales \(\gamma\)). The character basis has \(\chi_1^2=1+\chi_2\). Let \(k=(I_2(\beta)/I_1(\beta))^4,\ l=(I_3(\beta)/I_1(\beta))^4\) be the kinetic eigenvalues for these two nonconstant characters. Fix \(\beta>0\), expand in small \(\gamma\), and write \(T_\gamma=e^{\gamma H/2}K e^{\gamma H/2}\), with Doob kernel \(P_\gamma\).

## Compact vacuum and endpoint coefficients

The first coefficient of the normalized \(\psi\) is \(A\chi_1\), \(A=(1+k)/(2(1-k))\). If \(B\) is its \(\gamma^2\chi_2\) coefficient, the \(\chi_2\) eigen-equation gives
\[
B = \frac{A(k+l)/2+(1+l)/8+k/4}{1-l}.
\]
The three numerator terms arise from \(T'_0(A\chi_1)\), the two outer \(H^2K,KH^2\) terms, and the middle \(HKH\) term. \(\Lambda'_0=0\); the second eigenvalue derivative only affects the constant equation. In \(\log\psi\) the harmonic coefficient is therefore
\[
D=B-A^2/2=\frac{l-k^2}{2(1-k)^2(1-l)}.
\]
In the first \(\gamma\)-variation of \(P_\gamma\chi_1\) the \(\chi_2\) coefficient is
\[
p=(k+l)/2+A(l-k)=\frac{l-k^2}{1-k}.
\]
This follows by acting with \(T_\gamma\) on \(\psi\chi_1\) and dividing by \(\Lambda_\gamma\psi\); the denominator accounts for \(-Ak\).

The slice-centered even electric right-endpoint projection is \(-\tfrac{\beta}{2}(I-P_\gamma^2)\partial_\beta\log\psi\). A scalar multiple c of the opposite magnetic defect contributes \(+c\gamma P_\gamma(\chi_1-\langle\chi_1\rangle)\). Take \(c=c_0+O(\gamma)\) and tune its first-order value \(c_0=\beta k'(1+k)/(2k(1-k))\). The remaining \(\gamma^2\chi_2\) coefficient is
\[
R(\beta)=-\tfrac{\beta}{2}\big[(1-l^2)D'-A'p(k+l)\big]+c_0p .
\]
Adjusting the next scalar coefficient of c only changes the \(\gamma^2\chi_1\) term and cannot affect R. This determines a necessary obstruction even if one only asks for cancellation through order two.

As an independent algebraic check one can conjugate to Haar and use the normalized \(T_\gamma\) acting on \(\psi\) instead of \(P_\gamma\) acting on \(\log\psi\). Because the full first-order endpoint term vanishes after tuning \(c_0\), multiplication by \(\psi\) leaves the second-order \(\chi_2\) coefficient unchanged. The alternative expression is
\[
-\tfrac{\beta}{2}\left[(1-l^2)B'-A'(k+l)^2/2\right]
+c_0[(k+l)/2+Al].
\]
It agreed in 400 numerical tests of the algebra with independently chosen k,l and derivatives (maximum absolute difference \(2.14\times 10^{-14}\)).

## Nonzero result and the next local correction

For small *temporal* \(\beta\), \(k=O(\beta^4)\), \(l\sim\beta^8/24^4\), and their logarithmic derivatives satisfy
\[
k'/k=4/\beta-\beta/3+O(\beta^3),\qquad
l'/l=8/\beta-\beta/2+O(\beta^3)
\]
by the convergent Bessel series. Expanding the rational coefficients above and retaining the leading term after cancellation gives
\[
R=\frac{\beta l}{4}\left(2k'/k-l'/l\right)+O(\beta^{12})
   =-\frac{\beta^2 l}{24}+O(\beta^{12}) .
\]
For example the discarded terms arise from factors \(1+O(k+l)\) multiplying \(l-k^2=O(\beta^8)\) or its \(\beta\)-weighted derivative, and the explicit \(A'p(k+l)\) term is of still higher order. The leading order \(\beta^8\) cancels, but the \(\beta^{10}\) term is strictly nonzero for all sufficiently small positive temporal coupling. Direct series evaluation gives \(R\approx-8.8221\cdot10^{-8}\) at \(\beta=1\) and \(-2.7378\cdot10^{-3}\) at \(\beta=4\); the claims of sign on an interval use the analytic small-coupling expansion, not a numerical uniform sign assertion.

A local second-harmonic term \(-\gamma^2(R/l)(\chi_2-\langle\chi_2\rangle)\) in the slice insertion cancels the remaining square harmonic through order two because the outer projection at zeroth spatial coupling multiplies it by l. Constants are removed by centering; no additional \(\chi_1\) term is forced at order two by the parity \(\gamma\mapsto-\gamma\) for the single plaquette. This is not a claim that the correction across all orders remains bounded, transferable to neighboring plaquettes, or valid as \(\gamma=\beta\to\infty\).

**Next test.** The simplest one-scalar continuation of the Gaussian Ward benchmark is ruled out in a genuine interacting compact test. A local order-two expansion on adjacent plaquettes can now look for the first cross-loop harmonics and distinguish finite-stencil corrections from an all-orders inverse-transfer construction. Do not infer a physical low-energy suppression from this small-spatial-coupling calculation.

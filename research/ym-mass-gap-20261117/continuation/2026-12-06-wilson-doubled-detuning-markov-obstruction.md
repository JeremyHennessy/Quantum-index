# Absolute-detuning damping is not a Markov operator on doubled Wilson configurations

December 6, 2026 UTC · Track A D1 · physical finite-page obstruction.

The [balanced bridge](2026-12-06-wilson-balanced-bridge-low-common-energy.md) controls small **common endpoint energies**, not the small difference of two potentially large energies. One proposed way to obtain the latter factor is to use conditional probability or a Markov contraction on two configurations with the physical absolute-difference clock. This exact construction fails on the actual Wilson Hilbert space, not only on an invented transfer. A quantitative two-function test also limits approximate versions.

## Setting and contradiction

On a nontrivial finite spatial Wilson page take the actual vacuum-normalized positive transfer and its stationary Doob transform P on the compact connected gauge quotient, with full-support stationary law π. The gauge quotient is the continuous image of the connected finite product of SU(2) link groups. The strictly positive physical Wilson kernel has simple vacuum and continuous excited eigenvectors for positive transfer eigenvalues; equivalently the integral kernel sends an \(L^2\) function into a continuous function on this compact page and the vacuum is continuous and strictly positive. Work on a page with a nonconstant state of positive transfer eigenvalue. For the transfer construction see [Lüscher (1977)](https://bib-pubdb1.desy.de/record/396349). Divide by the positive vacuum to take \(H=-a^{-1}\log P\) with ground eigenfunction 1. No need for a volume-uniform gap.

For \(t>0\) define on \(L^2(\pi\otimes\pi)\) the bounded selfadjoint joint spectral multiplier
\[
D_t=\exp[-t|H\otimes I-I\otimes H|].
\]
There are no unbounded-operator subtraction issues because this is a joint spectral function. It damps the actual two-end transfer energy difference that also appears on original-period Bohr windows. Let f be any real continuous normalized excited eigenfunction, and \(h(x,y)=f(x)f(y)\). It fixes both 1 and h, and preserves the mean. The function \(f^2\) is not constant: f has zero mean, and a continuous function with constant nonzero magnitude on the connected quotient would have a single sign.

If \(D_t\) were positive on functions, then \(D_t(h-c)^2\ge0\) for every rational c. Choosing a common full-measure set and passing to \(c=h(x,y)\), using \(D_th=h\) and \(D_t1=1\), gives \(D_t h^2\ge h^2\). Equality follows from preservation of the mean. However integrating out y takes the multiplier to \(e^{-tH}\) on the vacuum-in-y spectral row. Since \(\int f^2\,d\pi=1\),
\[
 \int(D_t-I)h^2(x,y)\,\pi(dy)=(e^{-tH}-I)f^2(x)\ne0 .
\]
The last inequality uses the simple vacuum and the strict damping at every strictly positive energy. This contradiction shows that at least one nonnegative bounded function \((h-c)^2\) has a negative image on a set of nonzero stationary probability. The same proof works for \(e^{-t(H\otimes I-I\otimes H)^2}\) with \(e^{-tH^2}\) on the vacuum row, and for a real bounded even frequency multiplier equal to one at zero and strictly less than one at all nonzero differences.

## An explicit distance test

A proposed positive unital comparison Q on bounded functions satisfies \(Qh^2\ge(Qh)^2\) and \(\|Qh\|_\infty\le\|h\|_\infty\). No reversibility of Q is needed. Put \(\chi=f^2-1\), \(M=\|h\|_\infty\). The preceding defect has mean zero, so its negative part has half its \(L^1(\pi^2)\) norm. Using Jensen on Q and the triangle inequality pointwise, then integrating its negative part, yields
\[
\begin{split}
\|Qh^2-D_t h^2\|_1+2M\|Qh-h\|_1
 &\ge \|((D_t-I)h^2)_-\|_1\\
 &\ge \frac{\langle\chi,(I-e^{-tH})\chi\rangle_{L^2(\pi)}}{2\|\chi\|_\infty}>0.
\end{split}
\]
For the last line contract \(L^1\) by averaging y, then dual-test with \(\chi/\|\chi\|_\infty\). The positivity is exact on this page; no claim is made that the right side remains uniformly separated from zero for a sequence of pages at fixed t. This test does not apply to a proposed approximation that only compares selected stress-source pairings and does not control these two inputs.

The natural Hilbert-space multiplier remains valid; it can be viewed as a random unitary dephasing map on the cone of positive operators, which is **not** positivity on functions of two configuration labels. Nor does this obstruct a signed spectral method, a genuine interacting bound on the surviving endpoint source, or other probabilistic comparisons that use a different physical quantity and prove their map. Neither the missing inverse moment nor a gap follows. The next route must track source-specific spectral overlap instead of borrowing Markov inequalities for the absolute-difference clock.

Separate internal referee checked the actual connected quotient assumptions, rational Jensen test, vacuum row and quantitative error. [Exact integer diagnostics](verify-wilson-doubled-detuning-markov-obstruction.mjs) ran 4,400 checks in elementary reversible finite comparators for negative images and the distance inequality. Those diagnostics are separate from the actual Wilson deduction and do not show anything about the native trace.

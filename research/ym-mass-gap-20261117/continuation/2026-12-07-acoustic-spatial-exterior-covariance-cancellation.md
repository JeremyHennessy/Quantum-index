# Actual Wilson spatial exterior: two large covariance contributions cancel at macroscopic strip separation

December 7 UTC · Track A C/D1. In the ordered weak-coupling limit of the homogeneous adjacent-path compact Wilson strip, condition on every face except two widely separated marked faces at a single time. For literal local spatial actions, the exterior-mean term is positive and of order \((\log h)^{-4}\). The average conditional covariance is negative with the opposite leading term. Their sum is positive of order \(h^{-4}\). Thus an absolute budget on the two pieces separately can lose a factor of order \(h^4/(\log h)^4\) even in the natural, unpinned exterior law.

## Compact origin and precisely retained data

In the [actual homogeneous adjacent-path transfer](2026-12-06-isotropic-adjacent-path-full-log-score.md) of path length \(g\ge2\) and \(h-1\) faces, take the vacuum-normalized ground law. Use rooted face holonomies with the actual spatial Wilson marks \(F_i=\beta(1-\operatorname{Re}U_i)\). Condition on the joint exterior list of all the other rooted face holonomies, modulo simultaneous conjugation. For these invariant marks the conditional means and conditional product are unchanged if conditioned on the full list in an arbitrary common color frame: invariance makes each conditional function constant on its exterior orbit. This is not conditioning on the two chosen faces, or freezing exterior configurations.

For each fixed h the face chart gives the centered three-color Gaussian ground law, with independent colors and the single-color covariance
\[
 V_{ij}=\frac2h\sum_{k=1}^{h-1} v(\theta_k)\sin(i\theta_k)\sin(j\theta_k),
 \quad v(\theta)=\frac{\sqrt g\sin(\theta/2)}{\sqrt{1+g\sin^2(\theta/2)}},
 \quad\theta_k=\pi k/h.
\]
Here the displayed sine formula defines V; it follows from the stationary variance \(\sqrt{z/(z+4)}\) at \(z=4g\sin^2(\theta/2)\). The limit marks are \(|X_i|^2/2, |X_j|^2/2\); use the principal scaled logarithms of the actual face holonomies as charts, so the retained list has the same coordinate projection before and after the limit. The triangular root-to-face map preserves product Haar and tends on fixed compact charts to the invertible successive-difference map. The fixed-h compact conditional pieces converge too. Indeed, ground-vector convergence in the weighted chart gives joint density convergence in \(L^1\) with uniform polynomial moments. For bounded marks, \(L^1\) convergence of the exterior marginal and of the mark-weighted marginal bounds the \(L^1\) difference of conditional means under the marginal (use the conditional mean as the ratio and its uniform bound). Products are bounded in this truncation. Truncation errors are then uniform by the ground-law moments and conditional Jensen. The same follows for conditional means of a product; alternatively use the covariance sum identity. This argument applies only after a fixed-h compact step, as required for the stated ordered result.

## Natural precision and the ambient scale

Let \(i/h\to u,\ j/h\to v\) with \(0<u<v<1\). Denote the precision by \(P=V^{-1}\) and \(A=2/(\pi\sqrt g)\). Its two selected diagonal entries are \(A\log h+O(1)\), and its selected off-diagonal entry tends to
\[
 B=A\log\left(\frac{\sin(\pi(u+v)/2)}{\sin(\pi(v-u)/2)}\right)>0.
\]
To see this, in the sine formula replace \(v(\theta)^{-1}\) by its singular part \(2/(\sqrt g\,\theta)\) plus a bounded smooth remainder on \([0,\pi]\). The remainder contributes \(O(1)\) diagonally and tends to zero off-diagonally by discrete summation by parts. For the singular part use \(2\sin(i\theta)\sin(j\theta)=\cos((i-j)\theta)-\cos((i+j)\theta)\) and \(\sum_{k\ge1}\cos(kx)/k=-\log(2\sin(x/2))\) for \(0<x<2\pi\). At the interior fractions used here truncated harmonic oscillations converge uniformly off multiples of \(2\pi\). On the diagonal only the nonoscillatory harmonic term grows. Positivity of B follows from \(v-u<\min(u+v,2-u-v)\).

The ambient \(V_{ij}\) has a different scale:
\[
 h^2 V_{ij}\longrightarrow
 -\frac{\sqrt g\,\pi}{8}\left[\csc^2\!\left(\frac{\pi(v-u)}2\right)-\csc^2\!\left(\frac{\pi(u+v)}2\right)\right]\ne0 .
\]
For the proof take the even extension of \(v(\theta)\) to the \(2\pi\)-circle. Its normalized Fourier coefficients are \(-v'(0)/(\pi k^2)+O(k^{-4})\) by integration by parts on \([0,\pi]\), since \(v'(\pi)=0\) and \(v'(0)=\sqrt g/2\). The two cosines in the sine product select the difference of its discrete Fourier coefficients on the \(2h\) mesh. Mesh endpoints cancel because the two indices have the same parity; absolute summability gives exact alias sums over shifts \(2h\). The \(k^{-2}\) series at nonzero fractional separation sums using \(\sum_{\ell\in\mathbb Z}(t+2\ell)^{-2}=\pi^2/[4\sin^2(\pi t/2)]\). The \(O(k^{-4})\) terms are negligible uniformly at these fixed interior fractions. This proves a nonzero ambient \(h^{-2}\) field covariance and hence \(3V_{ij}^2/2\asymp h^{-4}\) for the marks.

## Conditional decomposition with signs and scale

The conditional single-color covariance of the two unretained variables is the inverse of the selected \(2\times2\) principal block of P. Its off-diagonal value \(q_h\) is
\[
 q_h=-\frac{P_{ij}}{P_{ii}P_{jj}-P_{ij}^2}
 \sim-\frac{B}{A^2(\log h)^2}.
\]
Their conditional means are themselves jointly Gaussian with covariance \(V_{ij}-q_h\); the conditional covariance is independent of the particular exterior. Wick, with each original mark divided by 2, gives the two exact terms
\[
 C_{\rm exterior}=\tfrac32(V_{ij}-q_h)^2,\qquad
 C_{\rm conditional}=3q_hV_{ij}-\tfrac32q_h^2.
\]
For the second formula the linear-in-each-mean term is indispensable: averaging it gives \(3q_h(V_{ij}-q_h)\) in addition to \(3q_h^2/2\). In particular the average conditional covariance of these positive quadratic marks can be **negative**. Since \(V_{ij}=O(h^{-2})\), the contributions are respectively \(+3B^2/[2A^4(\log h)^4]\) and its negative to leading order, and sum exactly to \(3V_{ij}^2/2\). This quantitatively rules out controlling them independently at the ambient scale without retaining their cancellation, in this example.

The independent fixture computes V and P directly by sine sums, tests the signs, orders and exact budget at four widths up to 16,384, three g values and four separation pairs (240 checks). The covariance terms here come from a genuine exterior of the ordered compact vacuum chart, not a common imposed sign or a replaced random boundary model. They do not establish a compact error uniform in width, the physical spacetime averaging or the full stress trace. Massless controls share the cancellation; it is a methodological obstruction rather than mass generation. A possible route is a signed source-relative combined estimate, not separately bounding these two pieces by the ambient observable scale.

[Direct numerical fixture](verify-acoustic-spatial-exterior-covariance-cancellation.mjs).

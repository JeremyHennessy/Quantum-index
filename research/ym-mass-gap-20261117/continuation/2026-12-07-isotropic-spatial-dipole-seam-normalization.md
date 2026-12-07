# A spatial dipole improves the Wilson seam by exactly the power lost from the soft source

December 7 UTC · C/D1 · base `a680995682626cdd90b8e36512e3fc6d2d4fd7c4`.

In the [original-period long-lag strip](2026-12-07-isotropic-long-lag-shell-seam-obstruction.md), replace one spatial log-action mark F_i by the actual signed difference F_(i+1)−F_i. Keep the same compact equal-coupling law, common SO(3) projection, i/h→a interior, N/h→T>0 and t/h→f<T/4, and take weak coupling at fixed h first. This improves the absolute seam from h⁻⁴ to h⁻⁶ at sufficiently small fixed f. It also reduces the first vacuum singlet weight from h⁻⁴ to h⁻⁶ away from the reflection center. Rescaling to keep that weight restores the h⁻⁴ seam.

## Exact mixed derivative

Write c=π√g. In the preceding winding formulas replace the diagonal weights by W_j(a,b)=cj sin(πja)sin(πjb). Let A(a,b;x) and D_θ(a,b;x) be the resulting scaled vacuum cross scalar and winding matrix at lag fraction x. Put d=E tr D, R₂=E ||D||_F²/2 and H=A d+R₂. Gaussian Wick gives H as the scaled thermal–vacuum correction aside from the covariance of the two retained conditional means, which is independent of time and cancels upon differencing the lags.

At finite h interpolate the explicit Gaussian sums by replacing sin(πji/h) with sin(πja), leaving the angular law unchanged. At fixed x<T all spatial derivatives needed for the mixed derivative add at most two powers of j to uniform geometric vacuum and winding majorants (x>0), so the scaled paired kernels and their mixed derivatives converge uniformly. The four-term signed dipole response equals the double integral of the mixed derivative over a square of side 1/h. Its h⁶-scaled lag seam therefore tends to ∂a∂b[H(a,b;f)−H(a,b;2f)] at b=a. Each fixed-width compact marked limit holds for both marks by the same polynomially weighted Hilbert–Schmidt argument; a diagonal β(h) makes all compact errors o(h⁻⁶). No joint compact estimate is asserted.

As x↓0 winding spatial derivatives remain bounded and d(a,a;x)=d(a,a;0)+O(x²) by evenness of the rotation trace. The previous monotone Haar argument gives d(a,a;0)>0. On the diagonal A_ab=cπ²Σ j³ cos²(πja)e^(−cxj)=3π²/(c³x⁴)+O(1): split cos² into its constant term and an oscillatory sum; the latter is a differentiated geometric series away from the pole for interior a. The same oscillatory calculation bounds the first derivatives, while A=O(x⁻²). Thus the h⁶-scaled signed lag seam is
```
(45π²/(16c³)) d(a,a;0) f⁻⁴ + O(f⁻²)
```
as f↓0 after the width limit: positive for sufficiently small fixed f. The matrix quadratic terms are bounded with the mixed derivative and cannot cancel this leading contribution.

## Soft weight calibrates the cancellation

The Gaussian vacuum coefficient at the lowest positive singlet frequency 2ε₁ in this dipole covariance is exactly (3/2)[w₁(i+1)−w₁(i)]², with w₁(k)=2 tanh(ε₁/2) sin²(πk/h)/h. Expand (3/2)G(a,b;t)²; every other pair has strictly greater summed frequency. The limit h³[w₁(i+1)−w₁(i)]→cπ sin(2πa) is nonzero away from the reflection center. This identifies a line in the ordered limiting spectrum, not an unrestricted compact spectral isolation theorem.

The raw h⁻⁶ seam fits a fifth-inverse *error* budget at proportional lag, but the lowest source weight is also h⁻⁶ rather than h⁻⁴. Multiplying the mark by order h restores the original order of the soft line and multiplies the seam by h². This falsifies this particular source-preserving shortcut. It does not rule out a different signed stress combination that suppresses the seam independently of its vacuum weight. Neither the native physical stress nor its desired moment is bounded. Fixture: 108 numerical diagnostics; the proof uses the mixed derivative and exact angle/Wick identities.

# An original-period isotropic Wilson strip has a nonstatic thermal seam error of order width⁻²

December 7, 2026 UTC · Track A C/D1 · base `84e157f08fa964314a4cc265412cdf1b88564f1a`.

Can the [anisotropic local seam estimate](2026-12-06-wilson-local-thermal-vacuum-seam-transfer.md) be extended merely by using the full original spatial tilt in the same class of graphs? No with a width-uniform exponential estimate. In a genuinely compact, fully magnetized isotropic SU(2) adjacent-path family of growing width, the two-lag response of one actual local normalized spatial action mark has a positive thermal–vacuum difference of order width⁻² at period proportional to width. It survives exact constant-plateau cancellation. This narrows the route for the [cutoff transfer lemma](2026-12-07-positive-resolution-wilson-seam-comparison.md), not for the full target four-dimensional source directly.

## Exact limiting covariance on the original period

Use the [actual isotropic compact chain](2026-12-06-isotropic-adjacent-path-full-log-score.md), path length g fixed, r=h−1 faces, common SO(3) singlet projector and equal original temporal and spatial β. Take β→∞ at each fixed finite h,N and then even periods N/h→T>0 and interior face i/h→a∈(0,1). Choose two fixed positive integer lags t_1<t_2. The spatial mark is β times the single face deficit; its chart limit is F=|y_i|²/2. Changing overall sign as a log derivative does not affect this self-covariance. There is no timing-dependent normalization.

Write ε_j=2asinh(√g sin(π j/(2h))), v_j=tanh(ε_j/2), b_j=e^(−Nε_j), and w_j=(2/h)sin²(πji/h) v_j. The oscillator of transfer eigenvalue ratio exp(−ε_j) has vacuum variance v_j: the Gaussian coordinate kernel has kinetic increment variance z_j=4sinh²(ε_j/2), and the usual oscillator kernel gives z_j/(2sinh ε_j). The one-angle projected trace has positive density relative to SO(3) class Haar proportional to
```
W(θ)=∏_j (1−b_j)^2/(1−2b_j cosθ+b_j²).
```
The vacuum local cross matrix is G(t) I, G(t)=Σ_j w_j exp(−tε_j). For fixed rotation angle the original-period cross matrix is G(t) I+Δ_θ(t). Sum all winds of the vacuum cross matrix, with the exact rotation on each winding. In the complex transverse basis the scalar factor per mode is
```
e^(−tε)/(1−b exp(iθ)) + e^(tε) b exp(−iθ)/(1−b exp(−iθ)).
```
The other transverse coefficient is its conjugate; the axial is at θ=0. Hence, writing R_b(c)=Re[b exp(iθ)/(1−b exp(iθ))], c=cosθ,
```
tr Δ_θ(t) = Σ_j 2 w_j cosh(tε_j) [ b_j/(1−b_j)+2R_(b_j)(cosθ) ].
```
Using complex notation has not changed the real cross matrix or its Frobenius norm.

## The singlet projection cannot remove the leading local correction

The function R_b(c)=(bc−b²)/(1−2bc+b²) is increasing in c, since its derivative is b(1−b²)/(1−2bc+b²)². The density tilt W is increasing in c. Covariance of two increasing functions of the same real random variable is nonnegative by pairing independent copies, so E_projected R_b≥E_Haar R_b. Class Haar is (2/π)sin²(θ/2) dθ, giving E_Haar cosθ=−1/2 and all E_Haar cos(kθ)=0 for k≥2. The absolutely convergent winding expansion gives E_Haar R_b=−b/2. Hence the bracket's angular mean is at least b²/(1−b), not zero.

Since N/h is bounded away from zero and infinity, b_j≤exp(−c j), 1−b_j≥c'>0 and w_j≤Cj/h², uniformly in angle. This proves ||Δ_θ(t)||≤Ch⁻², and the trace change of this correction between fixed t_1,t_2 is O(h⁻⁴) by the cosh difference bounded by C ε_j² for fixed lags. A lower bound c h⁻² follows already from j=1 and sin²(πa)>0. Dominated convergence gives an actual limit h² E tr Δ_θ(t)→D_{T,a,g}>0 independent of fixed t: replace h² w_j by π√g j sin²(πja) and b_j by exp(−Tπ√g j); the limiting angular density is the product with those b_j, normalized against Haar. Product convergence and the summand bound follow from the uniform exponential majorant. Finally G(t)→G_∞(t) by a sine-weighted Riemann sum: the cosine part is O(1/h) by summation by parts since i/h stays interior and the multiplier's discrete total variation is bounded. Thus G_∞(t)=∫₀¹ v(x)e^(−tε(x)) dx is strictly decreasing.

By conditional Gaussian Wick, connected C_N(t)= (1/2) E ||G(t) I+Δ_θ(t)||_F² + Var_θ E(F|θ). The conditional mean is time-stationary because F is rotation-invariant; the last term cancels between the two lags. The vacuum covariance is (3/2)G(t)². Expansion gives
```
lim h² { [C_N(t_1)−C_N(t_2)] − [C_∞(t_1)−C_∞(t_2)] }
  = [G_∞(t_1)−G_∞(t_2)] D_{T,a,g} >0.
```
On the left C_∞ denotes the vacuum at the same h (not the pointwise h-limit). Subtraction removes every exact constant plateau, including any additional same-energy terms, regardless of their composition. This is a local thermal–vacuum error in the lag response, not a separated spatial covariance lower bound.

## Transfer back to actual compact pages and limitations

For each fixed h,N, the isotropic chart kernel proof extends to `F_β A_β` and `A_β F_β` in Hilbert–Schmidt norm: F_β is bounded by a quadratic in the scaled face logs, and multiplying by this fixed-degree polynomial preserves the two-endpoint integrable Gaussian envelope at fixed h. The compact tail outside the chart has overwhelming magnetic suppression. For a fixed positive pair of intervals both arcs contain steps, so the pair trace converges by two Hilbert–Schmidt factors and the remaining bounded powers. The original periodic normalization is the converging Tr A_β^N for N≥2. At fixed h the projected oscillator top is simple; norm convergence and the isolated Riesz projection give the actual vacuum limit, with F_β on the top paid by the same marked HS comparison and its positive eigenvalue. Thus a diagonal choice β(h) can make both fixed-width compact errors o(h⁻²), retaining the positive lag difference on actual fully magnetized pages. No estimate uniform in joint logarithmic coupling and width is asserted.

This falsifies width-uniform exponential thermal closing error for this graph/mark family, even after subtracting a plateau; it leaves ordinary polynomial transfer and full four-dimensional isotropic geometry open. Physical frequencies at fixed separation and the complete normalized native scalar stress are not identified. In particular it is not a bound on the target stress inverse moment. Next investigate whether a localized power-rate or source-selective filter can pay spectral resolution without amplifying the seam error exponentially, or whether a genuinely four-dimensional interaction beats this strip obstruction. The angular quadrature and finite-width scaling check passed 135 conditions. No priority claim.

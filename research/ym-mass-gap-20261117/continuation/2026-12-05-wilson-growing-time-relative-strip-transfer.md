# Relative spatial transfer comparison at growing time depth

December 5, 2026 UTC · Track A / C and D1. The [exact compact strip theorem](2026-12-05-wilson-finite-coupling-strip-scalar-contraction.md) previously required fixing the open time depth before increasing β. Here the actual strip's per-column ratios remain uniformly bounded on the joint range \(1\le T\le\beta^{1/16}\). This uses pointwise domination by the Gaussian **kernel**, not an absolute Hilbert–Schmidt error divided by an exponentially small leading eigenvalue. The open-boundary covariance has an explicit exp(C(T+1)) prefactor, and the spatially stationary covariance has no such prefactor. None of these bounds supplies physically long time at logarithmic β.

## Common chart and window

Use exactly the earlier compact geometry: one-cell-wide finite open spatial strip, open time 0,…,T, all admitted temporal and spatial factors active at equal β, initial spanning tree fixing the rung and bottom starts. Retained histories use normalized one-link kinetic increments. In a cell there are 2T retained increments (two rungs), 2T private increments and the private top start D0, whose normalized reference law is the initial spatial factor. Other spatial factors enter the positive compact kernel Kβ of the preceding theorem. The Gaussian comparison uses the same affine increment coordinates and normalized real N(0,I₃) laws. Embed the two kernels in the same Lebesgue L² using the square roots of the appropriate retained product densities; denote them by hats below. Only the embedded operators are compared.

Set \(R=\beta^{1/24}\) and cap each of these \(4T+1\) scaled increment logs at Euclidean norm R. The one-link scaled density has Gaussian tail \(Ce^{-cR^2}\) and inside the cap its log ratio to standard Gaussian is bounded by \(C(1+R^4)/\beta\). In fact the unnormalized exponential uses \(\beta(1-\cos(|x|/\sqrt\beta))=|x|^2/2+O(|x|^4/\beta)\), while the log of the three-dimensional quaternion Haar Jacobian contributes \(O(|x|^2/\beta)\). The overall normalization differs from its Gaussian counterpart by \(O(1/\beta)\): use these Taylor bounds on radius \(\beta^{1/8}\), integrate the resulting polynomial error against the Gaussian there, and bound both discarded tails exponentially using \(1-\cos\theta\ge2\theta^2/\pi^2\) over the principal chart. The retained half-density factors and the full private factors have total log error \(O((T+1)(1+R^4)/\beta)\).

Every magnetic face at t≥1 in the chart is a product of at most \(C(T+1)\) exponentials of signed increment logs. If their unscaled arguments are \(a_j\), put \(U=\sum_j|a_j|\). Expanding the ordered product through degree two gives
\[
 1-W\!\left(\prod_j\exp(a_j)\right)
     =\frac12\left|\sum_j a_j\right|^2+O(U^3 e^U).
\]
This follows from the quaternion identity \(\mathrm{Re}(a_i a_j)=-a_i\cdot a_j\) on pure imaginaries and the total-degree remainder of the product of exponential series. It does not commute the factors or replace the exact face away from the cap. The chart has \(U\le C(T+1)R/\sqrt\beta=o(1)\). Summing over the T time slices and multiplying by β costs at most \(C (T+1)^4 R^3/\sqrt\beta\). On the indicated range this cost is \(O(\beta^{-1/8})\) throughout the cap, and the density error is smaller.

## Relative norm estimate, preserving the true denominator

For each embedded kernel, let its good part retain the two capped rung arguments and integrate over only capped private increments. Pointwise cap comparison yields
\[
 \left|\widehat K_\beta^{\,\mathrm{good}}(x,y)
       -\widehat K_\infty^{\,\mathrm{good}}(x,y)\right|
 \le C\beta^{-1/8}\widehat K_\infty(x,y).
\]
There is no division by a conditional private partition. This pointwise inequality suffices for the **relative operator norm**: for normalized test vectors use absolute values inside the bilinear form and then the operator norm of the positive Gaussian kernel. The norm difference between the good parts is thus bounded by \(C\beta^{-1/8}\lambda_\infty\), where \(\lambda_\infty\) is the Gaussian operator's actual top eigenvalue. In particular this step does not incur \(\|K_\infty\|_{\rm HS}/\lambda_\infty\).

For discarded retained histories, the Hilbert–Schmidt norm is bounded by the square root of the reference probability that at least one retained increment is outside the cap, since the unembedded spatial kernel is bounded by one. For discarded private histories the unembedded removed kernel is bounded pointwise by the private cap failure probability, using the same bound of one on the face weights. Both losses together cost \(C\sqrt{T+1}\exp(-c R^2)\) in absolute Hilbert–Schmidt norm (changing c if needed), for both laws.

A uniform \(\lambda_\infty\ge\exp[-C(T+1)]\) follows from the Rayleigh quotient of 1 under the Gaussian rung reference. In its private integral, require each of the four Gaussian cumulative paths to stay in the Euclidean unit ball at every integer time, including the Gaussian private D0. A standard Gaussian increment has a uniformly positive probability of remaining in that ball for any start in the ball, so the event costs at most a fixed exponential in T in the denominator of this lower bound. Every face curl on the event has norm at most four, hence the quadratic spatial factor is at least \(e^{-8T}\). Because \(R^2=\beta^{1/12}\) dominates T, the discarded terms are negligible relative to \(\lambda_\infty\). Overall
\[
 \frac{\|\widehat K_\beta-\widehat K_\infty\|_{\rm op}}{\lambda_\infty}
 \le C\beta^{-1/8}\qquad(1\le T\le\beta^{1/16},\ \beta\text{ sufficiently large}).
\]
All constants in this comparison are absolute for the strip. This is a relative spectral operator comparison, not positivity of the difference or equivalence of finite-β and Gaussian measures on arbitrarily many columns.

## Consequences and boundary accounting

The [Gaussian exact spectrum](2026-12-05-wilson-finite-coupling-strip-scalar-contraction.md) has nontrivial eigenratio at most \(2-\sqrt3\) on all histories, and \((2-\sqrt3)^2\) on the closed rotation-invariant subspace, by the [Hermite diagonalization](https://dlmf.nist.gov/18.18.E28). Radial cap comparison and the coordinate embedding commute with rotations. The variational principle, relative error and the fixed margins therefore yield actual compact ratios ≤1/2 and ≤1/8 respectively, and \(\lambda_\beta\ge\lambda_\infty/2\), throughout the joint range after raising the absolute β threshold if necessary.

Avoid using an absolute eigenvector error to estimate a small boundary overlap. With normalized positive top state φ and \(b=\langle1,\phi\rangle_{\nu_\beta}\), the **exact** compact pointwise upper Kβ≤1 implies \(\lambda_\beta\phi(x)\le b\). Hence \(1=\int\phi^2\le (b/\lambda_\beta)\int\phi=b^2/\lambda_\beta\), so \(b^2\ge\lambda_\beta\). The original open-strip rank-one covariance comparison now gives, for bounded marks on blocks separated by d free columns,
\[
 |\operatorname{Cov}(F,G)|\le C e^{C(T+1)}\rho^d\|F\|_\infty\|G\|_\infty,
 \qquad \rho=1/2\ \text{or scalar }1/8.
\]
In particular this decays exponentially beyond a sufficiently large fixed spatial-to-temporal aspect ratio. Also, for each admitted β,T the infinite-spatial-strip stationary process follows by sending both open ends away using the isolated simple top. Its one-rung Markov transfer is the ground-state transform of Kβ/λβ and has invariant law φ²νβ. In that stationary strip, centered L² rung marks at distance d have covariance bounded by \(\rho^d\) times their true stationary standard deviations, without the boundary prefactor. This is not an assertion that the actual finite open boundary is already distributed as φ²νβ.

This comparison does not assume every field in the full strip is within the increment cap; it estimates a single interacting cell and includes its cap failures in the relative spectral estimate. It is nonetheless a narrow spatial geometry with open time. If β grows logarithmically in inverse mesh, the proved time depth is still physically shrinking, and neither a finite-aspect bound at true physical T nor the complete normalized scalar stress-trace moment follows. The Gaussian comparator also screens on this strip, so the mechanism does not independently show mass generation. Neutral propagation in full transverse geometry, periodic time, the stress inverse moment and the mass gap remain open.

Separate internal mathematical review passed density normalization, quaternion Taylor error, relative domination, spectral ratio transfer and exact overlap control. [Diagnostic fixture](verify-wilson-growing-time-relative-strip-transfer.mjs): 17,520 quaternion product tests, 2,107 cap density checks, 1,009 growth exponent checks, and 1,100 positive-kernel overlap checks. These are numerical checks of components, not substitutes for the proof.

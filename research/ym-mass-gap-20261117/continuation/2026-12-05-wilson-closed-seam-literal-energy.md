# Actual Wilson crossing energies distinguish the common two-pulse circulation

December 5, 2026 UTC · Track A C/D1 · base fc41b3c64e25be3a432ff8257ee182b7e5e808eb.

The [previous closed-seam four-corner test](2026-12-05-wilson-closed-seam-connected-floor.md) compared conditional likelihoods of prescribed inputs. This batch keeps that compact seam but measures the **literal** plaquette energies of its fluctuating crossing links. For the qualifying prescribed side profiles with both initial chord logs and time-one side increments zero, the time-even combination has a polynomial connected floor; the time-odd combination cancels the leading collective term. It is important that this concerns a declared two-pulse observable, not an identity for the physical stress trace.

## Normalized Gaussian crossing law

Use the same m-edge Wilson seam with full strength at times 0 and 1, all distinct crossing kinetics retained, and side profiles \(a=b=\ell=\rho=0\). Other terms in each side history need not be flat beyond the specified profile, but this is conditioning, not a statement about its probability under the actual marginal. Retain the original period as in the [compact closed-seam comparison](2026-12-05-wilson-closed-seam-two-pulse.md). On nonclosing tree edges e define the exact energy
\[
 X_e^t=\beta(1-\operatorname{Re}U_e^t),\qquad S_e^\pm=X_e^0\pm X_e^1.
\]
In the Gaussian normalized crossing law write \(P\) for the constant-edge projection, \(Q=I-P\), \(A\) for the incidence, and \(G=(2I+AA^\ast)^{-1}\). After paying the first chord pulse, the scaled first-face vector z has covariance Q in each color; \(y=z+A\xi\) gives the second-face vector with \(\xi\) independent standard vertex normals. Normalize after the second weight \(e^{-\|y\|^2/2}\). With components restricted to Q, the prior covariance of y is \(I_Q+AA^\ast\), and tilting gives \(I_Q-G_Q\), where \(G_Q=G|_Q\). For z the Gaussian update subtracts \(G_Q\) from its prior identity on Q, and the normalized cross-covariance of z,y is \(G_Q\). These are nonsingular computations on Q; both vectors have their exact constraint in the limiting model, not independent cycle noise. As full edge matrices the three covariance blocks are
\[
 \operatorname{Cov}(z,z)=\operatorname{Cov}(y,y)=I-G-\tfrac12 P,\qquad
 \operatorname{Cov}(z,y)=G-\tfrac12 P .
\]
The actual Gaussian limit has three independent color copies. For distinct edges e,f each scalar off-diagonal same-time block is \(-G_{ef}-1/(2m)\) and the mixed-time block is \(G_{ef}-1/(2m)\). Applying [Isserlis’s fourth moment formula](https://doi.org/10.1093/biomet/12.1-2.134) to the quadratic marks \(|z_e|^2/2,|y_e|^2/2\) gives \(3/2\) times the respective scalar covariance squared. In particular the Gaussian sum and difference give
\[
 \operatorname{Cov}_G(S_e^+,S_f^+)=6G_{ef}^2+\frac{3}{2m^2},
 \qquad
 \operatorname{Cov}_G(S_e^-,S_f^-)=\frac{6G_{ef}}{m}.
\]
Both include centering by their own normalized means. No use is made of an uncentered modulus as a connected response.

## The compact comparison pays the marked moments

Use \(m\le\beta^{1/32}\) and cap each underlying tree log and vertex noise at \(R=\beta^{1/24}\). The earlier compact proof compares the whole crossing density on this cap with relative error \(O(\beta^{-1/4})\); on its complement the product-noise tail is \(O(m e^{-cR^2})\), even before the remaining positive weights \(\le1\). The joint Gaussian undivided normalizer is at least \(m^{-3/2}e^{-Cm}\), so these tails remain negligible after dividing, also when multiplied by the compact product-mark bound \(4\beta^2\). Gaussian tail mark integrals are likewise negligible using bounded normalized covariance and Cauchy–Schwarz. The relative density error on the good set is integrated against the actual limiting Gaussian absolute first or product moments, bounded uniformly by their covariance; it is not multiplied by the worst-case \(R^4\).

On a tree edge at time zero the compact scaled log is the tree variable z. At time one its compact log differs from y by at most \(C m R^2/\sqrt\beta\) on the good set, from the original shared-track product and bounded number of nonchord local factors in the rooted frame. The absolute energy error on each of these marked edges is \(O(mR^3/\sqrt\beta+R^4/\beta)\); multiplying by a second mark of size \(O(R^2)\) makes the product error
\[
 O(mR^5/\sqrt\beta+R^6/\beta)=O(\beta^{-25/96}).
\]
The identity \(\beta(1-\cos(\theta/\sqrt\beta))=\theta^2/2+O(\theta^4/\beta)\) accounts for the compact energy rather than a log-square substitute. The original-period positive comparison is relative before normalization, so it changes these first and product expectations by \(O(\eta)\) after the uniform moment bound above. The result is the two Gaussian formulas with errors \(O(\beta^{-1/4}+\eta)\) for the true compact \(S^\pm\) covariances.

For \(\operatorname{dist}(e,f)\ge m/4\), the [cycle resolvent estimate](2026-12-05-wilson-closed-seam-connected-floor.md) makes the \(G_{ef}\) terms exponentially small in the edge count. At \(m\to\infty\), \(m^2\beta^{-1/4}\to0\) and \(\eta=o(m^{-2})\), the **actual compact** even covariance is asymptotic to \(3/(2m^2)\), whereas the odd covariance is \(o(m^{-2})\). No exponentially small compact odd covariance follows once the comparison error dominates. The result converts the earlier conditional likelihood signal to a supported conditional energy covariance on the crossing degrees of freedom, but only at the prescribed side profile. It establishes neither ambient covariance nor a lower or upper bound on the physical native scalar. A suitable Gaussian comparator shares the cancellation, and hidden low-energy physical weight is unaffected.

Separate internal review checked the affine law, the signs of the Wick terms, and the marked compact tails and exponent. [Fixture](verify-wilson-closed-seam-literal-energy.mjs) derives the covariance by numerically inverting the original tree/vertex Gaussian precision: 30,836 block checks and 14,612 energy covariance checks. They corroborate the calculation, not external peer review.

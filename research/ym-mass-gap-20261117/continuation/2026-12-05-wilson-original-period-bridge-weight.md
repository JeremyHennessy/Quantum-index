# The actual periodic one-square Wilson law pays the rare antipodal bridge

December 5, 2026 UTC · Track A C/D1 · base 14226f56e1b30e5a14a58cb0da4880087e50cb1a.

The [one-square bridge counterexample](2026-12-05-wilson-single-square-bridge-price.md) found an exponentially large conditional marked moment. Here we show that **the genuine original-period Gibbs weight on the same antipodal endpoints**, multiplied by that marked moment, is exponentially small uniformly in the original number of steps. This is actual interacting endpoint weighting in a one-square cylinder; it is not a bound for the full physically normalized source.

## Genuine periodic weight

Work on the open one-square spatial graph with all Wilson interactions, compatible period \(N\ge2\), coupling \(\beta\ge1\), and the holonomy class transfer as before. Both spatial half multipliers are \(D(U)=e^{-\beta h(U)/2}\), with \(h=1-\operatorname{Re}U\). Normalize every step by the **unmodified** scalar \(a_\beta^4\), where \(a_\beta=\int e^{-\beta h}dU\); a common scalar cancels from the usual periodic path law even at the marked step. Let T be the resulting unmarked transfer and \(T_r\) the transfer with the single declared weak plaquette. The one-square kernel is the radialization of the fourfold convolution, with spatial weights intact, as in the previous batch and the [classical Gauss-projected transfer](https://bib-pubdb1.desy.de/record/396349). Radial Haar integration is probability Haar pushed to the angle. Denote its measure by \(\mu_c\).

For \(0<r<1\) and any nonnegative endpoint test F, the exact quantity of interest is
\[
 \mathbb E_\beta[F(U,V)e^{(1-r)\beta h_{\rm mark}}]
  =(\operatorname{Tr}T^N)^{-1}\!\int
       F(U,V)\,T_r(U,V)T^{N-1}(V,U)\,d\mu_c(U)d\mu_c(V).
\]
There is no bound obtained by dividing \(T_r(U,V)\) by T independently of the actual endpoint weights.

## Return kernel bound independent of the original period

The SU(2) angle density is proportional to \(\sin^2\theta\); geodesic and Wilson price comparisons give \(a_\beta\asymp\beta^{-3/2}\). The normalized single-link convolution has upper bounded density \(C\beta^{3/2}\), and convolution with additional probability factors and radialization cannot increase that bound. Consequently
\[
 T(U,V)\le C\beta^{3/2}D(U)D(V),\quad
 \|T(U,\cdot)\|_2\le C\beta^{3/4}D(U).
\]
For the latter use \(\int D^2\,d\mu_c=a_\beta\). Positive convolution and \(D\le1\) give \(0\le T\le I\). Its top eigenvalue \(\lambda_0\ge c>0\) uniformly: on the class cap of radius \(1/\sqrt\beta\) the convolution density is bounded below by \(c\beta^{3/2}\). Indeed keep the first three independent normalized increments in that cap (probability bounded below), then the forced fourth lies within a constant multiple of the same radius for each relative radialization of two endpoints in the cap. Its density there is bounded below by \(c\beta^{3/2}\), and the endpoints' D-factors are bounded below. Testing with the normalized cap indicator, of Haar mass comparable to \(\beta^{-3/2}\), proves the Rayleigh bound.

For \(N\ge3\) use the original return-kernel rows on both sides of \(T^{N-3}\):
\[
 |T^{N-1}(V,U)|\le C\lambda_0^{N-3}\beta^{3/2}D(U)D(V).
\]
For \(N=2\) use the direct kernel bound. In both cases \(\operatorname{Tr}T^N\ge\lambda_0^N\), so after dividing there is no β-dependent exponential loss and no multiplicative loss growing with the original period.

## Uniform actual Gibbs payment of the rare endpoints

Take total geodesic endpoint distance at most \(\delta\) from \((I,-I)\). The previous action minimum \(E_r\) then implies every product contributing to the weakened convolution has kinetic action at least \(E_r-\delta\): correct the last argument by the endpoint discrepancy using its 1-Lipschitz price, with weight at most one. This applies uniformly within the conjugation average. For fixed \(0<\tau<1\), extract \(e^{-\tau\beta(E_r-\delta)}\) from the convolution and bound the remaining convolution at \((1-\tau)\) times its weakened couplings by \(C_{r,\tau}\beta^{3/2}\) after dividing by the same \(a_\beta^4\). This uses the normalized probability-convolution upper bound and \(a_{c\beta}/a_\beta\le C_c\) for each fixed \(c>0\). Joining the return kernel proves the original weighted endpoint density bound
\[
 \frac{T_r(U,V)T^{N-1}(V,U)}{\operatorname{Tr}T^N}
 \le C_{r,\tau}\beta^3\,
       e^{-\beta[h(U)+h(V)+\tau(E_r-\delta)]}.
\]
Since \(h(V)\ge1+\cos\delta\), the weighted expectation over this entire endpoint neighborhood is exponentially small as \(\beta\to\infty\), **uniformly in N**. By choosing \(\delta\) small and \(\tau<1\) close to one, the rate is at least any fixed number strictly below \(2+E_r\). This is an upper bound, not an equality for the joint endpoint rate.

A nonnegative additional path likelihood whose supremum divided by its unmarked mean is \(e^{o(\beta)}\) preserves this suppression, simply by that ratio. No such likelihood budget is asserted for the complete spatial cut of the normalized physical stress trace. This result pays the rare bridge only in the actual single-square law (or that explicitly qualified tilt). It uses the onsite magnetic endpoint cost and return dynamics, not uniform control of fixed exteriors. The large conditional amplification from the previous batch is unchanged. Neither a fixed-physical-width Wilson slab, ambient decay of the complete native source, nor the missing inverse moment has been controlled.

Separate internal review checked the cap Rayleigh bound, fixed original-period factors and exponential payment. [Diagnostic](verify-wilson-original-period-bridge-weight.mjs) uses 32 character coefficients and 48 radial nodes at four couplings and four periods: all 16 checks showed simultaneous conditional amplification and small weighted mass. The finite cutoff is diagnostic, not a rigorous numeric enclosure or peer review.

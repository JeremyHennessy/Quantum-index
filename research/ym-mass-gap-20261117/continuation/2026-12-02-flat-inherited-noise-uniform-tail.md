# Inherited noise of the flat derivative has a summable depth tail

2026-12-02 UTC. This isolates the **linear** response to the actual central noise variables. It is not a Taylor remainder bound, statement about typical flatness, or decay estimate for the stress trace.

Use the [composed flat derivative](2026-12-02-flat-composed-curvature-mixed-radix.md), with \(D_i=\prod_{j=m}^{i-1}L_j\). For fixed finite depth, replace each noise group element by \(\exp(tY_{i,e})\) and differentiate the actual map at \(t=0\), with bare input flat. The product \(W_{i,e}Q_{i,e}\) contributes \(Y_{i,e}\) additively to the output tangent link at level \(i\). Commutators with the prediction first occur at order \(t^2\). The pathwise near-identity bounds used in the composed derivative keep all the finitely many intermediate charts valid for sufficiently small \(t\), regardless of allowed tags. The contribution at stage \(m\) is just \(dY_m\) on the requested plaquette. For \(i>m\) the contribution is
\[
 \langle\zeta_{m,i},dY_i\rangle=\langle c_{m,i},Y_i\rangle,\qquad
 c_{m,i}=d^*\zeta_{m,i},
\]
with one such current per requested plaquette. This is a tangent identity for arbitrary \(Y_i\), not an expansion uniformly valid up to \(t=1\).

## The current gains both scale and smoothing factors

For the prefix \(m,\dots,i-1\) set \(h=D_{i-1}\), \(L=L_{i-1}\), \(J=J(i)\) and \(a=u_L^{*J}\). The current component for one oriented axis factorizes over four coordinates: the area-axis length-\(hL\) indicator in the longitudinal direction, the finite translation difference of length \(hL\) in the other oriented direction, and the probability kernel in the remaining two. All factors are convolved with the actual roll kernels. Write \(b_R={\bf1}_{[0,R)}\). For the first direction, remove all earlier probability convolutions using Young and apply the residue-class identity:
\[
 \|b_{hL}*a^{\uparrow h}\|_2^2
   = h\|b_L*a\|_2^2 .
\]
For the difference direction, extract a mixed-radix uniform factor \(b_h/h\) from the earlier rolls before dropping the rest. Apply the same residue-class identity to the signed kernel:
\[
 \|(b_h/h)*(a-\tau_La)^{\uparrow h}\|_2^2
   = h^{-1}\|a-\tau_La\|_2^2 .
\]
Each perpendicular direction gives \(h^{-1}\|a\|_2^2\). By the [single-stage Fourier bounds](2026-12-02-flat-weighted-predictor-noise-cancellation.md), these are respectively bounded by \(ChL/\sqrt J\), \(C/(hLJ^{3/2})\), and \(C/(hL\sqrt J)\) in each perpendicular direction. The other oriented current component lies in a disjoint set of edges, so
\[
 \|c_{m,i}\|_2^2\le C/(D_i^2 J(i)^3).
\]
This assumes unwrapped support and at least one roll in each earlier stage. The output current for \(i=m\) has four unit entries and squared norm four.

## Noise terms defined using actual quaternion log laws

Now use for \(Y_i\) the principal logarithms of independent noises \(W_{i,e}\) from the [actual conditional central kernel](2026-12-02-stopped-wilson-noise-and-flag-density.md), realized independently at all retained stages at fixed \(N,p\). Their rate is \(\lambda_i=b_{\rm kernel}\beta(N,p,i+1)\ge(b_{\rm kernel}/2)\widehat\beta_m\). Logs are centered by inversion symmetry, with scalar coordinate variance at most \(C/\lambda_i\) by the SU(2) tail. This uses distributional properties of actual noise to test the derived linear functional, not to identify the actual output with that functional.

The terms are independent across \(i\) at fixed \(N,p\), with no assumption about independence of actual blocked fields. For any \(s\ge1\), the summed linear tail from inherited layers at or above \(m+s\) satisfies
\[
 E\left\|\sum_{i=m+s}^{N-1}\langle c_{m,i},Y_i\rangle\right\|^2
 \le \frac{C}{\widehat\beta_m}\sum_{i=m+s}^{N-1}\frac{1}{D_i^2 J(i)^3}
 \le \frac{C'}{\widehat\beta_m\,D_{m+s}^2 J(m+s)^3}.
\]
The empty sum is zero. The last step uses \(D_{i+1}\ge3D_i\) and nondecreasing \(J\); factors for the three colors are absorbed into the constant. This is uniform \(L^2\) truncation in terminal depth (and in periods containing the necessary support), not a claim that fixed-index rate parameters themselves converge as \(N,p\) vary. The immediate stage-\(m\) noise is a separate local term with scalar variance \(4\operatorname{Var}(Y_{m,e}^{(1)})\). For two probes whose same-level padded support is disjoint at every noise layer, the linearized noise contributions use disjoint independent arrays and have zero cross-covariance. This is not a conservation or locality estimate for the interacting field: all statements concern only the derivative at the flat field.

The next direct test is the multilevel quadratic term. In particular one must control the interactions between propagated noise, coherent bare curvature, and transported frame terms, not exponentiate this first-order variance and call it a Wilson estimate. The bare law itself is not justified as a small log perturbation across the full ancestry. No physical trace rate, signed sector control, or mass gap follows.

Independent internal review checked the signed current, the distinction between direct and inherited terms and the rate-stabilization caveat. The [integer fixture](2026-12-02-flat-inherited-noise-current-fixture.mjs) passed 384 coefficient, signed shift and norm assertions.

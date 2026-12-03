# The massless Maxwell cut identifies the correct scale of a boundary-force test

2026-12-02 UTC. An explicit gapless benchmark for the [interacting spatial cut force target](2026-12-02-native-spatial-cut-mixed-boundary-force.md). It separates the unweighted and source-weighted boundary metrics, and cannot be imported as an inequality for the Wilson marginal.

## Free transverse half-space, with an actual scalar channel

Use one color of free noncompact Maxwell in Euclidean four dimensions. Treat the cut-normal coordinate as propagation time and take transverse potential \(A(k)\) in the other three coordinates, with the constant mode removed on a torus or omitted in infinite volume. In Fourier measure \(d^3k/(2\pi)^3\), its plane covariance and half-space conditional propagation are
\[
 C_A(k)=P_T(k)/(2|k|),\qquad E[A_t(k)\mid A_0]=e^{-t|k|}A_0(k).
\]
These follow per transverse mode from the inverse of \(-\partial_t^2+|k|^2\) and the one-dimensional Gaussian Markov property. Use the tangential magnetic vector \(B=\nabla\times A\) and scalar \(O_t=:\!|B_t(0)|^2\!:\). This is a gauge-invariant gapless diagnostic, not the physical Maxwell stress trace (which is classically zero). Start with a UV cutoff or local smearing if treating the coincident Wick product; for every t>0 the conditional mean is already well-defined by exponential damping at the cut.

Let \(K_t A_0=X_t\) be \(B\)'s conditional mean. Gaussian independence of the residual gives \(h_t(A_0)=E[O_t\mid A_0]=|X_t|^2-E|X_t|^2\). The exact vector covariance is scalar:
\[
 E X_tX_s^{\mathsf T}=\sigma_{ts}I_3,\qquad
 \sigma_{ts}=\frac{1}{\pi^2(t+s)^4}.
\]
Indeed the curl factors change \(C_A(k)\) into \(|k|P_T(k)/2\), angular averaging supplies \(2/3\) on each diagonal and the radial integral of \(k^3e^{-(t+s)k}\) is \(6/(t+s)^4\). Wick pairing yields \(E[h_t h_s]=6\sigma_{ts}^2\). For the actual pattern of the [double-displacement cut test](2026-12-02-positive-spatial-bare-cut-trace-moment.md), take \(t=r/2,s=3r/2\). The complete projected test is exactly
\[
 \mathcal B_{\rm Max}(r)=
 \frac{6}{\pi^4 r^8}(1-2\cdot2^{-8}+3^{-8}).
\]
It passes the first r⁶-weighted integral at infinity while the field is massless.

## The boundary-force metric does not have unit-scale coercivity

Use the flat real L² boundary metric on transverse potential (not on the curl), with \(\nabla h_t=2K_t^*X_t\). The scalar diagonal of \(K_tK_s^*\) is
\[
 \tau_{ts}=8/[\pi^2(t+s)^5]
\]
by the same angular integral with radial \(k^4\). Hence the unweighted projected source gradient for the signed distance pair has exact energy
\[
 E\|\nabla(h_{r/2}-h_{3r/2})\|_2^2
 =\frac{96}{\pi^4 r^9}(1-2\cdot2^{-9}+3^{-9}).
\]
Even on this one source the ratio of cut variance to ordinary Dirichlet energy grows linearly in r. Thus a fixed source-independent constant in this **unweighted** metric could not hold uniformly in distance for the free model. In a finite tangential torus the conventional Gaussian Poincaré constant grows proportionally to the side because the largest transverse eigenvalue of \(C_A\) is \(O(1/\min|k|)\). Taking an unweighted global bound and then letting the side go to infinity loses the desired information.

In contrast, the boundary covariance metric gives the exact equality
\[
 E\langle \nabla h,C_A\nabla h\rangle=2E|h|^2
\]
for \(h=h_t\) or this signed pair. Directly, \(K_t C_A K_s^*=\sigma_{ts}I_3\), so the gradient bilinear form is \(12\sigma_{ts}^2\), twice the Wick covariance. This equality is the second Gaussian chaos identity, not a generic relaxation estimate. It is nonlocal in cut position and preserves the physically correct source weights.

For the actual compact problem this suggests testing a radius-dependent **source-specific** comparison against the exact mixed boundary forces, or identifying the appropriate interacting boundary metric, instead of requiring a uniform unweighted constant. For example a coefficient \(O(r)\) with an actual appropriately normalized force energy \(O(r^{-8-\epsilon})\) would suffice for the first missing weighted moment. Neither input is verified in the interacting law. The Gaussian calculation does not eliminate coherent non-Abelian curvature, neutral singlets, relative-perimeter effects or hidden low energies; it explicitly passes the desired intermediate moment without mass. Independent internal review checked the propagator, covariance, gradient constants and scope.

The [fixture](2026-12-02-coherent-projector-and-maxwell-radial-fixture.mjs) checks 24 radial integrals used for the covariance and gradient constants; it is not a compact Wilson simulation.

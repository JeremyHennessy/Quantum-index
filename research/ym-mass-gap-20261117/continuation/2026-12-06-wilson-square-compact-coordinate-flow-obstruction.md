# A corner invariant rules out an exact Wilson coupling change by local coordinate flow

December 6, 2026 UTC · Track A D1 · fixed one-square SU(2) Wilson benchmark.

## Question and exact result

The weak-field dilation commutator in the [matched log-score calculation](2026-12-06-isotropic-two-square-matched-full-log-score.md) suggests testing a regular compact change of the physical holonomy coordinate as an exact Wilson score primitive. Even allowing arbitrary endpoint weights and a scalar, this fails for the one-step gauge-invariant square kernel whenever its temporal coupling changes at a nonzero rate, for all sufficiently large finite β. This does not rule out a nonlocal primitive or an approximation justified in a source-weighted norm.

On an open square gauge-invariant functions are class functions of the face holonomy. Write x=½Re tr U in [-1,1], relative to its pushforward Haar measure. Multiplying four independent central link increments gives the kinetic convolution by fβ=kβ^{*4}, where kβ(U)=exp(βx(U)). Reversed link orientations do not change the central density. Character orthogonality, or conjugacy averaging of the convolution kernel, gives the physical two-end kernel
\[
K_\beta(x,y)=\int f_\beta(U_x h U_y^{-1}h^{-1})\,dh .
\]
It is strictly positive and smooth in the angular variables. At x=±1 the representatives are the central elements ±I, so no endpoint Jacobian is used in evaluating this Haar-relative kernel. Link normalization constants and the vacuum scalar are immaterial. For arbitrary spatial Wilson coupling the full one-step kernel is \(T(x,y)=b(x)K_\beta(x,y)b(y)\) with positive spatial half-weights. The general Wilson transfer framework is classical; see [Lüscher (1977)](https://bib-pubdb1.desy.de/record/396349).

## A quantitative obstruction

For a positive kernel define \(C(T)=\log T(1,1)+\log T(-1,-1)-\log T(1,-1)-\log T(-1,1)\). It is invariant under arbitrary positive separate endpoint weights and orientation-preserving regular coordinate changes separately in x and y. A simultaneous reflection also preserves it. This concerns pullbacks of the kernel and regular density changes, not arbitrary similarity transformations. If an equality of infinitesimal scores is stated only Haar-a.e., extend it to corners by continuity of the candidate score. In x coordinates assume the candidate vector fields are C¹ with zero endpoints; analyticity of the kernel there follows, for example, from the factorially convergent character expansion in \(U_n(x)U_n(y)\). Any regular density factors that admit continuous endpoint scores are included among the endpoint weights.

For the actual Wilson step, \(C=2\log(f_\beta(I)/f_\beta(-I))\). With normalized Haar on three free links and the fourth determined by the product, \(f_\beta(g)=\int e^{\beta S_g}\), where \(S_g=\sum_{i=1}^4\cos\theta_i\) and \(\theta_i\) is the unit-3-sphere distance from I. Differentiation gives the Gibbs mean of \(S_g\); it tends to \(\max S_g\), since each neighborhood of a maximizing triple has positive Haar measure and the function is continuous on the compact cube of groups.

The maximum at I is 4. At −I the bi-invariant distance triangle inequality gives \(\sum\theta_i\ge\pi\). Shrinking nonnegative angles to make the sum π can only increase the cosine sum. Grouping the shrunken angles into pairs with sums \(a,\pi-a\), averaging each pair bounds the sum by \(2\cos(a/2)+2\sin(a/2)\le 2\sqrt2\). Four aligned factors of angle π/4 attain it. Therefore
\[
\partial_\beta C(T)\longrightarrow 8-4\sqrt2>0.
\]
For a coupling path β(t) with rate \(\dot\beta\), the variation of the spatial weights cancels exactly. If the actual log derivative is decomposed into a regular coordinate-flow score plus two endpoint terms, the remaining score R must satisfy \(\|R\|_\infty\ge |\dot\beta\,\partial_\beta C|/4\) on the closed two-end state space, by the four-corner triangle inequality. This is a supremum lower bound, **not** a source-weighted norm lower bound. For varying log β use \(\dot\beta=\beta\). No assumption about the period, eigenvalue spacing, Gaussian accuracy, or the sign of the magnetic coefficient is used. For a fixed original-period trace this identifies an obstruction at a genuine individual transfer step; internal magnetic weights after composing multiple steps change the corner integrals and must not be removed.

## Falsification and next decision

A Gaussian kernel on an unbounded linear coordinate space can absorb a precision change by dilation plus endpoint terms. Its lack of two fixed compact endpoints explains why the global test fails to transfer from the compact model to Maxwell. Conversely, the compact corners can lie in rare configurations; the supremum obstruction does not imply a large normalized physical two-point remainder. It neither bounds nor realizes the missing inverse moment for the native source and says nothing about the conditional exterior covariance, hidden states, or a common threshold. The next worthwhile test for a proposed transport decomposition is a bound on its actual typical-field and exceptional-field remainders with original-period source weights, or an operator mechanism not requiring an exact flow. Do not replace that test with more endpoint invariants.

**Independent internal referee** verified the gauge quotient, exact corner cancellation, compact support Laplace argument, geodesic maximum and one-step limitation. The [numerical fixture](verify-wilson-square-compact-coordinate-flow-obstruction.mjs) checks 47,938 assertions, using positive series quadrature and its differentiated ratio at β=0.1 through 256, and an angular simplex grid. It is a diagnostic, not the proof of the continuum or even the asymptotic maximum.

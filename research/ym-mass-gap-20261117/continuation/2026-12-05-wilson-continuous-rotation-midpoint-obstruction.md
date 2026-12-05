# Vanishing overlap of continuously rotated Wilson fields leaves exterior covariance intact

December 5, 2026 UTC. Track A, C/D1. This tests whether the [strong bare sign suppression](2026-12-05-wilson-sharp-spatial-deletion-and-center-rate.md) generalizes to a mechanism for continuous neutral modes. We obtain an actual original-Wilson comparison on arbitrarily many conditionally separated links. It falsifies using the resulting overlap by itself to pay the covariance of exterior means.

## Exact midpoint, with no truncation of the Wilson fields

Use the original isotropic SU(2) periodic Wilson law \(W\) on a nonaliasing page satisfying [M1 §1](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md). Let \(D\) be any set of links such that no elementary plaquette contains two of them. Write \(H\) for the complete exterior (the complementary link data). For each active link choose a measurable unit imaginary quaternion \(n_e(H)\) and a deterministic angle magnitude \(\theta_e\), with \(0\le u_e=1-\cos(\theta_e/2)\le\delta_0\) where \(\delta_0\) is the small allowed M1 tilt. Frames may be arbitrary for the Radon–Nikodym identity. For a gauge-covariant version, orient two distinct staples as paths with the same endpoints as the link and use the unit imaginary part of their relative quaternion \(A_1^* A_2\) on the right endpoint. This rule is equivariant off the Haar-null central locus: on the nonaliasing page a staple edge exclusive to the first path can vary freely in Haar measure, and no such edge is active. The Wilson density is positive. On the null set choose any measurable convention.

Let \(W_\pm\) be pushforwards of \(W\) by \(U_e\mapsto U_e\exp(\pm n_e(H)\theta_e/2)\) on active links. These maps preserve reference measure by conditional Haar invariance, and each has the original \(H\)-marginal exactly. An incident plaquette trace is real-linear in \(U_e\) or \(U_e^*\); averaging the two inverse pullbacks therefore multiplies that trace by \(\cos(\theta_e/2)\). Define \(Q=\sum_e u_e\), \(X=\beta\sum_e u_e\sum_{p\ni e}h_p\), and \(J=e^X\). Writing densities against full probability Haar, the unnormalized geometric midpoint is exactly
\[
\sqrt{dW_+\,dW_-} = e^{-6\beta Q} J\,dW.
\]
Every active link has six incident faces, and the face sets are disjoint. Equivalently, the **normalized** midpoint is the actual Wilson law with just these plaquette couplings weakened from \(\beta\) to \((1-u_e)\beta\). This is neither an independent-assumption comparison nor a Gaussian approximation. At fixed exterior the conditional affinity is a product of \(Z(\beta r_e\cos(\theta_e/2))/Z(\beta r_e)\) where \(r_e\) is the norm of the six-staple sum and \(Z(t)=\int_{SU(2)}e^{t\operatorname{Re}v}\,dv\) ([Haar radial integral](https://dlmf.nist.gov/10.32.E2)). The full midpoint identity is preferable: it automatically averages the actual exterior, including exceptional fields.

## Sharp small-angle exponent and source weights

M1 with \(\delta=\delta_0\), \(w_p=u_e/\delta_0\), gives \(1\le E_W J\le e^\kappa\) with \(\kappa=CQ(1+\log(2+\beta)/N)\), absorbing the sixfold incidence. In particular
\[
e^{-6\beta Q}\le \operatorname{Aff}(W_+,W_-)\le e^{-6\beta Q+\kappa}.
\]
For every \(q>1\) with \(q\max u_e\le\delta_0\), the same inequality gives \(E_W J^q\le e^{q\kappa}\). The weighting can be on the complete original variables, not merely exterior. For any signed \(G\in L^p(W)\), \(1/p+1/q=1\),
\[
\big|E_{\rm midpoint} G-E_W G\big|
 \le \|G\|_p\big[(e^{q\kappa}-1)^{1/q}+(e^\kappa-1)\big].
\]
Indeed \((J-1)^q\le J^q-1\) for \(J\ge1\); apply Hölder to \(E_W[G(J-1)]\), then pay the difference between \(1/E_W J\) and 1. This is an absolute bound measured in the actual source norm, not an unverified relative error for small signed signals. Also \(dW_{\rm midpoint}/dW\ge e^{-\kappa}\), giving total variation (sup over events) at most \(1-e^{-\kappa}\), even before discarding the active links.

## Falsification at fixed physical pages

On pages with bounded \(\log(2+\beta)/N\), take \(Q=\beta^{-1/2}\) apportioned over any nonempty admissible link family. Then the two full laws have affinity \(e^{-6\sqrt\beta+O(\beta^{-1/2})}\), but their exterior marginals **coincide exactly**, so every covariance between exterior-measurable probes is identical in \(W\), \(W_+\) and \(W_-\). The normalized midpoint tends to \(W\) in total variation and retains all bounded exterior covariance up to that error. Products of unbounded, physically normalized probes still require the displayed genuine \(L^p\) cost; no relative-error claim follows. For a positive-density independent set of links on a fixed physical page one can distribute the rotation over the entire set, with angles of order \(a^2\beta^{-1/4}\) when the set has order \(a^{-4}\) links. No finite-\(\beta\) restriction to quiet ancestor variables or to a flat patch is required.

The exact agreement of the exterior marginals is the obstruction, not a conjecture about how fast their covariance decays. In particular if a half-observable has been projected to an exterior mean, the above affinity gives no suppression of that retained variable. This is not an assertion that the complete stress trace is exterior-measurable, that the rotation is a physical transfer insertion, or that the Wilson neutral covariance fails to decay. A Gaussian neutral field with the same retained-variable structure passes the same logic. After the sharp sign result and this continuous test, drop overlap of selectively refreshed laws as a route to D1; instead test the interaction of retained exterior means when the exterior itself is genuinely transmitted. The inverse stress-trace moment and physical spectral threshold remain open.

Independent internal referee checked the conditional quaternion identity, deterministic magnitudes, sixfold incidence, M1 weights and difference between exact unaffected exterior marginals and the reweighted midpoint. [Fixture](verify-wilson-continuous-rotation-midpoint.mjs) contains 19,208 exact quaternion checks and 14,280 numerical checks of the weighted-probability inequalities. No external review or priority claim.

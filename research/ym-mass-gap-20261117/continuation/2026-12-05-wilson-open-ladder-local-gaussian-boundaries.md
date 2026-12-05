# Local source and boundary estimates without the global overlap in the Gaussian Wilson ladder

Base b6d858bf3263167bd9f18fb5df9fbbc002d283ab. Track A. The [compact rotated ladder](2026-12-05-wilson-rotated-open-ladder-uniform-length.md) controls actual isotropic covariance in an arbitrarily long direction, but its global Gaussian end-vector overlap decreases with transverse width. For the **limiting Gaussian family** of those same open boxes, an exact local source covariance removes the whole overlap penalty. The constants below are independent of both box dimensions. This does not make the compact-to-Gaussian limit uniform as the box grows.

## Keep the original crossing marks in the fixed-box limit

Retain the isolated open box of length \(L\) along the rotated transfer and of cross section a row of \(w\) \(y\)-\(t\) plaquettes. Couplings are equal and all original faces are present, including the end slices. At fixed \((L,w)\), the rooted-gauge weak-coupling derivation gives the following exact limiting variables for one color. Each step before spatial reweighting has independent unit-variance link innovations \(E_s\) with components on the actual slice links. The rooted face variables \(X_s\) satisfy
\[
X_{s+1}-X_s=B E_s,\qquad B B^\mathsf{T}=C=4I-J_w,
\]
with \(J_w\) the adjacency matrix of the path of faces and \(B\) their signed edge-incidence matrix. The variable \(X_0\) is integrated against Lebesgue in the joint Gaussian quadratic form, and the spatial weight is exactly \(\exp[-\frac12\sum_{s=0}^L|X_s|^2]\) in the limit. The three color copies are independent.

For a native crossing mark \(\beta h(U_{p(s,e)})\) the limiting variable is \(|E_{s,e}|^2/2\), with the full three-color norm. The compact first and second moments, including pairs on different transfer steps, converge to those of this joint law at each *fixed* \((L,w)\). To see why, use the [previous exact one-link marked kernel](2026-12-05-wilson-rotated-open-ladder-uniform-length.md#native-crossing-mark-with-a-uniform-operator-bound): for any fixed nonnegative integer \(a\), \((\beta h)^a k_\beta\le C_a k_{\beta/2}\) because \(t^a e^{-t/2}\) is bounded. In principal coordinates each mark consequently has dominated marked-kernel convergence. In the rooted gauge, conditional on tree increments the \(w\) private variables are fixed by the resulting face variables; the linearization gives exactly \(BE_s\). Thus the limiting mark is the conditional moment of the corresponding independent Gaussian edge innovation, not of an artificially independent face noise. For fixed \(L,w\), the dominated product kernels and end multipliers converge, and the limiting partition integral is positive and finite. No growing-box interchange is used.

## Eliminate the face coordinates exactly

Let \(D\) be the \(L\times(L+1)\) forward difference matrix and \(\mathcal B=I_L\otimes B\). The finite open face law has covariance
\[
\operatorname{Cov}X=(D^\mathsf{T}D\otimes I_w+I_{L+1}\otimes C)^{-1}(I_{L+1}\otimes C).
\]
This follows from its density proportional to \(\exp(-\frac12\sum|X_s|^2-\frac12\sum\langle X_{s+1}-X_s,C^{-1}(X_{s+1}-X_s)\rangle)\). Conditioning on \(X\), the independent standard Gaussian edge fibers obey
\[
\mathbb E[E\mid X]=(I_L\otimes B^\mathsf{T}C^{-1})(D\otimes I_w)X,\qquad
\operatorname{Cov}(E\mid X)=I-I_L\otimes(B^\mathsf{T}C^{-1}B).
\]
Using \(D(D^\mathsf{T}D+C)^{-1}D^\mathsf{T}=(DD^\mathsf{T}+C)^{-1}DD^\mathsf{T}\) in commuting time/face notation, the law of total covariance simplifies to
\[
K_E:=\operatorname{Cov}E=I-\mathcal B^\mathsf{T}G\mathcal B,\qquad
G=(DD^\mathsf{T}\otimes I_w+I_L\otimes C)^{-1}
 =(6I-J_L\otimes I_w-I_L\otimes J_w)^{-1}.
\]
Here \(DD^\mathsf{T}=2I-J_L\), **including both end steps**, because the original end slice variables are integrated, not pinned. This matters: the Green function has the Dirichlet step rectangle rather than a Laplacian with decreased end diagonal. The covariance identity uses the local incidence columns themselves and has no \(C^{-1}\) factors extending the final mark support.

## Quantitative local comparison

At sites \(p,q\) of the step-by-face rectangle, the standard positive [walk-sum inverse](https://jmlr.org/papers/v7/malioutov06a.html) gives
\[
0\le G_{pq}\le \tfrac12(2/3)^{|p-q|_1}.
\]
Indeed each walk contributes \(6^{-1}6^{-k}\), there are at most \(4^k\) walks of length \(k\) from a site, and none shorter than the distance connects \(p,q\). Each \(x\)-step link mark has at most two incident faces in the row. For distinct actual edge variables suppose \(d\) is the minimum grid distance between their incident face supports (including the step coordinates). Then \(|(K_E)_{ef}|\le2(2/3)^d\); the identity in \(K_E\) contributes only when the two variables coincide. Wick and the independent three colors give the exact curvature covariance \(\frac32(K_E)_{ef}^2\), hence
\[
|\operatorname{Cov}(|E_e|^2/2,|E_f|^2/2)|\le6(4/9)^d .
\]
No global end overlap is needed, even for marks near an open end.

For identical incidence columns embedded in a larger rectangle or the full infinite grid, suppose both supports have graph distance at least \(R\ge1\) to the complement of the smaller box. Use only edges whose columns really are the same in both geometries (an edge at a transverse outer boundary can lose a face). Every additional walk contributing to a Green difference must leave the smaller box and return, hence it has length at least \(2R\). The difference in any involved Green entry is at most \(\frac12(2/3)^{2R}\), and the difference in edge covariance is at most \(2(2/3)^{2R}\). Squaring the uniformly bounded entries gives the same exponential order for the local curvature covariance difference; \(\mathbb E|E_e|^2/2=(3/2)(K_E)_{ee}\) likewise has an exponential boundary error. This proves a source-local replacement estimate in the interacting Gaussian reference, uniform in both length and width.

## What remains unpaid

The local comparison replaces the Gaussian global-overlap loss by genuine marked-distance control on this one-cell-thick geometry. The compact finite-\(\beta\) approximation to this boundary calculation remains unproved uniformly in a growing box. This reference has an explicit strictly positive lattice incidence floor; it does not represent the long-wavelength neutral sector of the full Wilson construction. Original periodic holonomies, the complete interacting exterior, the physically normalized trace and the D1 moment are untouched. Do not translate a post-limit family estimate into a simultaneous refinement bound.

Independent internal referee checked the actual marked-kernel limit, conditional moments, resolvent identity, endpoint diagonal and missing-walk argument. [Fixture](verify-wilson-open-ladder-local-gaussian-boundaries.mjs): 143325 exact modular covariance and Dirichlet-operator checks. Exact modular checks cross-check finite matrix algebra, not compact dynamics.

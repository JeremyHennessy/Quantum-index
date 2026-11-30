# A local Wilson seam response exactly compares doubled periods

**2026-11-30. Finite-cutoff Wilson identity for the missing period comparison. A connected-response estimate is still required.**

The [fixed spatially differenced trace](2026-11-30-spatial-trace-difference-removes-plateau.md) removes the continuum plateau and beats the inverse-square moving midpoint bound. A power rate would follow from quantitative period comparison at growing intermediate separations. The pinned [Program.lean, lines 22–43](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/FullVolume/Finale/Program.lean#L22-L43) explicitly restricts its ultraviolet estimates to fixed physical compacts and fixed tests at each period. The standard change of normalization or a choice of cutoff after specifying one fixed test does not prove the needed transfer.

Below is an exact comparison **within the Wilson action**, expressed using only separated connected mark-versus-plaquette responses. In particular it does not require comparing the traces of two excited thermal subspaces or including a coincident stress variance.

## Two Wilson copies and a seam with two banks of links

Take a rectangular four-torus at a fixed mesh a and fixed coupling β. Mark a cut normal to one coordinate between adjacent slices, disjoint from the complete test stencil. Use two copies indexed 0 and 1. Keep all interior links/slices and their Wilson plaquettes unchanged. At the cut add **two disjoint banks** of seam-normal links for each lower transverse site in each copy:
- old links from the lower slice in copy i to the upper slice in copy i;
- new links from the lower slice in copy i to the upper slice in copy 1−i.

In each bank the crossing plaquette uses the two incident seam links of that bank and the transverse links on their actual endpoint slices. There are no plaquettes with two normal directions. Every other plaquette is common. Let \(A_{\rm old},A_{\rm new}\) be the sums of the normalized real plaquette traces in the two banks, and \(A_{\rm in}\) the common sum. Use the product Haar law with density proportional to
\[
 e^{\beta[A_{\rm in}+(1-\theta)A_{\rm old}+\theta A_{\rm new}]},
 \quad 0\le\theta\le1 .
\]
Each bank has its own links and each face is a closed loop on the actual intermediate multigraph. Gauge invariance is exact even at intermediate θ; no single seam link is required to have two inconsistent sets of endpoints. At θ=0, integrate unused new links to one: this gives independent tori. At θ=1, integrate unused old links to one: following the normal direction across both copies gives one torus with twice that side length and the same transverse periods. The partition functions do not need to be equal.

Let \(X_a\) be the product of the two matching spatial-difference marks at a chosen separated lag, both embedded in the interior of copy 0. Use the **same** fixed local Wilson test at both endpoints of the comparison, with all scalar coefficients fixed during this interpolation. No covariance subtraction is needed to define its expectation at intermediate θ, since translation symmetry can fail at the seam. On the ordinary endpoint tori both one-point spatial differences have expectation zero, so there it is the desired paired correlation. Differentiating the normalized product-Haar integral on the compact group gives
\[
 \mathbb E_{2P} X_a-\mathbb E_P X_a
 =\beta\int_0^1\!\left[
 \sum_{f\in{\rm new}}\mathrm{Cov}_\theta(X_a,\mathrm{tr}_{\rm norm}U_f)-
 \sum_{f\in{\rm old}}\mathrm{Cov}_\theta(X_a,\mathrm{tr}_{\rm norm}U_f)
 \right]d\theta .
\]
Here lengths P and 2P refer only to the cut direction. No positivity of an individual signed response is asserted. Compactness gives boundedness of each finite-cutoff insertion for differentiation, without assuming a cutoff-uniform sup norm. The formula is normalized at every θ and contains no denominator involving a bare partition ratio. It also holds for independent moves of separate plaquette couplings if such interpolation is useful. One can iterate across the four coordinates to obtain an exact sum of four identities between ordinary hypercubic tori of sides P and 2P; intermediate endpoint shapes are rectangles. If the two packets are at an intermediate lag S≤P/4 in the starting cube and all stencils have fixed physical diameters, choose each seam so it stays a positive fraction of P from the complete support for sufficiently large P.

## What remains in the actual prescription

At fixed mesh and same β, this reduces the geometric effect of changing period to a **local seam family of Wilson plaquette covariances** against the fixed, already normalized separated packet product. It is not a decay estimate. The absolute trivial estimate grows like the seam area in lattice units times β and the local mark norm. Passing to the limit needs a bound on the integrated signed response, or actual summable per-face estimates with all cutoff powers included, on a family whose seam couplings explicitly exceed neither β nor their original nonnegative range. Decay for the uniform torus alone does not automatically control its interpolants.

The pinned [WilsonBridge.lean, lines 20–30](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/WilsonBridge.lean#L20-L30) uses a common mesh-denominator index and an indexed β and insertion. Thus geometrical gluing is only one leg of comparison with the actual tuned family. If the actual couplings change, a further exact leg at fixed geometry uses \(\partial_\beta\langle X_\beta\rangle=\langle\partial_\beta X_\beta\rangle+\mathrm{Cov}_\beta(X_\beta,A_{\rm Wilson})\), or explicit endpoint differences of the marks if no smooth comparison family is supplied. Index-dependent mark and coupling changes cannot be silently discarded. Nor is the pinned period refinement assumed dyadic or available on rectangles. Dyadic estimates by themselves would need an argument matching the limiting dyadic law to the prescribed refinement.

A directly useful finite target is the UV-first comparison of the normalized correlation at S=P/4 with the same continuum correlation, at error \(O(P^{-q})\) for some q>0. If the two interpolation legs and period matching actually supply it, the [shifted-baseline estimate](2026-11-30-trace-phase-plateau-and-midpoint-window.md) turns it with \(C_{b,\infty}=o(S^{-8})\) into a genuine moving midpoint power improvement \(O(P^{-2-\min(q,8)})\) for the same spatial-difference mark. No such control is claimed here. The exact next test is whether the pinned coarse representation can carry this seam-local plaquette deformation with cutoff-uniform connected response. This is different from asking a global transfer partition ratio to stay near one.

An exhaustive two-copy, three-site binary-ring check tested the endpoint gluing and normalized covariance integral (not a Wilson dynamics test). At β=0.4 the original and doubled pair means are 0.497047190738163 and 0.386703757019927; integrating the normalized seam covariance reproduces their difference within 3×10^-15.

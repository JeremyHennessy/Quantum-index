# A finite-depth Wilson bound for the response to a prescribed center twist

November 30, 2026. Let B be the actual cutoff blocker, Eq. (20) of [Bhattacharjee–Bhattacharya–Lockwood–Romanov, v6](https://hexagonmath.org/pdf/2610.00341v6), with root-preserving tree gauge redone at every step. Let P denote straight path blocking. Work on a periodic four-torus of side L, with b=2^k dividing L and b≤L/4; origins are uniform modulo b. This extends CENTER-DEFECT-TRANSLATION-20261130.md to a rigorous but short-depth bound for a genuine Wilson background. It is a comparison for a deterministic center twist, not a theorem on the natural defects or joint law of two typical fields.

Write U for an original translation-invariant SU(2) Wilson sample. Assume β≥1 and log β/L bounded, so the original expected total action Q(U) divided by L^4 is at most C/β by the preceding partition-ratio estimate. Let z be a prescribed center-valued link field independent of U and of the origin, and let m and s count negative fine plaquettes and links of z, respectively. Set U_j=B^j U, V_j=B^j(zU), z_j=P^j z with the chosen nested origins and a common indexing at each level. Use the unnormalized error
```
D_j = sum_e δ(V_j(e), z_j(e) U_j(e)).
```
Here δ is the bi-invariant Hilbert–Schmidt chord metric used in Eq. (20). This error is invariant under common gauge transformations at current coarse roots; representatives are compared in compatible root frames. In particular D_0=0.

## Uniform locality constants

The one-step map B has a finite, scale-independent ℓ¹ Lipschitz constant K≥1 for this sum of link distances. To see this directly in ungauged variables, use the sixteen rooted holonomies built out of straight paths and fixed tree paths. Products and inversions are 1-Lipschitz in each slot, and each fine link occurs in only a bounded number of such words, uniformly in torus size. The maximum distance is Lipschitz. The cutoff times the logs is Lipschitz on its active chart: for SU(2) the relative holonomies there stay in a fixed compact neighborhood of I away from −I. The principal logarithm is Lipschitz there (use SU(2) polar coordinates or cover the compact set by finitely many local charts). Across the inactive seam, the product vanishes continuously with a Lipschitz cutoff and bounded log; if just one field is active, bound its correction by its cutoff times the log bound and use that the other cutoff vanishes. The exponential is Lipschitz on the bounded algebra set. Sum the single-output bounds and use the bounded incidence just noted.

There is also an absolute J such that the number N_j of level-j link outputs of the (j+1)-st blocker with mixed tree-path twist signs is at most J times the number m_j of negative level-j plaquettes of z_j. Indeed, comparing an output's two rooted paths forms a closed loop contained in the union of its two neighboring blocks, which is a rectangular contractible cubical region in the cover at this size. Fill it by a finite collection of coordinate squares in that region: alone, any path can be commuted by swapping successive distinct coordinate steps where appropriate, or use simply contractibility of the full cubical box. If the signs differ there is a negative square in that region. Each level-j plaquette belongs to at most a fixed number of such regions; no condition on Wilson variables was used.

## The recurrence

The one-step deterministic bound of the preceding note gives
```
D_(j+1) ≤ K D_j + c sum_{q mixed for z_j} M_j(q),
M_j(q) = max_x δ(P_root(U_j)^−1 P_x(U_j), I),  c=π/3.
```
Apply triangle inequality via B(z_j U_j); the straight sign on each output is z_(j+1). This establishes the recurrence even when V_j is no longer a signed copy of U_j.

Let A=8+2688(π/3)^2, the action amplification in Theorem 110(ii). Conditional on any fixed translation bits, the law of U_j is invariant under the level-j lattice translations (by fine shifts of 2^j). It need not be rotation invariant. The action bound Q(U_j)≤A^j Q(U) and the sum over rooted path comparisons from Theorem 110(ii) therefore give
```
E_U M_j(q)^2 ≤ C (16 A)^j / β
```
for each output q, using at least (L / 2^(j+1))^4 output translates in its direction. The extra factor 16 is absorbed in C. It is important that the output is fixed when taking this expectation, and that z is independent of U; no unproved Wilson estimate on U_j is used. For random nested origins a, the level-j offset is uniform modulo 2^j. The exact parity/edge incidence estimates give
```
E_a N_j ≤ J min(m / 4^j, 6 s / 8^j).
```
Combining, including the first step j=0, yields
```
E_(a,U) D_k ≤ C / sqrt(β) Σ_{j=0}^{k−1}
       K^(k−1−j) (16 A)^(j/2) min(m / 4^j, 6 s / 8^j).
```
Consequently the expected summed plaquette distance of the nonlinear responses is bounded by
```
2 sqrt(2) min(m / 4^k, 6 s / 8^k) + 6 E_(a,U) D_k.
```
The first term is exactly the center chord distance times the expected count upper bound; the second uses the bi-invariant metric and counts at most six plaquettes per perturbed link.

## What this decides

The expected summed effect of a single prescribed center flip tends to zero at a growing number of dyadic stages as β goes to infinity: let H=max(1,K,sqrt(A)), choose any 0<γ<1/(2 log(2H)), and take k=floor(γ log β) where lattice size allows. The m-bound on the sum is at most C m k H^k/sqrt(β), which vanishes for fixed m, and the center term also vanishes. Thus the fixed-origin obstruction survives exactly on the special examples, but its random-origin expectation vanishes on actual Wilson backgrounds at these very slowly growing depths for an externally inserted isolated center defect. This is a bound on the summed observable distance, not a density or scattering statement. There is no control here for a natural, field-dependent population of defects, for depths near a fixed fraction of L, or for the continuum measure/mass gap. The next bottleneck is replacing the exponentially worsening constants and controlling the dependence of a naturally selected perturbation on the Wilson sample.

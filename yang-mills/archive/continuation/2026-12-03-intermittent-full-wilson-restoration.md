# Sparse blank times can erase finite-energy Wilson propagation despite full-strength bands

December 3, 2026. Full Wilson spatial coupling can be restored at **arbitrary strength and throughout almost all time slices**, with a proved compact physical heat bound, if the remaining deleted seam times come in recurrent blank intervals. This is a nonperturbative result for a time-dependent Wilson action. It is also a negative control: conserving nearly all full-strength spacetime faces does not guarantee spectral or source-response fidelity. The homogeneous isotropic model has no such blanks.

## An arbitrary strong interval inside genuine reference buffers

Use the [actual compact block product transfer](2026-12-03-wilson-vanishing-density-magnetic-seams.md) before gauge projection, normalized by its actual product Perron eigenvalue, call it A₀. Let ψ₀ be its positive unit Perron function. Each box or crossing-link factor has its [uniform endpoint smoothing](2026-12-03-local-wilson-seam-restoration.md), with prefactor exp(Cβb³) and relative decay (1−c/(1+β))^(R−2). Let B be the number of factors. Taking
```
R ≥ C(1+β)[β b³ + log(B/ε)+1]
```
at β≥β_b makes the product reference kernel obey, pointwise on all endpoints,
```
e^(−ε) ψ₀(x)ψ₀(y) ≤ A₀^R(x,y) ≤ e^ε ψ₀(x)ψ₀(y).
```
This follows by ensuring the one-factor log error is at most ε/B. The physical Gauss projection is not altered, and Haar averaging preserves this inequality because ψ₀ is gauge invariant.

Let S be D steps of the full compact isotropic Wilson transfer, with the same temporal interactions and any nonnegative seam strength, including the full β. For the spectral conclusion S is positive semidefinite as an operator and nonnegative in position; T_full^D has both properties. The argument allows arbitrary D and does not constrain minima, norms, or rare features of S relative to the reference. The cell transfer is
```
T_cell = A₀^R S A₀^R,    L_cell= D+2R steps.
```
Scalar conventions for the separate intervals cancel in the true Perron normalization of T_cell. This is an actual Wilson time sequence: all temporal faces are kept, and the spatial seam strength in the two mixed interface slices is the average of the adjacent action halves.

Put s₀=⟨ψ₀,Sψ₀⟩>0. Integrating the exact two boundary buffers against the nonnegative strong kernel gives T_cell between e^(±2ε) s₀ ψ₀⊗ψ₀ pointwise. Rayleigh on ψ₀ and the pointwise operator norm envelope give its true Perron eigenvalue Λ_cell between e^(±2ε)s₀. With A_cell=T_cell/Λ_cell it follows that
```
||A_cell − ψ₀⊗ψ₀||_(HS) ≤ e^(4ε)−1 .
```
Since its top is one, the squared sum of all its remaining eigenvalues is no larger than this squared distance (expand the square and use ⟨ψ₀,A_cell ψ₀⟩≤1). Thus for each integer p≥2,
```
Tr(A_cell^p)−1 ≤ (e^(4ε)−1)^p .
```
Actual strict kernel positivity and simultaneous vertex covariance give an invariant unique Perron vector; restricting to the physical full Gauss space leaves this top unchanged and decreases the trace. The bound concerns energies of the **whole repeat cell**, not instantaneous or within-strong-band energies.

## Genuine separated signed-source control in the modified model

A gap that contains one complete R-step reference buffer is within e^(±ε) of a rank-one positive kernel, even if it also contains arbitrary strong intervals on either side: integrate the endpoint inequalities against those nonnegative factors. A genuine two-source path support gives two full source windows with all their bare dependencies inside and two positive unmarked gap kernels. If each gap contains a complete buffer, replace them by their rank-one references. The resulting joint window law is a product, with reference densities given by the unchanged complete positive window path weights and the separated endpoint factors. The actual normalized joint density compares to this product within e^(±4ε) (two pointwise factors and their common normalization). Each actual marginal separately compares within e^(±4ε), so the actual joint density relative to the product of its **own** marginals lies in [e^(−12ε),e^(12ε)].

For any real signed F,G supported in their respective full windows, centering separately in the actual marginals and using Cauchy–Schwarz therefore gives
```
|Cov(F,G)| ≤ (e^(12ε)−1) sqrt(Var F Var G).
```
This is an actual covariance inequality, independent of the amplitude of the strong intermediate kernels. Actual variance in physical units still has to be paid. It applies only when no prescribed source dependence lies inside an edited gap or across its split interfaces. Gauge-projected Wilson gap kernels have the same ratios by positive Haar averaging; a gauge-fixing shortcut or disjoint-support trick is unnecessary.

## Physical refinement with full-strength occupation tending to one

At logarithmic β on fixed positive physical spatial sides, choose b(a)→∞ sufficiently slowly that β≥β_b and β b³+log B=O(a^(−1/4)). Set ε=exp(−a^(−1/4)), R as above, and D=ceil(a^(−1/2)). Then R=O((1+β)a^(−1/4))=o(D), a L_cell→0, and the strong interval occupies a fraction tending to one. Relative to the completely homogeneous isotropic action, the missing full-weight spatial face equivalent fraction is O(R/[b(D+2R)]), tending to zero; all kinetic/temporal faces are still present. The half-strength interface contributions obey the same estimate. At compatible positive physical periods (paL_mathrm{cell}) the normalized heat trace tends to one. The lowest possible nonvacuum physical cell energy is bounded below by (-log(e^{4ε}-1)/(aL_mathrm{cell})), which diverges. At fixed positive separated physical gaps, genuine blank buffers fit eventually on both wrap arcs. For window sources with polynomially bounded envelopes, their connected response in this modified theory then tends to zero faster than any power of a.

The full magnetic interval has unrestricted compact, interacting dynamics and is not replaced by its fixed-box or Gaussian approximation. What makes the benchmark trivial on the physical clock is the **correlated position in time** of the remaining blank windows. This is not a proof that the compact homogeneous spectrum is stable under returning the last blanks; it specifically demonstrates why amount or fraction of restored action cannot substitute for that proof. No actual homogeneous low-energy stress weight or inverse moment is established.

Independent internal reviews checked the pointwise sandwich, eigenvalue normalization, exact mixed action interfaces, global Gauss, source-window product comparison and physical scaling. [2,763 finite relative-kernel and signed-covariance fixtures](verify-intermittent-full-wilson-restoration.mjs) exercise the comparisons; they are not numerical evidence about the interacting continuum.

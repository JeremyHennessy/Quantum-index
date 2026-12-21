# Paper I audit: exact angular neutrality can coexist with a vanishing soft-link weight

December 21 UTC · Track B with a Track A control · Additive; frozen manuscript unchanged. In the exact SU(2) open one-plaquette Hamiltonian, every physical state is in mixed-basis conjugation angular momentum ℓ=0. Nevertheless the actual vacuum weight in the proper singleton star cut n≤J is of order g³Σ_{n=0}^J(n+1)² for (J+1)g sufficiently small. The complete bounded physical Hamiltonian band has the matching upper estimate. Thus even exact preservation of the conjugation-angular sector does not imply preservation, or near-unit probability, of the soft singleton link sector. It is the same open Hamiltonian as the published one-plaquette control, not a comparison of unrelated models.

## Primary overlap and difference

[D’Andrea, Bauer, Grabowska and Freytsis, Phys. Rev. D 109, 074501 (2024)](https://scoap3-prod-backend.s3.cern.ch/media/files/84451/10.1103/PhysRevD.109.074501.pdf#page=13), §IV.D and (91)–(93), identify the surviving Gauss constraint after maximal-tree reduction as conjugation; in one plaquette this means ℓ=0. Appendix A (A3)–(A6) distinguishes j, with n=2j, from ℓ and gives ℓ=0,…,2j on a single group variable. Appendix B (B1)–(B5), (B9)–(B10) gives exact radial Mathieu dynamics with the vacuum stated immediately below (B10). §IV.E and Figs. 5–6 examine mixed-basis convergence and the plaquette expectation. These are prior and should be credited; neither the model, its radial compression nor Hamiltonian spectral accuracy is original here. The quantity evaluated below is instead the distribution of the *original* single-link partial-rotation spectral projection, retaining the exact Gauss law. It is compatible with their exact Mathieu formula and potentially obtainable from it. It does not follow from the angular-sector statement alone; the physical ℓ=0 space contains unbounded n. This quantifies the difference beyond the [earlier energy-record audit](PAPER-I-ENERGY-ONLY-FIBRE-PRIORITY-2026-12-21.md).

[Draper–Gupta, §§3.2–3.3, (47)–(54)](https://arxiv.org/html/2610.23681v1#S3.SS2) already provide the exact seam idea for link irreps and specified singlet channel probabilities. They do not discard intertwiner data. The analysis here is a bounded-energy and ground-state control for an open SU(2) cell, not their anisotropic SU(3) probability calculation, and neither substitutes for Theorem 2’s same-period signed-source estimate on the original isotropic Wilson torus. The earlier [actual compact Wilson sharpness result](GROWING-CUTOFF-ACTUAL-WILSON-SHARPNESS-2026-12-11.md) already recovers the rank power at its own cutoff and coupling β, including many actual marks. Identify g at the level of a comparison scale only, not the two transfer clocks or Gibbs laws. Classification: **elementary quantitative consequence on the published chamber; useful no-implication control, not a standalone originality or priority claim**. No frozen theorem is shown substantially known by this comparison.

## Exact reduction and band bound

Take four physical edge links with probability Haar and Gauss at each vertex. The gauge quotient is the conjugacy class of their loop holonomy U. The Haar pushforward for functions of U is probability Haar on SU(2), and the four round link Casimirs restrict to four copies of the round Casimir on U (left/right translations and inversion preserve it). Thus at fixed spatial regulator the exact operator has the form H_g=c_E g² K+c_M g^−2 V for fixed positive c_E,c_M, K=−Δ on unit S³, V=1−cosθ, θ the class angle in [0,π]. This is the convention-adjusted equation (B1); no quadratic potential is substituted. The complete class-function basis is χ_n(U)=sin((n+1)θ)/sinθ, n≥0. It is orthonormal. Composing with the loop gives exactly highest weight n under left or right rotations of any one original link; Gauss converts the remaining factors into spectators, not into a different cutoff. Therefore P_J is exactly the projection onto χ_0,…,χ_J, while the residual conjugation angular projection for every nonnegative ℓ cutoff equals identity on this physical sector.

For normalized ψ in a spectral band H_g≤E_* (E_* fixed positive), elliptic smoothness or a form approximation gives
```
Re ⟨H_g ψ,V ψ⟩
 = c_E g² [∫V |∇ψ|² − ½∫ (ΔV)|ψ|²] + c_M g^−2 ||Vψ||².
```
Since |ΔV|≤3 and ||H_gψ||≤E_*, the norm x=||Vψ|| obeys c_M g^−2 x²≤E_* x+(3/2)c_E g², hence x≤C(E_*)g². This does not need a spectral gap. Because V≥cθ² and group radial density is (2/π)sin²θ, the square norm of (1+V/g²)^−1 is ≤Cg³. Weighted Cauchy–Schwarz gives ||ψ||₁≤C(E_*)g^(3/2). For all finite J use |χ_n|≤n+1, obtaining the whole-band norm
```
||P_J 1_[0,E_*](H_g)||² ≤ min(1,C(E_*)g³ Σ_(n≤J)(n+1)²).
```
The same applies to a fixed bound measured above the vacuum after increasing E_* by a constant, since a normalized smooth radial bump of radius g has kinetic expectation O(g^−2) and potential expectation O(g²) and therefore bounds the true ground energy uniformly from above.

## Matching vacuum lower bound without a semiclassical approximation

The normalized full-group ground state Ω_g is strictly positive and unique by the positive heat kernel and bounded potential at fixed g, and is a class function by conjugation invariance. At time one, Feynman–Kac domination by exp(−c_E g²K) and E_0≤C give ||Ω_g||∞≤Cg^−3/2. For example the heat norm from L² to L∞ is the square root of the diagonal sum Σ_(n≥0)(n+1)² exp[−2c_Eg² n(n+2)], bounded by Cg^−3/2. Hence ||Ω_g||₁≥c g^(3/2) by normalization. The previous weighted Cauchy–Schwarz, restricted to θ>Rg, bounds the exterior L¹ by Cg^(3/2)/√R, integrating θ²(1+cθ²/g²)^−2. Choose a single fixed R so this is below a sufficiently small fraction of the just established lower bound. If (n+1)g≤γ with Rγ≤π/2, then χ_n≥(2/π)(n+1) throughout θ≤Rg (sinθ≤θ); use the lower central mass and exterior estimate with |χ_n|≤n+1 even though it can change sign. This proves
```
c g^(3/2)(n+1) ≤ ⟨χ_n,Ω_g⟩ ≤ C g^(3/2)(n+1)
```
uniformly in that range for small g. Summing the squared coefficients proves the two-sided weight and shows that P_J of the vacuum tends to zero for J=o(1/g) even as the ℓ=0 weight is identically one. Dominance of the angular low sector therefore cannot be substituted for the manuscript's local proper-color measurement. This is an exact asymptotic **order**, not an asserted limiting prefactor.

## Independent internal check and remaining limits

The [numerical fixture](verify-paper-i-open-angular-native-colour-2026-12-21.mjs) uses the separate exact character recurrence cosθ χ_n=(χ_(n+1)+χ_(n−1))/2, with χ_(−1)=0, and computes the lowest Jacobi eigenvector by a Sturm bracket and shifted inverse iteration, comparing cutoffs N and 2N. It completed 2,098 checks; maximum displayed embedded residual 4.3e−13 at g=1/64. The fixture observes the trivial-color weight decrease from 0.0561 at g=1/4 to 0.0000145 at g=1/64 while the conjugation label stays zero. This is numerical corroboration, not rigorous interval arithmetic or external referee review; the analytic proof supplies uniformity.

This does not control several interacting plaquettes, the retained exterior covariance, an original same-period signed source, the full low stress window or the continuum mass gap. No period or weak-bare transfer estimate follows from identifying the radial sector. Readiness remains B and publication priority remains unresolved.

# Broad thermal marginals do not rescue a thin joint spin profile

2026-12-02 UTC. This extends the [true thin-shell obstruction](2026-12-02-actual-thin-thermal-shell-low-band-exclusion.md) to collective relations, rather than imposing narrow shells on individual spins. A neutral state can have broad one-link degree marginals but lock their differences. Such locking is excluded in the following declared geometry even on the complete periodic signed midpoint source. No general upper on broad, unconstrained neutral propagation is obtained.

## The joint dimension, not the sizes of the marginals

Choose k actual edge-disjoint spatial faces on one site slice, or on one kinetic midpoint where the true marked action estimate is available. Mark one private pivot edge per face. In particular each face must contain only its own pivot among all selected coordinates. Let Ω be a finite deterministic set of doubled-spin tuples on the k selected edges, with no dependence on undeclared momenta or exterior values. The joint Peter–Weyl projector P_Ω is gauge compatible. Its Haar reproducing diagonal on the selected product coordinates is exactly constant,

    d_Ω = Σ_(n∈Ω) ∏_i (n_i+1)^2.

This follows by summing squared normalized matrix coefficients over the tensor blocks, regardless of dependence among allowed tuples. It is not necessary for the allowed set to be a Cartesian product.

For E={βΣ_p h_p≤Kk} condition on the other links only in the reference Haar measure. Use 1_E≤exp(k−(β/K)Σ h_p) and the private pivots to obtain conditional cap volume ≤[C(K/β)^(3/2)]^k for 1≤K≤β. This is a deterministic cap bound. Reproducing kernel Cauchy–Schwarz and adjointness therefore give

    ||P_Ω 1_E||² ≤ min(1, d_Ω [C(K/β)^(3/2)]^k).

The **actual** complement always uses the original Wilson law, not this Haar factorization. In the actual site low band Π_u of the normalized physical transfer, the [localized action moment](2026-12-02-actual-low-transfer-band-local-action-tails.md) bounds ||1_Ec Π_u||≤exp[(u+(C−δK)k)/2]. In a balanced kinetic-midpoint signed half-kernel N on a compatible page, the [true marked midpoint moment](2026-12-02-actual-midpoint-subthermal-electric-occupation.md) similarly bounds ||1_Ec N||_HS/√Z ≤ ||F||∞ exp[(C−δK)k/2], where F is the untouched complete signed source. On E use the joint reproducing bound times ||Π_u|| or the established ||N||_HS/√Z. These estimates do not require independence of any Wilson field. Site and midpoint spectra are as defined there, not literally the same link projection under the polar map.

## Example that retains broad individual spin marginals

Use k=2m such pivots, in m disjoint pairs. For each pair allow both spins in the full thermal band 0≤n_i≤B√β, B fixed, but require |n_1−n_2−d|≤R with any prescribed integer offset d. For each n_1 there are at most 2R+1 allowed n_2 (also for extreme offset d). Per pair,

    d_pair ≤ C_B β^(5/2)(R+1)
    d_pair / β^3 ≤ C_B (R+1)/√β.

In particular when d=0 every individual degree up to B√β remains possible; no single marginal has a thin-shell restriction. Put ρ=(R+1)/√β. Across the prescribed m pairs the dimension product and cap estimate give squared good-side factor ≤[C_B K^3 ρ]^m. For K comparable to log(1/ρ), the good and Wilson bad errors are e^(−c m log(1/ρ)), with the e^(u/2) or source envelope factors on the bad side as appropriate. The source is the original complete normalized signed midpoint packet and both partition factors are those of the same periodic geometry. As in the shell calculation, disjoint marked faces in number m≥C log(1/a)/log(1/ρ) suffice to pay any prescribed mesh power for these fixed relations. The filter acts on the declared same-slice configurations only. This does not make a claim about degrees at two different times or about transferring a relation through the real magnetic propagation.

The same counting principle applies to k thermal degrees with r independent integer constraints for which, conditional on the other k−r **declared** degree coordinates in a specified enumeration, at most C(R+1)^r joint solutions remain. For example a fixed full-rank r-by-k linear map with an invertible selected r-by-r minor has this property for an ℓ∞ tube of width R by bounding the constrained coordinates in an ordinary bounded inverse image box. Then d_Ω/β^(3k/2) ≤ C_{B,k}[(R+1)/√β]^r. This extends to nonlinear charts only after a verified conditional counting bound; rank of the tangent map at a single point is not enough on a whole support. If the proposed relation uses other unspecified degrees, do not treat the corresponding conditional coordinate projectors as a fixed Haar kernel. All coordinates needed by the calculation must be included with admissible private pivots. In particular the general statement does **not** presume every cube shape constraint admits the needed private-face geometry.

## What remains possible

This falsifies a class of sharply locked thermal representation mechanisms with broad marginals, without equating a degree difference with a physical Hamiltonian energy. Broad joint thermal sectors, source-specific cancellations across such sectors, and actual nonlocal neutral decay remain open. A similar geometric uncertainty bound in a gapless Gaussian comparator is compatible with wide neutral correlations. The result supplies neither a stronger spectral moment nor a physical mass threshold. It uses no flat-chart substitution, raw loop perimeter comparison, or rare-event estimate divorced from its physical transfer/trace normalization.

[Fixture](2026-12-02-verify-correlated-thermal-spin-tube-exclusion.mjs) checks 405 integer degree counts and conditional dimension bounds. Independent internal review verified the product-Haar joint reproducing diagonal, separate actual Wilson bad event, and pair/general conditional exponents. No external or novelty certification.

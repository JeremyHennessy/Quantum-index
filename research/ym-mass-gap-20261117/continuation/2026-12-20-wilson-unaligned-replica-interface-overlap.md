# Actual Wilson slab exchange loses overlap without relative gauge alignment

Track A A2/D1 · December 20 UTC. At isotropic weak coupling, simply exchanging the original link fields of two Wilson replicas on one slab produces a probability measure nearly mutually singular with the original double law. This rules out a geometry-only replica comparison even if one no longer uses the [saturated positive flags](2026-12-20-wilson-isotropic-reset-flag-percolation.md). It is an exact **gauge-frame** obstruction and does not establish any physical propagation lower bound. Replica cluster switching has classical antecedents, e.g. [Swendsen–Wang (1986)](https://doi.org/10.1103/PhysRevLett.57.2607); the bound here concerns the original compact gauge path, not a spin algorithm.

## 1. The native slab and two laws

Use the four-dimensional Euclidean SU(2) Wilson probability at β≥1 on a torus with all sides multiples of eight, including the original native time period. Write D_p=1−Tr(U_p)/2. The density is proportional to exp(−β Σ_p D_p), relative to product Haar. Let μ be the product of two independent full normalized Wilson laws U,V. Use positive-oriented link indexing. Choose a nonempty proper slab of integer time layers, and exchange two replica link variables whose positive-oriented link base is in that slab. This involution S preserves the product Haar reference. Let ν=S_*μ. There is no independently changed source, boundary condition or global partition normalization.

Pick the first slab boundary and a spacetime plaquette straddling it, so its top spatial edge is swapped but the other three edges are not: the lower time-layer bases of both time edges and of the bottom edge are outside the slab. Choose K such plaquettes of common orientation with anchors in the same residue class modulo four in every coordinate. Their top endpoint pairs are disjoint; for a full spatial slice one can choose K=L₁L₂L₃/64. The first switched replica has selected holonomies, up to cyclic conjugation, equal to a V top link followed by the U three-link path running back to its initial vertex.

## 2. Crossed plaquettes become independent Haar, exactly

Start with independent Wilson fields U⁰,V⁰. Apply separate arbitrary independent Haar site gauges to each full replica, leaving its law unchanged. Conditional on U⁰,V⁰, all gauges in the first replica and all gauges in the second replica except **one top endpoint gauge per selected plaquette**, each swapped top link contains its unused fresh Haar gauge exactly once, while the three-link U path is fixed. The other top endpoint in that second replica is also fixed. The omitted gauges are distinct and do not enter any other selected top link. Each holonomy in the switched first replica is therefore Haar, and the selected holonomies are mutually independent, even after unconditioning. This is just the exact separate gauge invariance of the genuine Wilson law; it is not a Gaussian approximation or an assertion about the original uncut plaquettes.

For 0<δ<1, let p_δ=Haar(D≤δ). Since SU(2) Haar is proportional to sin²θ dθ in the conjugacy angle and 1−cosθ≈θ²/2 at zero, p_δ≤C δ^(3/2). Under ν the K selected deficit events in the first field are iid with this success probability.

## 3. Comparison to the correctly normalized original law

In the original first field there is a joint bound for bad plaquettes at these same sites. Apply the already established [original site-reflection chessboard and partition lower bound](2026-12-19-wilson-ambient-sign-screening.md) with the block event “at least one interior plaquette with D>δ.” The proof works at any fixed δ in (0,1), and its constants are uniform in δ: it uses a block-side-four dissemination with D>δ debiting at least δ per block, and the same small-link-ball partition bound independent of δ. The residue and orientation choice places every specified face in a distinct strict-interior tile. Hence for any subset J of the K sites,
    μ(D_p>δ for every p∈J in the first copy) ≤ u_(β,δ)^|J|,
    u_(β,δ)=min(1,C β^1536 e^(−βδ)).
This bound keeps the entire original surrounding field and all gauge or winding sectors. Positivity of the disseminated event follows by assigning a disjoint negative interior plaquette per block; all selected δ are smaller than one.

Let E mean at least half of the selected plaquettes have D≤δ in the first field. No independence under μ is needed. By subset union bounds,
    μ(E^c) ≤ 2^K u_(β,δ)^(K/2),     ν(E) ≤ 2^K p_δ^(K/2).
Consequently the total overlap and Hellinger affinity obey
    ∫min(dμ,dν) ≤ (2√u_(β,δ))^K+(2√p_δ)^K,
    ∫√(dμ dν) ≤ (2√u_(β,δ))^(K/2)+(2√p_δ)^(K/2),
by partitioning the integral into E and E^c and applying Cauchy–Schwarz in the second bound. For example choose δ=1540 log β/β for sufficiently large β so δ<1. Then u_(β,δ)≤C β^(−4), p_δ≤C (log β/β)^(3/2), and the normalized overlap is at most (C β^(−2))^K+(C (log β/β)^(3/4))^K. For growing K this is a transverse-area obstruction in the exact double law, not only a worst-case boundary example. The total overlap is also the mean Metropolis acceptance of this Haar-preserving raw involution under μ, but no algorithmic implementation is required for the result.

## 4. Scientific decision and falsification controls

Covariance rewriting via an unaligned geometric exchange and an unweighted likelihood/affinity comparison cannot rely on near-overlap: the two correct normalized measures themselves lose it. Even a bounded signed source with a polynomial normalization cannot make the *accepted* unaligned exchange substantial on a growing slice by a trivial uniform-norm debit. This is not a lower bound on the sign or magnitude of a rejected contribution, and does not show the actual physical neutral covariance is large. The independently randomized local gauge frames alone force the obstruction. A genuine gauge-aligned exchange with seam variables and retained closed holonomies may avoid it; a scalar rescaling or a raw linkwise switch cannot. Do not extrapolate the exponential overlap estimate to distributions after quotienting out those mismatched frames. Maxwell, critical logarithms and surviving hidden neutral states are not excluded. Next test a provably gauge-equivariant relative boundary move with a **source-weighted** remainder after its seam/holonomy adjustment, not another raw reset or absolute overlap bound.

[Exact replay](verify-wilson-unaligned-replica-interface-overlap-2026-12-20.mjs): 3,318 assertions in a noncommuting finite-group conditional-Haar test and exact binomial majority/footprint arithmetic. The analytic compact proof uses the exact Haar translations, Wilson chessboard estimate and SU(2) cap scaling, not the finite group as a physics approximation.

# A periodic recovery mismatch and an actual-Wilson thermal floor for its rectangle comparator

December 4, 2026 UTC • Track A C/D1 • base `779543eb1206ccc24bc6068710c9f94799745239`. This concerns the concrete recovery-form witness, not the literal classical choice in the native construction. The earlier [local provenance test](2026-12-04-native-recovery-witness-quadratic-provenance.md) proved a quadratic mismatch to a bare plaquette proxy. Here it survives periodic summation and selects a known improved comparator. Under the unchanged actual Wilson law, each elementary rectangle correction has a nonvanishing normalized mean and conditional variance. Neither claim estimates the long-distance connected covariance.

## 1. Periodic flat-field Hessian

Use the amplitude linearization in a common Cartan direction around the flat connection, mesh units, a periodic mode `A(x)=v exp(i p·x)` with constant real polarization v, and the sum of the real cosine/sine quadratic coefficients. Let C be the common curvature normalization and `F_(μν)=i(p_μ v_ν−p_ν v_μ)`. The degree-three Taylor polynomial of the potential about the source gives the correct local link integrals up to O(|p|⁴). Its linear curvature is polynomial of degree two. Each closed homogeneous curvature term of degree j pulls back from the radial potential `Σ_μ x_μ F^(j)_(μν)/(j+2)`, with the same curl; the difference from the Taylor potential is a polynomial gradient. Linearized loop slots ignore this gradient. For the recovery-form witness the differentiated recovery identity is the identity on these curvature jets (upstream [G05](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Work/G05.lean#L113-L139) and [G06](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Work/G06.lean#L43-L60)). Hence it recovers the central curvature with error O(|p|⁴). Its paired quadratic energy is `C Σ|F_(μν)|²+O(|p|⁶)`: the potential order-five cross term is absent by evenness of the real paired symbol.

An ordinary plaquette contributes the same curvature times the two sinc factors `sinc(p_μ/2)sinc(p_ν/2)` from integration over its unit square, up to a unit translation phase. Every real plaquette proxy with the correct total weight per orientation thus has the same paired summed symbol, regardless of placement or signed coefficients. Its difference from the recovery symbol is

    recovery − bare = (C/12) Σ_(μ<ν)(p_μ²+p_ν²)|F_(μν)|² + O(|p|⁶).

Taking nonzero spatial p=(2π/L)e_μ and v=e_ν with μ≠ν gives a strictly positive quadratic periodic mismatch for large L. A periodic deterministic lattice divergence sums to zero, so it cannot give this difference for the recovery witness. The [source-provenance audit](2026-12-04-native-recovery-witness-quadratic-provenance.md) still forbids assigning this Hessian to the published classical choice.

The known tree-level Lüscher–Weisz comparator uses 5/3 for the unit plaquette and −1/12 for each of the two in-plane rectangles per base/orientation. See [Ramos and Sint, §2.1](https://arxiv.org/abs/1508.05552). The rectangle extended along ρ has curl factor 1+exp(i p_ρ), up to phase. This multiplies the bare energy symbol by `1+(4−2 cos p_μ−2 cos p_ν)/12`, cancelling its quartic error. The known coefficients are not claimed as original. We use this density only as an observable under the Wilson law, not as a replacement action or a changed transfer.

## 2. Exact compact correction and its thermal scale

Consider two adjacent coherently oriented plaquettes P,Q based at a shared corner, with the last edge of P cancelling the first edge of Q, so the outer rectangle R is PQ. Set h(U)=1−Re U. For unit quaternions (P=(p_0,p),Q=(q_0,q)),

    D=2h(P)+2h(Q)−h(PQ)
     = ½|P−Q|²+2h(P)h(Q)
     = 3−2q_0 + (q_0−2)p_0−q·p.

Summing D once over each positive in-plane neighbor direction and over all bases gives twelve times the improved-minus-bare action density sum with the above coefficients. No gauge frame identification is made across different corners; use the shared corner on each pair, or covariantly transport into it.

Fix all original Wilson links except one outer edge of P not in Q. The bath conditional on these other links is the original unit-quaternion linear field. Because any one link is in at most six incident plaquettes in four dimensions, P is a von Mises–Fisher quaternion with axial strength λ≤6β after a Haar-preserving left/right change, possibly inversion; Q is fixed. For λ≥2 the axial coordinate t has density proportional to `exp(λt)√(1−t²)`. Under u=λ(1−t) both fixed intervals [1/8,1/4] and [1,3/2] have probability uniformly bounded below: their numerator is bounded below and the full integral is at most √2 times the Gamma integral of `exp(−u)√u`. Their separation gives Var(t)≥c/λ², and the second interval gives E(1−t²)≥c/λ and 1−E t≥c/λ. Axial symmetry gives transverse covariance E(1−t²)/3 and zero axial/transverse mixing. For λ≤2 compare with probability Haar (density bounded below by exp(−4)); the covariance bound follows by the infimum characterization of variance. This also yields the mean-length bound, incl. λ=0. Consequently on every conditioning fiber

    E[D | others] ≥ 1−|E[P | others]| ≥ c/(1+λ) ≥ c′/β;
    Var(D | others) ≥ c |(q_0−2,−q)|²/(1+λ)² ≥ c′/β²,

for β≥1. Here the coefficient norm squared is 5−4q_0≥1. In particular βD has order-one centered L² norm from below by conditional variance; subtracting an unconditional mean does not make it negligible. On the qualified original Wilson pages the [marked action estimates](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times) give every fixed L^p bound of βh(P),βh(Q). Since 0≤D≤2h(P)+2h(Q), we have `||βD||_p≤C_p`, and the defect product is `||h(P)h(Q)||_p=O(β⁻²)` by Hölder. The compact difference-square term, not the product, carries the leading local thermal size.

This is a quantitative warning about reading a classical O(|p|⁶) match as a thermally negligible observable replacement. It concerns individual rectangle corrections; it supplies no lower bound for the centered **sum** or any separated pair. Remaining requirements are the actual source's provenance and a physically weighted estimate of the separated difference-square and full signed source. [Exact fixture](verify-native-recovery-periodic-rectangle-thermal-comparator.mjs) verifies 240,100 rational quaternion identities, positivity, upper-envelope and coefficient bounds. Independent internal review checked the conditioning geometry and thermal mean/covariance mechanism. No external review, app release, or frozen manuscript change.

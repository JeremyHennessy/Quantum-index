# No uniformly normalized macroscopic subtraction removes the soft trace obstruction

2026-12-02 UTC. This treats a broad class of new subtractions of the **actual** ordered continuum scalar stress trace, including profiles that change with distance. It closes a diagnostic route to D1. It is not a bound on the actual small-mass measure.

Use the fixed compact real mass-one native packet of the [positive spatial-cut test](2026-12-02-positive-spatial-bare-cut-trace-moment.md), and let σ be the same positive phase-plateau-orthogonal scalar squared-mass measure. Let `0<u0<u1<∞`. At every sufficiently large r take a finite real signed measure ξ_r on `[u0,u1]`, with total variation bounded by K, total mass zero, and measurable in r against continuous functions. On one side of the reflection plane put the packet at normal distance ru and average against ξ_r(du); reflect this identical signed profile onto the other side. Every such fixed r produces separated compact smooth tests, even when ξ_r is not atomic: integrate translations of the fixed smooth packet on a compact interval. Take the fixed-r native mesh and then selected period limits first. Neither unbounded r during mesh convergence nor an unsmeared coincident value is invoked. The finite-atom special case on opposite halves can also use the bare two-cut norm with the separate discrete mass normalizers.

In the scalar shell representation set `E=√(s+|k|²)`, with tangential k, and let F(E,k) be the Fourier–Laplace transform of the original fixed packet relative to its center. Define

    Ξ_r(z)=∫ exp(−uz) ξ_r(du).

The reflected correlation in the ordered limit is exactly

    B_ξ(r)=∫ |Ξ_r(rE)|² |F(E,k)|² d³k/[(2π)³ 2E] σ(ds).                  (1)

The factor is the squared modulus because the same signed profile is present on both sides; correlation kernel terms carry `exp(−ruE−rvE)` and the two tangential smears are conjugate. Zero profile mass cancels the plateau in each phase, without moving the state. Nonnegative (1) includes the whole nonvacuum scalar response, not only one term in the RG posterior.

## Uniform detection in a fixed tangential energy window

Assume the profiles are nondegenerate in the following quantitative sense:

    inf_(r≥R) ∫_2^3 |Ξ_r(z)|² dz ≥ δ > 0.                                 (2)

For every s≤r^(−2), restrict the k integration to `2≤rE≤3`. As r increases, `|k|≤E≤3/r` ensures `|F(E,k)|≥1/2`, uniformly by the fixed unit-mass normalization. Under `z=rE`, the radial measure `d³k/(2E)` integrated over angles is `2π r^(−2) √(z²−r²s) dz`. Its square root factor is at least √3 on the restricted set. Thus

    B_ξ(r) ≥ c δ r^(−2) σ((0,r^(−2)]).

For the upper bound, `|Ξ_r(z)|≤K exp(−u0 z)`, so `B_ξ(r)≤K² C_nv(2u0 r)` for the same packet, with the plateau excluded. The known radial upper for this standard separated packet controls its r⁶ integral if the inverse s^(−5/2) moment is finite. Conversely Tonelli in the lower bound gives

    ∫_R^∞ r⁴ σ((0,r^(−2)]) dr
      = (1/5) ∫_(0,R^(−2)] (s^(−5/2)−R⁵) σ(ds),

which requires the missing moment. Hence `∫_R^∞ r⁶ B_ξ(r)dr<∞` exactly when the first missing scalar moment is finite. The same reasoning works for uniform fixed-step grid sampling at large r by summing r⁴ up to s^(−1/2).

Condition (2) holds for any fixed nonzero profile because its entire Laplace transform cannot vanish on an interval. More generally it holds under the assumed total variation bound and support if, for any one fixed integer j≥1, `|∫u^j ξ_r(du)|≥c0>0` uniformly: otherwise take a weak-* convergent sequence of profiles with transform squared norm tending to zero. Their transforms converge uniformly on [2,3] by compactness plus the common derivative bound, so the limiting signed measure has zero Laplace transform there. Its entire transform is then zero, all polynomial moments vanish, and the compact signed measure is zero. This contradicts the retained moment. Thus imposing a fixed finite number of zero lower moments does not help if a later moment stays uniformly normalized. An arbitrary weakening of the **entire** transform may reduce (1), but then it reduces the detector as well. A bounded displacement of fixed physical width with a genuine derivative factor at low E is a different regime, not excluded by this particular theorem.

This gives the second independent obstacle to pursuing different finite stress-trace subtractions: even adaptive macroscopic, normalized signed profiles see the same soft shell, while [exact finite readings](2026-12-02-exact-finite-trace-probes-and-ward-budget-obstruction.md) cannot police that shell. A massless Maxwell diagnostic or a logarithmically improved gapless spectrum can follow the same filter algebra; the latter can still fail this inverse moment. The construction leaves all potentially surviving neutral and hidden low-energy weight detected by the original trace; it does not identify new interacting dynamics, establish signed relative errors through blocking, or bypass the coherent/perimeter/rare-weight limitations. Pivot to a genuine Wilson estimate on the actual source-weighted low-difference measure or full signed covariance, not to additional macroscopic cancellation.

Internal independent review checked the radial bound, profile compactness and ordered-limit qualification. The [fixtures](2026-12-02-uniform-macroscopic-trace-profile-fixture.mjs) checked 1,728 transform and tangential-band cases for higher finite differences. They are not evidence for an interacting Wilson tail or a mass gap.

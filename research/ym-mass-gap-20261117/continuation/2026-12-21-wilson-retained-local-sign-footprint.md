# Local footprints of the original Wilson retained sign predictor

Track A A3/D1 · 2026-12-21 UTC · original periodic isotropic SU(2) Wilson law on the four-torus, side lengths multiples of eight. This treats the **conditional mean**, not the previously paid conditional covariance. The entire retained mean is approximated by an actual local conditional mean with exponential footprint error; its ordinary neutral covariance remains.

## Exact two-condition switch

Write Q for all projected SO(3) links, t_p for the original fundamental half-trace, r_p=|t_p|, d_p=1_{t_p<0}, and Z_p=β(1−t_p). Ignore the measure-zero trace-zero faces, or choose a version off that null set. In the dual four-dimensional lattice take a wrap-free cubical box around p, padded so that all four primal links of every dual face in the box and in its one-edge neighborhood are in the link set I. Require every dual-face path from p to that neighborhood of the box boundary to have at least R faces. Such boxes exist with R proportional to their radius before wrapping. Let A=Q_I and let M=E[Z_p|Q], M_I=E[Z_p|A]. The magnitude r_p is A-measurable, so M−M_I is precisely the difference of two *sign corrections*, including the actual factor 2βr_p.

Draw A from its original marginal and draw two original Wilson configurations independently conditional on A, not conditional on the complete Q. Both marginals are the original Wilson law. On the shared faces their disagreement D=d△d' is the plaquette coboundary of the relative link centers: where their projections agree, their lifts differ by signs. On every dual edge with its incident faces shared this two-chain has zero boundary. Let C be the component at p in the shared box, if p is in D. Either it reaches the boundary layer, or C is a closed two-chain contained in the wrap-free cubical box. In the latter case it bounds a dual three-chain J in that box over F₂ because a cubical box contracts. Fix a deterministic choice depending only on C. Multiplying both replicas by −1 on the primal links dual to J flips precisely C in the entire torus, including at the boundary of the three-chain. This uses the full coboundary, not a face flip performed independently of links.

The switch preserves each Q everywhere, as well as the full disagreement on the shared faces, and is an involution on this event. On C the signed traces in the two copies had opposite signs with equal magnitudes; the switch exchanges them. Hence it preserves the double Wilson density relative to the double conditional Haar measure (shared projections fixed on I, Haar lift signs there and ordinary Haar outside). The piecewise bijection preserves the reference because the finitely many possible C partition it into invariant pieces with fixed central translations. No constraint is placed on the projected fields outside I or on affine lift defects. The nontrivial homology branch from the global same-Q switch is absent here precisely because **only components that close within a contractible box** are switched; an escaping component remains in the error event.

For any integrable bounded test G(Q), write G' for the second replica test. The identity
`E[(M−M_I)G] = (1/2) E[(Z_p−Z'_p)(G−G')]`
is direct conditional independence given A, then the tower law given Q. The switch changes the sign of Z_p−Z'_p and preserves G−G', hence only the escaping event E_R contributes. If p is not in D, the source difference vanishes. An escape needs a connected set of R faces in the union d∪d' through p.

## Source-weighted and norm bounds

Use the exact original-law joint negative-face bound in [ambient sign screening](2026-12-19-wilson-ambient-sign-screening.md): for any m specified faces in the same residue and orientation bin, occupation is at most u_β^m, with u_β=min(1,Cβ^1536 e^(−β)) and K₀=1536. The group decomposition is classical [Alexandru–Haymaker](https://arxiv.org/abs/hep-lat/0009011); the occupation estimate uses the original Wilson law, not an independent sign measure or a law conditioned on a sign-free exterior.

For any R specified faces in the union, assign each to one occupied replica, then pigeonhole among the 2K₀ replica/bin groups. Either replica under this new shared-box coupling still has the Wilson marginal, so the same bound applies irrespective of the other replica. With Δ=20 and at most Δ^(2(R−1)) connected rooted R-face subsets,
`P(E_R) ≤ min[1, Δ^(−2) (2Δ²)^R u_β^ceil(R/(2K₀))] = ε_R.`
This is exponential in R for sufficiently large β. It uses one rooted count, no ambient volume or assumed spatial independence.

Because |Z_p−Z'_p|≤2β and ||G−G'||_q≤2||G||_q, Hölder gives
`|E[(M−M_I)G]| ≤ 2β ε_R^(1−1/q) ||G||_q`
for 1<q≤∞. Equivalently ||M−M_I||_p≤2β ε_R^(1/p) for 1≤p<∞ (use a different index p for the norm than the face label). In particular, for two genuine signed plaquette packets F,G at separated support, replace each retained summand by its own M_I, with boxes not intersecting the opposite packet. The covariance change of the two retained packets is bounded by
`(Σ_i |a_i| 2β ε_(R_i)^1/2) ||E[G|Q]−E G||_2 + ||Σ_i a_i (M_(I_i)−E Z_i)||_2 (Σ_j |b_j| 2β ε_(R_j)^1/2)`
by adding and subtracting the mixed term. All original coefficients, temporal placements and signs survive. At strictly positive physical box radius with logarithmic β→∞, ε_R is small faster than any power of the mesh; polynomial coefficients and counts do not exhaust it. This excludes a long-distance influence through enlarging the **information set for the sign correction**. It does not state that the two localized predictors are weakly correlated, or bound a relative error when the true comparison denominator may be exponentially small.

## What has and has not moved

Earlier same-Q switching bounds sign noise conditioned on all of Q. This shared-local-Q switch instead estimates how much the **retained mark** changes on providing the remaining Q information, including on frustrated exteriors. The ordinary local predictor still contains |t_p| and a local sign response. Its actual connected scalar covariance remains unpaid. Transverse Maxwell has trivial center and zero footprint error while its rest spectral moment still diverges. Log-soft and hidden neutral spectra, coherently curved ordinary fields, and nonlocal observables with attenuation are not excluded. This is an original-period Euclidean estimate, not a positive-frequency transfer bound. Do not optimize center footprints further without a direct link to a strict ordinary interacting gain over Maxwell.

[Replay](verify-wilson-retained-local-sign-footprint-2026-12-21.mjs) independently enumerates finite binary cube-boundary switch data with different exterior weights and checks the exact projector identity and the union cost. This fixture passed 24,032 assertions, including 3,584 nontrivial switches. It is not an SU(2) simulation or external review.

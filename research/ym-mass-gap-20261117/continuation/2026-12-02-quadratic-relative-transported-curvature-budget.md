# Relative transported plaquettes control the quadratic gauge-quotient action

2026-12-02 UTC. This is a deterministic compact bound for **arbitrary** nonflat prediction fields in an embedded cube. It identifies the actual coherent curvature cost after removing the artificial coarse anchor gauge in the [forward likelihood action](2026-12-02-predictable-gauge-quotient-wilson-source-action.md). The necessary transported face differences are not replaced by independent fluctuations or by bare plaquette traces. It does not prove the action is small in the true source-weighted law.

## Exact compact strip at an arbitrary root

Let q,q' denote two actual or proposed predicted connection fields on the H-side lattice vertex box in dimension d (d=4 for the block history). Work on an unwrapped embedded box with charge for any additional boundary-crossing edges kept separate. For root r and vertex x, take the signed coordinate-ordered path from r to x. In each field let P_x be its transport. Fix the common identification of the two root gauge frames and align the predictors with a gauge that maps all these coordinate-tree transports, as in the previous exact local orbit comparison. On edge e=(x,x+e_j), its chord discrepancy in this gauge is the difference of the two based loop holonomies of P_x, e, and the reverse P_(x+e_j).

Slide the final +j step in the first path word left across the later coordinate axes of the route to x. Each adjacent exchange, with either sign on the other step, sweeps one elementary plaquette. After these swaps, the extra +j either shortens a negative run by one or extends a nonnegative run. The resulting word with that immediate inverse canceled is exactly P_(x+e_j). Intermediate routes stay in the coordinate hull of the root and edge, so all swept plaquettes are in the prescribed box. There are at most C_d H occurrences, not H². The ratio of the two path words at a swap is the corresponding oriented plaquette holonomy conjugated by that intermediate word's root prefix. Consecutive word differences multiply in order to the original rooted loop exactly. Thus if B_(r,e,k)(q) designates each such genuinely transported factor,

    d_e(g_r) ≤ Σ_(k swept by r,e) |B_(r,e,k)(q)−B_(r,e,k)(q')| .

Each factor is transported in its **own** connection along the prescribed rooted prefix and compared with the same root identification. The identity does not compare two raw local axes by fiat and does not use trace differences, which can miss coherent rotations. All factors remain unit quaternions, so the telescoping bound is uniform with no small chart assumption.

## Averaged root congestion and the source action

Apply Cauchy along each strip and average the nonnegative result over all roots, then use the best root (an allowed predictable choice at the forward noise stage). It proves the explicit routed bound

    inf_g Σ_e |q_e−(g·q')_e|²
      ≤ (C_d H/|box|) Σ_(r,e,k) |B_(r,e,k)(q)−B_(r,e,k)(q')|².

If ζ_p bounds the joint transported chord over occurrences with elementary underlying face p, the root average count for fixed p is at most C_d H. To see this, for every root-relative displacement x−r (O(H^d) choices), direction j and swap index (at most C_d H choices), the entire strip relative to r is fixed by translation. Prescribing p then determines at most one translating r for that occurrence. Divide by H^d roots; box boundary omissions only decrease the count. Hence the deterministic bound

    inf_g Σ_e |q_e−(g·q')_e|² ≤ C_d H² Σ_p ζ_p².

This holds for gauge choices made predictably before the fresh stage noise; use the routed version when it keeps actual source weights and transport information better than a supremum. Since a native stage has one penalty λ_i for all its links, multiplying by λ_i and averaging under the actual normalized forward source tilt gives a sufficient weighted action input on that box. If a gauge is not supported away from extra external edges, they are also priced by the actual likelihood as before. No global periodic winding holonomies are implicitly set to zero. The formula is for actual local connections even if they came from distinct compact predictor branches, but possible differences in the conditional tag laws still require an independent comparison.

## The factor H² is a coherent, not merely technical, loss

Use a flat identity field and compare a commuting Landau field with constant elementary flux φ in the 12-plane, embedded in the full dimension. The root transport in that commuting field commutes with its plaquettes; for all rooted relative factors in that plane ζ_p is the same chord O(|φ|), and zero on the other planes. For h=floor(H/3) and all O(H^d) possible in-box bases of a square of side h in that plane, the gauge-invariant chord between flat holonomy and the compared loop is comparable to |φ| H² provided |φ| H² is sufficiently small and nonzero. In any aligned gauge the loop telescopes to at most the sum of its edge chords; perimeter Cauchy gives total squared edge action on that square at least cφ²H³. Each edge participates in O(H) of these same-sized loops. Summing and dividing by this count proves

    inf_g Σ_e |q_e−(g·q')_e|² ≥ c_d φ² H^(d+2),

matching H² times the face budget in this family. This is not a massless Yang–Mills claim; it falsifies hoping that a better tree alone removes the physically coherent cost. The loophole is a source-weighted cancellation of the signed motion in the maps, not improving this worst-case curvature-to-link inequality.

The full physical-scale nonflat B objective still needs actual ordered relative transported curvature budgets under the source, their arbitrary-depth sum, and changes to true branches where not equivalent to gauge. Perimeter attenuation and rare relative weights remain; neutral Maxwell, logarithmically improved gapless spectra and hidden physical states are not excluded. No stress decay, additional inverse moment or gap. Independently reviewed and [858467 finite compact geometry checks](verify-relative-rooted-curvature-budget.mjs); no formal or external review.

# A native single-bond seam pays a mixed displacement, not either unilateral displacement

2026-12-02 UTC. This computes actual local log odds for a final layer into a shared fixed output. It strengthens the two-region seam diagnostic in stable charts. It is not a bound on a full cross-section, physical typicality, or changing minimizing/axial selectors.

Let the two regional sign choices assemble four exact native hybrid fine inputs U_11,U_12,U_21,U_22 at one marked bond with output v fixed in the two copies. In the [actual slab seam](2026-12-02-actual-replica-slab-seam-ring.md) the paired log-odds contribution is
$$
 J=\tfrac12[\log L_{11}(v)+\log L_{22}(v)
                      -\log L_{12}(v)-\log L_{21}(v)] .
$$
Use a common gauge and fine variables that are raw fine links or tree-fixed link coordinates on the footprint. If using independently switched composed variables such as interface D and Z, their derivative occurrences must be counted explicitly; no substitution with the same constants for a different chart is made. Define eps_L and eps_R as the maximum, over native needed ordered routes and straight segments, of the respective within-region sums of link chord differences. Include every rooted frame path needed in a fixed axial branch. A bond whose input is identical on one side has zero J exactly.

## Native quiet minimizing/best chart

Suppose the base route arrays including straight connectors have a fixed strict quiet margin, and eps_L+eps_R is small relative to the actual frame and predictor cuts and the fixed analytic radius; in particular all four endpoint hybrids remain admitted on both minimizing/best branches. This comparison allows a genuinely curved common base, not just the identity configuration. Site permutations have no effect on the unique minimizing predictions when admitted.

Interpolate each quaternion component linearly between its two inputs with parameter t or u for its side. This is an algebraic interpolation, **not** a claim that intermediate links lie in SU(2). Use algebraic quaternion conjugation in inverse slots, which agrees with the true inverses at unit endpoints. For real interpolation parameters each factor has norm at most one. Differentiating a route word gives first derivatives ≤eps_L and eps_R, and mixed derivative ≤eps_L eps_R by summing the crossing pairs of differentiated positions. For nonwrapping ordered routes each fine link appears at most once; for repeated position use the actual occurrence sum. The analytically extended route arrays remain inside a smaller fixed sup-norm ball by the margin and the first derivative bounds. Averaging routes has no volume factor.

The [uniform quiet-frame analytic extension](2026-12-02-quiet-analytic-predictor-growing-moment-match.md) has a fixed complex radius and bound in that route norm. Restore the actual native center anchor by quaternion normalization and multiplication; this is also holomorphic and uniformly bounded on a smaller chart. The two endpoint frames, straight segments and normalized weighted mean give the true unit predictor at the four admissible endpoints. Cauchy estimates on smaller balls bound its first and second derivatives in route variables independently of patch cardinality. Chain rule therefore gives mixed derivative O(eps_L eps_R), hence
$$
 w=q_{11}+q_{22}-q_{12}-q_{21},
 \qquad |w|\le C\epsilon_L\epsilon_R.
$$
The exact pure penalty log factor has only its normalized linear quaternion score; its constants cancel in J. Thus J=lambda v·w/2, and |J|≤C lambda eps_L eps_R. This is a bound on the **mixed seam effect**, rather than a linear motion bound based on either side separately.

There is an exact useful radial check. Write u_L=q_21−q_11, u_R=q_12−q_11; since all four endpoints are unit, q_11·w is minus half of |u_L+u_R+w|²−|u_L|²−|u_R|². The pure seam contrast is therefore
$$
 2J=-\lambda u_L\cdot u_R+
          \lambda(v-q_{11})\cdot w+
          O(\lambda\epsilon_L\epsilon_R(\epsilon_L+\epsilon_R)).
$$
The first term is the signed interference of the linear responses, not a deterministic nonnegative error. The other visible term contains the actual noise residual in baseline arm 1. A forward noise moment cannot automatically remove the radial term, or factor it from the true source.

## Different stable case: fixed axial tags and fallback mixture at all four endpoints

If both endpoint site frames actually use the same specified axial tags at all four hybrids and all the native bond choices are fallback, their connector arrays have a fixed route formula. Interpolate that **forced formula** as above, even if a fictitious intermediate point would not meet the actual branch. This is legitimate only because the four physical endpoints do coincide with that formula. Their mixture logs are exactly log(sum_z w_z exp(lambda v·q_z)) up to the common normalizer. On the interpolation,
$$
 \partial_t\partial_u\log L
 =\lambda E_\pi[v\cdot\partial_t\partial_u q_z]
   +\lambda^2\operatorname{Cov}_\pi
           (v\cdot\partial_t q_z,v\cdot\partial_u q_z),
$$
where pi is the exact normalized weight of this extended finite mixture at (t,u). Positivity is preserved along the fictitious real interpolation because the exponent is real. Rooted axial frame and straight connector words obey the same first/mixed occurrence derivative bound, including their center anchor paths. Integrating the mixed derivative gives |J|≤C(lambda+lambda²) eps_L eps_R. This may be much weaker at large lambda; do not use it across changing tags, changing branches, or as a substitute for the [matched-offset weighted fallback bound](2026-12-02-fallback-same-arm-source-weighted-activation.md).

These estimates remove all unilateral terms in specified native charts and identify a candidate signed radial interaction. The actual transverse sum still contains many factors and may transmit neutral modes; neither bound is an actual probability estimate on the quiet/stable charts or their complement. No bound surviving fixed-physical-scale ultraviolet refinement, first missing trace inverse moment, or mass gap has been established. Independent internal derivation checks and 550 finite noncommuting route/mixture tests confirmed the mixed scaling and radial identity; the fixtures are algebra checks, not native ensemble observations or formal verification.

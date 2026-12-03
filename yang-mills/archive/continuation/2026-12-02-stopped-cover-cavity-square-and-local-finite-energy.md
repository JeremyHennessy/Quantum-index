# The exterior of a connected stopped cover pair sums to a signed cavity squared

2026-12-02 UTC. This isolates an actual relative second-moment problem for the stopped forced portion of D1. It improves on paying a volume-sized absolute majorant for the two exterior covers. It neither establishes a cavity bound under the actual Wilson law nor identifies the auxiliary marked gas with the true mixed response.

Use the exact [connected replica remainder](2026-12-02-stopped-forced-cover-two-replica-switching.md) C_xy for the two actual stopped marked singletons, at fixed field U. In each chosen red/blue pair restrict to the connected component containing both markers. A skeleton Gamma specifies every red and blue **copy** in that component, including the designated marks, and its sign from the difference of the two pair types. Let S_Gamma be the union of their supports. Every nonzero native vacuum/marked entry is eligible, with inventory exactly its support intersected with the fixed flags F.

Both skeleton arms cover exactly F intersect S_Gamma. Indeed each site's flag in a contained support belongs to the address inventory in that arm, and its covering address in the other arm intersects it at the same flag and so belongs to the component. Any exterior address is disjoint from all of S_Gamma: same-color disjointness follows from the original cover, and an opposite-color intersection would put that address in the skeleton. Conversely any two ordinary unmarked covers of F outside S_Gamma, using only supports disjoint from S_Gamma, extend the same specified skeleton without merging it with the exterior. They are unrestricted relative to each other outside S_Gamma. It follows that the **entire signed exterior** sums exactly to the square of the same avoiding gas:
$$
 C_{xy}(U)=\sum_\Gamma W_\Gamma(U)\,Z^{\mathrm{avoid}}_{S_\Gamma}(U)^2 .
$$
W is the signed product of the connected entries, including the two actual mark values and the difference sign; no division by a constituent activity appears. The avoided gas uses original activities and flags, not a field with the covered flags replaced or erased. It can be negative or zero; taking its square is not the use of absolute activities. If an exterior gas cancels to zero then the whole associated skeleton has zero contribution, even if its exterior absolute majorant is positive. Absolute summability at finite torus follows as in the preceding switching identity. Grouping and then taking absolute values over skeletons preserves the exterior cancellations, but may still lose cancellations between skeletons.

## An exact normalized cavity test, using the real coarse law

Let D=e^Q Z>0 be the actual positive stopped density and calZ its integral. Put D_avoid,S=e^Q Z_avoid,S (deliberately use the SAME complete exponent Q; this is only a signed cavity weight, not a positive probability density). The inverse-gas term in the stopped forced pair is exactly
$$
 \frac1{\mathrm{calZ}}\sum_\Gamma\int W_\Gamma
                 \frac{D_{\mathrm{avoid},S_\Gamma}^{\,2}}{D}\,dH.
$$
Thus a bound for a specified collection of separated skeletons can use the true squared relative cavity weight under the true law, with their actual influence |W_Gamma|. There is no cost from an exterior partition absolute-value majorant. The contribution without an inverse gas from the previous switching identity remains separate.

Choose any specified set J of k coarse links on which to average, keep the rest fixed, and set Dbar_J=E_Haar,J D. The actual final [independent-noise mixture](2026-12-02-stopped-wilson-noise-and-flag-density.md) at fixed reference stop has the within-page local comparison exp(−2 Lambda k) Dbar_J ≤ D ≤ exp(2 Lambda k) Dbar_J. This is for the same terminal regulator and parameters, with the verified uniform fixed-stop Lambda and N beyond the stop. Therefore for each nonnegative actual test w the inverse-density integral is between exp(−2 Lambda k) and exp(2 Lambda k) times
$$
 E_{\bar\mu_J}\!\left[
 E_{H,J}\!\left[
 |w|\,\left|\frac{D_{\mathrm{avoid},S}}{\overline D_J}\right|^2
 \right]\right],
 \qquad
 \bar\mu_J(dU_{-J})=\overline D_J(U_{-J})\,dH_{-J}/\mathrm{calZ}.
$$
This is two-sided for absolute weights, not signed integrals. In particular finite energy controls replacement by the *actual marginal*, not comparison of the avoiding gas to that marginal. Neither the avoiding gas nor the exponent is assumed to be measurable outside J. The masks inspect incident faces across a flag boundary; discarding that halo or declaring the cavity a physical law would change the test. Large J costs exponentially in k, which must itself be paid by any proposed geometric skeleton estimate.

## A local-density ratio is not enough

Even a perfectly uniform normalized positive density does not by algebra alone control this test. In a single compulsory flagged component let overlapping alternatives have vacuum weights t and −t+ε, with 0<ε<t fixed independently of the field. An exterior empty cover contributes one. With Q=0 the full density is ε everywhere, so its within-page finite-energy factor is exactly one and its normalized field law is Haar. The cavity/full ratio is 1/ε. With nonzero marked values the connected contribution can survive while this relative square grows without bound. Choosing small t and small marks does not prevent subsequent ε from being smaller. This is a signed-cover counterfixture, not a realized full Wilson field or a claim that this cancellation is typical. It shows why replacing a relative estimate by positivity, small absolute activities, or product noise does not work without an actual cavity estimate or a sharper signed compensation.

This advances the proof obligation by removing the two exterior cover sums from the normalization obstacle without replacing them by absolute values. The remaining question is whether the actual cavity/full relative second moment under skeleton influence is small enough to offset connected physical length, or whether a signed compensator removes it; neither follows from pointwise finite energy or the regular part's locality. The stopped singleton covariance and true mixed responses both remain required. No new inverse moment, rate or mass gap; gauge-neutral slow modes, Maxwell and hidden states are not excluded. Independent internal check and 512 signed fixtures: 2,686 total pair terms, 2,406 connected, 776 negative exterior gases, and 6 exact exterior cancellations where the absolute exterior weights were nonzero.

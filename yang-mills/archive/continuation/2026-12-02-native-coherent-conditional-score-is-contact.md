# The imposed coherent response is an actual exterior score overlap, but that score is contact

December 2, 2026 UTC. This separates two statements that could otherwise be conflated. The [rough conditional curvature response](2026-12-02-native-trace-coherent-curvature-response-in-rough-wilson-box.md) yields a nonzero overlap of the fixed native scalar section with a genuine gauge-invariant local exterior statistic in the unmodified periodic Wilson law. However the entire overlap lies in an exactly contact score direction: subtracting it leaves every separated pairing and hence the D1 tail unchanged. A nonzero local coherent response is therefore not yet evidence of collective transmission.

## A reference-Haar-preserving version of the same boundary experiment

Use the previous finite embedded cube, a fixed H large enough for the native scalar stencil strictly inside, the same original true exterior, and the same tree-zero constant-curvature direction h with curl B_*. Root the boundary gauge on the predetermined boundary tree. Along the parameterized exterior replace each varied boundary non-tree link Q_e in these canonical coordinates by exp(t h_e/√β)Q_e. Keep all boundary tree links and all other exterior variables fixed. The underlying tree choices depend only on these unchanged tree coordinates: conditional on them, the reference Haar on each varied coordinate is invariant under left translations. In original raw variables this is a measurable exterior flow with the same Haar preservation, since the gauge transformations from the raw to rooted coordinate choices are frozen along it. Move only these boundary links, not the other non-tree variables inside or outside.

On the small chart this Haar-preserving flow has the same second-response estimate as the additive log flow. Indeed for |A|≤Cr and |t|≤1, log(exp(t h/√β) exp A) equals A+t h/√β up to a C²(t) error poly(H)(r/√β+1/β), by the compact BCH chart. At every fixed good exterior the shifted boundary retains its uniform tail margin. After the free log translation, the extra error in the covariance action times β has bound poly(H)(√β r²+r+β^(-1/2))≤poly(H)β^(-3/10) for the worst term on the chart. It is therefore covered by the previous relative C² weight bound; the interior stencil remains unaffected directly at fixed raw interior links. On bad exteriors left multiplication is globally smooth, and the same normalized derivative bounds pay its small actual probability. Denote D the generator of this exterior flow, at fixed complete original exterior. It is skew-adjoint with respect to the reference Haar (periodic Haar on the non-tree coordinates conditional on the tree).

## Exact local adjoint score in the original periodic measure

Let q be the original actual exterior marginal density with respect to that Haar reference. It is strictly positive, with parameter derivatives obtained by integrating the genuine compact interior. Let S_β=βΣ_p h_p be the full original action. Differentiating the marginal (only exterior links of the flow are changed at fixed raw free links) gives exactly

    W_h = (D² q)/q
        = E_actual[(D S_β)² − D² S_β | exterior].

This is a signed measurable exterior statistic, not a positive probability or a conditional projection onto a physical Hamiltonian band. Its raw integrand uses only faces incident to the moved boundary edges. The conditional expectation of the terms using the free interior depends on the **whole finite boundary** via the inner partition, and terms using only the outside depend on the fixed external neighboring collar. Neither uses exterior data arbitrarily far away. The exterior flow direction is selected from the finite tree; no global configuration choice is involved.

Take the average W over uniform common adjoint rotations of B_*, with h transformed accordingly. Under any local raw gauge the boundary tree convention leaves only the common root conjugation, which rotates this family of h fields. Haar averaging over that direction makes W a real gauge-invariant scalar on its finite box and collar. The identities below are averaged direction by direction. All its expectations are in the original unmodified periodic law.

For any bounded exterior-measurable G, smooth along the flow if varied, Haar integration by parts twice gives

    E_actual[W G] = average_h E_actual[D² G].

In particular E W=0. For an interior source Ψ the same identity applied to G_ext=E[β Ψ | exterior] yields

    E_actual[W β Ψ]
       = average_h E_ext[(∂_t² E_(exterior_t)[β Ψ])_(t=0)].

The rough conditional Hessian result therefore proves, in the actual law, E[W β Ψ]→2Q_L(B_*)>0 and E[W β(Ψ−L)]→0 for fixed H and nonzero B_*. The common color rotation leaves the quadratic norm Q_L(B_*) unchanged. This is a genuine overlap with a statistic of the actual exterior, not only a deterministic formal symbol or a result in the isolated Gaussian comparator.

## The overlap can be removed from the separated trace exactly

For fixed H the actual scaled face moment gives a uniform L² bound for W. Indeed for each varied face the compact tangent derivative of the real plaquette price is bounded by C/√β times sqrt(h_p), since a tangent variation of a unit quaternion has real part bounded by its angular sine times its speed. Thus |D(β h_p)|≤C√(β h_p), and |D²(β h_p)|≤C at fixed H. A fixed number of neighboring faces and their actual thermal moments pay the square-integrable raw score before taking the conditional mean or averaging directions. Conversely, the nonzero overlap and uniform L² bound for β(Ψ−Ψ(1)) give a positive lower bound for the L² norm of W on sufficiently deep pages. The latter source bound is elementary for this fixed polynomial: in a fixed small rooted chart its first differential vanishes, so its deviation from flat is bounded by C times the maximum ordinary plaquette price; use boundedness outside that chart and enlarge C. The actual scaled bare moments pay the resulting L² estimate. None of these uniform bounds are on the physically scaled a^(-4) token itself.

Now let G be any bounded gauge-invariant observable with link support disjoint from the entire score box and collar. It is exterior-measurable and unchanged by the flow, so E[W G]=0 **exactly**, regardless of cutoff, common energies or eventual physical normalization of G. This applies in particular to the true remote bare scalar support of all the original fixed separated trace pair tests. Define the centered local correction

    Ψ^contact = Ψ − c_(N,p) W/β,       c_(N,p)=E[β Ψ W]/E[W²].

The correction annihilates the actual local coherent score overlap, E[β Ψ^contact W]=0, and its coefficient stays bounded on deep pages. If desired apply the same correction translated at both separated marks; each cross score term is exactly zero and E[W_x W_y]=0 when their complete local score boxes and collars are disjoint. Thus the connected values of the two corrected marks coincide exactly with those of the original marks at all sufficiently fine cutoffs for every fixed positive separated physical test, including after multiplying both by their actual a^(-4) b prefactors and performing signed smearing. There is no division by a tiny normalized perimeter signal or claim that the local correction is small in bare sup norm. Even if the local score extraction doesn't converge by itself at physical normalization, the equality of separated pairings holds before limits.

## What changed

The actual conditional Hessian can be viewed in the spontaneous Wilson law, but it is precisely an **integration-by-parts contact direction** of the exterior response. Its nonzero local overlap with the true trace may be removed without changing the required long-distance response at all. This rules out using the calibrated local Hessian or its score norm as evidence for the physical collective contribution. It may be useful to project out local, norm-consuming score directions before searching for a genuinely nonlocal harmonic statistic or a source-weighted neutral inverse kernel. No upper for the residual physical trace, no additional scalar spectral moment, no production change and no mass-gap claim. The conclusion is independent of whether the ambient theory is massive; Maxwell can have the same division into contact and transmitted directions, and this does not exclude neutral or hidden light channels.

Independent internal review checked the conditional Haar flow, color covariance, locality and exact separation. The [fixture](2026-12-02-verify-native-conditional-coherent-score.mjs) checks the score identity in a normalized compact finite-variable comparison, not a simulation of the actual gauge law or a formal replay.

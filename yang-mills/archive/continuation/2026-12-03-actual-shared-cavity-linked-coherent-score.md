# The linked coherent score is suppressed across an actual shared Wilson tube

2026-12-03 UTC. The [two-disjoint-halo score identity](2026-12-03-actual-native-finite-score-dressed-null-field.md) had zero conditional interaction by construction. Here the two local coherent slides are joined through **one true compact shared cavity**. The resulting linked term is bounded at a fixed physical buffer in a conditional geometry, without assuming that the random exterior endpoint profiles are weakly correlated. It is not a bound on the full native scalar or its missing spectral moment.

## Isolate the genuine linked score rather than assume factorization

On a compatible periodic Wilson page keep an embedded active normal tube inside an interval with its distant endpoints fixed. Expose the inactive exterior data H and all connectors between slices. Its true conditional law is the ordinary positive compact chain with central bond exp(βu_s·u_(s+1)) and frozen spatial fields, as in the [actual normal-tube comparison](2026-12-02-actual-radial-tube-conditional-contraction.md). Each end may contain a finite active segment. Require an unmarked buffer of m sites between the two perturbed end neighborhoods, within that same interval. No alternate path around the periodic direction is left free; if a second active arc is present the argument would need both arcs paid.

At each end select a fixed local reference-Haar-preserving slide τ_(i,±t_i) of inactive links, with the coefficients frozen by local unchanged tree data and root frames as in the finite-score result. Keep their full changed sets and action-face supports disjoint, and require each flow to fix the other chart. The two action increments then add for every original free-link configuration. At fixed H let

    D_i(U)=exp[−(S_β(τ_(i,+t_i) U)−S_β(U))]
           +exp[−(S_β(τ_(i,−t_i) U)−S_β(U))]−2.

This function only reads the original free variables at its own end, given H. With q the actual marginal on H and Δ_i its respective symmetric exterior finite difference, direct integration of the genuinely shared cavity gives

    Δ_i q/q = E[D_i|H],
    (Δ_1Δ_2 q)/q − (Δ_1 q/q)(Δ_2 q/q) = Cov(D_1,D_2|H).

The last line is not zero by algebra as it was for disjoint cavities. All normalizations are those of the unaltered joint exterior, and the identity does not require estimating the perturbed law's probability of the original exterior. Haar-preserving charts are needed if these finite scores are later paired by change of variables.

## Relative transmission through the actual buffer

Each good block of c logβ sites has a uniform small log cross-ratio diameter, including with arbitrary fixed or integrated actual far end messages. Bad blocks are projectively nonexpanding. The [relative posterior proof](2026-12-02-actual-inactive-collar-posterior.md) contracts the oscillation of the log ratio through each good block: interpolate the input log ratio, compare the tilted normalized rows in TV using the block cross odds, and integrate the derivative. After one good block the oscillation is uniformly bounded, and successive good blocks contract it by a fixed factor. On the true exterior event of at least a positive fraction of good blocks, the entire buffer therefore has log cross-ratio diameter O(e^(−c m/logβ)). Integrating its two crossed corners gives the conditional end-law density ratio to its **own product marginals** between exp(±C e^(−c m/logβ)). Arbitrary true positive end weights cancel from the odds, and the same estimate holds for their finite end segments since the intervening chain depends only on each segment's innermost edge.

It follows, precisely for the linked term, that on this event

    |Cov(D_1,D_2|H)| ≤ C e^(−c m/logβ) E[|D_1||H] E[|D_2||H].

This step uses relative conditional kernels, rather than trying to bound covariance of large mean profiles by a marginal TV with no normalization information.

The probability of the bad exterior is ≤C exp(−cβm/logβ) by the true scaled-price witness count for a failed fraction of buffer blocks. For either local D_i the original-law action derivative bound of the [finite-score product](2026-12-03-actual-native-finite-score-dressed-null-field.md) gives ||D_i||_p≤C_p t_i² for every fixed finite p and |t_i|≤1. This uses the actual A=Σβh on its fixed affected faces and uniform local exponential moments. On the bad event bound the conditional covariance by conditional Cauchy–Schwarz/Jensen and apply Hölder with a larger moment. Thus

    ||(Δ_1Δ_2 q)/q − (Δ_1 q/q)(Δ_2 q/q)||_(L^p(H))
           ≤ C_p t_1² t_2² exp(−c_p m/logβ)

for each fixed finite p, absorbing the faster bad-exterior rate. The same scaled bound passes to the infinitesimal linked score by the true pointwise compact differentiation (or Fatou for the limit). At m proportional to a fixed physical distance divided by a this beats every fixed polynomial normalization on the logarithmic Wilson clock, in this geometry. It needs no flat-field substitution and no lower bound on a single perimeter amplitude.

The product of the two exterior means E[D_i|H] does not become small from this estimate. It can contain correlations of the retained ambient field. Putting the same separation along an unrestricted actual slab of interacting tubes, or using a stopped graph whose inactive exterior already connects both source regions, is not covered. Therefore the bound pays a true linked contribution, not the actual full stress-trace response, the first missing inverse moment, or a physical mass threshold. Transverse Gaussian models can also lose direct memory down a pinned tube while retaining their collective mode.

[Fixture](2026-12-03-verify-actual-shared-cavity-linked-coherent-score.mjs) checks 384 finite shared-cavity likelihood identities and covariance inequalities. Independent internal review checked disjoint action increments, uniform projective attenuation with genuine end messages, and the true-law bad- and good-side normalized moment calculations.

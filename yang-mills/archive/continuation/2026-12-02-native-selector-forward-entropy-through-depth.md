# The actual native bond selector has a forward path-entropy budget

December 2, 2026 UTC. This compares complete forward histories, not merely a corrected one-layer readout. At each edited native bond, replace a normalized best predictor by the independent-offset mixture with the true local connector weights; leave fallback, site frames, noise, clock and all other operations unchanged. Bound the relative entropy of **true law against the alternative**, with the entire budget evaluated in the true nonlinear history. The per-bond cost is quadratic in the thermal-scale dispersion except for a necessary large-offset term. This does not establish that the actual source-weighted budget tends to zero.

## Compact kernel inequality at arbitrary nonflat input

Condition at one level on the actual fine input and all site frame tags. For the [native rule](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L157-L185), write Y for the unit-quaternion connector sampled with its actual offset weights, e=1−|EY|, and q=EY/|EY| wherever the best rule chooses it. No quiet chart is assumed. Let P_x(dv)=exp(λ v·x)dHaar(v)/Z(λ) be the genuine compact noise centered at x, and M=E P_Y. The visible original best law is P_q; in fallback it is already M. Use a fixed K>0 and set p=Pr(λ|Y−q|²>K), in this **conditional** offset law. Then

    D(P_q || M) ≤ C_K min{ λ e, (λ e)² + p }.                        (1)

The linear bound actually is λ r_λ e, with r_λ=E_{P_q}(v·q). In fact M/P_q≥exp(−λ e v·q) by Jensen, since E(Y−q)=−e q. This bound suffices whenever λ e exceeds a fixed small positive constant depending on K. For bounded λ (including λ<1), apply the same Jensen floor and the paired-overlap expansion below directly about q without truncation: the total support is bounded, the first term is λ r_λ e²=O(λ²e²), using r_λ≤C λ at small λ, and the remainder is O_K(λ²e²) when λ is bounded by a constant depending only on K.

For large λ and sufficiently small λe, p≤2λe/K<1/2. Let C denote the core, λ|Y−q|²≤K, and c=E[Y|C]/|E[Y|C]|. It is well-defined and uniformly near q, because the entire core has |Y−q|≤sqrt(K/λ). Since E(Y−q) has zero tangent component to q, the core tangential mean cancels the tail mean. The radial component of the core mean is at least 1−K/(2λ). Hence

    λ|c−q|² ≤ C p λ E[|Y−q|²; Cᶜ] ≤ C p λ e,
    e_C := 1−|E[Y|C]| ≤ e/(1−p),
    λ sup_C |Y−c|² ≤ C K.

The actual covering condition is a bound on the connector array after applying the native site frames. It is not a bound on every ancestral noise, occupation, chart, or bare plaquette.

## Reverse entropy after recentering the core

Let L_C=dM_C/dP_c where M_C=E[P_Y|C]. Its Jensen floor is exp(−λe_C). Use the exact [compact two-copy overlap](2026-12-02-native-noise-two-copy-overlap-frobenius-action.md): for independent core displacements δ=Y−c and δ′,

    1+χ²(M_C || P_c)
      = E[ Z(λ sqrt(1+2 δ·δ′))/Z(λ) ]
      ≤ E exp(λ r_λ δ·δ′).

The inequality uses concavity of log Z in its squared argument (also see [Baricz, Ponnusamy and Vuorinen](https://arxiv.org/abs/1009.4814) for modified-Bessel log-derivative inequalities). Taylor's second-order upper for exp on the bounded interval |λ r_λ δ·δ′|≤C K gives C_K(λe)² for the χ² bound: the linear term is λ r_λ|Eδ|²=λ r_λe_C² and the second moment is at most λ²(E|δ|²)². The floor ensures

    D(P_c||M_C) ≤ C_K χ²(M_C||P_c),
    ||log L_C||_{L²(P_c)} ≤ C_K sqrt(χ²(M_C||P_c)).

For the first inequality integrate the pointwise comparison of −log L_C+(L_C−1) to C_K(L_C−1)². For the second use the floor below 1 and log z≤z−1 above 1. Also D(P_q||P_c)=λr_λ|q−c|²/2 and the same compact overlap formula gives χ²(P_q||P_c)≤C_K λ|q−c|². Change the reference in the expectation of −log L_C with Cauchy-Schwarz under P_c; the cost is bounded by C_K[(λe)²+p λe], using Young's inequality for the cross term. Finally M≥(1−p)M_C, so the omitted mass costs at most −log(1−p)≤2p. This proves (1). The use of reverse entropy for a single tilted kernel is deliberate: it does **not** bound D(M||P_q) by a uniform constant times the same dispersion budget.

The p term cannot generally be deleted. For the connector distribution q with mass 1−p and −q with mass p, take p=λ⁻³. Then e=2p; the region v·q≥1/2 has P_q mass 1−O(e^(−cλ)) and P_−q mass O(e^(−cλ)), from the radial SU(2) integrals. Data processing to this binary event and M≥(1−p)P_q bound the true reverse KL by p(1+o(1)) from below and above. The lower bound follows by substituting the two event masses into binary entropy (the first term is p+o(p) and the small-complement logarithmic term is o(p)). The square (λe)² is o(p). This is a connector-law falsifier, not a claim that the actual frame geometry or typical Wilson samples generate the two-point distribution. The centered symmetric small-angle comparison in the fixture instead exhibits the quadratic regime.

## Actual composed forward kernels and physically normalized tests

Fix any finite terminal depth and choose which bonds to edit as a predictable function of the common past and, if needed, the present site tags **before** the fresh independent bond draws. Form the alternative law using its own resulting fields at every subsequent level, applying the same selection rule to identify which best modes to edit on that history. Keep the bare law, all nonedited bond laws and all site-tag kernels at a common history exact. Compare visible link histories with shared auxiliary site records where needed; dummy offsets in best are **not exposed** in either law. At a common history the conditional bond laws are product after the site tags. No independence of histories or of bond dispersions across sites is asserted. Entropy additivity and the chain rule therefore give exactly an upper with constant independent of depth:

    D(P_true || P_offset) ≤ C_K E_true Σ_{edited best bonds}
                               min{λ e, (λ e)² + p}.

This also applies for a finite predictably stopped collection after keeping the same stop rule on each history, by adding identical inert transitions after the stop. Neither a law for the alternative's connector dispersion nor a pathwise all-small condition is needed for this direction. The summands are physical gauge invariant by common endpoint transformation of the connector family.

Two source forms are useful and have different requirements. For a signed measurable A in the common history before the first edit and any bounded final observable G, conditional Pinsker and Cauchy-Schwarz give

    |E_true[A G]−E_offset[A G]|
      ≤ C_K ||G||_∞ sqrt(E_true|A| · E_true[|A| Σ cost]).

The law of A is shared, and conditional laws of true future records determine its weighted cost. One cannot use a future-dependent trace weight here. In contrast, for any **nonnegative complete path test** H, including a future-dependent one, no sup bound or alternative-law second moment is needed for a one-sided comparison. With L=dP_offset/dP_true on the visible records and finite RHS,

    E_true H ≤ E_offset H + ||H||_{2,true} sqrt(2 D(P_true||P_offset)),

because (1−x)_+²≤2(x−1−log x). This pays only the true source norm, in the direction needed to upper-bound a positive actual observable by an alternative upper bound. It does not estimate an arbitrary signed correlation with one true norm. In particular a reflected correlation is positive **as a number**, not necessarily a nonnegative path test; this distinction prevents converting the last inequality into a power bound on the missing trace moment.

## Effect on the physical-scale obstruction

This removes deterministic one-layer compensation and uniform pointwise action as prerequisites for this specific **forward** selector substitution. It is an actual nonlinear path estimate evaluated in the original Wilson/native sampler, for arbitrary compact prior fields and any finite depth, and can pass to increasing depths if the real source-weighted sums and norms are paid there. The [older compensated section readout](2026-12-02-native-bond-selector-free-physical-section-lift.md) used fine records to evaluate an altered value at one level; it did not change the entire forward law. The new comparison retains independent offsets, not a common offset over bonds. Thus it does not erase frame effects or prove the straight physical section or signed covariance converges. On typical fields a macroscopic ancestry contains too many bonds to infer summability merely from one thermal-scale estimate; the actual source-weighted dispersion, correlated events, and influence of deep edits remain the next evidence needed. The falsifier rules out a variance-only uniform quadratic estimate and prevents underpricing rare connector deviations; no small absolute estimate was divided by a tiny Wilson-loop signal. Maxwell/soft gapless comparators, coherent nonabelian curvature, hidden states and neutral transmission are not excluded by this mechanism.

Independent internal review checked core recentering, lower density floor, KL orientation and hidden offset accounting. The [compact fixture](2026-12-02-verify-native-selector-forward-entropy.mjs) checks symmetric quadratic and antipodal-tail regimes, and the positive likelihood deficit identity. It is not a Wilson simulation or proof of a physical upper.

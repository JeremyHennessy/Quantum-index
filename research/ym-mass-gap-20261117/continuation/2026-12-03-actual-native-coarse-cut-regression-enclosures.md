# Genuine signed Wilson coarse-cut loss can be enclosed without a denominator lower bound

December 3, 2026. The [positive complete bare-cut norm](2026-12-02-positive-spatial-bare-cut-trace-moment.md) identifies a nonnegative residual when some cut data are omitted. The [polynomial finite grid](2026-12-03-actual-wilson-positive-grid-full-signed-source.md) integrates signed moments but does not integrate the rational conditional regression just by exact polynomial cubature. Here a coupled cell grid gives rigorous error bounds for the **actual residual for a specified coarse statistic**, including finitely valued gauge-invariant statistics that are not constant on cells. It does not prove a particular macroscopic statistic captures the trace.

## Actual, unaltered cut norm and lifted cell law

Let μ be the original finite compact Wilson law on all raw 4D links and let B be its two complete antipodal bare cuts. Use the same complete real signed F with its running normalization; its stencil lies strictly in the desired half, with the required clearance. Cover S³ by a measurable partition into cells of Haar-positive volume and diameter ≤ε, with one representative per cell. Tiny or null leftover sets can be assigned measurably and do not alter Haar statements. Write x_ε for coordinatewise rounding. Lift a finite positive grid to the same raw continuum space by
```
ν(dx) = exp[−β S_W(x_ε)] dHaar(x) / Z_ε .
```
Equivalently, choose the rounded labels with their Wilson weights times the products of exact cell volumes, and then choose the fine representatives conditionally uniformly and independently in those specified cells. This is a coupled Riemann grid, not an exactly gauge-invariant group-valued digitization. Under ν, conditional on all rounded labels the positions within cells are independent with their original cell Haar laws. In particular F_ε=F(x_ε) has no extra information from the exact B once B_ε is known.

A Wilson face price is globally Lipschitz in its four links with a constant independent of the configuration. If A is the number of native spacetime faces, then |log(dν/dμ)|≤Cδ with δ=β A ε, including the partition renormalization. Work with δ≤c. For a fixed source let M=||F||∞ and e=||F−F_ε||∞. A fixed native stencil polynomial is globally Lipschitz in its finitely many raw link coordinates, times its original scalar normalization. The L¹ mass of the sampled fixed source smears is bounded. The known envelope and the fixed scalar polynomial therefore allow M and e/ε polynomial in 1/a on these ordered pages. No denominator of a conditional expectation is assumed bounded below.

## Norm error for any specified coarsening

Let S=s(B) be a declared finitely valued coarse statistic, in particular it may be genuinely gauge invariant and not a deterministic function of B_ε. Keep the same S under both probability laws. For any conditioning sigma-algebra H, the normalized conditional Radon–Nikodym ratio r/E_μ[r|H] differs uniformly from one by Cδ. Thus
```
|E_ν[F|H]−E_μ[F|H]| ≤ Cδ E_μ[|F||H] .
```
Changing the measured L² norm from μ to ν changes it by relative O(δ). Two conditional projections of the rounded source error cost at most 2e. It follows that
```
| ||E_μ[F|B]−E_μ[F|S]||_(L² μ)
  −||E_ν[F_ε|B_ε]−E_ν[F_ε|S]||_(L² ν) | ≤ Cδ M+2e .
```
This bounds the **amplitude** of lost information in the original complete cut, not just the error of a reference-space numerator. The error can be smaller than any desired mesh power at fixed physical size by choosing ε sufficiently small as a power of a. No assumption that the loss itself vanishes is made.

Under ν the exact coarse statistic on the fine cut is represented by the finite channel Q(s|b)=Haar(S=s | B_ε=b) on the cut cells. Conditional on B_ε this channel is independent of F_ε. If S is a function of B_ε the channel is deterministic; otherwise use the actual conditional cell-channel rather than identifying S with its evaluation at a representative. To make numerical certification practical at a given finite page, suppose its implemented approximation has B_ε-averaged total variation error ≤η. Then the error in the **squared** projected norm of F_ε on S costs at most C||F_ε||∞² η. Indeed
```
||E[G|S]||² = sup_(|u(S)|≤||G||∞) { 2 E[G u(S)] − E[u(S)²] }.
```
All bounded competitors change by uniformly at most C||G||∞²η when only that channel is changed. This remains stable for extremely rare output cells without any artificial lower bound on their conditional probabilities. The same formula gives an exact finite evaluation/enclosure if certified cell-channel probabilities and grid weights are available. No claim of practical full-volume evaluation is made.

## Actual rounding-only loss sees only faces at the cut

For the particular omission B→B_ε one can avoid the total spacetime-face cost in the true measure. Compare two boundary points in the same cut cells, fixing interior link coordinates. The exact one-half conditional Boltzmann density changes uniformly in ratio by exp(±Cβ A_cut ε), where A_cut counts only faces incident from the source half to the cut; pure cut factors cancel on renormalization and opposite-half fields do not enter the conditional law. Since F is strictly interior, it has no separate explicit change with the boundary point. The oscillation of the true E_μ[F|B] across any such cell is at most C β A_cut ε M when that parameter is small, which pays the corresponding actual rounding-only residual. This is a bound for a very fine **entire-cut** approximation, not for discarding a physical fraction of the cut.

The finite residual enclosure gives a direct discriminator of whether a proposed coarse summary misses the signed signal through the actual exterior mean. A passing approximation comparison cannot make a poor summary good. The grid can be enormous, and no uniform fixed-physical-distance decay, first trace moment or threshold follows. Internal independent review verified the lifted law, commensurate source normalization, and cut-local conditional ratio; [256 finite probability fixtures](verify-native-coarse-cut-regression-enclosures.mjs) check including nondeterministic coarse-cell channels. No novelty claim.

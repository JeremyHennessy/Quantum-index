# Centered source-side Wilson cut forces spend only the outward collar information drop

December 10, 2026 UTC · Track A C/D1 · base `e2f16bf99f02aa0b9ba8bd78a0554f276ac1cbcf`. In the untouched Wilson law, a source-side derivative (not an exterior heat-bath refresh) can be charged to a **one-layer drop in retained information**, and summed over a fixed-width physical collar. This cancels the former static squared-mean cost in the averaged derivative. It does not establish decay of information.

## 1. Actual finite geometry

Use the original compact isotropic SU(2) Wilson torus, longitudinal period N divisible by four, and genuine signed physically normalized scalar packet F with its complete stencil inside a source half. The initial cuts at 0,N/2 are the full antipodal site slices. As in the [outward collar construction](2026-12-08-native-outward-collar-full-cut-refresh-budget.md), move both cuts outward from F: at integer rung j they are at −j,N/2+j mod N. Stay away from overlap. Write B_j for both complete cut fields and E_j for the sigma-field of all raw links in the closed exterior, including those cuts. Then E_j is decreasing and, by exact Wilson conditional factorization,
```
h_j = E[F | E_j] = E[F | B_j],
Binfo_j = E h_j²,
D_j = E |h_(j−1) − h_j|² = Binfo_(j−1) − Binfo_j  (j≥1).
```
The antipodal anchor Binfo_0 is the true unchanged signed two-source reflected test E[F θF]. Later rungs are usually unequal slabs. Their conditional predictors and the relation above do not invoke an equal-half reflection at those rungs.

For a tangential link b on either cut at rung j≥1, let A_b,j be the Lie force from its single entering plaquette in the source slab. This force uses only the cut, the normal-crossing links of the next layer toward the source, and that layer's tangential links. All belong to E_(j−1): the two tangential layers are precisely the two neighboring stored cuts on that side. This is the critical measurement direction. The force need not be measurable in E_j or in the strict exterior of B_j, and we do not compare those wrong-side heat baths.

## 2. Exact centered cancellation

The normalized conditional derivative of the true quotient, also valid for the unequal halves, is the [one-plaquette boundary score](2026-12-02-native-spatial-cut-mixed-boundary-force.md):
```
∇_b h_j = β E[(F−h_j) A_b,j | E_j]
        = β E[(h_(j−1)−h_j) (A_b,j−E[A_b,j|E_j]) | E_j].
```
For the second equality, first condition on E_(j−1), where the whole force is measurable. The increment has conditional mean zero by the tower. This subtraction uses the true local normalizing force for every exterior; it does not set that force to zero or replace B_j by incomplete cut data. Gauge covariance of the derivative is unchanged.

Fix M_j≥1 distinct deterministic tangential cut links at rung j, on either or both planes. Their entering plaquettes are distinct in the original nonaliasing geometry. Put Y_j=β Σ_b (1−w_(p_b,j)) and L_j=E[|h_(j−1)−h_j|²|E_j]. Conditional vector Cauchy–Schwarz and |A_b,j|²≤2(1−w_(p_b,j)) give
```
Escore_j := (1/(β M_j)) Σ_b E |∇_b h_j|²
  ≤ (2/M_j) E[L_j Y_j].
```
No orthogonality or independence of force vectors is used. Also L_j=Var(h_(j−1)|E_j)≤||F||∞², and E L_j=D_j. The [bare distinct-face exponential moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) bounds E[Y_j 1_(Y_j>K M_j)] by C M_j exp(−c M_j) for fixed K large enough, by integrating its Markov tail. Split at K M_j before using the sup norm. The output is
```
Escore_j ≤ C [Binfo_(j−1) − Binfo_j + ||F||∞² exp(−c M_j)].
```
In particular the leading term is not Binfo_j, a bare coincident norm, or an uncentered four-source budget. On a specified single rung it remains a drop, which might be large; this is not automatically an O(a) estimate at every plane.

## 3. A fixed physical band and the prerequisite for a decay argument

Sum over m positive rungs while retaining the original action:
```
(1/m) Σ_(j=1)^m Escore_j
 ≤ C [ (Binfo_0−Binfo_m)/m + ||F||∞² exp(−c min_j M_j) ].
```
For a fixed nonempty physical cut patch and collar width W, one may take min_j M_j≈a^(−3) and m≈W/a. The [pinned polynomial source envelope](2026-12-10-native-thin-magnetic-barrier.md) then pays the exception, leaving O(a/W) times the true separated anchor on qualified ordered tails. The anchor retains literal source normalization. This is a source-side estimate for a moving collar in the *same* ensemble, supplementing the distinct [fixed-position central bound](2026-12-10-native-central-cut-force.md) and the earlier unmarked-side refresh theorem. If Binfo_m>0, the relative leading debits obey Σ_j D_j/Binfo_(j−1)≤log(Binfo_0/Binfo_m). A uniformly small debit permits a large retained mean; it does not exclude it.

An explicit way to use the estimate would be a noncircular ambient Poincaré bound on the **complete** cut marginal for h_j, with all cut links used: Binfo_j≤C_P,j β M_j Escore_j for centered F. Under that extra hypothesis and ignoring only the already controlled exceptional term, the exact recursion gains a factor (1+s_j)^(−1) at a step, with s_j=1/(C C_P,j β M_j). More precisely (1+s_j)Binfo_j≤Binfo_(j−1)+||F||∞² exp(−c M_j) using the preceding common C. A positive physical logarithmic gain calls for a uniform lower on the sum of log(1+s_j) over a physical collar, e.g. s_j≥κa. This specifies the independent inverse-metric scale for this method, not an estimate of C_P. A product of one-link Poincaré inequalities conditional on the rest does not imply it. A two-source application also needs physically disjoint source cavities and correct source normalization on each side. Neither bridge is established here.

## 4. Falsification scope

The argument uses actual Wilson energy estimates, but the conditional identity also works for gapless positive transfers. The [exact soft neutral collar control](2026-12-08-finite-period-collar-soft-neutral-obstruction.md) demonstrates how true low physical frequencies retain order-one conditional weight while all collar debits are second order in frequency; this proof has not removed that obstruction. A fixed-cut result cannot be read off from a moving average, and unequal-slab means cannot be identified with equal-slab correlations. The normalized inverse-5/2 moment and common mass gap remain open. The next decisive step is to test genuine collective transverse or neutral cut coercivity at s_j of order a independently of the source under study, or pivot to a direct interacting signed spectral estimate.

[Exact periodic-transfer checks](verify-native-source-side-collar-score.mjs) verified 224,640 rational conditional entries/inequalities on 27 finite positive rings, including 54 nonempty rare thresholds. They independently enumerate the full exterior and the two endpoints, covariance before and after one-layer centering, and the telescoping cost. The Wilson force, normalization and physical limits are analytic, not simulated; no external referee.

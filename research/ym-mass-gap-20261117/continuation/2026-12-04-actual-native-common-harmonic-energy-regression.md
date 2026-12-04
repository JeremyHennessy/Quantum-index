# One actual retained harmonic energy serves every signed scalar stencil

December 4, 2026 UTC. Track A C/D1. We isolate the leading exterior-conditioned mean of the actual native trace at thermal scale **without identifying its selected coefficients**. At this scale the fixed section and the smooth-matched proxy have the same retained random term, up to a second-order harmonic error and the genuine chart remainder. This identifies a single remaining ambient covariance, rather than deleting it.

## Original conditional mean with an L² remainder

Use one true periodic compact Wilson Dirichlet cavity from the [original chart](2026-12-02-actual-periodic-conditioned-wilson-gaussian-chart.md), side H≤β^η, η<1/120, with its exact exterior σ-field G. All selected anchors are in a fixed central fraction. Write B for its scaled actual exterior-induced harmonic curvature mean on good exteriors (set B=0 otherwise), P_I for the deterministic conditional covariance. Work with a fixed finite collection of signed-invariant analytic scalar stencils F, constant-curvature quadratic symbols s_F E, E the agreed sum of squared two-form/color components. Put Z_F=β(F−F(1)). The coefficients s_F need not be nonzero. Use the [actual polynomial moment bridge](2026-12-04-actual-wilson-native-section-polynomial-moment-bridge.md) and denote the quadratic form of F on rooted linear face curvatures by Q_F. Write κ_F(x)=tr(A_F P_I|stencil_x) in all color coordinates for its deterministic centered-Gaussian mean.

The same relative chart argument, **before averaging the conditional mean over the exterior**, gives
```
E[Z_F(x)|G] = κ_F(x)+Q_F(B|stencil_x)+R_F(x),
||R_F(x)||₂ ≤ C ρ_β,   ρ_β=H⁴β^(-1/5)+β^(-3/10)+exponentially small tails .
```
To see the remainder in L², replace the rooted quadratic polynomial by its scaled linear curl expression on the cap. Its conditional error is bounded by the small deterministic coefficient β^(-3/10) times a fixed conditional absolute-moment expression; the relative density factor exp(±C H⁴β^(-1/5)) pays the analogous absolute-moment error. Each expression has bounded averaged L² by conditional Jensen and the uniform higher moments in the actual polynomial bridge. Both off-cap chart tails are exponentially small on good exteriors with at most polynomial raw factors. On bad exteriors, Hölder with the true thermal higher moments and the exponential bad probability bounds the averaged L² error including κ_F. This replacement needs neither pointwise bounds for outside reaction variables nor statistical independence of the harmonic mean and the actual exterior. All constants may depend on the fixed stencils, not the choice of a particular face exterior.

## Staggered inversion removes the first harmonic derivative

Set ℰ=H^(-4)||B||² on the full cavity. Its mean is O(e_β) by [actual equipartition and harmonic control](2026-12-02-actual-wilson-equipartition-and-harmonic-mean.md), and every fixed moment is bounded. For the latter use conditional Jensen on H^(-4) times the Gaussian curvature energy, then use the relative cap density, Gaussian cap tails, and Jensen over O(H⁴) true faces with the actual native marked moments. In the core, the compact squared chord and linear energy comparison costs O(β^(-1/5)) per face before the cavity average, by the chart bounds. The estimates are valid for the whole Gaussian energy and therefore for its conditional-mean contribution ℰ alone. In particular ℰ has L² norm O_ε(e_β^(1/2−ε)) for each 0<ε<1/2 by interpolation with suitably high fixed moments.

For any fixed core fraction, standard discrete harmonic mean-value/derivative bounds, applied successively to harmonic differences on smaller cores, give
```
sup_core |∇^j B| ≤ C_j H^(-j) √ℰ,  j=0,1,2.
```
Here B is componentwise harmonic in the central region by the exact closed/co-closed result, and the dimension four contributes H^(-2) in converting its full ℓ² norm to a point bound. See [Lawler–Limic §6.3](https://math.uchicago.edu/~lawler/srwbook10.pdf#page=131) for the interior estimates. The second derivative bound uses no replacement of B by an independent field.

For each orientation, use geometric face centers and let b_x be the average of the four centers nearest the integer anchor x, with offsets ±e_μ/2±e_ν/2. The inversion I_x about x preserves the sign of the two-form component (both tangent signs reverse). Use a reflection-padded stencil and if necessary extend Q_F from exact local curls by averaging its extension under this inversion. On that finite stencil B=B_++B_- is its even/odd decomposition. A first-jet discrete Taylor expansion with second differences gives
```
B_+ = constant(b_x)+O(H^(-2)√ℰ),    B_- = O(H^(-1)√ℰ).
```
The reason is exact for affine fields: each symmetrized center pair and the four-center average agree on the same constant part at x and kill its linear odd part. The order of edge staggering has been retained, avoiding an O(H^-1) displacement of a face to a vertex. Inversion invariance kills the mixed even–odd term of Q_F. Expansion and the constant-curvature symbol yield the **pointwise in the harmonic mean** estimate
```
|Q_F(B|stencil_x)−s_F |b_x|²| ≤ C H^(-2) ℰ.
```

This exponent cannot be improved merely by imposing closure, co-closure and signed symmetry. In one Cartan color put the linear potential A_2=(x₁²−x₃²)/(2H), all other components zero, on lattice edges. Its exact discrete curl is B₁₂=(x₁+1/2)/H, B₂₃=(x₃+1/2)/H in the corresponding base coordinates. It is closed as a curl, and its backward divergence in direction 2 cancels 1/H−1/H; all other divergences vanish. Thus it is an eligible affine harmonic comparison field with ℰ of order one and b_0=0. The signed sum of squared transported same-plane differences along a constituent axis has a nonzero thermal quadratic value of order H^-2 on this field. This deterministic comparison does not claim positive probability for that prescribed exterior or certify the actual defect coefficients.

## Consequences for the retained term

The same random scalar |b_x|² serves every such F at anchor x, with coefficient s_F. For any exterior-measurable W∈L², including signed choices, the matched difference D=Ψ−L_plaq has s_D=0 and therefore
```
| E[ W β(D_x−D(1)) ] − κ_D(x) E W |
 ≤ C H^(-2) E[ |W| ℰ ] + C ρ_β ||W||₂ .
```
This keeps the actual exterior weight inside the weighted energy in the structural term. In particular no bare size appears for W except the stated L² requirement in the chart-error term. For a centered W the deterministic counterterm vanishes. The leading covariance of exterior means at two anchors x,y in the same cavity is, in source-type indices i,j,
```
s_i s_j Cov(|b_x|²,|b_y|²) .
```
It is rank one **in the source indices**, not a rank-one spatial kernel. The absolute difference from the actual retained covariance is bounded by C[δ_β ||ℰ||₂+δ_β²] with δ_β=H^-2||ℰ||₂+ρ_β, by Cauchy–Schwarz. In particular the covariance of two matched defects' exterior means costs O(δ_β²), not the size of the common harmonic variance. This identifies the main random variable that a uniform source-weighted physical argument would still have to control.

No estimate here bounds Cov(|b_x|²,|b_y|²) at fixed physical separation, controls the physically amplified chart error, or applies to the other term of total covariance automatically. The actual charts are microscopically growing and physically shrinking. The harmonic comparison respects the Maxwell and neutral countercontrols; it does not pay a stress moment or a mass gap. Independent internal referee checked the staggered parity, uniform conditional moments, and rank-one scope. [Exact fixture](verify-native-common-harmonic-energy-regression.mjs) exercises 9,893 staggered-grid, discrete harmonic, and inversion/quadratic cases.

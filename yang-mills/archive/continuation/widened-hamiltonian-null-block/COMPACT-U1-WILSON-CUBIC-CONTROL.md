# Controlling the cubic angle error without the maximum-angle loss

The [local compact-U(1) cutoff result](COMPACT-U1-WILSON-LOCAL-CUTOFF-DEPTH.md) used a single fine-angle maximum to bound every error between sine and principal-angle tests. This costs a logarithm in the attainable block scale. The [joint angle estimate](COMPACT-U1-WILSON-JOINT-ANGLE-TAIL.md) gives a stronger control for positive weighted error tests, while retaining the actual Wilson cosine law on a periodic four-dimensional torus. Use the same dyadic aligned boxes, cutoff map and notation as in the local result. There is no SU(2) claim.

## Product comparison for increasing tests

For each coordinate put X_p=|F_p|. Dropping from the joint angle constraint all thresholds u_p for which C exp(−βu_p²/π²)>1 strengthens the result as
```
P(X_p ≥ u_p for all p in J) ≤ ∏_(p in J) min(1,C exp(−βu_p²/π²)).
```
Here J is any set of distinct fine faces, β≥1, and thresholds are in [0,π]. Let Y have the survival function min(1,C exp(−βu²/π²)) for u≥0; an unrestricted nonnegative variable suffices. At thresholds greater than π the left side is zero. Integrating the simultaneous survival probabilities against the nonnegative Stieltjes measures of nonnegative continuous increasing functions gives
```
E ∏_(p in J) g_p(X_p) ≤ ∏_(p in J) E g_p(Y).
```
This includes possible g_p(0)>0 by adding the atom at zero in the layer-cake representation. It does not assert full stochastic domination by a product law. One has E Y³≤C₃ β^−3/2 and E Y⁶≤C₆ β^−3 from the survival formula.

## Joint cubic-error tails on disjoint support sets

Let Z=min(Y,π); it is enough for comparisons since X_p≤π. For a fixed 0<α≤1/(2π³), integration of the survival bound gives E[Z⁶ exp(αβ Z³)] ≤ K β^−3 for β≥1. Indeed the derivative of u⁶ exp(αβu³) on [0,π] is (6u⁵+3αβu⁸) exp(αβu³), and αu³≤u²/(2π²). Integrating against C exp(−βu²/π²) bounds the two terms by constants times β^−3 and β^−7/2, respectively. A possible atom at π is accounted for by the survival integral.

For one normalized smeared test at scale d define its full nonnegative error proxy T=∑ l_p X_p³, with ∑ l_p=d², l_p≥0 and ∑ l_p²≤1. For any n such tests with disjoint fine supports the product comparison bounds the exponential transform of their sum by that of the sum of independent Z variables with the same weights. Set t=αβ. For a single comparison summand and 0≤l≤1 use exp(x)≤1+x+x² exp(x)/2 for x≥0, and log(1+x)≤x, to obtain
```
log E exp(t l Z³) ≤ t l E Z³ + (K/2)t² l² β^−3.
```
If d≤b≤c β^3/4 for a sufficiently small c, the mean term per probe is at most tτ/2, with τ=3u₀ and u₀=1/24. The second term per probe is O(1/β) because ∑l²≤1. Markov applied to the sum gives
```
P(all n disjoint-support tests T>τ) ≤ exp(−c₁ n β)
```
for some absolute c₁>0 and all sufficiently large β. No cancellation of signs was used.

## Certification and clusters

Certify a nested box if every nested sine probe has magnitude ≤u₀/2 and all nested T≤τ. The positive proxy bounds the sine-to-angle difference by T/6≤u₀/2. At level d=1 the probe is a single plaquette, so T≤τ=1/8 already implies X_p≤1/2<π/3 on every fine face, giving exact Bianchi and the box lift. The [local nonlinear cutoff proof](COMPACT-U1-WILSON-LOCAL-CUTOFF-DEPTH.md) now applies unchanged to the certified boxes: the principal angles of blocked holonomies equal the smeared fine principal-angle tests through all retained levels. This reaches b≤c β^3/4 without the previous logarithm.

For any s prescribed disjoint boxes, name one witness for each failed box: a sine violation or a cubic violation. The signed-sum bound gives 2 exp(−βu₀²/8) per sine witness and the cubic bound gives exp(−c₁β) per cubic witness. The geometric mean of the two probability bounds dominates the mixed intersection without assuming independence. Sum over at most C b⁴ possible witnesses per box to get
```
Q_cubic^s,   Q_cubic = C₂ b⁴ exp(−c₂ β).
```
The expected marked fraction is at most Q_cubic. The [disjoint-box thinning and connected-set count](COMPACT-U1-WILSON-CHART-FAILURE-CLUSTERS.md) apply with this Q. Since log b=O(log β) in the stated range, for large β it is at most exp(−c₂β/2). Thus if β≥B log L, at any chosen b≤c β^3/4 with 4b≤L, every fixed integer r>8·9⁴/(c₂ B) makes the probability of a marked cluster of size r or greater tend to zero. The same conclusion holds simultaneously at those dyadic b by adding a factor O(log L) in the union. A marked box need not actually fall back.

The result still works at only polylogarithmic lattice distances when β is of logarithmic order, and has not controlled interactions with marked clusters, fixed physical spacing, or non-Abelian curvature. It is not the continuum or a mass-gap proof.

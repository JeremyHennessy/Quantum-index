# A trace-normalized remote boundary-force bound in the intact Wilson law

December 10 UTC · Track A C/D1 · base `0dee71d421b96ab0fd62a0f0ace546762fd03b25`. A thermal-order quadratic estimate for the **actual centered** cut response on physical patches of the retained boundary separated tangentially from the signed source. It pays both the uncentered source-force pairing and the conditional normalizing-force mean. Every Wilson plaquette stays at its original coupling. The estimate needs only separated physical source moments plus one genuinely exponentially small exceptional term. It controls a boundary gradient at fixed geometry, not the stress covariance at large radius.

## 1. Intact two-cut law and the thermal units

Use the complete pair B of antipodal site cuts of a coordinate reflection θ on the original isotropic SU(2) Wilson torus, in the nonaliasing native regime of the [joint plaquette moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md). The left and reflected right halves are conditionally independent copies under their true `μ_B^-` given B. Let F be the actual real signed, physically normalized native scalar packet, with full stencil fixed away from both θ planes. A signed sum of fixed smears is allowed. Write h(B)=E[F|B], M_2=E[h²]=E[F θF]. Do not assume the mean of F is zero unless the chosen packet has that property.

Fix a second, commuting orthogonal coordinate site reflection π. Place the complete supports of F and θF strictly in its negative half, with physical clearance from both π cuts. Let Λ be any set, of cardinality M, of tangential links on either of the two θ cut planes whose complete entering-plaquette neighborhoods in both θ halves lie in the π-positive half. The orientation conventions of the [exact full boundary-force formula](2026-12-02-native-spatial-cut-mixed-boundary-force.md) give one distinct entering Wilson plaquette p_b per b in the source half. Let A_b be its Lie gradient in a unit-quaternion tangent frame at the stored cut link. The reflected right force is θA_b in the same cut frame. Both rotate by the same adjoint under a gauge change, so their contracted dot product is gauge invariant. The force size satisfies |A_b|²=1-w_(p_b)²≤2(1-w_(p_b)).

Define U_b(B)=E[F A_b|B], V_b(B)=E[A_b|B]. Exact conditional differentiation with respect to the b coordinate gives
```
nabla_b h = beta (U_b - h V_b).
```
This is the actual normalized derivative, not the derivative of a bare unnormalized half kernel. In particular V is not set to zero by gauge invariance; any rotations used in the dot product must refer to the same cut link. Define the separated four-source anchor
```
M_4 = E[(F θF) pi(F θF)] >= 0.
```
All four sources in this expression are distinct separated smooth tests. This is the same genuine orthogonal-reflection source budget used in the [previous cut rarity bound](2026-12-02-orthogonal-reflection-source-weighted-cut-tails.md), but the mark below lies across the θ cut and the mean term is handled separately, not identified with a cut-local observable.

## 2. The signed uncentered term costs only a separated four-source norm

Conditional independence on B gives, with the actual compact boundary marginal ν,
```
||U_b||_(L² ν)² = E[(F θF) W_b],    W_b=A_b dot θA_b.
```
W_b is supported on the two entering plaquettes and hence strictly on the π-positive side. Pointwise it is not generally nonnegative. Apply the **bilinear** π reflection bound to W_b and π(F θF); it applies to real signed observables exactly as to positive ones. Thus
```
||U_b||² <= sqrt(M_4) sqrt(E[W_b pi W_b]).
```
Using only ordinary Cauchy–Schwarz plus invariance under π gives E[W_b pi W_b]≤E[W_b²]. Also E[W_b²]≤(E|A_b|⁴ E|θA_b|⁴)^(1/2)≤C beta^(-2), by the scalar plaquette-energy exponential moment. No four-plaquette independence or Gaussian chart enters. Summing over b gives
```
sum_(b in Λ) E|U_b|² <= (C M/beta) sqrt(M_4).
```
This controls the physical **source-force** leg without inserting F² at any single source location.

## 3. The exterior-dependent normalizing force is paid by a joint thermal tail

This part does not need a tangential auxiliary reflection and is valid for any set of distinct cut links with distinct entering plaquettes. Put Y=beta sum_(b in Λ)(1-w_(p_b)). Jensen gives sum |V_b(B)|²≤(2/beta) E[Y|B]. Therefore
```
sum Eν[h² |V_b|²] <= (2/beta) Eμ[h(B)² Y].
```
The right side still weights the actual correlated conditional means. One **cannot** replace it by E[F θF Y] because the entering plaquettes are not all B measurable. Instead use the original joint exponential moment E exp(tY)≤C_t^M for fixed 0<t<1/8 and all these distinct marks. Choose a fixed K with tK>log C_t+1. From its Markov tail,
```
E[Y 1_(Y>KM)] <= (KM+1/t) C_t^M exp(-tKM).
```
Split the expectation at KM. On the typical event the factor h² retains its exact full cut norm M_2; on the exceptional event use only ||h||∞≤||F||∞. This gives
```
sum Eν[h² |V_b|²] <= (C M/beta) [M_2 + ||F||∞² exp(-c M)].
```
This does not assert that the exterior is Haar, small pointwise, or independent of the signal. The cost of the shared mean is proportional to the actual cut norm, with no unnormalized substitute. The rare term may be paid by the original [polynomial envelope](2026-12-10-native-thin-magnetic-barrier.md#1-literal-normalized-observable-and-exact-original-period) only **after** obtaining the exponential tail in the genuinely many marked faces.

## 4. What is now controlled, and what is not

Combine the last two bounds and |U-hV|²≤2|U|²+2h²|V|²:
```
(1/(beta M)) sum_(b in Λ) Eν |nabla_b h|²
   <= C [sqrt(M_4) + M_2 + ||F||∞² exp(-c M)].
```
For fixed nonempty remote physical patches of a three-dimensional θ slice, M is of order a^(-3); the last term then tends to zero faster than any mesh power on the ordered tails. More generally it can be paid when M exceeds the appropriate multiple of log(1/a). The leading two terms are fixed separated physical traces. This is an actual finite and physical-window estimate for the **unsmoothed normalized cut response** on the remote patch; the earlier [square-root smoothing result](2026-12-02-actual-cut-regression-square-root-gradient.md) estimated a different quantity with a cut-resampling operator. Neither the definition of ν nor any magnetic action or coherent mode was changed.

There is no bound here for the source-force term on links over the tangential projection of F, where the auxiliary π reflection cannot separate the marks. The estimate has no proved large-r rate for sqrt(M_4), and the M_2 term is the very covariance one would need to control in a coercivity argument, not an independent small number. Turning this bound into decay would require an independently paid physical-scale inverse metric/cut coercivity **and** an estimate on the central mixed response or a fourth-source connected cancellation. Neither follows by applying an adjoint color gap or by iterating this averaged estimate. Massless gauge comparators, logarithmically soft spectra, coherent curvature, hidden states and neutral transmission are not excluded. The inverse-5/2 moment and full mass gap remain open.

[Exact reflected conditional fixture](verify-native-remote-cut-score.mjs): 5,180 rational identities and inequalities over 220 finite comparators, 191 with nonempty exceptional tails. Its purpose is to test the signs, conditional normalization and rare split; the compact Wilson bounds follow from the actual reflections and genuine energy receipts above. No external referee acceptance.

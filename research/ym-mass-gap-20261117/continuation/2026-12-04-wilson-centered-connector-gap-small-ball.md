# True-law anti-concentration of the centered Wilson connector gap

December 4, 2026 UTC. Track A C/D1. Use the same two-sided six-face connector packets, original periodic isotropic SU(2) Wilson law and compatible-torus assumptions as the [absolute mismatch estimate](2026-12-04-wilson-connector-minimum-sharp-small-ball.md). Require distinct packets to have edge-disjoint six-face footprints; each face has one non-root private link absent from all other selected words. Put g=λ₂(H)−λ₁(H), where H is the four-dimensional real quaternion mismatch operator. Unlike λ₁ or λ₂ alone, g concerns ambiguity of optimal orientations **after** common cost subtraction. For every fixed 0<θ<1/3, on k such packets,
```
P_W(β g_i ≤ t_i for every i) ≤ C_(B,θ)^k ∏ t_i^θ,    0<t_i≤1 .
```
Consequently g>0 almost surely for each packet; inverse moments of βg of every order p<1/3 are bounded, and likewise mixed inverse moments with each p_i<1/3 and product constants. This is neither a sharpness claim nor a lower bound for a physical transfer energy.

## Exact reduction to a signed singular gap

Set a_j=Im A_j, b_j=Im B_j and use the two real 3×3 column matrices X,Y. The x-dependent part of the mismatch quadratic form on unit quaternions is minus twice a rotation trace of M=XYᵀ (transpose or inverse changes only the convention). Proper rotations at the two ends bring M to diag(s₁,s₂,d s₃) with s ordered decreasing, d=sign det M, and s₃=0 at det zero. Lift these rotations to left/right unit-quaternion actions; they are real orthogonal changes of coordinates. For diagonal values z=(s₁,s₂,d s₃), the rotation score is
```
z₁+z₂+z₃−2[(z₂+z₃)x₁²+(z₁+z₃)x₂²+(z₁+z₂)x₃²].
```
Thus g=4(s₂+d s₃). In the opposed-handedness branch the *difference*, not sum, of the two smaller singular values is the relevant parameter. With thermally scaled columns √β a,√β b, the event implies s₂−s₃≤t/4 for their product. This uses the signed version of classical [proper-rotation Procrustes geometry](https://doi.org/10.6028/jres.124.028), not a new SVD formula.

## Bounded Euclidean configuration volume

On columns bounded by R≥1, scale both matrices by R, weakening t/R² to t. In the unit column balls the determinant tail for X obeys Lebesgue volume ≤Cu on |det X|≤u. To check this, first fix the first two columns and resolve the third along their normal: the allowed slab thickness is bounded by C min(1,u/(r₁r₂)), where r₁ is the first column length and r₂ the second column's distance from its span. The reciprocal r₁ and r₂ integrals are finite in dimensions three and two. Singular first columns have zero Lebesgue measure.

For fixed invertible X, Y↦M multiplies 9-dimensional Lebesgue volume by |det X|³. Within a bounded M ball the real square SVD Jacobian is proportional to ∏_(i<j)(s_i²−s_j²), with compact orthogonal factors; e.g. [Edelman–Rao, Table 4.1](https://math.mit.edu/~edelman/publications/random_matrix_theory.pdf#page=10). It also follows by differentiating the SVD at a positive diagonal: for each off-diagonal pair the rotation block determinant is s_j²−s_i². The factor for (2,3), integrated over s₂−s₃≤t, gives O(t²); all other factors and intervals are bounded. The conditional Y volume is consequently at most C min(1,t² |det X|^−3). Split at |det X|=t^(2/3); below costs O(t^(2/3)), and above the determinant tail gives the dyadic integral O(t² t^(-4/3)). Restoring both matrices' scales gives total volume at most C R^18 t^(2/3).

## Push to actual Wilson law without discarding rare fields

Tilt by exp(δβ Σ h_p) over all selected six-face footprints as in the [full marked estimate](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times). Its normalizer is at most C_B^k. Under the tilt each private link has conditional density ≤Cβ^(3/2) even if one conditions on fewer links (tower property); bound their joint conditional density by the product. Condition on nonprivate links. Under reference Haar the six packet holonomies are then independent Haar, by the private-edge geometry. The Wilson law was not factorized.

Bin the maximum norm of the six scaled imaginary columns into dyadic R as before. In regular charts R/√β≤1/2, the pushforward of Haar into the imaginary three coordinates has bounded density on that ball including both scalar signs. Scaling back volume cancels β^9 from the six conditional density bounds. The resulting bound in the bin is C R^18 t^(2/3). In other bins β≤4R². The full single-quaternion imaginary pushforward has density proportional to (1−|a|²)^−1/2 on the unit ball and lies in L^q for each 1<q<2; this follows by integrating the two scalar graphs of S³. With γ=1−1/q, Hölder instead gives
```
C β^9 (β^−9 R^18 t^(2/3))^γ ≤ C R^18 t^((2/3)γ).
```
Constants depend on q; there is no endpoint q=2 assertion. Return from the tilt shell by shell at cost exp(−cΣ_(R>1)R²), since h_p≥|Im U_p|²/2. Multiply under reference coordinates and sum convergent dyadic weights, obtaining the claimed every θ<1/3. Subset probabilities permit mixed layer-cake bounds with no independence requirement.

## Transport interpretation and exact limitation

As in the preceding frame bound, choosing a sufficiently small fixed threshold and greedily taking a positive fraction of disjoint packets on each self-avoiding path gives exponential suppression in lattice length of paths of wholly **ambiguous local optimizers**, rather than just weak absolute frames. This does not assert good paths contract. Indeed the ground projector P on g>0 obeys the pointwise inequality
```
g ||(I−P)u||² ≤ uᵀHu − λ₁(H),    ||u||=1 .
```
For two roots with connector isometry R and actual unit μ links u,v, the projectors satisfy
```
||P₁−R P₂ Rᵀ||_F ≤ √2 [||(I−P₁)u|| + ||u−Rv|| + ||(I−P₂)v||].
```
This follows by inserting the two rank-one physical link projectors and using their exact chord projection distances. The rare denominator is now partially integrable under the actual law; the two normalized **excess costs**, correlated along guarded paths and paired with the original physical signed source, are not small by this result. At running β even a uniformly thermal-size numerator and gap yield an order-one ratio. Noncommuting coherent fields, gapless Maxwell and hidden low-energy spectral examples are not excluded. The unpaid D1 physical inverse moment is unchanged. The decisive next investigation is actual source-weighted transport of the projective line, or a proof that coherent line transport survives this screening and requires another mechanism.

Independent internal referee checked sign, geometry, SVD-volume/determinant integration and the nonchart exponents. [Fixture](verify-wilson-centered-connector-gap.mjs): 10,912 signed-gap cases, 19,652 exact quaternion score identities and 32,736 SVD differential blocks.

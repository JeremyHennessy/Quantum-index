# Actual Wilson half-density endpoint scores: even screening and odd obstruction

December 4, 2026 UTC · Track A / C–D1 · base `da6ceb414a8c4dfbecb851f3b5eb4cf9b294b27b`. The [Cartan saddle test](2026-12-04-native-scalar-cartesian-toron-matching-obstruction.md) leaves open actual Haar contact and endpoint terms. This batch bounds a real class of endpoint coordinate scores with **state-dependent, non-Haar-preserving** generators, including coefficients depending on other selected links. It gives quantitative balanced original-period screening for the reflection-even endpoint part. The odd part lacks the sine-hyperbolic gain, and a true compact Wilson control shows this can matter. This does not classify the actual chosen native contact.

## 1. Exact Gibbs score and volume-independent bound

Use the true finite isotropic four-dimensional compact SU(2) Wilson law at β≥1 and an even original time length N=2n. Let S=βΣ plaquette prices in the original full law (not a slice-only approximation). On one complete spatial slice choose a smooth real gauge-equivariant vector field X whose components in invariant link frames are β^(-1/2) w_e V_e(U), with real deterministic weights. Coefficients have fixed finite spatial support about their links, uniformly bounded through two derivatives, and the support graph has uniformly bounded degree. They may vary along the flow and depend on selected links, including their own. Put W=Σw_e². The unselected coordinates are held fixed. In the following, X²S means applying X twice, including the derivative of the state-dependent coefficients.

Let s_X=div_Haar X−XS. For each finite compact page Gibbs integration by parts gives E s_X=0 and E[X f]=−E[s_X f]; in particular
```
E s_X² = E[X²S−X(div_Haar X)] <= C W.
```
For the bound, terms with two plaquette derivatives carry one β from S and β⁻¹ from the two velocities. Only links sharing a face contribute; each edge has a bounded number of neighbors. Terms in which a vector coefficient is differentiated instead carry the same β×β⁻¹, and involve only the local coefficient's derivative support and faces incident to its edge. The divergence in invariant link frames is the sum of coordinate derivatives of that link's coefficient; its differentiation uses the uniform second derivative bound and bounded neighborhoods, at cost β⁻¹. Each finite-degree sum of |w_e w_f| is bounded by C W via 2|uv|≤u²+v². No independence, Haar preservation of X, or typical-field condition is used. The test cannot directly handle an unverified singular, nonlocal or physically amplified score: its real W and coefficient bounds must be paid.

On slice Haar the unitary *half-density* pullback of a general smooth flow is U_s f(x)=sqrt(J_s(x)) f(φ_s(x)), with J_s the Haar Jacobian. Its generator D_X=X+(div_Haar X)/2 is skew, real and preserves the gauge-invariant subspace. For A=T/||T||, the actual complete antipodal marginal is J(x,y)=A^n(x,y)^2/Z_N with Z_N=Tr A^N. Differentiate this marginal at x under the original integral:
```
2 (D_X A^n)(x,y)/A^n(x,y) = E[s_X | x,y].
4 ||D_X A^n||_HS²/Z_N <= E s_X² <= C W.
```
The conditional identity is precisely X_x log J plus the endpoint Haar divergence. Positivity and smoothness at each finite regulator justify division; both complete cuts and the true periodic weight are retained. This extends the [frozen Haar-preserving flow estimate](2026-12-03-dense-haar-coordinate-flow-bohr-bound-CANDIDATE.md) rather than reasserting it.

## 2. Equal versus unequal endpoints in an actual empty slab

On an h-step original blank block (1≤h<n) change its two endpoints with independent real generators X_L,X_R of the above type and include the half-Haar Jacobian at **each** end. The literal shifted kernel is U_{L,s} A^h U_{R,s}^{-1}; differentiating the right operator gives a minus sign because the right generator is skew. The original integrated signed path mark is therefore
```
B = D_L A^h−A^h D_R = [D_+,A^h]+{D_−,A^h},
D_±=(D_L±D_R)/2 .
```
Equivalently the kernel derivative comes from the ordinary slab endpoint derivative and the two half-Jacobians in the actual path weight. The first packet B_+ is real symmetric (reflection even), the second B_− real skew (reflection odd). Their two-orientation nonzero-frequency weights add without interference because the heat factors and selection below are symmetric. This is not cancellation in one unsymmetrized orientation.

For the original balanced reflected pairing with each blank gap n−h, define μ_± on ω=|E_i−E_j|>0 by summing (λ_iλ_j)^(n−h)|(B_±)_ij|²/Z_N over pairs in the selected shell. Set b=ah. Exact algebra on the genuine positive eigenvalues of A gives
```
∫ (2 sinh(bω/2))^(−2) μ_+(dω) ≤ ||D_+ A^n||_HS²/Z_N ≤ C W_+ ,
∫ (2 cosh(bω/2))^(−2) μ_−(dω) ≤ ||D_− A^n||_HS²/Z_N ≤ C W_− .
```
Here W_± are the actual square-summed coefficient budgets for the half-sum/difference of fields (one may use an upper bound from the two original budgets). Indeed (λ_j^h∓λ_i^h) divided by the corresponding hyperbolic factor has squared magnitude (λ_iλ_j)^h, leaving weight (λ_iλ_j)^n |D_ij|²/Z_N. Skew adjointness pairs i,j and j,i and the arithmetic–geometric mean yields the one-leg HS bound. Real blank positive gaps kill any null transfer modes. At equal energy the plus packet vanishes; the odd inequality only claims control of positive frequencies. Therefore μ_+((0,r])≤C W_+ sinh²(br/2), whereas the bound on μ_− costs cosh²(br/2) and gives no low-frequency power. The estimates do not require an absolute endpoint-energy cutoff in the **balanced** geometry.

## 3. A genuine compact Wilson endpoint-odd control

Use a fixed spatial circle of m links in 1+1 compact SU(2) Wilson theory, no spatial magnetic plaquettes, with the physical class function basis χ_j of the spatial holonomy. T normalized has vacuum 1 and λ_j=r_j^m, r_j=I_(j+1)(β)/I_1(β), by product convolution on the m gauge-projected links. On one chosen link let X=β^(-1/2) times the single-link Haar gradient of χ_1 of the full spatial holonomy. This is gauge equivariant and has fixed range on this fixed circle; it is not Haar-preserving. The single-link Laplacian of the fundamental character is −3χ_1 with the unit-quaternion metric. Therefore D_X 1=−3χ_1/(2√β). Opposite endpoint fields give the odd packet with vacuum-to-fundamental amplitude (1+λ_1^h) times this matrix element. Its squared amplitude is Θ(β⁻¹), at ω≈3m/(2aβ).

Take original even N≈β and fixed h. The balanced heat factor for this pair stays bounded below. The partition trace stays bounded: the character bound 1−r_j≥c min(j(j+2)/β,1) sums the low labels by a Gaussian majorant after N steps, while the higher labels have r_j≤1−c and total unpowered sum O(√β) from Σ I_j(β)≤e^β and I_1(β)≥c e^β/√β. The selected odd pair thus has genuine balanced original-period mass Θ(β⁻¹) at frequency Θ(β⁻¹/a), violating a general even-type O(ω²) weight bound at fixed a and h. This is an exact lower-dimensional compact control for endpoint parity, not a conclusion about the full four-dimensional native source.

## Decision

An interior full Wilson score with support away from chosen endpoints still has the previously established exact integration-by-parts contact cancellation. At a moved boundary, the actual half-density **reflection-even coordinate score** instead has a quantitative frequency gain; the unmatched, reflection-odd endpoint part cannot be given the same gain. The result concerns the specified deformation of a blank slab, not the derivative of an arbitrary already marked slab or recovery of the literal stress source from such terms. It does not prove the missing inverse moment, control original unbalanced short arc configurations, or bound the ambient normalized residual. Next verify whether actual endpoint corrections to the native source fit the paid even class, and separately estimate the full surviving physical trace weight.

[Exact fixture](verify-wilson-nonhaar-endpoint-score-parity.mjs) passed 1,620 rational Laurent/matrix checks of non-Haar Gibbs score differentiation, half-density identity, spectral division and orientation cancellation. It does not sample Wilson. A separate internal referee checked state-dependent support, Fisher normalization, divided balance, and the actual compact odd control. No external review, production change or frozen manuscript edit.

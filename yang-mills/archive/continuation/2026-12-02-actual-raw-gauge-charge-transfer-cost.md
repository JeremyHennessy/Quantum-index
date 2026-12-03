# Charged temporal-gauge bookkeeping words have a true thermal-scale transfer cost

2026-12-02 UTC. The [exact native temporal word](2026-12-02-native-electric-jet-needs-temporal-transfer.md) contains finite intermediate gauge isotypes that cannot simply be deleted by physical slice projection. This evaluates their propagation in the **actual raw temporal-gauge kernel**, uniformly in compatible transverse volume. It concerns neither charged physical states nor the invariant-sector mass gap.

## Uniform one-step charge suppression in the genuine raw kernel

In a finite transverse slice let R=M C M be the real, strictly positive compact raw Wilson operator, with the genuine spatial half-action M and central temporal link weights. The unique top Ω is invariant under all transverse site gauges (which commute with R), so the top Λ is the same as for the physical invariant transfer. Charge labels q are highest weights of an SU(2) site gauge representation for a simultaneous gauge action, not the single-link electric Casimirs.

Fix one marked vertex v. Given U,V the function g↦R(U,g_v V) is an overall factor times exp(S·g) on S³, with κ=|S|≤6β in three spatial dimensions. This holds at arbitrary actual U,V: each affected kinetic link is linear in g or g⁻¹, its coefficient has norm β, and the spatial factors are gauge invariant. This is therefore a translate of the true central vMF angular kernel, with its zero-mode normalization, depending on the endpoint fields. For f in the q isotype, write its orbit RMS f̃(V)=(∫|f(h_v V)|²dh)^(1/2). Using the simultaneous gauge commutation of R and averaging the Haar change of V,
```
(Rf)(h_v U) = ∫_V ∫_g R(U,g_v V) f((hg)_v V) dg dV.
```
The function of h under the inner integral remains in the q isotype there; its L²_h convolution norm costs r_q(κ) times the angular kernel mass, where r_q(κ)=I_(q+1)(κ)/I_1(κ). There is no dimensional factor from taking a pointwise matrix-entry bound: use the orbit L² norm, translation invariance of Haar and Minkowski before integrating V. Since r_q is increasing in κ, this gives
```
(Rf)̃(U) ≤ r_q(6β) (R Π_v f̃)(U),
||R|_(q at v)|| ≤ Λ r_q(6β).
```
The final inequality uses the physical zero-mode vertex average Π_v commuting with R and preservation of the full Haar norm by taking orbit RMS. The same proof applies to several marked vertices with no spatial link having two marked endpoints: the angular factors then form a product, and the bound is Λ ∏_v r_(q_v)(6β). An uninterrupted n-step run containing a nontrivial q has norm at most Λ^n exp(−c n/(1+β)) by the [actual Bessel ratio bound](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md). This comparison does not price an artificial sequence that destroys and recreates charge at every step.

## The raw cost is genuinely of order 1/β for fixed charges

Let e join two distinct vertices and choose one matrix coefficient f(U)=D_q(U_e)_ij of a fixed nontrivial spin representation. The vector Ω f is in the corresponding endpoint isotypes (dual at the other endpoint). Use the true adjacent raw Perron pair of R: density Ω(U)R(U,V)Ω(V)/Λ. It agrees on the temporal face energy and gauge-invariant endpoint readouts with the ordinary finite-volume Wilson vacuum after temporal gauge. Here the limit is taken from the **physical** periodic Wilson measure at fixed spatial regulator, not from an unprojected raw periodic trace.

Writing W=U_e⁻¹V_e, simultaneous left endpoint gauge makes U_e Haar independent of W and right action makes W central. Thus Schur integration of the matrix coefficient gives ||Ω f||²=1/d_q and
```
<Ω f,(R/Λ) Ω f>/||Ω f||² = E[χ_q(W)/d_q].
```
For θ the unit quaternion angle of W, the character average is the mean of cos((q−2j)θ), j=0,…,q. Since 1−cos(kθ)≤k²(1−cos θ) and those squared weights average q(q+2)/3,
```
1−E[χ_q(W)/d_q] ≤ q(q+2)/3 E[1−Re W] ≤ C q(q+2)/β.
```
The last is the true temporal plaquette bound in the compatible vacuum limit from the [actual Wilson action tail](2026-12-02-bare-neutral-star-center-fiber-adjoint-reduction.md). No raw-sector gap is assumed. Together with the one-vertex upper r_q(6β), this gives a raw normalized top deficit Θ_q(1/β) for each fixed nonzero q at the two endpoints, uniformly in the qualifying transverse volume. Its physical scale is not the invariant transfer spectrum.

## Consequence for the actual fixed electric stencil

An intermediate nontrivial site isotype is insignificant if carried through a fixed positive physical length (n~1/a and β logarithmic), but the actual time-spanning polynomial has a fixed finite number of elementary steps. The above true cost gives no such removal there. In fact the electric-jet test already shows those intermediate words cannot all be erased before the actual mixed-time matrix is identified. This sharpens what can and cannot be done with the gauge projectors, without substituting a physical charged state or identifying a decay rate of the neutral source. Neither the missing inverse moment nor a mass gap follows.

Independent internal review verified the orbit convolution, common Perron normalization and true temporal-price lower trial. [2,304 finite checks](2026-12-02-verify-raw-gauge-charge-transfer-cost.mjs) check the exact character weight. No invariant spectral threshold was inferred.

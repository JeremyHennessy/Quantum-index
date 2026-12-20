# An exact coarse Wilson retention with a vanishing hidden fraction and unbiased signed markers

Track A C/D1 · original isotropic finite periodic SU(2) law · base `70f0c43940f00332c0a66cf6ceb58553fab13b8a`.

The [four-face reconstruction obstruction](2026-12-20-wilson-four-plaquette-reconstruction.md) is avoided by a specified coarsening: keep nearly the entire projected field, but leave a fixed quota of genuinely unobserved links on each separated winding line, and record no face reading that touches a hidden link. A fixed quota gives conditional raw-loop mixing for **every** mask and outside field, without a rare-mask debit. Exact inclusion weights then preserve every original one- and two-mark signed plaquette expectation, not just positively weighted packets. This is a controlled joint comparison of **raw winding products** and the coarsened source data; it is not ambient decay of the retained ordinary field.

## 1. Native conditional law and uniform cost of the quota

Use the same M separated, parallel winding lines of length L as the [raw Haar proof](2026-12-20-wilson-raw-ribbon-holonomy-haar.md). In particular a plaquette meets at most one selected link. Independently of the field and across lines, choose exactly k links uniformly to hide on every line; keep the mask. Assume 2≤k≤L−2 and write R=L−k. Let the **fine retained information** be the mask and all original links other than the holes. Given this, the hidden links are independent original Wilson single-link laws despite possible observations on many other lines. Each is a shifted central exponential density with κ≤6β. Convolution of k such kernels with known intervening shifts gives the previous relative density bound, now uniformly in the mask:
```
δ_k = C(1+β)^(3/2) exp[−c(k−2)/(1+β)],
η_k = (1+δ_k)^M−1.
```
This applies to the product law of actual SU(2) raw winding products, and after pushforward to SO(3) or conjugacy angles. Define the **coarse retention ℛ** to contain the mask, all visible projected links and the original signed trace of every face with no hole. It is a function of the fine retention. Averaging the pointwise likelihood bound over the omitted information preserves it. In particular **no** exact trace of a face through a hole is silently added. The record can include recorded fully visible traces, not a prediction of the hidden ones. The same proof holds after fixing any coarser base observation measurable from outside the original selected lines (and independent of mask selection). This uses independent-link conditioning in the sense of [Simon–Yaffe](https://doi.org/10.1016/0370-2693(82)90815-2), plus the quantitative relative-density argument in the previous note.

If M≤L^b and β=O(log L), then k=ceil(C_(A,b)(1+β) log L)+2 suffices for η_k≤L^−A for any prescribed fixed A, while k/L→0. All mask realizations are covered. This is an upper bound for the full fine or coarse retention defined here, not an assertion that field-adaptive erasures are independent of the Gibbs law.

There is a matching order-of-magnitude obstruction to reducing k **uniformly on the fine retention**. At the flat original exterior with all visible links identity, a single line has k identical κ=6β factors. Its projected adjoint character divided by 3 has Haar mean zero and expectation (I₃(6β)/I₁(6β))^k. From the Bessel recurrence and 0<I₂/I₁≤1, for β≥2 the latter is at least (1−4/(6β))^k≥exp(−Ck/β). At fixed regulator, continuity of the conditional character expectation and strictly positive density of visible links give positive-probability open neighborhoods achieving at least half that value. Thus a uniform L^−A relative density (even this bounded-test conclusion) requires k≥c_A β log L for large L. This is a fine-record worst-conditioning lower bound; no lower rate is asserted for the coarser record or for typical weak backgrounds.

## 2. Exact signed reconstruction and the diagonal error

Let F=Σ_p F_p(U) be any fixed original plaquette-trace packet, including the unaltered signed coefficients and normalization of F_p=a_p β(1−Tr(U_p)/2). Group its terms by their unique selected-link index e (or index 0 for no selected link), giving F_0+Σ_e F_e. Write I_e=1 if e remains visible. Every retained group is measurable in ℛ. With π=R/L,
```
F̂ = F_0 + Σ_e I_e F_e/π,      E_mask[F̂|U] = F.
```
For one line ℓ, same-line sampling without replacement has E I_eI_f=R(R−1)/(L(L−1)) for e≠f, and different lines are independent. Consequently
```
E|F̂−F|² = k/[R(L−1)] Σ_ℓ E[ L Σ_(e∈ℓ) F_e² − (Σ_(e∈ℓ) F_e)² ]
          ≤ kL/[R(L−1)] Σ_e E F_e².
```
The equality is conditional on the fixed Wilson field before taking its original expectation. It keeps source signs inside the link-group sums. This is the actual debit for the random retention at the original normalization; a source with growing diagonal energy need not have vanishing error from k/L→0 alone.

For two packets F,G, estimate the product termwise by multiplying F_p G_q by the indicator that **both required groups** are visible and dividing by its joint inclusion probability. The probabilities are 1 for two always visible groups, π for a single visible-link requirement (including a common link), π² for distinct lines, and R(R−1)/(L(L−1)) for two different links in one line. The measured product Ĉ has exact expectation FG over masks at each U; means and the separated connected covariance can now be recovered without bias. The naïve product of individual estimators generally fails, including for disjoint plaquette supports on one winding line, so joint weighting matters. This is design-based inverse inclusion weighting in the sense of [Horvitz–Thompson](https://doi.org/10.1080/01621459.1952.10483446), not a new statistical identity or a claim that the Wilson field is independent of its own marks.

## 3. Actual three-way mark/readout comparison

For bounded test Φ of the entire vector H of raw winding products, either for SU(2) or projected, the coarsened likelihood inequality and exact pair weighting imply
```
|E[F G Φ(H) | ℰ] − E[FG | ℰ] h(Φ)|
  ≤ η_k h(|Φ|) Σ_(p,q) E[|F_p G_q| | ℰ].
```
Here ℰ is any observation made entirely from outside the original selected lines and h is product Haar/pushforward. Proof: replace FG by its product estimator Ĉ inside both expectations; mask integration is exact even with the H test because H is fixed given U. Insert ℛ in the expectation of Ĉ(Φ−hΦ); its defining marks and ℰ are measurable there. For the absolute budget use the triangle inequality and the same unbiased inverse inclusion calculation on each |F_pG_q|. One source follows by G=1. This proves joint relative test control with a nearly full retained field and original signed mark weights; there is no claim of relative precision compared with an arbitrarily tiny unknown normalized signal.

## 4. Decision

Across refinement this preserves the selected raw channel and the original two-marker statistics under an explicit coarse observation at the optimal order of hidden links for the fine worst-case bound. It does not bound the **mutual covariance of two functions of ℛ**: the coarse readout can still carry the coherent continuous curvature of both markers. The exact product-recovery identity is a transfer of evidence, not a decay estimate. The same warning applies to massless Maxwell and to log-soft and gapped extended finite-period comparisons; the argument does not address hidden physical low states, common thermal energy, magnetic interference or perimeter-renormalized loops. Use the construction only if an independently proved spatial estimate pays the retained covariance at its true normalization. Otherwise pivot from raw holonomy: a signed noncentral continuous-field propagation inequality beyond Ward is still needed for the inverse-5/2 moment and a separate dense common threshold.

The [exact replay](verify-wilson-fixed-quota-ribbon-retention-2026-12-20.mjs) checked 16,263 fixed-size masks, 585 signed paired fixtures, line covariance and exact counter-form arithmetic, **11,804 assertions**. No simulated Wilson sample or physical spectral result is implied.

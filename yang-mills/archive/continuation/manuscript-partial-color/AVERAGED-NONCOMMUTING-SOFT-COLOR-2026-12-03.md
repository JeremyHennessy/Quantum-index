# A high spectral average of noncommuting soft color tests is suppressed

December 3, 2026. This extends [Theorem 2's logarithmic-cost soft deletion](LOGARITHMIC-MARK-SIGNED-DELETION-2026-12-03.md) from one prescribed proper subset per star to **any fixed probability mixture of the admissible subsets at each star**. The historical source and partition remain intact. The result is a spectral tail of an averaged operator, not a probability assignment to mutually noncommuting outcomes.

At m mutually spaced Wilson vertices of the qualified cut let P_(v,S) be the true gauge-invariant low highest-weight projector for proper subset S. Choose deterministic weights w_(v,S)≥0 summing to one over S at each v. Put B_v=Σ_S w_(v,S)P_(v,S); then 0≤B_v≤I. Different v have disjoint star edge supports and commute; within a vertex the original P's need not commute. For 0<ρ≤1 let D_ρ=1_[ρm,∞)(Σ_v B_v). The claim is a bound directly on this actual projector.

## Positive Laplace transform and same-period Schatten bound

Use A=RR*/Λ, original N, h=(Tr A^N)^(1/N), and integer blank length 1≤ℓ≤N/2, p=N/ℓ≥2. For any t≥0, scalar spectral calculus and the exponential chord bound on [0,1] give
```
D_ρ ≤ e^(−tρm) exp(t Σ_v B_v)
    ≤ e^(−tρm) ∏_v [I+(e^t−1) B_v].
```
The second inequality needs only commutation of factors at different vertices. Expand the product into distinct site sets I. For a fixed I the product of its B_v is a convex combination, with the original weights, of true joint projectors P_I for deterministic subset selections. All selections admit the same constants of the logarithmic-mark theorem: their exposed faces remain disjoint under the original spacing, and the cutoff γ is chosen uniformly. There is no combinatorial factor counting choices of subsets at each site.

For p≥2, sandwich the positive inequality by A^ℓ and use monotonicity of the positive Schatten p/2 norm under operator order, followed by triangle. Since D_ρ is a projector, ||D_ρ A^ℓ||_(S_p)^2=||A^ℓ D_ρ A^ℓ||_(S_(p/2)). For each deterministic P_I use ||P_I A^ℓ||_(S_p)^2≤4 exp(−2c|I|)h^(2ℓ) from the true same-period bound; the empty I has exact normalized cost one. Thus, writing η=e^(−2c),
```
||D_ρ A^ℓ||_(S_p)^2/h^(2ℓ)
 ≤ 4 exp(−tρm) [1+η(e^t−1)]^m.
```
For 0<η<ρ<1 optimize t=log(ρ(1−η)/(η(1−ρ))) to get at most 4 exp(−m D_Bern(ρ||η)), where D_Bern(ρ||η)=ρ log(ρ/η)+(1−ρ)log((1−ρ)/(1−η)). At ρ=1 use the limit 4η^m. For any fixed ρ>0 the input c can be chosen first via the reviewed ultraviolet cutoff γ so the exponent is useful. This remains a bound on a spectral projection of a sum of quantum tests, not independence under Wilson measure.

From the original low-band norm ||P_I Π_u||≤e^(−c|I|)(1+e^(u/2)), the same expansion sandwiched by Π_u gives
```
||D_ρ Π_u||² ≤ (1+e^(u/2))² exp[−m D_Bern(ρ||η)] .
```
Both bounds preserve genuinely light physical modes. Neither estimates them inside the retained space.

Thus Q=1−D_ρ can replace the blank factors in the **original** signed trace by the same telescoping and exact allocation, leaving every protected source window and required padding untouched. Only O(log(1/a)) separated stars are needed for a polynomial trace tolerance on the qualifying fixed physical pages; this does not permit changing the physical period, assuming an ordinary positive compressed position kernel, or cutting through a source stencil. Taking the mixture uniform over all proper subsets at each vertex tests all of them through their averaged positive operator. The join of their ranges would instead require a quantitative lower bound on nonzero local eigenvalues, which we do not have. The result does not allow random source-dependent choices of weights. No inverse trace moment, mass gap or novelty claim.

Independent internal review checked positivity, the p/2 norm, the absence of a subset-count penalty and the Bernoulli exponent. [9,282 finite checks](verify-averaged-soft-color.mjs) use two genuinely noncommuting single-site rank-one projectors in a synthetic tensor model; they check the algebra, not Wilson decay.

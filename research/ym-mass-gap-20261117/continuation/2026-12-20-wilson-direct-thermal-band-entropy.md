# At nonzero magnetic coupling a finite list of Wilson bands can miss the entire thermal stress test

Track A C/D1 · December 20 UTC. This is a volume-uniform, fixed-regulator bound for the **actual interacting compact transfer** in an explicit weak-magnetic portion of parameter space. It does not use a small magnetic perturbation in operator norm on the full slice, a Hamiltonian time limit, or an interchange of thermal and thermodynamic limits. It is a precise reason not to optimize isolated finite magnetic bands as a substitute for a physical normalized stress estimate.

## 1. A local tilt bound without an extensive operator-norm expansion

Let the spatial slice be an even cubic torus of side L≥4, v=L³. Give links probability Haar. Use T(s)=M_s K M_s, M_s=e^(sV/2), V=Σ_p χ₁(U_p), and electric coupling β>0. K is the tensor product of normalized one-link Wilson convolutions. On the full ungauged space it is a positive compact contraction with simple constant eigenvector and product stationary law. Let Δ=1−sup of the one-link spectrum orthogonal to constants, positive at fixed β. This follows from the strictly positive continuous single-link kernel and compactness; all multipliers are nonnegative. On any four independent links, the corresponding product K_p has the same gap Δ off the constant.

For the one-plaquette f=χ₁(U_p), |f|≤2 and Haar mean zero. The top tilted eigenvalue for tilt t equals ||K_p^(1/2)e^(tf)K_p^(1/2)||. For a unit vector a·1+u, u⊥1, the vacuum diagonal is at most 1+3t² by the zero mean Taylor estimate for |t|≤1/16. The cross term is bounded by 6|t||a|||u|| from ||e^(tf)−1||≤3|t|. The other diagonal is at most (1−Δ+3|t|)||u||². Using 6|t||a|||u||≤(Δ/2)||u||²+(18t²/Δ)|a|² gives
    log Λ_p(t) ≤ 21t²/Δ,     |t|≤Δ/16.
This argument does not expand a volume-sized operator and does not require comparison to an interacting spectral gap.

A plaquette has at most 12 other plaquettes sharing a link. Color with c=13 colors, allowing empty classes. On the full *electric* periodic time loop of period m, use Hölder in these 13 classes on the entire product of time-summed tilts. Within a class the plaquette paths are independent because their link sets are disjoint under the electric product measure. A class therefore contributes a product of one-plaquette partition ratios at tilt cs, to the power 1/c. Divide logarithms by m and then m→∞ at each fixed lattice. The bare electric full-space trace has logarithmic rate zero, and the trace radii of the tilted class blocks are Λ_p(cs). The full-space operator commutes with site gauge transformations; its unique strictly positive top eigenvector must be gauge invariant. Hence the physical top Λ(s) is the same, and
    log Λ(s) ≤ 63c v s²/Δ,     |cs|≤Δ/16.
Only the pressure *upper bound* used the ungauged product; the lower bound below is wholly physical.

## 2. Physical Gauss trace and extensive normalized heat capacity

On the exact physical space use Z_N(s)=Tr_phys[T(s)/Λ(s)]^N. The unnormalized trace at s is the electric path integral with the genuine site-gauge projector and e^(s Σ_t V_t). The projector is a group average of kernel pullbacks, and the base path integral is nonnegative. Its signed linear expectation vanishes: on an even torus a fixed periodic link-center transformation reverses every plaquette while commuting with K and gauge transformations. Jensen gives Tr_phys T(s)^N ≥ Tr_phys K^N exactly.

Choose the v/4 xy plaquettes with both lower xy coordinates even in every z slice. Their edges are disjoint. All products of subsets of their fundamental characters are distinct orthonormal **physical** K eigenvectors; the product for j occupied plaquettes has eigenvalue x^(4j), x=I₂(β)/I₁(β). Consequently
    Z_N(s) ≥ exp(v a_N),
    a_N = ¼ log(1+x^(4N)) − (63 c/Δ) N s²,    |cs|≤Δ/16.
In particular a_N>0 on an explicit nonempty interval of **nonzero** magnetic couplings at each fixed β,N. The bound uses the original interacting transfer and genuine vacuum normalization, not a partition multiplied by hand. The roles of the spectral radius and physical trace are not interchanged.

## 3. Consequence for the full native positive band estimator

Keep the original homogeneous scalar derivative D=(−β∂β−s∂s)T and the exact [five-duration mark](2026-12-19-wilson-fixed-period-block-band.md) with N≥7n. Pointwise positivity of the Wilson kernel gives |D(u,w)|≤C(β,|s|) v T(u,w), since the derivative inserts only bounded local action terms (including the bounded normalized link-kernel scalar). The gauge average preserves the envelope. Thus ||D||≤C(β,|s|) v Λ by applying the kernel envelope to absolute values. No estimate is made on a low-energy commutator or on arbitrary relative rare scores.

Let P_sel be any chosen subset of physical eigenvectors of rank d(v) whose vacuum-relative energies are bounded by E in units with native step h. In the first line of the exact detector spectrum, 8 r²|M_ab|²/(1+r)²=2|D_ab|²/(λ_a²v) with λ_a>λ_b. The nonnegative duration factor [K_(2n)(r)−K_n(r)]/(1−r)² is bounded by 7n² on 0<r<1 using its original-period upper envelope and 1−r^n≤n(1−r). If at least one endpoint is selected then λ_a≥Λ exp(−hE), whether the selected endpoint is a or b. The weight w_a≤Z_N(s)^(-1). Summing the entire other row/column using ||D||² bounds that part of the full detector by
    C(β,|s|) n² e^(2hE) v d(v) exp(−v a_N).
An external fixed multiplicative physical calibration contributes its square and h² for the scaled estimator. There is **no energy restriction on the unselected endpoint**. In particular every polynomial-size collection of bounded-energy bands, even containing the exact vacuum, contributes zero in the fixed-period thermodynamic limit wherever a_N>0. This applies conditionally to a uniform-in-volume isolated first-band description if such a description is established; the estimate does not assert that its analytic branch survives uniformly in volume.

## 4. Scope and pivot

The previous [sampled true crossing](2026-12-18-wilson-crossing-sampled-kms.md) required taking magnetic coupling to zero first at fixed box. This pressure argument has a nonzero interval independent of volume and controls any selected polynomial-size band of the specified energies. It is not an upper bound on the complementary sector: the number of populated states can compensate its per-state normalization. Cooling before volume, increasing N, or approaching isotropic running coupling are not covered by this conclusion. In particular the condition a_N>0 rapidly shrinks as N increases at fixed β. A gapped extensive product still has large global normalized heat trace at fixed period, consistent with the previous control. Maxwell and the compact Wilson retained exterior are not eliminated. The full normalized physical inverse moment remains open.

The [exact replay](verify-wilson-direct-thermal-band-entropy-2026-12-20.mjs) checks 120,046 disjoint plaquette, positive loop-trace, and Young-form identities. The volume-uniform interacting inequality follows from analytic local spectral and Hölder estimates, not the small matrix replay. Next prioritize a local/source-weighted estimate in the *complementary* populated sector or ordered cooling justified at fixed physical resolution. Do not infer its stress from a small selected-band contribution.

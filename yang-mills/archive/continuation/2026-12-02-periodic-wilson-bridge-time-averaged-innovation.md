# A time-smeared Wilson innovation bound on the actual finite periodic lattice

December 2, 2026 UTC. This extends the [thermal-scale physical-transfer innovation](2026-12-02-thermal-scale-wilson-transfer-innovation.md) to a genuine periodic law without replacing it by a vacuum or applying a fictitious periodic semigroup. The price is time smearing and conditioning on a complete slice cut outside the source and target window. The resulting conditional mean is not shown to be local or small. The result is for paid slice norms, not the full normalized stress trace.

## Cut the real periodic path, not its transfer degrees

Let T be the actual positive Wilson spatial-slice transfer with half spatial action weights. Let N denote the number of time steps around the finite periodic lattice, and put W=U_0=U_N, the complete slice link configuration at one fixed cut. Conditional on W the interior fields U_1,…,U_(N−1) form the time-inhomogeneous Markov bridge of T with equal endpoints W. Writing the conditional path density as the product of the T kernels divided by T^N(W,W) verifies this exactly, without a stationary or ground-state assumption.

For an adjacent interior pair U=U_k, V=U_(k−1), both freely integrated, the true pair conditional on W has the form A(U;W) T(U,V) B(V;W). The two factors are separate gauge-invariant transfer messages in their free slice coordinates for any fixed W. This follows from integrating the actual temporal links in T, which is gauge invariant separately in its two arguments. In this pair calculation absorb the relative temporal gauge into V. Then one can use the raw product kernel ∏_l exp(β U_l·V_l). The marginal of each slice is unchanged because the corresponding unary message is invariant and Haar is unchanged; for a gauge-invariant F(U,W) the conditional moments given V,W are also unchanged, since the other unary and F are invariant under a change of U's slice gauge. Thus the actual conditional variances needed below can be computed in the raw two-slice representation. This is a local adjacent-pair representation; no global periodic gauge fixing or dropping a closing holonomy is used.

Fix a link e in the U slice, write H=(W,U without e), and let E_(k,e,W) be conditional expectation on H in the true finite periodic law. The representation just described exposes U_e,V_e with arbitrary unary priors and the interaction exp(β U_e·V_e), with no dependence of the rest of V on U_e given V_e,H. This applies to a single interior pair; it need not apply to adjacent slices on the uncut periodic law without W.

## Use the thermal-scale comparison on each successive pair

For a gauge-invariant f(U,W) in L⁴ of the true finite-period distribution, choose the product caps of the [stationary comparison](2026-12-02-thermal-scale-wilson-transfer-innovation.md), centered at an actual spatial staple of e in U and sized √(2K/β) and 2√(2K/β) in the x=U_e and y=V_e variables. Conditional on H these are still two separate unary restrictions, so the conditional variance factor costs at most C exp(C K) by the same cross-ratio argument. The complement is contained in an event of large price on either the actual spatial face or the actual temporal face 1−x·y. Estimate its probability **after averaging W** by the [matched periodic scaled price tail](2026-12-02-periodic-neutral-layer-anisotropy-averaged-bound.md) and the related [fixed-tile bound](2026-12-02-bare-neutral-star-center-fiber-adjoint-reduction.md). Work on compatible rectangular periods and with log(2+β)/N bounded, as on the indicated simple physical meshes. There is no assertion of small cap failure under an arbitrary fixed W.

Two-copy conditional variance and Cauchy on the cap complement give the same additive C exp(−cK)||f||₄² error as before. Conditional total variance first absorbs the good term and then removes the extra H coordinates while keeping W. The result at each allowed pair is

    ||(I−E_(k,e,W)) f(U_k,W)||₂²
       ≤ C exp(C K) E Var(f(U_k,W)|U_(k−1),W)
             + C exp(−cK) ||f(U_k,W)||₄².

All norms and expectations are in the actual unaveraged isotropic periodic law. The conditioning W affects the means but does not affect the bounded unconditional probability used in the error.

## The one-step costs telescope for a future target

Take a real gauge-invariant G of later bridge slices, wholly later than a window of M marked launch slices, with G allowed also to depend on W. Let (f_k(U_k,W)=E[G|U_k,W]). By the bridge Markov property (f_{k-1}=E[f_k|U_{k-1},W]) on all the pairs in the window, and therefore

    E Var(f_k|U_(k−1),W) = ||f_k||₂²−||f_(k−1)||₂².

This telescopes to at most ||G||₂² when summed over the contiguous window (and bounds any subset by nonnegativity). Jensen gives ||f_k||₄≤||G||₄. No claim is made that two-time conditional kernels at different lags multiply to the periodic kernel.

For actual paid invariant slice sources F_k(U_k,W), choose any one spatial link e_k per slice (fixed in the geometry). Let (J_k=(I−E_{(k,e_k,W)})F_k). Its pairing with G is the pairing with f_k by the definition of f_k, and by conditional orthogonality equals the pairing with (I−E)f_k. For deterministic signed weights w_k, Cauchy in k gives

    |Σ_k w_k E[J_k G]|
       ≤ (Σ_k w_k² ||J_k||₂²)^(1/2)
         [C exp(C K)||G||₂² + C M exp(−cK)||G||₄²]^(1/2).

Each J_k has conditional mean zero, so this is a connected pairing as well. The inequality estimates a genuine component of the signed source after conditioning, not a bound on its other part.

If |w_k|≤C/M and the indicated source L² and target L⁴ norms are uniform, take K proportional to log(M+1) to obtain a bound C(M+1)^(-γ) for some γ>0. On a fixed positive-length physical time interval M is of order a^(-1), so the ordinary physical smearing weights are of this form. This works at each actual qualifying finite period before taking any mesh or volume limit. An example is (F_k=eta h_{p_k}) for a true spatial face and G a single later (eta h_q) or bounded absolute-weight sum of these; the matched periodic price moments pay their norms. It does not require a sign assumption for the weights or independent slice conditionals. There is no point-lag conclusion from this averaged inequality.

## Effect on the proof obligations

This gives a genuinely finite-period suppression for a slice-link **innovation conditioned on a complete distant slice**, and does not use arbitrary-volume approximation by the stationary Wilson vacuum. A proof that needs to retain only its conditional mean can now remove that part of a paid time-smeared two-point pairing. The mean still depends on the bulk environment through W and all other slice links. Neither its covariance nor the actual diagrammatic complete normalized trace and finite-period low transition-difference weight is paid. In particular the pinned dimension-four source is not shown to have the uniform single-slice L² and target L⁴ norms used here, and one cannot discard the extra W dependence when applying this bound. A gapless comparison may also have such an innovation bound. No strong interaction decay, full D1 moment or mass-gap claim.

Independent internal review and the [finite reversible bridge fixture](2026-12-02-verify-periodic-bridge-innovation-budget.mjs) checked the actual conditional bookkeeping and telescoping identity, not the physically normalized Wilson limit.

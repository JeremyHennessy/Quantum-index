# The original dense temporal Wilson mark splits into diagonal, profile, and exterior terms

2026-12-02 UTC. A direct split of the **original signed form** extends the [doubly centered temporal estimate](2026-12-02-actual-dense-two-sided-neutral-tube-source.md). It identifies the precise concentrated remainder instead of assuming additive one-endpoint terms are harmless. These are actual stationary transfer matrix-element bounds, not finite-period energy-difference or complete normalized trace bounds.

Condition on H in the same [successful actual Wilson tube packing](2026-12-02-actual-distant-endpoint-innovation.md), including frozen inactive fields, failed tubes and distant endpoints. Each successful pair has the true two-endpoint marginals, with centered conditional operator Q_i of norm ≤ρ<1. Put F_i=β(1−X_i·Y_i), μ_i=E[F_i|H]. In each pair the form with insertion F_i−μ_i gives an operator B_i from its X-space to Y-space. Decompose the two L² spaces into constants and centered functions. Its constant-to-constant entry is zero, and the two off-diagonal blocks are exactly the profile vector and covector

    v_i(Y_i)=E[F_i|H,Y_i]−μ_i,
    u_i(X_i)=E[F_i|H,X_i]−μ_i.

The centered-to-centered block has norm at most 2||F_i||∞ by joint-law Cauchy–Schwarz. One need not solve the additive normal equations for this decomposition. It acts directly on the original source form, while the prior two-sided path residual is a different, explicit random variable.

For H-measurable weights w_i the total successful-source operator is the ordinary product propagation (Σ_i w_i μ_i)(⊗_j Q_j) and the centered source Σ_i w_i B_i⊗(⊗_(j≠i) Q_j). Failed tubes are an extra retained term and never treated as zero in the original mark.

## Three exact support operations

Use the same orthogonal support decomposition by S of centered coordinates at the two endpoints.

* The centered-to-centered block keeps S and kills empty S. At size s it costs at most C sρ^(s−1) β ||w||∞. The true physical bound after integrating H is C aβ||w||∞√(E_1 E_2) for two bounded stationary bands by the existing two endpoint conditional variance inequalities. This improves the β² coefficient of the explicit uncapped residual **for this different projected form**, with no tube count.
* The constant-to-centered block sends S to S∪{i}, with the weighted profile w_i v_i and product Q on the other coordinates. At output size s+1, at most s+1 different terms arrive at the same S'. Cauchy–Schwarz there, followed by summing over S' and reindexing by S and i∉S, gives norm at most √(s+1)ρ^s (Σ |w_i|²||v_i||²)^(1/2). Different s land in orthogonal output levels. The operator annihilates the output constant, so the original stationary form pays one true conditional innovation, on the output leg. The reverse block similarly uses u_i and pays the input leg.
* On **conditional** constant input, the creation operator gives orthogonal singleton outputs, and its norm there is exactly (Σ |w_i|²||v_i||²)^(1/2). Thus tensorization alone cannot replace this profile budget by a max over sites. This is a lower bound for the conditional operator, not a lower on a selected physical two-point source. The true stationary vacuum wavefunction becomes the constant under the actual ground transform, but a general conditional constant component of a state need not be that vacuum.

The variance profile budget has a sharper actual local price. In the proof of the true uncapped central-pair estimate, each successful pair has a uniformly bounded relative density comparison to a fixed-endpoint proxy. On the proxy's π/4 product caps the strong Hessian gives Poincaré C/β. The squared gradient of the actual F_i on that proxy is at most 2β², so its cap variance is ≤Cβ. Outside costs O(β² logβ e^(−cβ)) about the cap mean, by the actual uniform cap failure bound before comparison. The minimum-over-constants variance transfers using the relative density upper. Thus ||u_i||₂,||v_i||₂≤C√β uniformly on each successful H. For the input/output physical low legs this yields

    creation    ≤ C ||w||₂ √(aβ E_output) ||input||,
    annihilation ≤ C ||w||₂ √(aβ E_input) ||output||,

with a uniformly paid conditional norm of w, or an explicitly weighted variance calculation instead of the supremum. These estimates can pay ordinary normalized ℓ² probe weights. They do **not** pay a general physical grade-four source weight on a full cross-section, and no extra sum over a time window is claimed.

The missing broad signal is now localized, for these actual temporal marks, to the two explicit collective profile operators, the exterior conditional mean, and failed tubes. The original stationary finite-regulator matrix-element relation keeps all terms. There is no interchange of the vacuum and prescribed thermal limits, no identification with the entire native scalar, and no upper on fixed-distance neutral correlations. A separated Gaussian latent component and hidden soft states remain compatible with these estimates.

[Fixture](2026-12-02-verify-dense-temporal-mark-support-splitting.mjs) checks 160 conditional form examples, all support levels and exact constant-input sharpness. Internal independent checks verified both the support blocks and the actual capped-to-uncapped variance transfer.

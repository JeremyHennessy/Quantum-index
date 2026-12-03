# True Wilson temporal interaction innovations cost energy at both endpoints, with no tube count

2026-12-02 UTC, obligations C/D1. This is a physical-transfer estimate on a definite part of an actual source, for arbitrary broad gauge-invariant states in the genuine stationary low band. It does not restrict their spin labels. No estimate of the complete normalized stress trace, finite-temperature energy differences, or long-distance mass is proved.

## Uncapped additive decomposition on a genuine successful tube

Use the [verified distant-endpoint packed Wilson geometry](2026-12-02-actual-distant-endpoint-innovation.md). Freeze the actual inactive spacetime links, normal transports, and two **distant** complete endpoint slices; reveal unsuccessful tubes using the same exterior-measurable certificate. Write H for these data. A nonempty successful packing has no complete observed slice near the central consecutive pair U0,U1. The active central pairs (X_i,Y_i) are conditionally independent across tubes. In the frozen transport frame each successful actual pair density is proportional to

    l_i(x) r_i(y) exp(β x·y)

with strictly positive left and right factors, including the true exterior-integrated tube messages. The earlier uncapped comparison gives conditional maximal L² correlation ρ<1 uniformly at large β. No approximation by independent endpoint variables is being made within a pair.

For one such pair let Q_X,Q_Y be true conditional expectations onto X and Y at fixed H. Every bounded actual two-endpoint insertion F has an exact decomposition

    F = μ + f(X) + g(Y) + J(X,Y),
    μ=E_H F,   E_H f=E_H g=0,
    E_H[J|X]=E_H[J|Y]=0.

Indeed put F_X=Q_X F−μ and F_Y=Q_Y F−μ, solve f=(1−Q_X Q_Y)^(-1)(F_X−Q_X F_Y) on centered X-functions, and g=F_Y−Q_Y f. There is an uncapped bounded solution with ||J||∞≤C(1+β)||F||∞. To see this, the **full** pair cross odds are bounded in either direction by exp(4β), because the log odds equals β(x−x')·(y−y'). Integration on the opposite corner shows each conditional row density is ≤exp(4β) relative to its actual opposite marginal. For D=Q_X Q_Y on centered X-functions this gives ||D||_(L²→L∞)≤exp(4β), while ||D^k||_(L²→L²)≤ρ^(2k). Since D is Markov, on centered bounded inputs

    ||D^k||_(L∞→L∞) ≤ min(1, exp(4β)ρ^(2(k−1))),  k≥1.

Its Neumann sum has norm O(1+β) by splitting at a fixed large multiple of β. This is the genuine pair and conditional marginals throughout; neither a small-field cap nor an assumed conditional L∞ mixing rate was substituted. The explicit series yields a measurable conditional insertion. If just a central core of chord radius R/√β at each endpoint is desired, the same equations on the conditioned product core have O_R(1) inverse by conditional minorization exp(−4R²); setting J to zero off that core preserves both zero conditional means, but leaves the off-core source untouched. The full construction above has no such off-core loss on successful tubes.

For the actual thermal-scale temporal plaquette F_i=β(1−X_i·Y_i), this pays ||J_i||∞≤Cβ², β≥1. It is a genuinely nonzero pair part: the mixed rectangle difference of the true F_i is −β(x−x')·(y−y'), which is not identically zero on its positive compact conditional support. Neither additive subtraction nor conditional centering at just one time could produce that same mixed difference from a one-endpoint function. This is a genuine bare local insertion, not an assertion that it equals the native physical scalar.

## Dense sums: conditional tensor supports avoid the counting loss

Let G=Σ_i w_i(H) J_i across any finite packing of successful tubes; failed terms have not been evaluated and are assigned zero **only in G**. The weights are H-measurable with uniformly bounded max norm. At fixed H all inactive and failed slots are known, so endpoint wavefunctions are functions of the two active product slices. For tube i let Q_i be its ordinary endpoint conditional operator between true endpoint marginal L² spaces and A_i its inserted conditional operator carrying J_i. The conditional bilinear operator for G is

    Σ_i w_i A_i ⊗ (⊗_(j≠i) Q_j).

Decompose each product L² orthogonally by the exact subset S of coordinates in the centered subspace. Each Q_j maps constants to constants and centered to centered, and pays ρ on a centered coordinate. Each A_i annihilates constants on **both** sides by the two true conditional zeros, and ||A_i||≤||J_i||∞ by joint-law Cauchy–Schwarz. Thus the operator preserves each S, kills the empty block and on S≠∅ its norm is bounded by

    |S| ρ^(|S|−1) sup_i (|w_i| ||J_i||∞).

Take the supremum over S, not a sum over the number of tubes. This is the tensor-support refinement of the usual maximal-correlation tensorization (see [Anantharam et al.](https://arxiv.org/abs/1304.6133) for the ordinary comparison). It does not assume that the full field or the unfrozen environment has independent components. For random H and active sets the bound is applied in each conditional fiber. Consequently, with any actual stationary endpoint functions U,V at U0,U1,

    |E[conj(U) G V | H]|
        ≤ C_ρ β² ||w||∞ √Var(U|H) √Var(V|H).

Here Var denotes the squared distance to the constant, also for complex wavefunctions. Neither ||G||∞ nor an ℓ¹ bound on the coefficients is needed.

## True physical operator estimate

For the [original Wilson ground transform](https://bib-pubdb1.desy.de/record/396349), let K=T/Λ and Ω be its positive vacuum vector. Embed each physical vector φ as U=(φ/Ω)(U0) and ψ as V=(ψ/Ω)(U1). Both are isometric embeddings in the true stationary law. The already verified distant-endpoint innovation form estimates E Var(U|H) by C⟨φ,(1−K)φ⟩; the reverse direction follows from the same conditional maximal correlation and the predictor at the opposite endpoint. Integrating the preceding bilinear bound gives the actual insertion B_G with

    |⟨φ,B_G ψ⟩| ≤ C β² ||w||∞ √⟨φ,(1−K)φ⟩ √⟨ψ,(1−K)ψ⟩.

This also defines a bounded energy-weighted form on the whole vacuum complement, with vacuum legs annihilated exactly. For states in physical bands bounded by E1,E2 and lattice time a, the right side is C a β² ||w||∞ √(E1 E2). On the logarithmic Wilson clock this tends to zero for fixed bands with no count of tubes, even when supporting many true temporal marks across a full physical cross-section. This is a stationary **two-absolute-energy** estimate, not a finite-period quantum energy-difference bound or a claim that every near-degenerate thermal matrix element is small.

The actual F_i is decomposed, not silently replaced. Its two one-endpoint profiles, exterior mean and all failed-tube contributions stay in the complementary source; a trace with multi-tube terms or an accumulation over a physical time window is also not paid by the displayed estimate. Those retained terms can carry the collective broad neutral signal. The spatial support of H includes inactive exterior data and the distant endpoints; the formula does not grant a new local continuum observable. In particular neither a raw local thermal mark nor this insertion is identified with the full physically normalized native stress trace. A massless Gaussian channel can have the same conditional separation of interactions, so none of the Maxwell, soft-spectral or hidden-state controls is evaded. This does not close the missing inverse moment.

[Fixture](2026-12-02-verify-dense-two-sided-neutral-tube-source.mjs) checks 384 positive uncapped conditional normal-equation examples and 1,058 tensor support bounds. Internal independent review checked the compact kernel odds, L∞ inverse, both genuine transfer forms, and conditional tensorization. No external or priority claim.

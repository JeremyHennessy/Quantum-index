# Exact native posterior using only strictly positive local factors

2026-12-02 UTC. This eliminates the hard zero tag factors from the actual positive Wilson history representation. It is a change of latent variables, not a change of the native block law or an activation-smallness estimate.

At a site x of any native output lattice, let π_x be an independent uniform permutation of the whole fixed finite FrameTag set. Use permutation spaces as product reference measures. Given the fine field U, if the minimizing frame branch is admitted, take the first tag in the whole permutation; otherwise take the first eligible tag in it. The [actual native branch and mass](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L137-L185) specify exactly this uniformity, and Branches.axial_exists ensures a nonempty subset. The chosen minimum frame is independent of the tag in its branch, but the auxiliary uniform choice is still legal. Given U the induced tag choices are independent across sites **before** conditioning on the output. The map from permutation to tag is deterministic and local to the native patch.

Now integrate each bond tag directly in its likelihood and penalty product, conditional on U and the induced site tags. By the [actual block formula](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L34-L78), the resulting factor for that output bond is
$$
 L_e(U,\pi_x,\pi_y;V_e)=
 \begin{cases}
 \rho_\lambda(V_e Q_e^{-1}), & \text{best},\\
 \sum_z w_z\rho_\lambda(V_e Y_e(z)^{-1}), & \text{fallback}.
 \end{cases}
$$
Use the same native two-frame connector, original cutoff and normalizing constant for the central noise density rho. This is strictly positive everywhere, including where some original bond tag masses vanished. Each factor only sees that bond's two endpoint permutations, its original fine patch and connector footprint, and the output link. Site mass factors no longer appear; the uniform permutation reference is constant. Integrating all permutations and taking the weighted product of these bond factors gives exactly the original transition density. Repeating for all layers preserves the normalized positive history and its posterior at a fixed stopped field, as well as every actual gauge-invariant source correlation; no stopping/volume/mesh limit is exchanged. The root-preserving gauge computations already proved for each native frame remain valid, since eligibility and the cutoff tests are gauge invariant, and the permutations do not change under site gauge.

For the [positive replica activation representation](2026-12-02-positive-posterior-activation-and-raw-gauge-obstruction.md), each local transition paired factor now admits a strictly positive inactive term, without hard tag activation. Explicitly L_e lies between exp(−2λ)/Z(λ) and 1/Z(λ) for the usual SU(2) price. Thus the local paired min/max ratio is at least exp(−4λ). This can be extremely small and is no useful upper on active-path probabilities on its own; boundedness is within each native level, not a uniform contraction across ultraviolet scales. What was eliminated is the logical obstruction from factors with exactly zero weight, not the discontinuous dependence of the chosen frame on the fine field.

## Exact auxiliary coupling of two native axial tag draws

For prescribed fine inputs with two fallback eligibility sets E,E' at a site, use the same uniform full permutation. The first element of E union E' is uniform in that union, and the choices agree exactly when it lies in E intersect E'. Therefore
$$
 \Pr(t\ne t')=\frac{|E\triangle E'|}{|E\cup E'|}.
$$
This is not asserted to be a maximal coupling. If a separately verified eligible-fraction certificate provides |E| or |E'|≥γ|T|, it bounds the mismatch by the average symmetric difference divided by γ, compatible with the [actual marked shell/conditional influence calculation](2026-12-02-protected-witness-axial-clipping-bound.md). This equality is under the independent **reference permutation** for fixed inputs. After conditioning on a shared stopped output in the genuine posterior, the transition factors weight the permutations. It would be incorrect to insert the reference mismatch probability directly into the positive posterior path argument without paying that weight. Changes of frame mode and physical source effects are separate.

Together with the [exact one-interface alignment](2026-12-02-positive-activation-one-interface-charts.md), this leaves positive transition-factor oscillation and genuine center-root loops as quantitative objects, rather than raw gauge noise or mandatory zeros of hard tags. The actual weighted graph connectivity estimate remains missing, as do the stopped part if using conditional bounds, the inverse trace moment and any full mass gap. Maxwell/neutral and hidden low-energy channels remain admissible falsification controls.

Independent internal verification and exact permutation checks covered 119 eligibility subsets, 5,213 paired sets and 45 conditional mixture identities. No approximation, literature-priority claim or formal certification.

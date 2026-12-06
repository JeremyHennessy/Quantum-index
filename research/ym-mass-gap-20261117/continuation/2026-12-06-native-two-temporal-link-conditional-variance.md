# An irreducible thermal residual of the actual native source on at most two temporal links

December 6, 2026 UTC · Track A C/D1 · base 33861f053e3af50516f299bf1d4e153228862e77.

The [existing compact adjacent-action estimate](2026-12-06-wilson-compact-adjacent-action.md) concerns bare coupling derivatives. For the **actual selected native scalar** Ψ, [the electric-jet test](2026-12-02-native-electric-jet-needs-temporal-transfer.md) already excludes an algebraic rewriting in terms of spatial-slice probes. Here we prove a uniform L² obstruction under the **original compact Wilson law**, even for arbitrary nonlinear predictors retaining every link except one or two marked temporal links. This extends the [earlier spatial hinge proxy](2026-12-03-actual-wilson-exterior-hinge-residual-lower.md) to the actual scalar, and keeps the following distinction: the irreducible local variance is entirely contact with respect to these omissions. It is **not** a connected infrared lower bound.

## A sparse direction forced by the electric symbol

Enclose the fixed nonwrapping support in a finite filled rectangular block. In each spatial slice take a tree, and link consecutive slice trees by the temporal edge of a single reference column. These edges form a spanning tree of the block and can be extended to the torus graph. Write all tree-normalized links in the common root frame; keep every raw tree coordinate fixed in what follows. A fixed rectangle lets each link off the tree in the block be expressed as a word in finitely many transported plaquettes by filling its tree loop. The conjugations may depend on the field; its distance from I still obeys the sum of the plaquette distances by unitary invariance.

Take a commuting constant electric curvature in one color. There is a test with spatial links I and temporal link logs proportional to an affine function of the spatial coordinates, zero at the reference column. In the Abelian line this is an exact local gauge transform of the radial constant-electric test: the two linear potentials differ by a gradient and have the same curl, and the contractible block does not impose periodic winding. The [native symbol identity](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) makes the quadratic jet Q of Ψ nonzero on this purely temporal vector; the first jet is zero by simultaneous SU(2) conjugation. On the time links off the tree, restrict coordinates to this one common color line. A nonzero real quadratic form on these coordinates has a diagonal coefficient or a mixed coefficient; testing e_i and e_i+e_j detects a nonzero value. Fix the resulting h, supported on a set B of at most two temporal links. These choices are stencil-dependent and fixed, not chosen from the sampled field. Write L_h for the simultaneous left-invariant directional field on the selected **tree-normalized** links. Then L_h²Ψ(I) = 2Q(h) ≠ 0.

## An exact score pays the conditional residual

On the actual original compatible periodic pages take fixed coupling β on all planes and log(2+β)/N bounded, where N is the temporal count. Let S=βΣ_p(1−Re U_p) be the original action and D=β^(−1/2)L_h. At fixed all raw links outside B, passing to the normalized B coordinates is a fixed left-right translation on each varied link, hence product Haar is preserved. Integration by parts against its actual compact Wilson density gives
\[
W=(DS)^2-D^2S,\qquad
\mathbb E[W\mid\mathcal G_B]=0,\qquad
\mathbb E[W F]=\mathbb E[D^2 F],
\]
where \(\mathcal G_B\) retains **all** raw links outside B and F is smooth in the B coordinates. The local W uses the tree paths and all plaquettes incident to B, including any outside the source stencil. Averaging W over all common rotations of h makes it gauge invariant. Every formula involving W then averages the corresponding directional formula. The value 2Q(h) is invariant under these rotations, with order and signs unchanged.

One derivative of a plaquette trace is bounded by a direction-dependent constant times \(\sqrt{1-\Re U_p}\): each raw tangent insertion gives the real part of a pure imaginary quaternion times a unit holonomy, after conjugating the tangent and cyclically moving factors. The imaginary part has norm at most \(\sqrt{2(1-\Re U_p)}\). Every second derivative is uniformly bounded before the β factors; plaquettes have at most four link slots. Thus
\[
|DS|\le C\sum_{p\sim B}\sqrt{\beta(1-\Re U_p)},\qquad |D^2S|\le C.
\]
The [original-period joint chessboard moment](2026-12-02-actual-spacetime-slab-rare-field-operator-bound.md) bounds the needed second moments of the fixed incident scaled prices, uniformly in compatible volume and sufficiently large β. Consequently \(\|W\|_2\le C\). The same moment on the fixed block and tree filling gives \(\mathbb E\,d(U_e^{tree},I)\le C\beta^{-1/2}\) for every link of the stencil. The smooth derivative L_h²Ψ is Lipschitz on this compact product, uniformly over the rotated directions. Therefore for \(Y=\beta(\Psi-\Psi(I))\),
\[
\mathbb E[WY]=2Q(h)+O(\beta^{-1/2}).
\]
No approximately Gaussian conditional law, derivative of the ambient marginal, or conjecture about the terminal scalar is used. Orthogonality to all \(\mathcal G_B\)-measurable predictors and Cauchy–Schwarz yield a uniform lower bound
\[
\inf_{G\in L^2(\mathcal G_B)}\mathbb E|Y-G|^2
 =\mathbb E\,\mathrm{Var}(Y\mid\mathcal G_B)\ \ge c_\Psi>0
\]
on that tail. The infimum includes any history of raw spatial-slice links and knowledge of all other temporal links. This is an annealed bound; it does not give such a lower bound at every conditioned exterior.

## Dense separated patches, but exactly no infrared conclusion

Use translates with disjoint fixed enlarged halos, including the incident plaquettes and local trees. With B_all the union of the varied links, every W_i is orthogonal to functions of the complement of B_all, different W_i are mutually orthogonal, and \(\mathbb E W_iY_j=0\) for i≠j. Indeed for each such cross product the second factor is measurable with respect to the full complement of B_i. The same uniform diagonal pairing then gives, for any deterministic real weights \(w_i\),
\[
\mathbb E\,\mathrm{Var}\!\left(\sum_iw_iY_i\,\middle|\,\mathcal G_{B_{\rm all}}\right)\ge c_\Psi\sum_iw_i^2.
\]
There is no accumulation of local asymptotic errors. The number of separated translates can grow with the page. Neither this nor the one-patch result supplies a lower bound on the unknown running physical multiplier. With the actual normalization included, the bound multiplies by \((a^{-4}b/\beta)^2\) before the external smearing weights; subtracting constants does not change it.

There is an exact further limitation. The omitted groups are conditionally independent under the Wilson density given their joint complement, since no original plaquette touches two groups and reference Haar is product. A source in another group cannot see the omitted links of this group. Thus replacing each Y_i by its conditional mean preserves every mixed product expectation of separated distinct patches (one insertion in each), and in particular every separated connected two-point pairing. The positive residual proven here is invisible in these pairings; all of the separated covariance sits in the retained means. This is consistent with Maxwell, coherent curvature, rare absolute-to-relative amplification and hidden low-energy states. It falsifies a strong spatial-predictor approximation in local mean square, **not** a possible weaker separated contact quotient. It gives no new estimate on the cross-patch means, no bounds on physical Bohr tails, and no reduction of the missing inverse moment. Pivot from local mean-square comparisons to an interacting bound on the actual retained means, or to a justified vacuum-first comparison for the physically normalized separated source.

Separate internal referee checked the sparse jet, Haar-preserving conditional score, moment control and cross-orthogonality. [Fixture](verify-native-two-temporal-link-conditional-variance.mjs) verifies 3,077 finite matrix, quaternion and conditional-orthogonality controls; these are diagnostics, not simulated Wilson evidence.

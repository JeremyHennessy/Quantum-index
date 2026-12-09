# Exact Wilson blocking has refinement-uniform conditional dependence cones

December 9 UTC · Track A B/C/D1. The [last independent noise](2026-12-09-wilson-block-penalty-noise-injective.md) cannot remove the preceding connected neutral correlation. Here the complete actual *fresh blocking randomness*, including the site frame tags shared across bonds, is localized exactly. Two coarse local tests farther apart than their two physical influence cones have zero conditional covariance given the full terminal field, uniformly over terminal depth under the **pinned schedule's own growth constraints**. At one step, two edge-disjoint tests can share covariance from tags only at overlapping vertices on the actual non-minimizing branch. Neither statement controls the unconditional exterior-mean covariance; that now remains explicitly in the exact formula.

## 1. Pointwise locality of the real nonlinear kernel

Use [StepData.frames, connector, prediction, likelihood and noise](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L29-L79) and [Patch.usesMin, frame, eligible, usesBest and predict](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L86-L184). At step \(j+1\to j\), let \(L_j\) be the odd block ratio and \(J_{j+1}\) the scheduled patch parameter, so the fine patch box radius is \(R_j=(J_{j+1}+3)L_j\). For each coarse vertex x its frame probabilities and frame maps depend on terminal-nearer input links entirely inside the radius-\(R_j\) box around its embedded fine site. The proof is pointwise, not a good-field approximation:

- Every [axis-ordered route](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Lattice/Box.lean#L36-L44) between vertices in that box stays inside by coordinate monotonicity. All axial routes, the regularity test usesMin and the full minimization score use only such internal links. The exact eligible fallback is computed from internal links and faces.
- In the min branch, the minimizing frame is unique by the selected [branch control](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L181-L185). This step matters: equality of local cost functions alone, without uniqueness or a local selector, would not justify locality of an arbitrary chosen minimizer. In the fallback the explicit allowed axial rotations are local.
- For a coarse bond, the tail frame, head frame and every offset connector are inside the union of the two endpoint boxes and the straight paths between corresponding offsets. Thus all the fine input edges used by that bond are inside radius \(R_j+L_j\) from its coarse tail; the same box contains the fresh seeds used for that bond and its two endpoint site tags. The weighted connector cost and the minimum value are local. If usesBest holds the best predictor is unique; otherwise the explicitly weighted selector reads that same local connector.

The [normalization of the actual site and bond tag weights](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L124-L136) gives this exact generative version: conditional on all input links \(U_{j+1}\), draw one independent uniform seed for each frame tag with its allowed local probabilities. Conditional on all chosen site tags, draw the bond tags independently with their own endpoint-dependent probabilities. Finally draw the independent central bond noises. All seed variables for distinct sites/bonds and steps can be chosen independent *before* these deterministic maps are applied. This construction has the original joint law of tags and links; in particular it never discards site-tag dependence of the connector or substitutes a product law for the predicted field.

## 2. Physical support bound across every terminal depth

On the physical torus use distance \(d_\infty\) on embedded lattice sites, with shortest periodic displacement in each coordinate. A coarse test has a finite link support; take the set of its link **tails** as its anchors. For an observable of the actual blocked field \(U_m\), use the full explicit stochastic programme from \(N\) to \(m\) with the unchanged terminal Wilson distribution. Backward tracing just the necessary input links and random seeds, application of the previous bound at each stage shows that every used seed or input link tail lies within physical radius
\[
 D_{m,N}:=\sum_{j=m}^{N-1}(J_{j+1}+4)a_j
\]
of some output anchor. Indeed \(a_{j+1}(R_j+L_j)=(J_{j+1}+4)a_j\). Coarse endpoint seeds are also within this same increment; triangle inequalities hold for the periodic distance. Additive radii, not products of patch support cardinalities, control the cone. One can use nonwrapping lifts at each patch by the admitted size condition, and the global periodic distance keeps the conclusion valid even for its unions.

The pinned [Fits schedule](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/History.lean#L89-L109) has \(J_{j+1}\le J_j+1\). The [mesh step](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Lattice/Scale.lean#L97-L109) and \(L_j\ge3\) give \(a_{m+k}\le3^{-k}a_m\). Therefore, for all \(N\ge m\),
\[
 D_{m,N}\le D_m^*=a_m\{(3/2)(J_{m+1}+4)+3/4\}.
\]
This bound is uniform in volume and terminal depth, and \(D_m^*\to0\) along the same schedule since \(J_{m+1}\) grows at most linearly in m. No weights are changed, no typical branch assumption appears, and no spatial or temporal physical transfer energy is identified with a tag or noise index.

For two bounded local tests \(F(U_m),G(U_m)\) whose tail sets are at distance strictly greater than \(2D_m^*\), their complete seed sets are disjoint; given \(U_N\), they are functions of independent seeds. Exactly
\[
 \operatorname{Cov}(F(U_m),G(U_m)\mid U_N)=0,\qquad
 \operatorname{Cov}(F(U_m),G(U_m))
 =\operatorname{Cov}(\mathbb E[F(U_m)\mid U_N],\mathbb E[G(U_m)\mid U_N]).
\]
For outputs at two different depths, the sum of their individual radii suffices. Finite signed linear combinations and exact deterministic physical prefactors do not alter this zero on disjoint support packets. For finite positive physical clearance one can choose m fine enough, then the assertion is uniform in arbitrary deeper N. This is not independence of the Wilson field on the two cones. It is also not an assertion that the posterior normalized terminal stress \(H_m\) has a bounded local support. An \(H_m\) application requires separate control of its regular and forced tails. For the **actual** terminal signed source \(F_N(U_N)\) and a coarse local partner, the fully normalized covariance uses exactly that partner's forward conditional mean by the same tower law, with the terminal token untouched.

## 3. A shared-vertex exceptional term, on the actual bare input only

At one step let F and G use disjoint coarse **bond** sets, with possibly shared vertices \(S\). Conditional on \(U_{j+1}=U\) and the shared site tags, the remaining seeds are independent, so their conditional mixed covariance is precisely the covariance of two functions of those shared tags. If usesMin holds at every vertex in \(S\), the common tag at each such vertex does not change its frame, hence makes no difference to either function. The contribution is therefore identically zero there, and for arbitrary U
\[
 |\operatorname{Cov}(F,G\mid U)|\le 2\|F\|_\infty\|G\|_\infty\,
 {\bf1}_{\{\exists x\in S:\,\neg\mathrm{usesMin}(U_x)\}} .
\]
This keeps the original frame test and does not force the bond predictor to be best. If the tests share a bond, there is an additional shared bond/noise seed and this particular bound is not asserted.

For the last input **directly at the terminal bare isotropic Wilson measure**, there is a conservative finite-patch probability bound for this particular event. For an \(R\)-box, the usesMin tests compare the origin-to-x axial route followed by x-to-y with the origin-to-y route. Each segment is inside the box. Reorder the first path's at most \(12R\) signed steps by coordinate order, preserving each coordinate's internal order; every intermediate route remains within the original coordinate ranges. Cancel backtracking of each coordinate, and similarly reorder the second route's at most \(4R\) steps. The total number of adjacent swaps is at most \(80R^2\). Each swap changes the holonomy by one conjugated unit plaquette; bi-invariance and the chord triangle inequality give \(\mathrm{chord}(\text{loop})\le 80R^2\max_{p\text{ in box}}\mathrm{chord}(U_p)\) without commutation of the plaquettes. Thus failure of the genuine frame test forces at least one box face with \(h_p\ge\mathrm{frameCut}^2/(12800R^4)\), using \(\mathrm{chord}^2=2h_p\).

The existing [actual periodic one-face/joint moment](2026-12-02-actual-spacetime-slab-rare-field-operator-bound.md) on its admitted rectangles now bounds the expectation of the exceptional indicator by
\[
 \min\{1,\ 6|S|(2R+1)^4
 \exp(C\delta[\,1+\log(2+\beta)/T\,]-\delta\beta\,\mathrm{frameCut}^2/(12800R^4))\}
\]
for the admitted fixed \(\delta>0\) at the original temporal count T. This is not a useful physically normalized infrared upper estimate by itself. Absolute rarity may be amplified by the insertion prefactors, and the estimate is not asserted for nonterminal blocked measures. Only the exact cone statement above avoids any tail or rare-field precondition.

## 4. Consequence for the main proof

Conditioning on the full original input pays the whole fresh-noise covariance at separated scales without removing a coherent field. Thus an attempted proof that spends all its effort damping independently sampled frames/noise cannot close D1. What survives is exactly the covariance under the original interacting Wilson law of the two forward means, with their actual shared exterior/slow modes and any physical source normalization. Maxwell, hidden small weights and neutral coherent fields all remain countercontrols; an exact conditional zero is not an unconditional physical threshold, a stochastic convergence proof, or an inverse moment estimate. The next estimate must concern those forward means or the actual normalized mixed transfer, not rearrange a law that has already factored conditionally.

[Executable geometry fixture](verify-wilson-shared-tag-finite-cones.mjs) checks signed-coordinate reordering, exact finite schedule tail radii, and the shared-tag conditioning identity on a finite control. Executed 500 paired routes (80,581 adjacent swaps), 2,100 exact schedule bounds and 256 shared-seed controls. This is internal math verification, not a separate referee or Lean replay. No frozen manuscript or production change.

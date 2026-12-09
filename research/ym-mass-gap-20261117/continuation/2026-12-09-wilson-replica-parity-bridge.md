# The exact Wilson replica bridge sees gauge mismatch even on flat input

December 9 UTC · Track A C/D1. For two separated forward means after [exact seed localization](2026-12-09-wilson-shared-tag-finite-condensation-cones.md), the remaining ambient covariance is a covariance of functions of the original Wilson field. An exact positive two-replica expansion localizes the surviving contribution to a **binary parity bridge**, with the original insertion's squared size as its weight. A full periodic isotropic Wilson countertest shows that unaligned linkwise swaps can transmit across that bridge with order-one conditional strength even when both input configurations have only thermal-small plaquette defects. The same two physical configurations admit a gauge alignment in which the conditional bridge is absent. Thus bare local curvature bounds do not prove the uniform bridge suppression needed here. Averaged physical suppression is not excluded.

## 1. A positive parity-constraint expansion, including all signs

Use the actual finite periodic compact SU(2) action \(\mu(dU)=Z^{-1}\exp(\beta\sum_p W_p(U))\,dU\), \(W_p=\mathrm{Re}\,\mathrm{tr}(U_p)/2\); shifting to \(1-W_p\) changes no probabilities. Start with two **independent original-law replicas**. Condition on each unordered link pair, taking measurable representatives \(u_e,v_e\) and writing
\[
 U_e(\sigma)=A_e+\sigma_e B_e,\quad V_e(\sigma)=A_e-\sigma_e B_e,\qquad
 A_e=(u_e+v_e)/2,\quad B_e=(u_e-v_e)/2.
\]
The prior signs are uniform because the Haar product is exchangeable independently link by link. Ties can use independently randomized labels with no effect. A reversed oriented edge uses the quaternion adjoints \(A_e^\ast,B_e^\ast\); no replacement of the Wilson action is involved. Expanding its actual pair density gives
\[
 \sum_p\beta[W_p(U(\sigma))+W_p(V(\sigma))]
 =C+\sum_p\sum_{\substack{S\subset\partial p\\ |S|=2,4}}J_{p,S}\chi_S(\sigma),\qquad
 J_{p,S}=2\beta\,\Re\prod_{e\in\partial p}^{\mathrm{ordered}}(B_e^{\mathrm{or}}\mathbf1_{e\in S}+A_e^{\mathrm{or}}\mathbf1_{e\notin S}).
\]
Use finite tori with four distinct links per elementary plaquette; redundant factors with the same support need not be combined. In particular the absolute bound is \(2\beta\prod_{e\in S}\|B_e\|\prod_{e\notin S}\|A_e\|\), not \(O(\beta^{-1})\) for pairs even if relative links are small. No ferromagnetic or positive association assumption: the [thermal frustrated triangle](2026-12-04-wilson-replica-thermal-frustrated-triangle.md) already rules that out in general.

For each nonzero real \(J\), use
\[
 e^{J\chi_S}=e^{-|J|}\{1+(e^{2|J|}-1)\mathbf1_{\chi_S=\operatorname{sgn} J}\}.
\]
The auxiliary open set \(\omega\) thus has a positive weight, proportional to \(\prod_{i\in\omega}(e^{2|J_i|}-1)\) times the number of solutions of the corresponding binary linear equations for the swap signs. Inconsistent systems have weight zero; conditional on a compatible \(\omega\), signs are uniform on an affine space over \(\mathbb F_2\). A character averages to zero there unless its subset indicator is in the span of open rows; in the span its sign is exactly the phase prescribed by the equations. This follows by translating along a binary null vector that pairs signs in the expectation, or by evaluating the character at any solution when the character is constant. This expansion is in the established graphical-representation tradition of [Chayes–Machta](https://www.math.ucla.edu/~lchayes/lchayes_website_folder/old_publications_folder/graph_rep_1.pdf) and [Chayes–Machta–Redner's duplicated Ising construction](https://arxiv.org/abs/cond-mat/9806312). It is used here as a diagnostic for the actual Wilson marks, not a claim of an original graphical method.

## 2. Necessary transmission event and true source-weighted bound

Let real \(F,G\) depend on disjoint finite link sets \(D_F,D_G\) of a single replica; they can be exact forward means with their physical prefactors unchanged if their supports are established. The identity \(2\operatorname{Cov}_\mu(F,G)=\mathbb E[(F(U)-F(V))(G(U)-G(V))]\) uses independence of the original replicas. For a fixed unordered pair the two differences \(\Delta_F,\Delta_G\) are supported in their respective swap variables and have only **odd** Walsh characters, by the global sign flip. Their product can survive conditional averaging only if the open row span contains a vector supported on \(D_F\cup D_G\) that has odd weight on each. Call this event \(B\). Then
\[
 2\operatorname{Cov}_\mu(F,G)=\mathbb E[\mathbf1_B\Delta_F\Delta_G],\qquad
 |\operatorname{Cov}_\mu(F,G)|\le\tfrac12\sqrt{\mathbb E[\mathbf1_B\Delta_F^2]\mathbb E[\mathbf1_B\Delta_G^2]} .
\]
The expectation keeps the actual unordered-pair distribution, original period/volume, signed insertions and their **normalized** weights. A true Walsh-support restriction can sharpen \(B\) if verified. Ordinary connectivity is necessary, not sufficient: every row is even in its connected component, but connected four-link rows with private spectator indices can never span an endpoint-only character. This is also why percolation of a larger unsigned comparison graph does not itself establish neutral propagation. Given \(\sigma\), open factors are independent, with probability \(1-e^{-2|J_i|}\) at satisfied constraints and zero otherwise. Thus \(B\), monotone in the set of open row indices at fixed pairs, is dominated conditionally on those pairs by the corresponding independent Bernoulli row event. This domination by itself need not be useful in the actual weak-coupling regime.

## 3. Isotropic finite Wilson countertest: a pure relative gauge produces a long bridge

On a periodic four-dimensional lattice of even length in direction 1, choose representatives with \(u=I\) everywhere except two widely separated direction-1 links, where \(u=q_\epsilon=\mathrm{diag}(e^{i\epsilon},e^{-i\epsilon})\). Let \(v=-I\) on direction-1 links and \(v=I\) on all other links. Then \(v\) is pure gauge via \(g(x)=(-1)^{x_1}I\). The only nonflat plaquettes of \(u\) meet one of the two defects and have action price \(1-\cos\epsilon\); choose the defects so no plaquette contains both. All plaquettes of \(v\) have zero price. There is no noncontractible center twist, anisotropic action, or removed color here.

In these labels, the only swap couplings are nearest-neighbor ferromagnetic Ising couplings between direction-1 links at the same \(x_1\)-coordinate, along the three transverse directions. For two ordinary active links in a plaquette the two-replica trace sum is \(2\sigma_e\sigma_b\). When one active link \(e\) is defective and the other \(b\) ordinary, put \(c=\cos\epsilon\). Direct multiplication gives
\[
 W_p(U(\sigma))=\left(\tfrac{c-1}{2}+\tfrac{c+1}{2}\sigma_e\right)\sigma_b,\quad
 W_p(U(\sigma))+W_p(V(\sigma))=(1+c)\sigma_e\sigma_b .
\]
A reversed defective edge gives the same scalar part. Thus \(J\ge (1+c)\beta\) along every path, with no other signs or terms. Choose two end plaquettes with their ordinary active links separated by \(\ell\) transverse steps on one such plane; transverse periods can be chosen larger than twice this separation. The **gauge-invariant** insertions \(F=\beta W_p,G=\beta W_{p'}\) have \(\Delta_F=\beta(c-1)\sigma_b,\ \Delta_G=\beta(c-1)\sigma_{b'}\).

For this all-positive pair graph the affine constraint simply equates the signs in each open connected component. Given all other open/closed factors, any edge is open with conditional probability at least
\[
 (e^{2J}-1)/(e^{2J}+1)=\tanh J:
\]
the number of solutions loses at most a factor two on imposing that edge, and no inconsistency is possible. Applying this lower bound successively along a chosen path gives
\[
 \mathbb E[\Delta_F\Delta_G\mid\{u_e,v_e\}_{e}]
 \ \ge\ \beta^2(1-c)^2\,[\tanh((1+c)\beta)]^\ell .
\]
It is the **conditional replica product**, not an ambient lower bound on the covariance. Take \(\epsilon=\beta^{-1/2}\), \(\ell\asymp r/a\) for any fixed physical gap \(r>0\), and \(\beta=b\log(1/a)\) with \(b>1/4\) in this normalization. Then the right hand side tends to \(1/4\): \(J_{\min}=2\beta-1/2+O(\beta^{-1})\) and \(\ell e^{-2J_{\min}}\to0\). This is a regime of the bound, not an identification of the exact pinned running scale. Every finite-cutoff value persists, with a strict lower bound slightly smaller, on an open neighborhood: the numerator and strictly positive denominator are finite sums of continuous functions of ordered representatives; the ratio is unchanged by relabeling an unordered pair. No uniform probability of such neighborhoods is asserted.

Now replace only \(v\) by its gauge transform \(v'=I\), leaving the two physical configurations and their plaquette values unchanged. At most one link can differ on any face, so every swap coefficient in the paired density vanishes. The two disjoint marked differences then have zero product expectation under independent signs. The unaligned conditional effect therefore measures a **relative representative**, not physical propagation even though its endpoint observables are gauge invariant. No gauge fixing of the original distribution, or suppression of its correlated exterior, has been deduced. The complete native stress source is not replaced by these plaquettes.

## 4. Pivot and scope

Do not infer a distance-uniform conditional bound from one-copy plaquette control plus positivity of the auxiliary graph. A useful approach would have to pay either the original-law, insertion-weighted probability of a parity bridge in a justified **joint gauge alignment**, including its nonlocal dependence and rare amplification, or use an intrinsically gauge-invariant two-copy or magnetic transfer inequality. Neither a source-normalized typical bound nor the inverse-5/2 moment is paid. The construction works using an Abelian subgroup of SU(2) and is not mass generation; Maxwell, log-soft gapless and hidden-state controls survive. It does not require small global heat trace, gives no rare-set weights after native normalization, and says nothing about relative Wilson-loop perimeter errors. The full scalar threshold and dense-family common gap remain open.

[Executable exact fixture](verify-wilson-replica-parity-bridge.mjs): 128 signed models, 4,704 exact direct-vs-graph Walsh sums, 344,432 exact affine-character checks, 524,286 connected-but-unspanned controls, 12 rational SU(2) arithmetic identities (including realignment), 13 independent exact path correlations, and 82,944 full periodic plaquette checks. These are internal checks, not a separate mathematical referee or evidence of a true low-energy threshold.

# Two zero-time Wilson-flow derivatives on the original interacting period

December 4, 2026 UTC · Track A / C–D1 · reviewed base `d45628a7077473be2e9ab342b555b6933bf62a7c`. This identifies the exact source that remains at second order if using Wilson flow to compare bare scalar probes. It holds on actual compact Wilson pages, not a small-field Gaussian replacement. It does not infer a finite-flow or native-source identity. For background on the flow see [Lüscher](https://arxiv.org/abs/1006.4518); the normalization here is specified directly.

## Guarded derivatives

On the nonaliasing SU(2) lattice take the product unit-round \(S^3\) metric on links. With \(x_p=\operatorname{Re}U_p\), \(h_p=1-x_p\), \(S=\sum_p h_p\), and the original law proportional to \(e^{-\beta S}\), set \(Q=-\nabla S\cdot\nabla\), \(L=\Delta+\beta Q\), for \(\beta>0\). Let \(F=\sum_p v_p h_p\). The contact notation \(\equiv\) means equality after integrating against every test independent of the differentiated links. Choose an insertion slab with the requisite link stars wholly interior and no differentiated link at a retained endpoint. Then integration by parts with **fixed endpoints** makes \(LH\equiv0\) for the indicated smooth local \(H\); hence the equalities hold for the actual marked kernels with the original normalization. Center all marks by their original same-period means to drop constants.

Each of the four distinct links of one face gives \(\Delta x_p=-3x_p\) in that link, so \(\Delta F=12\sum_p v_p-12F\). Thus \(QF\equiv12F/\beta\) after centering. The complete first derivative is proportional to the original undifferenced separated signal, not an improved infrared observable.

For the second derivative expand \(\beta^2Q^2=(L-\Delta)^2\) **before** removing any contact. Discard only the terms with \(L\) at the left, and commute it to the left in \(\Delta L\). This gives \(Q^2 F\equiv\beta^{-2}\Delta^2F-\beta^{-1}[\Delta,Q]F\). The polarized Bochner formula, with \(\nabla\Delta S=-12\nabla S\) and \(\mathrm{Ric}=2g\) on each link, gives
\[
 [\Delta,Q]F=8\nabla S\cdot\nabla F-2\,\mathrm{Hess}S:\mathrm{Hess}F.
\]
The first-order contact identity replaces \(\nabla S\cdot\nabla F\) by \(\Delta F/\beta\) here. A sufficient guard includes the differentiated supports of \(L(QF)\) and \(L(\Delta F)\); no derivative was applied to a previously discarded contact.

For one face there are four diagonal link blocks \(x_p I\). In orthogonal left/right link frames the twelve ordered distinct-link blocks have entries of the form \(-\operatorname{Re}(e_i e_j U_p)\), up to orthogonal frame changes and signs. Their squared Frobenius norm is \(3x_p^2+2(1-x_p^2)=2+x_p^2\). A different face can share at most one link, contributing \(3 x_p x_q\). There are 20 distinct neighbors. Thus
\[
 \mathrm{Hess}S:\mathrm{Hess}F
  =\sum_p v_p\left[24(1+x_p^2)+3x_p\sum_{q\sim p}x_q\right].
\]
Writing \(A_{\rm face}\) for face adjacency through a shared link and \(R=\sum_pv_p(24h_p^2+3h_p\sum_{q\sim p}h_q)\), expansion in \(h_p\) gives the centered exact second-jet identity
\[
 Q^2F-\big(240/\beta^2-216/\beta\big)F+(6/\beta)F_{A_{\rm face}v}
  \equiv(2/\beta)R .
\]

## Actual original-period bound for the remaining nonlinear mark

For \(\beta\ge1\), use the existing original-law marked fourth moments \(\|h_p\|_4\le C/\beta\) on the stated admissible pages. Hölder and the 20-neighbor bound then give \(\|R\|_2\le C\beta^{-2}\sum_p|v_p|\), where the triangle inequality is paid explicitly. Centering can only decrease the \(L^2\) norm. No assumption of spatial independence, angular approximation, or cancellation across \(p\) is used.

Choose real reflected (in particular reflection-symmetric eligible) copies of the guarded nonlinear residual as h-step packets with \(N\ge2h\). Calling its packet \(P\), the two-orientation positive unequal-energy mass in the original partition is bounded by twice the actual adjacent disjoint reflected block pairing:
\[
 \sum_{\lambda_i>\lambda_j}\frac{2\lambda_i^{N-2h}}{Z_N}|P_{ij}|^2
 \le \frac{2}{Z_N}\operatorname{Tr}(A^{N-2h}PP^*)
 \le C\beta^{-6}\Big(\sum_p|v_p|\Big)^2 .
\]
For the first inequality one can take a symmetric real packet (so \(P=P^*\)); the original two-orientation convention and orientation trace retain the required weight. The last bound is ordinary Cauchy–Schwarz of the two nonoverlapping marks in the actual Wilson path measure and the residual variance just paid. With the prior nonnegative four-frequency kernel bounded by \(C L_{\rm per}^7\) on a compatible original physical period \(L_{\rm per}=Na\), the whole nonlinear correction has response bounded by \(C L_{\rm per}^7\beta^{-6}(\sum_p|v_p|)^2\), **before any physical source multiplier**. It is not a new small-frequency power or a control of distant normalized correlations. This shows precisely which actual nonlinear mark is still needed after abolishing the removable linear terms, without assuming its flow behavior is benign.

An independent internal referee checked the metric signs, expansion before contact removal, four/twelve block counts, ideal endpoints and original-period trace bound. [Fixture](verify-wilson-flow-two-jet-original-period.mjs) passed 12,315 exact algebra and geometry assertions. No finite-flow-time convergence, physical native source identification, inverse moment, or mass gap. Scheduled research receipt unchanged.

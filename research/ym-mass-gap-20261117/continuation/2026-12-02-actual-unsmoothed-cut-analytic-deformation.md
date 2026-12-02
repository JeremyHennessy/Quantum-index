# Dense curvature-sized deformations are small for the actual unsmoothed normalized trace

**2026-12-02 | Research only | Parent cffd671a3650397f1be4f8f741df4deb12dfe380.** This removes regression smoothing as a prerequisite for the [adaptive cut deformation bound](2026-12-02-actual-adaptive-cut-finite-deformation.md) and its [centered square budget](2026-12-02-actual-centered-cut-square-budget.md) in the same specified deformation class. The tradeoff is logarithmic in the ratio of a bare source envelope to the actual balanced norm. The deformation is not the full rough one-step Wilson resampling.

## Result for the original signed cut vector

Use the original actual balanced pair of bare cuts, with marginal \(p(B)\,dH(B)\), reflected strict halves \(L,R\), complete real signed normalized native source \(F(L)\) of positive clearance, and \(h=E[F|B]\). Its squared norm is the true separated reflected trace response. Let \(\phi_t\) be the adaptive cut flow rotating each active SU(2) link by \(\exp(t A_e)\) on the left, with \(A_e\) depending only on inactive cut links. Write \(V=\sup\sum_e |A_e|^2\) and \(b=\sup_e |A_e|\). Both are taken over the unchanged inactive coordinates. Take the exact half-density unitary
\[
  (U_t h)(B)=\sqrt{p(\phi_t B)/p(B)}\,h(\phi_t B).
\]
For \(h\ne0\), put \(M=\max(e,\|F\|_\infty/\|h\|)\), and let \(\mathcal D\) be its skew generator. For any fixed integer \(j\ge1\),
\[
  \|\mathcal D^j h\|\le
  C_j\bigl[\sqrt{\beta V\log M}+b\log M\bigr]^j\|h\| .
\]
The zero source or zero flow cases are trivial. One may in fact replace \(\|F\|_\infty\) by \(\|E[|F|\mid B]\|_2\). In particular a centered pair of shifts costs, in norm, at most \(C t^2 [\beta V\log M+b^2\log^2 M]\|h\|\). Fixed families of such averaged shifts telescope on the same actual \(h\), with their respective budgets added and no commutativity assumption. These are compensated observables under the true marginal, not comparisons in total variation of all unweighted fields.

## Why no smoothing enters

Split the real Wilson log weight into \(W_B+W_L+W_R\), and write \(L_F(B)=\int F(L)e^{W_L(B,L)}\,dH(L)\). Let \(L_0\) be the same integral with \(F\) set to one. Equal reflected half weights give, exactly,
\[
  p(B)=Z^{-1}e^{W_B(B)} L_0(B)^2,\qquad
  g(B):=\sqrt p(B)\,h(B)=Z^{-1/2}e^{W_B(B)/2}L_F(B).
\]
The real denominator is positive. Complex continuation applies to this **last numerator identity**, not to separate complex square roots or to a complex conditional law.

Complexify the active flow on each inactive fiber using \(\exp(zA_e)\) in the complexified quaternion group. The Wilson trace is the scalar quaternion component (equivalently half matrix trace), not a complex real-part operation on a continued matrix; orientation reversal uses analytic group inverse. For a face of total active speed \(v_p=\sum_{e\in p}|A_e|\), the analytic second derivative of its scalar trace along an imaginary displacement of length \(s\) is bounded by \(C v_p^2 e^{|s|v_p}\). This follows by twice differentiating the product of at most four link factors: each derivative brings its speed and a complex exponential costs at most \(e^{|s||A_e|}\) in the complex matrix norm. The initial trace and its real-flow derivative are real, so the first-order change along \(is\) is imaginary. With bounded face incidence, \(\sum_p v_p^2\le C V\) and \(v_p\le4b\). Consequently the real part of the complex shift of the actual half-action \(W_L+W_B/2\) is uniformly bounded by \(C\beta V s^2 e^{4|s|b}\), on **every** real exterior field. No cutoff-scale chart or small real link amplitudes are used.

The continued half numerator therefore obeys pointwise
\[
 |g(\phi_{is}B)|\le e^{C\beta V s^2 e^{4|s|b}}\sqrt{p(B)}\,E[|F|\mid B].
\]
The source depends only on strict interior variables, so it is not differentiated. The bound also gives the norm control with the raw envelope.

## Relative spectral clipping for the cut flow, not the physical transfer

Real shifts of \(g\) on product Haar form a strongly continuous unitary group; the adaptive coefficients are fixed along these Haar fibers. The just-constructed continuation is holomorphic in \(L^2(dH)\) on each finite strip at fixed regulator, by dominated integration of the finite Wilson factors and the bounded signed source. Including real translations costs nothing in Haar norm. On any bounded spectral interval of the self-adjoint real-flow generator, the spectral formula for the holomorphic continuation follows by the identity theorem from the real shifts. Monotone convergence as the interval grows identifies the two imaginary-shift norms with the two exponential moments. If \(\nu_h\) is the unnormalized spectral measure in \(L^2(p\,dH)\) of the compensated flow, then for \(sb\le1\)
\[
 \int e^{2s|\omega|}\nu_h(d\omega)
   \le 2\,e^{C\beta V s^2}\|F\|_\infty^2 .
\]
This spectrum measures the chosen cut-coordinate deformation, not energy differences of the Wilson time transfer.

Choose \(s=\min(b^{-1},\sqrt{\log M/(\beta V)})\) and \(L_*=C\log M/s\) for sufficiently large absolute \(C\). The moment estimate bounds the \(\omega^{2j}\) tail above \(L_*\) by
\[
  C_j s^{-2j} e^{-sL_*}\int e^{2s|\omega|}\nu_h(d\omega);
\]
the bulk is at most \(L_*^{2j}\|h\|^2\). This gives the asserted relative derivative estimate. The centered shift and product estimates follow by Taylor's integral remainder with the unitary norm and telescoping contractions, exactly as for the smoothed vector, now with the original \(h\).

## Physical scaling and limitations

For bounded physical cut windows, \(O(a^{-3})\) simultaneous rotations of order \(a^2\) per edge give \(V=O(a)\), \(b=O(a^2)\). With logarithmic \(\beta\), the pinned polynomial bare envelope and a nonzero ordered separated anchor, \(L_*=O(\sqrt a\log(1/a))\). Thus even the **original** normalized signed trace is stable against the cut deformations in this class, with centered norm error \(O(t^2 a\log^2(1/a))\) relative to its balanced norm. If the anchor tends to zero one can instead set the clipping logarithm to a sufficiently large multiple of \(\log(1/a)\); the error bound consists of the corresponding bulk term times \(\|h\|\) plus any prescribed positive mesh power from the bare polynomial envelope. This needs no lower bound on the normalized signal for the resulting absolute comparison.

The argument bypasses the unknown \(Q\) smoothing loss only for the specified compensated flows. True nearest-layer Wilson cut displacements can be of thermal size on many links and are not shown to fit the small \(V,b\) budget. Unequal slabs, source incidence on rotated cut links, unweighted marginal comparison, typical dense nonlinear blocking and long-distance neutral propagation remain uncontrolled. The estimate is compatible with transverse Maxwell and log-soft spectra; it does not infer mass generation from a cut-deformation generator. No inverse trace moment or physical gap is established.

Independent internal review checked the original signed half-amplitude normalization, imaginary displacement analyticity and the relative spectral clipping. [1,292 finite checks](2026-12-02-verify-unsmoothed-cut-analytic-bound.mjs) test compact quaternion face displacements and a signed compact Fourier example; they are not Wilson continuum simulations.

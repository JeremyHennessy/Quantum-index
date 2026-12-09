# Signed transported-wire response in an actual nonflat Wilson layer

December 9 UTC · Track A C/D1. The [rough-path result](2026-12-09-wilson-contractible-layer-exception.md) was confined to two flat neighboring slices and positive energy envelopes. Here the adjacent slices can be different and nonflat. The exact conditional connected plaquette response includes a **signed** loop factor built from the two genuine surrounding Wilson transports. For every transported configuration in a controlled near-flat sector, the actual (not redefined) marked plaquette means and conditional connected covariances have a **quadratic** stability bound, uniformly in the number of active links. This pays an explicit part of the exterior-mean problem but does not establish that the real exterior is in that sector.

## 1. Conditional law and exact connected response

On a compatible finite periodic four-dimensional SU(2) lattice, keep active just the temporal links \(u_x\) from slice 0 to slice 1. Hold every other link fixed; neither neighboring spatial slice is assumed flat. Write \(A_e,B_e\) for neighboring-slice spatial links from \(x\) to \(y\) on an oriented edge \(e\). The original time-spatial plaquette is \(\Re(A_e u_y B_e^{-1}u_x^{-1})=u_x\cdot R_e u_y\), with \(R_e(s)=A_e s B_e^{-1}\) acting on the unit quaternions as an element of \(\mathrm{SO}(4)\). Haar is probability surface measure on \(S^3\). For independent probe couplings \(b_e>0\) set
\[
 Z_R(b)=\int\exp\!\left(\sum_e b_e u_x\cdot R_e u_y\right)\prod_x du_x,\qquad
 Q_e^R=b_e(1-u_x\cdot R_e u_y).
\]
The following equalities hold at \(b_e=\beta\), the original isotropic coupling; varying \(b_e\) is only a derivative device. The dropped scalar Boltzmann factor is \(e^{-\sum b_e}\), which cancels in this conditional law. No exterior transition has been integrated against this conditional ratio.

Expand the exponentials in bond multiplicities \(m_e\). At a vertex the spherical tensor of degree \(2k\) is the sum over pairings of its legs divided by \(4\cdot6\cdots(2k+2)\); odd moments vanish. This follows by writing a standard four-dimensional Gaussian as independent radius times uniform direction and using the Gaussian pair identity. Gluing each pair and the edge strand yields alternating closed circuits, possibly backtracking, repeated or winding around the spatial torus. This is the classical untwisted random-wire construction (see [Benassi–Ueltschi, section 6](https://link.springer.com/content/pdf/10.1007/s00220-019-03474-9.pdf#page=14)); here a trace of the **ordered** transport replaces each factor four. A backwards edge contributes \(R_e^{-1}\). For any circuit \(\gamma\),
\[
 \frac14\operatorname{Tr}_{\mathbb R^4}(R_\gamma)
       =\Re A_\gamma\,\Re B_\gamma.
\]
Indeed composition of left-right multiplication sends \(s\mapsto A_\gamma s B_\gamma^{-1}\); in the four quaternion basis vectors the trace is \(4\Re A_\gamma\Re B_\gamma\): the imaginary-left, imaginary-right and mixed imaginary terms all have zero trace. The two loop traces are individually gauge-invariant and may have either sign. One can also use arbitrary real orthogonal connection matrices in the wire argument.

Under the positive untwisted wire law \(\mathbb W_b\), with the usual factor \(4\) per circuit, put \(W_R=\prod_\gamma \operatorname{Tr}(R_\gamma)/4\). The exact formula is
\[
 r=\frac{Z_R}{Z_I}=\mathbb E_{\mathbb W_b}W_R,\qquad 0<r\le1 .
\]
The bound is termwise from \(\lvert W_R\rvert\le1\), not positivity of the twisted wire weights. Absolute convergence and all fixed-order local \(b\)-derivatives follow by domination by the corresponding untwisted series (the finite graph and bounded spin interactions suffice). Denote algebraically \([h]_R=E_{\mathbb W_b}(W_Rh)/r\); this need not be a positive expectation on wires. Direct differentiation of the powers \(b_e^{m_e}\) then gives
\[
 E_R Q_e^R=b_e-[m_e]_R,\quad
 \operatorname{Cov}_R(Q_e^R,Q_f^R)
 =[m_e m_f]_R-[m_e]_R[m_f]_R-\boldsymbol1_{e=f}[m_e]_R.
\]
In particular disjoint signed bond packets have the connected two-count response with **no overlapping-bond contact term**. Neither the ratio nor the two single-mark means can be omitted. These are exact conditional identities, not bounds on wire connectivity or identification of physical Hamiltonian energies.

## 2. Pay coherent signed twists quadratically in a controlled exterior sector

Use the homogeneous value \(\beta\). In any deterministic site frames write \(R_e=e^{L_e}\) with real skew \(L_e\) (for the physical connection this can always be done in \(\mathrm{SO}(4)\)). Let
\[
 B=\beta\sum_e\lVert L_e\rVert_{\rm op}^2,\quad
 S_v=\beta\sum_e v_e\,u_x\cdot L_eu_y,\quad
 B_v=\beta\sum_e v_e^2\lVert L_e\rVert_{\rm op}^2 .
\]
The global orthogonal symmetry of the flat reference makes \(E_I S_v=0\) (in fact its conditional average over global rotations at every spin configuration is zero). Orthogonality implies \(\|e^{tL}-I-tL\|_{\rm op}\le t^2\|L\|_{\rm op}^2/2\) for all real \(t\) by the integral remainder. The partition comparison in section 1 therefore yields the **uniform skew-score mgf**
\[
 E_I e^{tS_v}
 \le e^{t^2B_v/2}\frac{Z_{\{e^{t v_e L_e}\}}}{Z_I}\le e^{t^2B_v/2}.
\]
It does not require any individual rotor fluctuation to be small. For the actual density \(f=dP_R/dP_I=e^{S_{\mathbf1}+T}/r\), the same remainder gives \(|T|\le B/2\); Jensen and cancellation give \(e^{-B/2}\le r\le1\). Let \(\bar f\) be the global \(\mathrm O(4)\) average of \(f\). For \(0\le B\le1\),
\[
 \lVert f-1\rVert_{L^2(P_I)}\le C\sqrt B,\qquad
 \lVert\bar f-1\rVert_{L^2(P_I)}\le C B.                       \tag{1}
\]
For clarity, the subgaussian tail gives \(E|S_{\mathbf1}|^{2k}e^{2|S_{\mathbf1}|}\le C_k B^k\) for \(k=0,1,2\) uniformly on this interval: rescale by \(\sqrt B\) and integrate the subgaussian tail with the test \(u^{2k}e^{2u}\). Taylor's remainder makes \(\|e^{S_{\mathbf1}+T}-1-S_{\mathbf1}\|_2\le C B\). The global average of \(S_{\mathbf1}\) vanishes, the averaging operator is a contraction under invariant \(P_I\), and \(1-r\le B/2\). These observations prove both inequalities, with \(B=0\) by equality. In particular for invariant \(F_0\), its mean difference is bounded by \(CB\|F_0-E_I F_0\|_2\), rather than an unrestricted square-root estimate.

Crucially the actual bond source is not held fixed by this symmetry argument. For arbitrary deterministic signed \(v\) put \(F_R=\sum_e v_e Q_e^R\) and \(F_0=\sum_e v_e Q_e^I\). Then \(F_R=F_0-S_v+T_v\) with \(\lvert T_v\rvert\le\beta\sum |v_e|\|L_e\|_{\rm op}^2/2\). The score is centered, so (1) and the mgf bound give \(|E_R S_v|\le C\sqrt{BB_v}\). Consequently
\[
 |E_R F_R-E_I F_0|
 \le C B\big(\lVert F_0-E_I F_0\rVert_2+\|v\|_\infty\big).
                                                               \tag{2}
\]
This controls the rotated **actual** source and allows arbitrary \(v\), including an explicit deterministic source normalization; it does not infer any unsupported cancellation relative to a tiny normalized signal. The constant is independent of graph size and coupling. For the cubic torus and a bounded-size packet, the prior determinant estimate also bounds \(\|F_0-E_IF_0\|_2\) by a constant times \(\|v\|_1\), because every one-bond scaled price has a uniform second moment.

For the original random exterior \(\mathcal H\), choose measurable deterministic frames from it, hold them in each conditional calculation, and take \(B(H)\) in those frames. Set \(m_v(H)=E[F_R\mid H]\), \(m_{0,v}=E_I F_0\) and \(N_v=\|F_0-E_I F_0\|_2+\|v\|_\infty\). The exterior-mean piece consequently obeys
\[
 |\operatorname{Cov}(m_v,m_w)|
 \le \prod_{h=v,w}\left(C^2N_h^2\,E[B(H)^2 1_{B(H)\le1}]
      +E[|m_h(H)-m_{0,h}|^2 1_{B(H)>1}]\right)^{1/2}.          \tag{3}
\]
This follows by bounding covariance through L² errors to the fixed flat means. The expression exposes **both** a typical-sector prerequisite and an explicitly source-weighted exceptional complement. It is not a proof that these pieces are small.

The *separate* conditional-covariance arm also has quadratic stability. Write \(X_v=F_0-E_I F_0\), \(D_v=-S_v+T_v\), and \(\widetilde N_v=\|X_v\|_4+\|v\|_\infty\), with the corresponding definitions for the other packet. Because \(X_v X_w\) is globally invariant, (1) shows that its \(R\)- versus \(I\)-mean changes by at most \(CB\|X_v\|_4\|X_w\|_4\). The cross term \(E_I X_v S_w\) is exactly zero under global rotational averaging; \(E_R X_vS_w=E_I[(f-1)X_vS_w]\) is bounded by \(\|f-1\|_2\|X_v\|_4\|S_w\|_4\le CB\|X_v\|_4\|w\|_\infty\). The remaining mixed term uses \(\|T_w\|_\infty\le B\|w\|_\infty/2\) and \(\|f\|_2\le 1+C\sqrt B\). The pair of correction terms is bounded by \(\|f\|_2\|D_v\|_4\|D_w\|_4\le CB\|v\|_\infty\|w\|_\infty\). Finally the subtracted product of means relative to the flat centers costs at most \(C B^2 N_v N_w\) by (2). Hence for \(B\le1\),
\[
 \left|\operatorname{Cov}_R(F_R,G_R)
            -\operatorname{Cov}_I(F_0,G_0)\right|
       \le C B\,\widetilde N_v\widetilde N_w.                   \tag{4}
\]
All norms and comparison centers refer to the finite torus, not an auxiliary limiting state; the constant is uniform. The prior determinant bound also supplies the fourth moments of flat local packets. Averaging (4) costs \(E[B1_{B\le1}]\) plus the *actual* conditional-covariance error on the complement, separately from (3). The flat reference covariance itself still needs a signed typical-field bound at physical separation, and the toron below prevents inferring small \(B\) from flatness on contractible loops.

## 3. Fixed-physical flat torons defeat near-flat closeness based only on local curvature

There need not be good frames even when every elementary connection curvature vanishes. On a spatial torus of side \(N\), set the second slice to identity, and on the first put \(A_e=\exp(i\vartheta/N)\) on each positive first-coordinate edge and identity on the other edges, with \(0<|\vartheta|\le\pi\). These are legitimate original Wilson exterior links; every spatial plaquette in either slice is identity. Each of the \(N^2\) disjoint straight first-direction circuits has holonomy given by left multiplication by \(\exp(i\vartheta)\). Under arbitrary site orthogonal frame changes it is conjugated, so its maximal rotation angle remains \(|\vartheta|\). The distance \(d(R,I)=\sup_{u\in S^3}\angle(u,Ru)\) obeys the product triangle inequality and is at most \(\|L\|_{\rm op}\) for \(R=e^L\) (integrate the sphere-path length). Thus on each such circuit \(\sum_e\|L_e\|_{\rm op}^2\ge \vartheta^2/N\). Summing disjoint circuits proves
\[
 \inf_{\text{site frames and logs}} B\ \ge\ \beta\,\vartheta^2 N .
\]
Equality is attained by the constant frame and smallest logs. The obstruction diverges at fixed physical side \(N a\) as \(a\to0\), even at logarithmic coupling and with every local exterior plaquette trivial. This differs from changing the closing return spectators of the [winding-layer note](2026-12-09-wilson-adjoint-winding-layer.md): here the adjacent-slice connection changes the actual conditional spin weight. Conversely, on this flat connection every contractible wire has unit factor, so the *signed formula* isolates winding wires even where the quadratic norm estimate fails. In particular if \(p\) is their untwisted probability, \(0\le1-r\le 2p\), since \(W_R=1\) off their union. This inequality does not prove \(p\) small or control marked winding counts at strong coupling.

As a signed check on the *actual* law, on this toron take fixed \(N\ge5\) and expand at \(\beta=0\), not along the physical clock. The first possibly twist-dependent term has degree \(N\): a winding circuit must traverse at least \(N\) bonds, and equality requires one copy of each bond of a straight circuit. There are \(N^2\) such occupied edge sets, with one local pairing at each vertex. Each twisted-minus-flat coefficient for that edge set is \(4^{1-N}(\cos\vartheta-1)\). All lower terms agree, so taking the logarithm preserves their first difference:
\[
 (\log Z_R-\log Z_I)(\beta)
   =N^2 4^{1-N}(\cos\vartheta-1)\beta^N+O_{N,\vartheta}(\beta^{N+1}).
\]
The multivariate form has \(\prod_{e\in\gamma} b_e\) for each straight circuit. Hence for distinct bonds on the **same** straight circuit the difference of the connected scaled-price covariances has leading term \(4^{1-N}(\cos\vartheta-1)\beta^N<0\); two bonds on different circuits have no such leading term. This differentiated subtraction uses the exact log normalizer and does not drop either single-source mean. It establishes an actual signed finite-regulator dependence, not a uniform strong-coupling expansion, and does not control winding weights along the continuum scaling.

This does not prove fixed-physical ambient decay, the complete native scalar stress comparison, the weighted dyadic sum or a mass gap. Neither the graph identity nor the quadratic cancellation excludes Maxwell or a logarithmically soft spectrum; it gives no inverse moment and misses any low state to which these packets do not couple. Separate magnetic sign cycles are respected by the twisted weights; losing the denominator or estimating an absolute perimeter loop is not acceptable. The decisive next test is a normalized two-marker **signed** wire estimate or a whole-exterior estimate that remains useful when (2) is defeated by typical or toron-scale transport; do not claim smallness based on microscopic curvature. 

[Verifier](verify-wilson-transported-wire-response.mjs) verified 336 exact component/paired-wire coefficients (10,528 pairing terms, including strictly negative coefficients), 1,008 differentiated mark identities, 336 gauge-conjugation comparisons, 64 quaternion trace and 2,048 ordered product identities, 2,304 finite symmetry conjugations 1,020 toron scalings, and four exact leading winding-cycle coefficients. These fixtures verify finite algebra, not the interacting infrared estimate or the continuum limit.

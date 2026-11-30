# An exact signed loop weight handles the full overlapping Wilson seam

**2026-11-30. Full graph, all finite positive strengths, arbitrary noncross fields. The calibrated response still needs a bound.**

The [previous cycle formula](2026-11-30-fresh-seam-unicyclic-full-strength.md) did not cover overlapping short loops. The full degree-six fresh graph admits another exact expansion, without a sparsity restriction. It separates a positive reference loop law from all gauge data, and cancels the reference partition from the actual calibrated response. The price is a signed holonomy weight. The underlying pairings use the usual [O(N) random-path construction](https://arxiv.org/abs/2006.06654); here both sides of each Wilson face contribute to the path transport.

## Exact reference and signed weight

Fix noncross fields B and write the fresh action as \(\sum_e\lambda_e\,q_y\cdot O_e q_x\), \(O_e q=A_e^{-1}q B_e\). Expand its exponentials in nonnegative integer edge multiplicities \(m_e\). At a vertex of total degree 2d, the uniform S³ tensor is
\[
 \mathbb E[q_{i_1}\cdots q_{i_{2d}}]
   =\frac{1}{4\cdot6\cdots(2d+2)}
     \sum_{\pi\ {\rm pairing}}\prod_{\{a,b\}\in\pi}\delta_{i_a i_b};
\]
degrees odd vanish. This follows by factoring standard four-dimensional isotropic Gaussian moments into their independent radius and direction. Pair labeled incidence copies at each vertex. Contraction around every paired closed walk then gives \(\operatorname{tr}_{\mathbb R^4}O_\gamma\), with reverse edges interpreted as inverses. Walks may share vertices and edges and need not be graph-theoretic simple cycles.

Put every \(O_e=I\) to define a positive reference law \(\mathbb P_{\mathrm{flat}}\) on these discrete multiplicities and pairings, with each loop contraction replaced by its dimension 4 and with all factors \(\lambda_e^{m_e}/m_e!\) retained. All expansions converge absolutely, since the absolute values of contractions are bounded by the flat ones and \(Z_{\rm flat}\le \exp(\sum_e\lambda_e)\). The full conditional Wilson weight is exactly
\[
 \frac{Z_O}{Z_{\rm flat}}
   =\mathbb E_{\mathrm{flat}}\Phi(B,\omega),\qquad
 \Phi(B,\omega)=\prod_\gamma
        \frac{\operatorname{tr}_{\mathbb R^4}O_\gamma}{4}
    =\prod_\gamma\mathrm{tr}_{\rm norm}(A_\gamma)
                    \mathrm{tr}_{\rm norm}(B_\gamma).
\]
The last expression is the trace identity for two-sided quaternion multiplication. At fixed finite background \(Z_O/Z_{\rm flat}>0\) and \(|\Phi|\le1\), so \(Z_O\le Z_{\rm flat}\) for the *entire* seam. Individual path weights can be negative: a four-loop with inner holonomy −I and exterior holonomy I has negative contribution. One cannot turn the displayed average into a positive Wilson loop probability merely because the full sum is positive.

An all-strength lower comparison is also available. For any vertex rotations \(G_x\in SO(4)\) replace \(O_e\) by \(\tilde O_e=G_y^{-1}O_eG_x\), leaving Z unchanged. Jensen relative to the flat spin law, with its common O(4) rotation symmetry, gives
\[
 0\le \log Z_{\rm flat}-\log Z_O
 \le \sum_e\lambda_e\,c_e
          (1-\operatorname{tr}\tilde O_e/4)
 \le \sum_e\lambda_e(1-\operatorname{tr}\tilde O_e/4),
 \qquad c_e=\langle q_x\cdot q_y\rangle_{\rm flat}.
\]
Indeed \(\mathbb E_{\rm flat}(q_xq_y^\top)=(c_e/4)I\), and \(0\le c_e\le1\), with the lower sign also immediate from the nonnegative multiplicity expansion. This permits relative gauge alignment but does not make the exponent small for arbitrary Wilson noncross fields. In particular it is an inequality for partition values, not for their coupling derivatives.

## Cancellation of the reference partition in the actual response

At fixed old-bank and bulk couplings let \(\mathbb E_0\) be the actual noncross law with the fresh faces off. It is the independent product of inner and exterior Wilson fields in the embedded construction. Write \(M(B)=\mathbb E_{\rm flat}\Phi(B,\omega)\). Integrating the fresh links reweights this law by M; the constant \(Z_{\rm flat}\) cancels. For the same separated trace products \(X_S,X_0\) and calibrated ratio \(R\),
\[
 R(\lambda)=\frac{\mathbb E_0[X_S M]}{\mathbb E_0[X_0 M]} .
\]
When all fresh strengths are changed proportionally, \(\lambda_e=\lambda a_e\) and \(\lambda>0\), the likelihood score of the positive reference pairing gas is \((\mathcal M-\mathbb E_{\rm flat}\mathcal M)/\lambda\), with \(\mathcal M=\sum_e m_e\). Hence for \(Y=X_S-R(\lambda)X_0\),
\[
 R'(\lambda)=
 \frac{\mathbb E_{0,\rm flat}\!\left[Y\,\Phi(B,\omega)
       (\mathcal M-\mathbb E_{\rm flat}\mathcal M)\right]}
      {\lambda\,\mathbb E_{0,\rm flat}[X_0\Phi(B,\omega)]}
\]
at any point with nonzero separated calibration. Normalization derivatives in R remove any need to divide by \(M(B)\) individually. At a fixed pairing the inner and exterior factors of \(\Phi\) separate under \(\mathbb E_0\); the actual old-cube mark appears only on the inner side. This is an exact full-strength signed representation of the collective projected response. It provides no lower bound on the averaged denominator relative to the numerator, and a bound on unmarked occupation tails in the flat reference alone does not supply the missing control.

As an overlapping-loop exact check, take two triangles sharing a bond, with that bond occurring twice and the other four occurrences once. After integrating the degree-two sites, the flat moment is \(\mathbb E[(q_x\cdot q_y)^4]/16=1/128\). The pairing computation has three choices with two closed loops and six with one, giving \((3\cdot16+6\cdot4)/(24^2\cdot4^2)=1/128\), before the shared-edge factorial. On a simple k-cycle, each one-copy-all-bonds term has one pairing at every vertex, recovering \(\lambda^k4^{1-k}\mathrm{tr}_{\rm norm}A_C\,\mathrm{tr}_{\rm norm}B_C\), including the quartic value from the separate computation. The next question is whether the exterior Wilson loop moments suppress the paths that can correlate with the marked inner ratio, while controlling sign cancellations and the separated denominator. Unmarked diamagnetic dominance by itself does not show this or imply a period rate or mass gap.

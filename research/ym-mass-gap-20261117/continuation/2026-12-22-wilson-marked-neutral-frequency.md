# Positive-frequency bound for the marked Wilson neutral return

December 22 UTC · A2/C/D1 · fixed even periodic spatial torus, ordered-time compact SU(2) Wilson Hamiltonian in electric units. This tests whether the [nonzero bare root return](2026-12-22-wilson-root-neutral-magnetic-return.md) itself produces a divergent signed stress signal on its nominal quadratic frequency scale.

**Result.** For sufficiently high carriers in that root geometry, the exact, symmetrically root-marked signed source in the full continued kinetic cluster has bounded dissipative inverse-fifth weight in positive windows \(\omega\geq a g^2\) whose two absolute energies lie within \(M g^2\) of the bare cluster energy. Neither separation of the root states from other states in the cluster, nor absence of much smaller differences elsewhere, is assumed. Constants depend on the fixed regulator, period, label and window. This is an upper bound for a marked contribution, not for the entire unchanged source.

## 1. Label rigidity in the full kinetic shell

Keep the preceding geometry, actual physical Gauss Hilbert space and all plaquettes. Let \(E=8n(n+2)\), \(D=n+1\), \(P=1_{\{E\}}(K)\), and \(W\leq P\) be the projection for the precise eight high-weight links and trivial others. Thus \(W\) contains the full root intertwiner space, not a restriction to the two tested vectors.

A sequence of \(k\leq m\) fundamental plaquette multiplications changes each link weight by an integer \(\delta_\ell\), with \(\max|\delta_\ell|\leq m\), \(\sum|\delta_\ell|\leq4m\), and \(\delta_\ell\geq0\) on formerly trivial links. It does not matter if the path contains repeated faces, is disconnected, or has zero amplitude for some choices of recoupling. The change in electric energy is exactly
\[
 2D\sum_{\ell\ \mathrm{active}}\delta_\ell+
 R,\qquad R=\sum_\ell\delta_\ell^2+
                   2\sum_{\ell\ \mathrm{inactive}}\delta_\ell .
\]
Here \(0\le R\le4m^2+8m\), with equality \(R=0\) only if all labels are unchanged. If \(2D>4m^2+8m\), *every* such path returning to the full electric shell \(P\) must return to \(W\). This uses energy at both endpoints, not deletion of other states. In particular \(m=5\) is sufficient for the result and \(n\ge70\) suffices.

On an even torus, multiply a positively oriented link in direction \(i\) based at \(x\) by \((-1)^{\sum_{j<i}x_j}\) in the SU(2) center. Every plaquette receives a minus sign, including the wrapping ones because all sides are even. The resulting unitary \(Z\) commutes with \(K\) and gauge transformations, acts as one scalar on \(W\), and sends \(V\) to \(-V\).

## 2. Exact moving cluster, with no internal gap assumption

Use the [standard analytic Riesz projection and Kato transport](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf#page=122) for the entire finite-rank isolated \(E\)-cluster of \(H(g)=K+gV\). Here \(K\) has compact resolvent and integer energies on the fixed Gauss space; \(V\) is bounded. For small enough real \(|g|\), write \(U_g:P\to P(g)\) for its parallel isometry and \(A(g)=U_g^*H(g)U_g\). Parallel transport gives \(U_g^*U'_g=0\); hence \(A'(g)=U_g^*VU_g\) because the range of \(U_g\) is invariant and the terms involving \(U'_g\) vanish. No analytic choice of individual eigenvectors and no separation inside the cluster is used.

Write \(A(g)=EI+\sum_{k\ge1}g^k A_k\). Coefficients of \(P(g)\) from the resolvent series are sums/integrals of \(K\)-diagonal factors with exactly \(k\) factors of \(V\). In the transport ODE \(U'_g=[P'(g),P(g)]U_g\), convolution of degrees proves inductively that the \(k\)-th coefficient of \(U_g\) has the same path bound; the endpoints after forming \(A'\) and integrating lie in \(P\). Thus every \(A_k\) for \(k\le m\) preserves \(W\) by the energy argument, and reduces \(W\) by self-adjointness. Conjugacy by \(Z\) also transports exactly by uniqueness of the ODE, so \(ZA_kZ=(-1)^k A_k\) within \(P\). Odd \(k\le m\) vanish on \(W\). In finite-dimensional Hilbert–Schmidt norm this yields
\[
 \|[A,W]\|_2=O(|g|^{m+1}),\qquad
 \|(2g A'-4(A-EI))W\|_2=O(|g|^4).
\]
The second bound cancels the actual nonzero quadratic magnetic return, not a model in which the two root channels are decoupled. It is Taylor control in a fixed regulator, not a volume- or label-uniform perturbative radius.

## 3. True frequencies, original signed normalization and Gibbs weights

Use the original homogeneous signed scalar \(S=(gV-K)/\sqrt{N}\) with \(N\) the number of sites, and restrict it to the exact \(E\)-cluster. Mark it symmetrically by \(U_g W U_g^*\), so in parallel coordinates \(S_W=\{2gA'-A,W\}/(2\sqrt N)\). This is an auxiliary marked source, not a replacement claim. Put \(J=2gA'-4(A-EI)\). For an exact energy pair of \(A\), with eigenvalues \(\lambda_i,\lambda_j\), one has
\[
 (S_W)_{ij} =
 \frac{3((\lambda_i+\lambda_j)/2-E)-E}{\sqrt N}W_{ij}
 +\frac{\{J,W\}_{ij}}{2\sqrt N},\qquad
 (\lambda_i-\lambda_j)W_{ij}=[A,W]_{ij}.
\]
In particular the stationary offset \(-E\) is **not** discarded after marking; a marked stationary term need not be stationary. The full Hamiltonian's exact pair frequencies and original normalization are used.

For \(\lambda_i,\lambda_j\in[E-Mg^2,E+Mg^2]\), \(\omega=\lambda_j-\lambda_i\ge\eta>0\), the sum of squared matrix elements has an upper bound
\[
 \frac{C}{N}\bigl(|g|^8 + |g|^{2m+2}\eta^{-2}\bigr).
\]
Indeed the pair restriction reduces the Hilbert–Schmidt sum of the \(J\) term, while the coefficient of \(W_{ij}\) is bounded by \(E+3Mg^2\), and its allowable entries are bounded using the exact commutator divided by \(\eta\). The full Gibbs denominator \(Z_B(g)=\operatorname{Tr}_{\mathrm{phys}}e^{-BH(g)}\) is unchanged, not restricted to the cluster. For \(\omega>0\),
\[
 p_i-p_j \le B \omega\, e^{-B(E-Mg^2)}/Z_B(g).
\]
It follows that the marked positive dissipative inverse-fifth sum on these pairs is bounded by
\[
 \frac{CB e^{-B(E-Mg^2)}}{N Z_B(g)}
        \left(|g|^8\eta^{-4}+|g|^{2m+2}\eta^{-6}\right).
\]
At \(\eta=a g^2\), \(m\ge5\) pays both terms at fixed \(B>0\); the unweighted positive transition mass of the mark is \(O(|g|^8/N)\) on the same window. The bound includes exact eigenpairs with mixed bare composition; selectively ignoring resonant eigenvectors would not justify it. It does not assert nonzero weight on that window.

## 4. Scientific boundary and next test

This separates an actual neutral return from an infrared divergence at its nominal splitting scale. It does not control the complementary/root-unmarked source and its interference, smaller frequencies, all thermally occupied shells, a joint low-temperature and increasing-volume limit, or original isotropic transfer at the physical bare coupling. In particular the result cannot bound correlated exterior means or exclude hidden low states. The affine gapped higher-order collision control remains compatible: the estimate becomes nonuniform below its specified resolution. Maxwell and logarithmically soft physical spectra are not excluded by a bound on this one marked finite-regulator window. Physical normalization beyond the stated Hamiltonian convention is not claimed.

**Decision.** Keep the nonzero true magnetic return and the bounded marked contribution together. Do not pursue further large-carrier bare-coefficient improvements here: paying the unchanged source requires a coverage-and-interference estimate for the whole physical source, or an original-period physical-scale comparison that yields that directly.

[Exact internal replay](verify-wilson-marked-neutral-frequency-2026-12-22.mjs) tests periodic center signs, the energy rigidity arithmetic with signed changes and repeated hits, and the commutator-to-resolution identity in rational rotated energy bases including below-window near ties. The interacting statement follows from the proof, not the finite fixtures; this is not external referee review.

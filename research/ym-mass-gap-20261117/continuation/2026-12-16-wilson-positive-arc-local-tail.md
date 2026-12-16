# A local high-electric bound on both positive Wilson thermal arcs

December 16 UTC · Track A C/D1 · compact SU(2) at fixed spatial regulator, after the Hamiltonian time limit. This is a local thermal representation tail, not an estimate on small physical transition energies.

Let \(H=K-\sum_p g_p w_p\) be the actual Wilson Hamiltonian in the electric units of the preceding note, on the Gauss-invariant subspace, with \(w_p=\chi_1(U_p)/2\) and \(K_\ell(n)=n(n+2)/2\). Take an edge \(\ell\) occurring at most once in each face (ordinary cubic sizes at least three suffice). Let \(Q_N=1_{\{n_\ell\ge N\}}\), \(p_N=\operatorname{Tr}(Q_N e^{-BH})/\operatorname{Tr}e^{-BH}\), \(v=\sum_{p\ni\ell}|g_p|\). For \(1\le m\le N\), set \(R=2(N-m+1)\). At the original period \(B>0\),
\[
 p_N \le \min\left(1,e^{Bv}\left[
 \sum_{n\ge m}(n+1)^2e^{-Bn(n+2)/2}
 +\frac{(Bv)^R}{R!}\right]\right). \tag{1}
\]
No constant depends on spectator volume or on the strengths of the faces not meeting the marked edge. In particular for fixed \(B,v>0\) this gives \(p_N\le\exp[-(2-o(1))N\log N]\) by taking \(m\) of order \(\sqrt{N\log N}\) with sufficiently large constant depending on \(B\). This is an upper bound, not a matched asymptotic.

For an incident Wilson face, put \(D_N=w_p-(1-Q_N)w_p(1-Q_N)\). With the actual heat at both ends, for every original split \(0\le t\le B\),
\[
 \frac{\|e^{-tH/2}D_N e^{-(B-t)H/2}\|_2^2}{\operatorname{Tr} e^{-BH}}
 \ \le 4p_{N-1}. \tag{2}
\]
This gives a uniform high-label removal error for the local magnetic mark on the entire thermal contour, including either endpoint, without inverse heat, vacuum dominance or loss to an extensive partition function.

## Decoupled one-edge charge budget

Let \(H_0=K_\ell+H_{\mathrm{ext}}\) remove exactly the faces meeting \(\ell\) and leave the compact interacting exterior intact. Work first in the full tensor space. The Gauss trace is its trace with the Haar projector over all vertex transformations \(u\), so the \(n\)-edge sector of \(e^{-BH_0}\) has twisted link trace \(e^{-BK_\ell(n)}\chi_n(u_{\mathrm{start}})\overline{\chi_n(u_{\mathrm{end}})}\). The twisted exterior trace \(T(u)\) is nonnegative pointwise: it is the integral of the continuous nonnegative exterior Schrödinger heat kernel on the gauge-transformed diagonal. This follows from positive compact diffusion with a bounded real multiplication potential (Feynman–Kac); it is not positivity of spin-network matrix entries. The \(n=0\) sector contributes exactly \(\int T(u)\,du\); for any other sector its absolute trace is bounded by \((n+1)^2e^{-BK_\ell(n)}\int T(u)\,du\), since \(|\chi_n|\le n+1\). Consequently \(Z_0(Q_m)/Z_0\) is bounded by the first sum in (1). This step includes all exterior charges allowed by Gauss invariance; it does not replace them by vacuum and does not require factorization after imposing Gauss.

## Closed walks and a single thermal charge

Put \(W=\sum_{p\ni\ell}g_p w_p\). It shifts the chosen highest weight by exactly one up or down and has norm at most \(v\). The Haar-invariant center flip on this link commutes with \(H_0\), preserves Gauss invariance, and anticommutes with \(W\). In a simultaneous \(H_0\) and center-flip eigenbasis, diagonal entries of \(W\) vanish. Scalar Jensen for the spectral measure of \(H\) on each basis vector yields \(Z\ge Z_0\). This uses the common domain under bounded perturbation.

In the genuine positive-time Dyson trace with \(Q_N\), the label begins and ends at the same \(n\ge N\). With \(r<R\) magnetic steps it cannot visit a label below \(m\): going down below \(m\) and returning requires at least \(2(N-m+1)\) steps. Thus every intermediate heat factor in the short terms may be restricted to \(Q_m\). This is one exact operator identity under the trace, not a triangle bound over the set of charge paths. With heat lengths \(t_i\) summing to \(B\), Schatten Hölder gives absolute trace at most \(v^r Z_0(Q_m)\): each restricted heat factor has Schatten \(B/t_i\) norm \(Z_0(Q_m)^{t_i/B}\), while the \(W\)'s and endpoint projections use operator norms. The unrestricted bound on long terms is \(v^r Z_0\). The zero-duration factors use the infinity norm. These bounds also justify the trace expansion absolutely (one may approximate on the compact heat core, with the same dominating series). Integrating the simplex and using \(\sum_{r\ge R}x^r/r!\le e^x x^R/R!\) proves (1). For the stated exponent choose \(m=\lceil C\sqrt{N\log N}\rceil\) with \(BC^2/2>2\); then \(R=2N-o(N)\) and Stirling supplies the other term.

## Positive arcs without an inverse clock

For arbitrary projections \(Q,Q'\) and a bounded operator \(A\), Hölder and scalar convexity in an eigenbasis of \(Qe^{-tH}Q\) show
\[
 \|e^{-tH/2}QAQ'e^{-(B-t)H/2}\|_2^2/Z
 \le \|A\|^2 p(Q)^{t/B}p(Q')^{1-t/B}.
\]
Indeed, \(\operatorname{Tr}(Qe^{-tH}Q)^{B/t}\le\operatorname{Tr}(Qe^{-BH}Q)\); at an endpoint use the contraction norm of the projection. The general trace Jensen and Schatten ingredients are classical: [Hansen–Pedersen](https://arxiv.org/abs/math/0204049) and [Simon](https://doi.org/10.1090/surv/120). Here \(D_N=Q_{N-1}D_N Q_{N-1}\) by the actual one-step link selection rule, and \(\|D_N\|\le2\); (2) follows. Orthogonal spectral filtering in the physical \(H\) transition variables can only decrease this Hilbert–Schmidt error. This does not bound the retained low-label part of the complete signed mark.

## Adversarial interpretation and carry-forward

* Disconnected gapped extensive spectators make \(Z/Z_{\rm vac}\) large; (1) and (2) use the same thermal partition function and do not require it near one.
* The one-face inverse-bare-heat counterexample is consistent: a factorial upper is not Gaussian smoothing in the bare label and the proof includes no negative heat duration.
* The bound is ultraviolet. Massless transverse Maxwell, logarithmically gapless and hidden singlet controls are not excluded by local high-label tails. A physically light pair of states can live entirely below the retained label cutoff. Coherent fields and exterior means are not discarded by the derivation, but their **low**-label contributions are not bounded here.
* Constants are not uniform in arbitrary \(B,v\), or physical source renormalization. This is not a weak-continuum or native-step lattice-time estimate. Preserve the actual ordered limit; do not claim the inverse-5/2 moment. The next decisive question is whether a specifically interacting spatial or energy-difference mechanism cuts the **retained** neutral signed source, rather than another inversion or higher cutoff.

The [independent finite fixture](verify-wilson-positive-arc-local-tail-2026-12-16.mjs) enumerates closed walks, checks the thermal series tail and SU(2) twisted character budget, and tests the arc estimate with noncommuting rank-one cuts. The full-lattice and infinite-label assertions follow from the analytic argument, not finite truncation. No novelty or external referee claim.

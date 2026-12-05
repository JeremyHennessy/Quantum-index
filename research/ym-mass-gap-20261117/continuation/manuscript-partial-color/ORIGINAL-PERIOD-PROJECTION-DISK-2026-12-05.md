# Original-period coherent deletion at uneven noncommuting cuts

December 5, 2026 UTC. Additive Track B result, with a source obstruction directly relevant to Track A. Base f010ed69a6f91214bc1d888ad4b5b7899ba0a2ed. The frozen paper and the actual Wilson transfer are unchanged.

## The matched-period disk

Let A be a bounded positive injective operator with 0<Z=Tr(A^N)<∞, N>0. Let P_j be orthogonal projections, or more generally positive contractions, on the same Hilbert space. For r_j≥0, Σr_j=N, keep the order of the cuts and define
\[
S=\sum_j \frac{\operatorname{Tr}(A^N(1-P_j))}{Z},\qquad
d=1-\frac{\operatorname{Tr}\prod_{j=1}^m (A^{r_j}P_j)}{Z}.
\]
Then \( |d-c|\le c,\ c=S/(1+S)\). In particular \( |d|\le 2S/(1+S)\). The trace can be complex; the statement does not assume it is a probability. The unedited Gibbs trace is used everywhere. There is no loss exponent depending on the shortest gap.

### Proof on the finite spectral corners

Let ρ=A^N/Z, and use the unit purification ψ=ρ^{1/2} in the Hilbert-Schmidt space, with operators acting by left multiplication. For any sequence of positive contractions P'_j with unchanged individual costs, write v₀=ψ, v_j=P'_j v_{j−1}, \(d_0=\langle\psi,\psi-v_m\rangle\). Since \(1-P'_j\le 1-(P'_j)^2\), telescope and apply Cauchy–Schwarz:
\[
|d_0|^2\le S\sum_j\langle v_{j-1},(1-P'_j)v_{j-1}\rangle
\le S(1-\|v_m\|^2)
\le S(2\operatorname{Re}d_0-|d_0|^2).
\]
This is the stated closed disk. The same calculation without the last inequality yields
\[
\|v_m-\psi\|^2
=2\operatorname{Re}d_0-y^2\le 2\sqrt{S}\,y-y^2\le S,\quad y^2=1-\|v_m\|^2.
\]

For complex arc times z_j with Σz_j=N, Re z_j≥0, consider the analytic trace. At any vertex of the real simplex all real time sits in one arc. By cyclicity put that A^N first and move all imaginary factors A^{it} past the P_j, conjugating each P_j by a unitary commuting with A^N. The net imaginary power is zero. Thus on every imaginary translate of each vertex the trace obeys the disk just proved. The bound propagates to the full simplex by the three-lines lemma on strips joining real simplex points (induct on the number of vertices in a convex combination). Apply it to the trace defect minus c, not just the absolute defect. Indeed for fixed imaginary offset u with Σu=0, use \(z=v+\zeta(w-v)+iu\); the imaginary offsets on both strip boundaries remain admissible. Throughout the tube Schatten Hölder bounds the original normalized trace by one, using exponents N/Re z_j and operator norm on zero real arcs. This supplies global boundedness on each strip. No statistical interpretation of imaginary-time transfer products is used.

For the infinite-dimensional statement compress to increasing spectral corners E of A. Compressed projectors E P_j E are positive contractions; use \(1-P'_j\), not its square, for their costs. Gibbs trace and costs converge by trace-class convergence. Positive-time factors converge in Schatten N/r_j; bounded zero-time factors converge strongly together with adjoints. Products converge in trace using Hölder and finite-rank approximation in these finite Schatten ideals. This yields the same disk for the full trace. The positive spectrum condition is satisfied by the finite-volume physical Wilson midpoint transfer on the support in use; no claim about an infinite-volume Gibbs trace is required.

## One marked insertion and a two-mark negative control

Insert one bounded M at any cut, and allow it to subdivide an arc. Compare the edited trace with its unedited version, **both divided by original Z**. Its change is at most \(\|M\|\sqrt{2S}\). At every tube vertex the cyclic word splits into left and right products of conjugated contractions around the conjugated M. Use \( \|v-\psi\|\le\sqrt{S_{\rm side}}\) on each side, reversing the order for the left adjoint; both products have norm at most one. The estimate is \(\|M\|(\sqrt{S_L}+\sqrt{S_R})\), and three-lines and spectral approximation apply as above. An expectation normalized by the edited trace would separately need a lower bound and the partition correction.

Two bounded centered marks cannot obey this estimate with the same unmarked costs uniformly in the cut positions. Take \(A=\operatorname{diag}(1,t)\), \(P=\operatorname{diag}(1,0)\), and the self-adjoint swap X, \(0<t<1\). For \(0<h<r<N/2\), inserting \(P\) into \(A^{N-r}X A^{r-h}P A^h X\) loses exactly \(t^r\) in the trace, while the marginal deletion cost is \(t^N/(1+t^N)\). The ratio of normalized defect to \(\sqrt S\) diverges as t→0 even with distinct cuts and bounded source norms. This is an abstract two-state negative control, not a claim about the actual stress tensor. It identifies the need for source-conditioned or source-weighted cut costs for two marks. For a separate sharpness check, pure-state alternating ±θ line projections in two dimensions give coherent defect \(1-\cos^2\theta(\cos 2\theta)^{m-1}\sim(2m-1)\theta^2\), with \(S\sim m\theta^2\). Approximate the pure Gibbs state by strictly positive diagonal states at the real simplex vertex. The linear factor 2 cannot be improved uniformly for small S and arbitrary m.

## Exact Wilson scope and prior art

On the compatible finite-period genuine Wilson midpoint, insert the allowed gauge-invariant retention projection at each exact cut, with no changes to the uncut transfer or its partition normalization. The existing [geometric one-cut result](BUFFERED-MIDPOINT-QUADRATIC-DELETION-2026-12-03.md) supplies \(\|(1-P_j)A^{1/2}\|_{2N}\le Z^{1/(2N)} r_{m_j}\) on its hypotheses (here P_j is retention, not the excluded projector used there). Factoring the Gibbs cut weight as \(\|A^{(N-1)/2} A^{1/2}(1-P_j)\|_2^2\) and using Hölder gives \(S\le\sum_j r_{m_j}^2\); for N=1 use the identity for the zero power. Cut costs may therefore vary, and this comparison only needs the individual original-period marginals. This does not improve the older bound where the older actual source-clearance estimates already apply, and does not manufacture small marginals for arbitrarily many cuts or control a normalized signed stress pair. No individual eigenvalue, gap, D1 moment, exterior-mean covariance, or continuum estimate follows.

[Gao, Theorem 1](https://arxiv.org/pdf/1410.5688#page=3) bounds the probability of failed successive projective measurements, not a cyclic thermal amplitude with unequal positive arcs. [O'Donnell–Venkateswaran, Theorem 1.3, §2 and §3.6](https://arxiv.org/pdf/2103.07827) already provides the sequential geometry and the alternating-line sharpness example for failure probability. The elementary Hilbert-space calculation here is in that established family; we do not claim it or the example as original. The added step is simplex interpolation for the coherent original-period trace and its application to the actual nonreducing Wilson cuts. The [existing primary seam audit](SYMMETRY-SEAM-PRIOR-ART-2026-12-04.md) documents commuting Wilson symmetry cuts; those do not produce an error estimate for these nonreducing cuts. Originality of the combined bound unconfirmed; readiness B unchanged.

**Verification:** separate internal referee checked both bounds, the compression/analytic extension and the exact two-mark control. The [fixture](verify-original-period-projection-disk.mjs) ran 16,240 exact finite rational checks of the real-axis disk and the distinct-cut two-mark counterexample. These checks supplement the proof and are not external review.

# Joint roughness through a growing number of actual Wilson blocks

2026-12-02 UTC. A finite-regulator estimate for the selected compact SU(2) Run. It does not apply at fixed output scale with arbitrarily fine input, or establish a physical correlation rate.

## Deterministic ancestry and independent noise alarms

Fix output level \(m\), bare-input level \(N=m+k\), and one admitted period index \(p\). Write \(L_j=\mathrm{block}(j)\), \(J_j^+=J(j+1)\), and \(H_j=(2(J_j^++3)+1)L_j\). The [all-tag predictor bound](2026-12-02-actual-block-predictor-fine-witness.md) and bi-invariant triangle inequality give
\[
 d_j(f)\le A_j\max_{g\in{\cal B}_j(f)}d_{j+1}(g)
                    +4\max_{e\in\partial f}\mathrm{chord}(W_{j,e}),
 \qquad A_j=\max(2,864H_j^2),
\]
where \(d_j\) denotes a plaquette chord and \({\cal B}_j(f)\) is a deterministic padded predictor footprint. This holds for every allowed tag, so the witness does not require either independence or locality of the complete tag law. Recursively retain all those possible plaquettes, and the four noises for every retained non-bare plaquette.

For clarity about the padding, use unwrapped boxes and \(D_i=\prod_{j=m}^{i-1}L_j\). Start with a radius \(r_m=O(1)\) that covers the target including its edge endpoints. At the next level one can use \(r_{i+1}=L_i r_i+C(J_i^++4)L_i\), with a fixed \(C\) for face endpoints, neighbor predictor anchors and chart padding. Centers are coordinate embeddings of the original target base. The stage-\(i\) box expressed in finest coordinates thus has radius bounded by
\[
 \frac{D_N}{D_i}r_i
 \le D_N\left(r_m+C\sum_{j=m}^{N-1}\frac{J_j^++4}{D_j}\right)
 \le C' D_N(4+\max_{m\le j<N}J_j^+),
\]
because \(D_j\ge3^{j-m}\). Round up with a strict buffer to an even multiple of \(D_N\) for the full tile side \(b_{\rm tile}\); this changes only the constant. Each selected target occupies its own aligned tile, at a compatible coarse-grid location with the requisite strict padding. Both the bare faces and the embeddings of all relevant noise edges are strictly inside the tile. Thus different target tiles share no noise variable. Arbitrary nearby placements are not covered. Require \(2b_{\rm tile}\mid \mathrm{side}(N,p)\); for example it suffices to require \(2b_{\rm tile}\mid \mathrm{period}(p)\). The [native page](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Price/Waits.lean#L86-L104) yields infinitely many such \(p\) for fixed \(m,N\); this does not change a prescribed volume order or assert the result on every period list.

With \(P=\prod_{j=m}^{N-1}A_j\), put \(u=\theta_m/(10P)\). If every retained bare chord and every retained noise chord is at most \(u\), the output is at most
\[
 uP+4u\sum_{i=m}^{N-1}\prod_{j=m}^{i-1}A_j
 \le 5uP=\theta_m/2 .
\]
The prefix sum is at most \(P\), because each remaining factor is at least two. In particular a rough target implies the union of two alarms: some internal bare face exceeds \(u\), or some retained noise exceeds \(u\).

For each \(j\) the [actual central kernel](2026-12-02-stopped-wilson-noise-and-flag-density.md) can be sampled as \(W_{j,e}Q_{j,e}\), where the entire independent stage-noise array is drawn from its deterministic-in-\((N,p,j)\) product law, independently of the bare field and the previously revealed random variables. Generate the tags from their normalized conditional law before revealing that stage's noise, using separate randomness. Equivalently presample all noise arrays and the bare field independently. Future tags may depend on already revealed noises; no conditional independence given all tags is asserted or used. The noise alarms are functions only of the deterministic selected arrays and are therefore mutually independent across tiles and jointly independent of the bare alarms. We may even count all noise edges in the embedded boxes at each stage, at most \(Ck b_{\rm tile}^4\) per tile. By the SU(2) Haar-tail estimate and the actual shooting band, every noise alarm is bounded by
\[
 \delta=\min(1,Ck b_{\rm tile}^4\exp[-c\widehat\beta_m u^2]).
\]

The corresponding bare event is gauge invariant and implies an internal Wilson price of at least \(u^2/2\); no union over locations is required. Apply the [even-slab chessboard](2026-12-02-bare-periodic-joint-circulation-chessboard.md) to these bare alarms, and not to any effective blocked law. For any subset of \(s\) target tiles their joint bare-alarm probability is at most \(q^s\), with
\[
 q=\min(1,\exp[-c\widehat\beta_m u^2+
                            Cb_{\rm tile}^4\log(2+\widehat\beta_m)]).
\]
Here \(\beta(N,p,N)\) of the bare action is comparable to \(\widehat\beta_m\) in the range proved below. Split each rough target according to bare or noise alarm and sum over the subsets. For \(M\) selected targets in distinct padded tiles,
\[
 \mathbb P(\text{all selected output plaquettes rough})\le(q+\delta)^M .
\]
This is a probability bound under the actual blocked marginal, not a factorization of that marginal.

## Depth under the selected clock

Write \(B=\widehat\beta_m\), \(z=\log\log B\). For \(k\le z/5\) and sufficiently large \(m\), all \(\widehat\beta_j\in[B,2B]\) for \(m\le j\le N\): a first crossing of \(2B\) would contradict the increment bound \(0\le\widehat\beta_{j+1}-\widehat\beta_j\le C\log\log(2B)\) before that crossing, since \(kC\log\log(2B)=O(z^2)=o(B)\). This uses the exact hatted identity and [attached length payment](2026-12-02-actual-clock-flat-predictor-control.md), not a replacement choice of clock. Moreover \(J_j^+\le C\sqrt{\log L_j}\), so uniformly \(\log L_j\le z+o(1)\), \(\log A_j\le 2z+O(\log z)\), and \(\log b_{\rm tile}\le kz+O(\log z)+o(k)\). The chosen monitor has \(B\theta_m^2=\exp(2z^2)\). It follows that
\[
 \log(Bu^2)\ge (6/5-o(1))z^2,\qquad
 \log(b_{\rm tile}^4\log(2+B))\le(4/5+o(1))z^2 .
\]
For all sufficiently large \(m\), these two estimates give \(q+\delta\le \exp[-c'\exp(z^2)]\), after absorbing fixed constants and the logarithm of the noise union prefactor. Constants and the sufficiently-deep cutoff are uniform over the admitted depths \(1\le k\le z/5\), compatible periods, and number of selected tiles.

The relation to [Fröhlich–Israel–Lieb–Simon](https://repo-archives.ihes.fr/FONDS_IHES/I_Prepublications/FROHLICH/1978-1980/P_78_224/P_78_224.pdf) is the bare dissemination step. Here the local deterministic ancestry and independent alarms transmit that step through the exact random kernels without assuming their effective action is reflection positive. The exponent \(1/5\) is sufficient, not claimed optimal.

In particular, this is not an estimate uniform in \(N\) at a **fixed** output \(m\), nor one for overlapping tiles, a signed deletion ratio, a source-weighted physical-distance covariance, or a mass gap. As \(m\to\infty\) in the range used here, the ancestry tile itself shrinks in physical units: its physical side is at most \(C(4+\max J_j^+)a_m\), with \(a_m=(\prod_{j<m}L_j)^{-1}\) in the native scaling, and \(\widehat\beta_m\) is affine in \(\log(1/a_m)\). The next proof obligation is to replace the multiplying deterministic loss by a law-sensitive curvature estimate that can survive \(N\to\infty\) at a fixed output scale.

Independent internal review checked the clock bootstrap, disjoint alarms, and compatible padding. The accompanying [integer fixture](2026-12-02-multiblock-ancestry-fixture.mjs) passed 2,039 alignment, padding and propagation checks; it is not a Wilson simulation.

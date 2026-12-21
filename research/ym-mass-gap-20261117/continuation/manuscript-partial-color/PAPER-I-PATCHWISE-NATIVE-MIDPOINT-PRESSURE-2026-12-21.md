# Paper I — local coefficient budget at all original Wilson kinetic midpoints

December 21 UTC · Track B1 · additive internal result. Frozen manuscript and readiness B unchanged.

## Native extension

Use exactly the compact isotropic SU(2) torus, \(\beta\ge1\), compatible spatial lengths and temporal count \(N\) of [Appendix A](MANUSCRIPT.md). Use the original Gauss-projected transfer \(T=R^*R\) and original normalized path measure. Insert a midpoint \(W_k\) between exactly the two positive \(C^{1/2}\) roots in native step \(k\); integrate it out to recover the original theory. Let \(J=1+\log(2+\beta)/N\). For arbitrary deterministic, nonnegative coefficients \(v_{kp}\le v_0\) at native midpoints and spatial faces, including overlapping plaquettes and arbitrary empty steps, there are absolute constants \(v_0,C>0\) depending only on the fixed tiling and bridge constants such that
\[
 1\le \mathbb E_{\rm mid}\exp\!\left(\beta\sum_{k,p}v_{kp}h_p(W_k)\right)
 \le \exp\!\left(CJ\sum_{k,p}v_{kp}\right).
\]
This estimate counts the actual sum of coefficients, not the maximal marked slice times \(N\), and does not multiply separate per-slice probabilities. The \(N\) in its denominator is the original intact period, not a doubled or altered period.

**Proof.** In a step with left endpoint \(U\), the compact product triangle from Appendix A bounds the marked action by \(5\beta\sum_p v_{kp}h_p(U)+\beta\sum_e d_{ke}h(W_{ke}^{-1}U_e)\), where \(d_{ke}=5\sum_{p:e\in p}v_{kp}\). The triangle is invariant under reversal of a link: inversion and unitary translation preserve its chord distance. At a fixed spatial link there are at most four distinct spatial faces, so \(d_{ke}\le20v_0\) and \(\sum_e d_{ke}=20\sum_p v_{kp}\). Perform the Gaussian-free link bridge of Appendix A, choosing the bridge exponent \(\theta_{ke}=d_{ke}/\kappa\) when \(d_{ke}>0\), with \(\kappa>0\) a fixed allowed small root moment exponent; set \(\theta_{ke}=0\) at an unmarked link and then use the exact convolution. Keeping the factor in the proof, rather than replacing it by a uniform constant, gives
\[
 Z_\beta \int p_\beta(W^{-1}U_e)p_\beta(W^{-1}V_e)
   e^{d_{ke}\beta h(W^{-1}U_e)}\,dW
 \le e^{C_0\theta_{ke}}\exp[-(1-\theta_{ke})\beta h(U_e^{-1}V_e)].
\]
Indeed \(c_\beta^{1-\theta}\) contributes \(Z_\beta^{-(1-\theta)}\) and the other Hölder factor contributes \((\sup p_\beta\,\mathbb E_{p_\beta}e^{\kappa\beta h})^\theta\); after multiplying by \(Z_\beta\), the prefactor is \((Z_\beta \sup p_\beta\,\mathbb E_{p_\beta}e^{\kappa\beta h})^\theta\). It is uniformly bounded to the power \(\theta\), tends to one with \(\theta\), and the unmarked case is equality. This power is necessary for a bound continuous at the zero profile.

These positive bridge majorants can be multiplied **pointwise** before the full original gauge and endpoint integration. Gauge invariance leaves one relative site gauge per step; left-site action is unchanged and \(U^{-1}V\) in the relative gauge is the corresponding original temporal plaquette. A left spatial plaquette is charged only by its outgoing step (not on both neighbors); a temporal face corresponds to one link in its step. Hence the comparison is exactly to the original periodic native Wilson moment with coefficients \(5v_{kp}\) and \(\theta_{ke}\), bounded and with total at most \((5+20/\kappa)\sum v\). Choose \(v_0\) so both are in the allowed small-tilt range of Appendix A, §1, as well as \(20v_0/\kappa<1/2\). Apply that native weighted bound and retain its actual normalized denominator. No operator-order assertion follows from the pointwise kernel inequality. The lower bound is because the integrand is at least one.

## Exact consequence for the earlier all-seam requirement

Let \(S_i\) be specified nonempty sets of distinct midpoint faces in one step each, and \(D_i=\{\beta\sum_{p\in S_i}h_p(W_{k_i})>K_i|S_i|\}\). If a midpoint face belongs to at most \(r\) of the \(S_i\), take \(v_{kp}=(v_0/r)\sum_{i:(k,p)\in S_i}1\). Then
\[
 \Pr_{\rm mid}(\bigcap_i D_i)\le
 \exp\!\left[-(v_0/r)\sum_i (K_i-CJ)|S_i|\right].
\]
The repeated Theorem 2 event is the special case \(r=1\), with the same \(S\) at all \(N\) seams. For \(\log(2+\beta)/N\le B_0\) and sufficiently large \(K\), this gives \(q_N(D)\le\exp[-c|S|]\), uniformly along arbitrarily long compatible periods at fixed regulator. The [previous pressure reduction](PAPER-I-REPEATED-NATIVE-PRESSURE-2026-12-21.md) converts this same input into the low-band, qualified blank and one-step conclusions. Adjacent or spatially overlapping patches need no independence. For a collection of \(M\) equal-cost tests with uniform rare factor \(q<1\) and multiplicity bound \(r\), at least \(k\) failures have probability at most \(\min(1,{M\choose k}q^k)\); here \(q\) already includes \(r\). This does not assert stochastic domination for arbitrary increasing events. Geometry for the separate deterministic Haar cap or signed stencil is not relaxed.

## Attribution and limits

* [Biskup, Theorem 5.8, equations (5.34)–(5.35)](https://www.math.ucla.edu/~biskup/PDFs/papers/Biskup-Prague-notes.pdf#page=44) already proves block product/event dissemination from reflection positivity. It is stronger in its abstract choice of block event. It leaves the fully disseminated pressure on the right as an input. Our weighted comparison uses the known dissemination mechanism; it does not derive a new chessboard inequality.
* [Tomboulis–Yaffe, §II, pp. 315–316, (2.6)–(2.7)](https://scispace.com/pdf/finite-temperature-su-2-lattice-gauge-theory-530spmhqyk.pdf#page=3) already applies that mechanism to actual finite-period compact SU(2) Wilson measures (anisotropy allowed). Their block data are entire columns of time links or pairs of columns; §IV, (4.7), uses dissemination for the high-temperature cluster expansion. These displayed statements do not give the cost of a local spatial plaquette of the *convolution-root midpoint*, weighted uniformly at weak isotropic coupling. Conversely the present scalar nonnegative mark bound says nothing about their Polyakov-loop, twist or high-temperature conclusions. It pays the right-hand partition cost by a separate link bridge and exact original-time action estimate; the auxiliary midpoint is not a plane of the original lattice. Do not assume that an arbitrary positive midpoint factorization imports a quantitative original-plane bound.
* [Kent](https://doi.org/10.1112/plms/s3-35.2.359) and Appendix A provide the central root and analytic link inputs; no claim of priority for those ingredients. The precise extension here is the weighted overlapping-patch comparison, retaining the bridge normalization to power \(\theta\) and the original periodic partition. Priority relative to the two specific cited chessboard results is distinct in conclusion; wider originality remains unresolved. Readiness B.
* A shared neutral component can pass through arbitrarily many local windows while all rare-action tests are false. Indeed any law supported on actions below threshold satisfies all of these tail conclusions, whether its bounded retained field is common across space or independent. Thus the cost does not control the normalized signed stress covariance, determine near-degenerate spectral weight, pay the inverse-\(5/2\) moment or imply any physical gap. It does not displace gapped or gapless controls already in the register.

[Internal exact replay](verify-paper-i-patchwise-native-midpoint-pressure-2026-12-21.mjs) checks quaternion plaquette inequalities, wrapped link incidence and the counting debit. These are structural checks, not numerical tests of the gauge bridge or independent external review.

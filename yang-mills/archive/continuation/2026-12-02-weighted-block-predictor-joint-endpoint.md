# Weighted predictor control avoids the tiny maximum-witness threshold

2026-12-02 UTC. Exact conditional progress for the actual pinned patch. This supplies a joint bound in terms of an explicit fine-input observable; it does not assert that the observable is small under the already blocked law.

## The warning: small-threshold fine witnesses can be common

The [deterministic predictor bound](2026-12-02-actual-block-predictor-fine-witness.md) implies a fine witness above \(u=\theta/(864H^2)\) whenever the prediction is above θ. It does not imply that the witness is rare. Indeed, on an already blocked fine input, condition on that earlier block's fine fields and tags. Its output links are independent with densities at most \(1/Z(\Lambda)\) against Haar if its noise penalty coupling is at most \(\Lambda\). For one plaquette, hold three links fixed; integrating the other gives
\[
 \Pr(\mathrm{chord}\le u\mid\mathrm{earlier\ input,tag})\le
 \min\!\left(1,\frac{2u^3}{3\pi Z(\Lambda)}\right)=:b(u)
\]
for SU(2), because the Haar price density is \((2/\pi)\sqrt{x(2-x)}\) and \(x=\mathrm{chord}^2/2\). The cap estimate is uniform in the predictor. For M disjoint fine plaquettes the joint chance that all of them are *above* u is therefore at least \((1-b(u))^M\). If \(u\sqrt{1+\Lambda}\ll1\), this lower probability per plaquette is near one by the noise normalization asymptotic in [the previous result](2026-12-02-stopped-wilson-noise-and-flag-density.md). This conditional screen does not assert actual numerical clock sizes, but precludes treating arbitrarily lowered witness thresholds as automatically rare. It suggests controlling an average over the actual connector ensemble instead of iterating the maximum-norm implication.

## Average exact connector mismatch, retaining both branches

At the selected block step condition on the fine field U and **all site frame tags**. The remaining bond tags have independent conditional laws by the [actual likelihood factorization](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L36-L51) and the normalization of each tag mass. For an edge e let \(Y_e(x)\) be the raw connector at offset x, and \(w(x)\) the [pinned patch weight](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L83-L97). Identify SU(2) with unit quaternions and set \(M_e=\sum_x w(x)Y_e(x)\). From the [actual bond cost and branches](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L157-L185), the minimum cost is \(B_e=1-|M_e|\). The actual prediction \(Q_e\) equals the optimizer in the admitted best branch or equals \(Y_e(r)\) at a bond tag r sampled with law w. The exact squared chord mismatch averaged over x and over this branch's bond tag is
\[
 \mathbb E_{\rm bond}\sum_x w(x)\,\mathrm{chord}(Y_e(x)Q_e^{-1})^2
 =\begin{cases}
 2B_e,&\text{best},\\
 2(1-|M_e|^2),&\text{fallback}
 \end{cases}
 \le4B_e.
\]
The fallback formula is just independence of two offsets sampled from the same probability law. Reversing an edge has the same metric mismatch. No worst-case multiplier of the number of offsets is used.

## Common-offset frame cancellation and the actual joint endpoint

Go around a coarse plaquette p using the same offset x for its four raw connectors, inverting the requisite two. The endpoint frame factors cancel exactly, leaving a conjugate of the ordinary fine offset \(L\times L\) Wilson loop \(W_p(x)\). This identity only compares raw connectors at a common x; actual bond tags still use the specified independent choices. By the triangle inequality and bi-invariance, the chord of the ordered product of the actual four Q links is at most the common-offset Wilson-loop chord plus the four separate mismatches. Define
\[
 H_p(U,\mathrm{site\ tags})=
 5\sum_x w(x)\mathrm{chord}(W_p(x))^2+20\sum_{e\in p}B_e .
\]
Averaging the squared five-term inequality gives \(\mathbb E_{\rm bond}\mathrm{chord}(Q_p)^2\le H_p\). Equivalently Minkowski bounds its square root by \((\sum w\,\mathrm{chord}(W_p)^2)^{1/2}+2\sum_e\sqrt{B_e}\). Both statements are for the same deterministic U and site tags.

For edge-disjoint coarse faces the remaining bond-tag plus noise variables are independent conditional on U and the fixed site tags. Using the [actual noise threshold](2026-12-02-stopped-wilson-noise-and-flag-density.md) at output threshold θ, let \(\delta=\min(1,4C e^{-\lambda\theta^2/256})\). The exact upper target for a specified set P of edge-disjoint bad output faces is
\[
 \Pr(\text{all }p\in P\text{ bad})
 \le \mathbb E_{U,\mathrm{site\ tags}}
   \prod_{p\in P}\min(1,4H_p/\theta^2+\delta).
\]
This binds the entire joint question to normalized fine input and actual frame tags. A single-face mean, even if small, does not in general bound the product exponentially in |P|. In particular this does not infer a bare Wilson chessboard bound for an already blocked fine field. A deterministic area estimate for \(W_p(x)\) can be poor when L increases; it should not be inserted as a substitute for curvature cancellation or a real weighted bound. Conditional closure for connected support covers requires additional geometry and signed deletion control beyond the displayed disjoint-face event.

The [weighted quaternion fixture](2026-12-02-weighted-block-predictor-fixture.mjs) checks 4,096 mixtures of connector branches exactly enumerated over their discrete tag spaces, plus the fallback mismatch arithmetic. Internal independent review checked the conditional probability, common-offset cancellation and cap estimate. The next concrete task is to control the actual averaged fine Wilson rectangles and the four bond dispersions jointly, rather than attempting further tiny-threshold witnesses. No achieved geometric decay, signed cover ratio, trace inverse moment, or mass gap is asserted.

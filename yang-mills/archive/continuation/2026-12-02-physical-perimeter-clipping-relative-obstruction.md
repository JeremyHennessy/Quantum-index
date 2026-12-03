# Rare clipping can change a physical-perimeter Wilson signal by an unbounded relative factor

2026-12-02 UTC. This is an exact **finite-noise, final-layer** control on simple Wilson loops in the actual compact SU(2) kernel, followed along the selected clock. It shows why small unweighted clipping error is not enough for an observable with a very small signal. It does not apply the conclusion to the normalized stress trace.

## Exact last-layer factor, with any earlier predictor

Fix the actual predicted field Q at output level m. The added group elements on distinct positive links are independent central noise with rate \(\lambda_m=b_{\rm kernel}\beta(N,p,m+1)\). For a simple loop C traversing n distinct links, let \(w(U_C)=\tfrac12\operatorname{Tr} U_C\) in the fundamental representation. Conditional on Q, every left noise or inverse noise has matrix mean \(rI_2\), \(r=E\cos|\log W|\). Integrating one edge at a time yields
\[
 E[w(V_C)\mid Q]=r^n w(Q_C).
\]
Choosing the clipped law that sets \(W=1\) when its chord exceeds fixed u changes only \(r\mapsto r_u\), with
\[
 r_u-r=E[(1-\cos|\log W|){\bf1}_{\{\mathrm{chord}(W)>u\}}].
\]
This identity does not require flatness or any approximation of Q. For two edge-disjoint loops of lengths n and n', conditional covariance is zero, since the last-layer arrays are independent given the full prediction. Their unconditional covariance is \(r^{n+n'}\) times the covariance of the predicted traces. The same identity holds for the clipped final layer with the same latent prediction and all preceding steps unchanged. This is not a statement about repeated-link words or changing inherited layers.

On the annulus \(u<\mathrm{chord}\le2u\), price \(1-\cos|\log W|\) is at least \(u^2/2\) and at most \(2u^2\). The Haar annulus has positive mass and the normalizer is at most one. Consequently \(r_u-r\ge c_u e^{-2\lambda_m u^2}\). Both \(1-r\) and \(1-r_u\) are bounded above and below by fixed positive multiples of \(1/\lambda_m\) for large \(\lambda_m\) and fixed small u: use the actual [Haar Laplace density](2026-12-02-stopped-wilson-noise-and-flag-density.md), and for the lower bound a shell of principal angle between \(\lambda_m^{-1/2}\) and \(2\lambda_m^{-1/2}\), which is kept by clipping and has uniformly positive probability.

## Fixed physical perimeter separates absolute and relative loss

Take \(m\to\infty\) and choose such embedded loops with \(n_m\asymp a_m^{-1}\), for example lattice rectangles with positive limiting side lengths. Choose any admitted \(N>m,p\) permitting the embeddings. The selected clock and actual shooting band imply
\[
 c\log(1/a_m)\le \lambda_m
  \le [2b_{\rm kernel}s+o(1)]\log(1/a_m),
\]
where \(s\) is the hatted slope and \(\log L_m=o(\log(1/a_m))\) by attached payment. Choose a fixed u small enough that \(4b_{\rm kernel}s u^2<1\), with strict margin. Then \(n_m(r_u-r)\to\infty\), so
\[
 (r_u/r)^{n_m}\longrightarrow\infty,\qquad
 r_u^{n_m}\longrightarrow0,\qquad r^{n_m}\longrightarrow0.
\]
For example, conditioned on the specified flat prediction \(Q_C=1\), both exact conditional expected traces vanish, but their ratio diverges. No nonzero probability of exactly this predictor is needed or inferred; the relative factor is algebraically the same whenever the original conditional expectation is nonzero. For edge-disjoint loops with nonzero latent covariance, the relative factor likewise applies to that covariance. Without separate qualification of the observable normalization, absolute termwise clipping bounds such as the [weighted flat germ comparison](2026-12-02-global-noise-cap-fails-weighted-germ-clipping.md) do not justify a physically normalized transfer.

Dividing by \(r^{n_m}\) removes the conditional mean attenuation but introduces large conditional variance for a single loop. Indeed \(w(U)^2=(1+\chi_{\mathrm{ad}}(U))/4\) by SU(2) character multiplication. In the real three-dimensional adjoint representation last-layer noise has scalar mean \(r_{\mathrm{ad}}I_3\), with \(1-r_{\mathrm{ad}}\asymp\lambda_m^{-1}\) and \(0<r_{\mathrm{ad}}<1\) at deep m by the same small-angle shell. Thus \(E[w(V_C)^2\mid Q]=[1+r_{\mathrm{ad}}^{n_m}\chi_{\mathrm{ad}}(Q_C)]/4\to1/4\) uniformly in Q, while the conditional squared mean tends to zero. The variance after division is \((1/4+o(1))r^{-2n_m}\). This is a specific barrier to undoing raw long-loop washout by scalar rescaling of individual noisy loops, not an impossibility result for local stress packets or other collective observables.

Independent internal review checked the rate, conditional factor, and clipping obstruction. An [explicit conditional-moment fixture](2026-12-02-conditional-loop-noise-moments-fixture.mjs) passed 72 checks for clipped and unclipped discrete central-moment designs, including both edge orientations and noncommuting predictions.

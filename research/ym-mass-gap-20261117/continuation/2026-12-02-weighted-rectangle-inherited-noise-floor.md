# Earlier block noise can saturate the weighted rectangle test

2026-12-02 UTC. This tests the specific bound in the [weighted predictor endpoint](2026-12-02-weighted-block-predictor-joint-endpoint.md) against the actual law of its input, not a synthetic fine Gibbs law. It gives an explicit criterion for when the test loses information. No choice of the real clock is inferred from the criterion.

## Exact law of a fine rectangle on an already blocked field

At a step m with \(N>m+1\), the input to this step is itself the output of step m+1. Condition on the fine fields and **all** tags of that earlier step. The fine link variables used by step m are then \(V_e=W_eQ_e\), with fixed earlier predictors \(Q_e\) and independent SU(2) noise \(W_e\) with density \(\rho_\lambda=e^{-\lambda\,\mathrm{price}}/Z(\lambda)\), \(\lambda=b\beta(N,p,m+2)\). This is exactly the [pinned product law](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L53-L72) at that step; the symbol λ here is not the last-step noise parameter in the preceding note.

Take an embedded rectangle with L distinct edges along each of four sides, no edge repeated, and put \(\ell=4L\). Move each deterministic Q factor to the right in its oriented boundary product. This conjugates each independent noise by a deterministic matrix; reversed edges also invert their noise. The noise is central and inversion invariant, so the actual rectangular holonomy conditional on this earlier input is the product of \(\ell\) independent same-law noises times the deterministic predicted rectangular holonomy. Its Haar density is a right translate of the group convolution \(\rho_\lambda^{*\ell}\). This applies at every comparison offset, though loops at different offsets need not be independent.

For fundamental SU(2) and \(\lambda>0\), \(\rho_\lambda\) has character expansion \(\sum_{j\ge0}(j+1)r_j(\lambda)\chi_j\), where \(r_j=I_{j+1}(\lambda)/I_1(\lambda)\); hence the conditional rectangular law has the uniform density upper
\[
 M(\lambda,\ell)=1+\sum_{j\ge1}(j+1)^2 r_j(\lambda)^\ell.
\]
At λ=0 it is Haar. The conditional mean of the half trace is \(r_1(\lambda)^\ell\) times the predicted half trace. In particular the conditional expected squared chord is at least \(2(1-r_1(\lambda)^\ell)\), even if the entire predicted rectangle is flat.

## Supremum bound at the diffusion scale

There is an elementary representation tail bound. Set \(y_\nu(x)=I_{\nu+1}(x)/I_\nu(x)\), integer \(\nu\ge1\). The [modified Bessel recurrences](https://dlmf.nist.gov/10.29) yield \(y_\nu'=1-(2\nu+1)y_\nu/x-y_\nu^2\). Its positive zero as a function of y is \(b_\nu(x)=\exp[-\operatorname{arsinh}((\nu+1/2)/x)]\), strictly increasing in x. At small x, \(y_\nu\sim x/(2\nu+2)<b_\nu\sim x/(2\nu+1)\); at any hypothetical first contact the derivative of \(y_\nu-b_\nu\) would be \(-b_\nu'<0\). Hence \(y_\nu<b_\nu\), and multiplying these order ratios gives
\[
 r_j(\lambda)\le
 \exp\!\left[-\sum_{\nu=1}^j\operatorname{arsinh}((\nu+1/2)/\lambda)\right]
 \le e^{-c\min(j^2/\lambda,j)}.
\]
For example, the last half of the indices and \(\operatorname{arsinh}x\ge\min(x,1)/\sqrt2\) give an absolute c>0. Splitting the j sum at λ and comparing the first part to a quadratic exponential integral and the second to a geometric tail yields
\[
 M(\lambda,\ell)\le C[1+(\lambda/\ell)^{3/2}].
\]
The actual stopped coupling may be used directly in the convergent defining sum. An SU(2) Haar cap of chord radius u has measure at most \(2u^3/(3\pi)\), by the normalized quaternion cap calculation. Uniformly over the earlier predictors, the conditional chance of the rectangle having chord at most u from identity is thus bounded by \(C u^3[1+(\lambda/\ell)^{3/2}]\), also capped by one. In particular this controls the noise after traversing the full rectangle, not just one link.

## What it does to the proposed capped bad-flag moments

For a given coarse face p let \(A_p=\sum_x w(x)\mathrm{chord}(W_p(x))^2\), the fine rectangular contribution to \(H_p\) in the weighted predictor bound. If \(A_p\le u^2\) then at least half of its offset weight has chord ≤\(\sqrt2 u\). Bounding the conditional expected weight of that event gives
\[
 \Pr(A_p\le u^2\mid\mathrm{earlier\ input,all\ tags})
 \le C u^3[1+(\lambda/\ell)^{3/2}],
\]
without assuming independent offset loops. Also \(E[A_p\mid\mathrm{earlier\ input,all\ tags}]\ge2(1-r_1^\ell)\). In the previous bound, \(H_p\ge5 A_p\), so its capped per-face term is exactly one whenever \(A_p\ge\theta^2/20\). Thus in a parameter regime satisfying \(\theta^2\ll\min(1,\ell/\lambda)\), conditional probability of saturation is near one. For M disjoint padded fine footprints the high-A events use independent sets of earlier output noises given their common earlier input and tags; the expected product of the capped upper factors is at least
\[
 \left[1-\min\{1,C\theta^3[1+(\lambda/\ell)^{3/2}]\}\right]^M .
\]
This is a lower screen on the **proposed upper estimate**, not a lower bound on coarse bad-flag probability or proof of fine-field disorder. Without disjoint padded fine footprints, no such product conclusion follows from this argument.

Neither the actual stage size L relative to threshold θ and earlier λ nor the long-distance signed cover ratio is determined here. If this screen is active, an upper estimate paying the raw rectangle magnitude is intrinsically wasteful; exploiting cancellations in how the current predictor combines fine loops is then more promising than retuning a maximum-witness cutoff. One can recover a predicted *mean* by dividing a conditional trace by \(r_1^\ell\), but that is not a positive cap or an estimate of the actual predictor, and can be ill-conditioned. This range-dependent obstruction and convolution were independently checked. No Wilson spatial decay, forced tail exponent, or mass gap is claimed.

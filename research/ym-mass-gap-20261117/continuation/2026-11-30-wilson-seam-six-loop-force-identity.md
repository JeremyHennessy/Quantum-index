# The fresh seam response is exactly a local gauge-force moment

**2026-11-30. Finite Wilson identity and conditional tail under the actual interpolating law. No spatial decay estimate.**

In the [all-strength neutral seam calculation](2026-11-30-fresh-seam-all-strength-neutral-score.md), let \(q_x\) be the cross-link variable, \(S_x\) the sum of its six transported unit neighbors \(v_{x,i}\), and \(h_x=q_x\cdot S_x=\sum_{e\ni x}h_e\). The six incident faces are precisely the six ordinary destination faces at that link, even at embedded cube edges: any ordinary face touching a cross link has both inside and exterior vertices. Let
\[
 W_x=6-h_x,\quad V_x=36-|S_x|^2,\quad
 K_x=|S_x|^2-h_x^2=12 W_x-W_x^2-V_x.
\]
Use the gauge-invariant mark Y from the [projective comparison](2026-11-30-unequal-seam-projective-trace.md), which uses no new cross link. Other couplings may be arbitrary nonnegative values, and all noncross fields are averaged by this actual law.

## Exact loops and Ward identity

Each transported neighbor can be represented by the quaternion of a three-link staple with the same two endpoints as q_x. Orient incident plaquettes with that central link in the same sense. Writing \(P_i=q_x^{-1}v_{x,i}\), the inner product of two unit neighbors is \(\mathrm{tr}_{\mathrm{norm}}(P_i^{-1}P_j)\), invariant under gauge changes at the common endpoint. The common central link cancels, leaving the closed six-link loop formed by the two staples, with any further backtrack simplifications automatic. Hence
\[
 V_x=2\sum_{i<j}\left(1-\mathrm{tr}_{\mathrm{norm}}(P_i^{-1}P_j)\right),
 \qquad
 K_x=\left|\sum_i\operatorname{Im}P_i\right|^2 .
\]
The latter is the squared norm of the Haar gradient of \(h_x\) on the unit S³ for fixed neighbors, not a derivative with respect to a gauge-noninvariant background.

On conditioning every variable except q_x, integration by parts under the S³ heatbath gives \(3\,\mathbb E(h_x\mid\mathrm{rest})=\lambda\,\mathbb E(K_x\mid\mathrm{rest})\), including \(S_x=0\). Thus
\[
 \partial_\lambda\langle Y\rangle_\lambda
  =\tfrac12\sum_x\mathrm{Cov}_\lambda(Y,h_x)
  =\tfrac{\lambda}{6}\sum_x\mathrm{Cov}_\lambda(Y,K_x).
\]
Equivalently, per link, \((12+3/\lambda)\mathrm{Cov}(Y,W_x)=\mathrm{Cov}(Y,W_x^2+V_x)\). These identities are a definite special case of the [Wilson-link Schwinger–Dyson method](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.36.3203). The no-cross-link condition on Y removes the usual mark derivative contact term. They do not identify the resulting six-link operator with the pinned grade-four mark.

One can see the danger of an apparent extra mesh power. On a fixed sufficiently smooth test connection, the six incident plaquettes, transported to the same endpoint with the shared orientation, have jets \(1\pm a^2F_{\mu\nu}+O(a^3)\) in opposing pairs. The sum of their imaginary parts is O(a³), so \(K_x=O(a^6)\) on that classical sample; the O(a⁴) parts of \(12W_x\) and \(V_x\) cancel. But the exact interacting expectation with a remote mark equates \(\lambda\,K_x\) to a nonconstant grade-four energy source \(\,3h_x\) after conditional projection. Classical jet counting therefore cannot justify dropping the force term or achieving an extra a² in the calibrated response. A quantum estimate on the signed connected covariance is needed.

## High moments without a flat-field assumption

The same conditional integral controls all moments of the gauge force at any positive λ. Put \(z=\lambda |S_x|\), and for \(z>0\) write \(t=q_x\cdot S_x/|S_x|\). For each integer k≥1, integration by parts of \((1-t^2)^{k+1/2}e^{zt}\) gives
\[
 z\,\mathbb E_z(1-t^2)^k
 =(2k+1)\,\mathbb E_z[t(1-t^2)^{k-1}]
 \le (2k+1)\,\mathbb E_z(1-t^2)^{k-1}.
\]
Thus for 0≤u<1/2,
\[
 \mathbb E\!\left[e^{\,u\lambda K_x/6}\mid\mathrm{rest}\right]
 \le \sum_{k\ge0}\frac{u^k(2k+1)!!}{k!}
 =(1-2u)^{-3/2}.
\]
The case \(|S_x|=0\) is trivial. This gives a volume-independent conditional tail for the local force \(\lambda K_x\), with no interpolation or background restrictions. Conditional independence also makes the bounds multiply for a collection of cross links with no shared seam face, by conditioning jointly on their complement. The entire seam sum is not independent. Nor does the local tail control its covariance with the separated calibrated mark, and the factor \(\lambda\) makes the local bound order one in the score units rather than vanishing in the UV.

One-dimensional quadrature at five field strengths confirmed the first Ward identity to 1.2×10^-14 and checked the upper moment estimates through k=4. The exact physical target remains the integrated spatially separated, connected response with the renormalized trace ratio. The loop identity and tail estimate constrain its source but do not supply the required decay.

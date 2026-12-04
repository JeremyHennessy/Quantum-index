# Exact Wilson two-link conditional projection at prescribed mesh precision

December 4, 2026 UTC. Track A, C/D1. This updates the [same actual adjacent-link geometry](2026-12-03-wilson-adjacent-two-link-exterior.md) without a Gaussian approximation. One shared Wilson square stays active. For any fixed-degree polynomial on these links, the original interacting conditional expectation has a positive one-dimensional quadrature after exact angular integration. Arbitrary prescribed local mesh accuracy is possible without deleting the exterior response.

## Exact reduction and stable scalar test

Use unit quaternions X,Y,A,B, c_i∈[0,5], and the unchanged conditional density exp β(c₁ Re X+c₂ Re Y+Re(XAY⁻¹)) against product Haar. Exterior dependence is fixed during integration. Set C=XAY⁻¹, E=XB, D=|Im C+Im E|², s=Re(XA), w=Re(XB), v=⟨A,B⟩ and r²=(1−c₂)²+2c₂(1+s). Let \(Z_d(t)=E_{S^{d-1}}e^{t z_1}\), and write
\[
 T_d(t)=\frac{Z_{d+2}(t)}{dZ_d(t)},\qquad
 K_d(t)=\frac{Z_{d+4}(t)}{d(d+2)Z_d(t)}.
\]
For a field τ on the unit sphere, the normalized mean is \(T_d(|τ|)τ\) and the normalized second-moment tensor is \(T_d(|τ|)I+K_d(|τ|)ττ^\top\). To prove the formulas and continuity at zero, differentiate the entire radial normalizer; the spherical even-coordinate moments give \(Z_d(t)=\sum_{m\ge0}(t^2/4)^m/[m!(d/2)_m]\). Differentiating once and twice in vector coordinates gives the ratios above. These are the usual spherical Bessel moments (see [DLMF §10.32](https://dlmf.nist.gov/10.32)). In particular no division by a vanishing field length is needed.

Given X the Y field is β(c₂ 1+XA). Thus the conditional second moment C₂(s) of Re C is
\[
 C_2(s)=T_4(\beta r)+(\beta(1+c_2s))^2 K_4(\beta r),
\]
and the exact conditional D is \(2-C_2(s)-w^2+2\beta c_2T_4(\beta r)(v-sw)\). Indeed \(D=2-(\Re C+w)^2+2\Re(AY^{-1}B^{-1})\). The first mean entering this formula is βT₄(1+c₂s) for Re C, and the mean of Re(AY⁻¹B⁻¹) is βT₄(c₂v+w); the terms linear in w combine. This keeps the original interacting conditional density.

Slice \(X=sA^{-1}+\ell z\) with \(\ell=\sqrt{1-s^2}\) and z uniform on the S² orthogonal to A⁻¹. Put A₀=Re A, B₀=Re B, \(\lambda=\beta c_1\ell\sqrt{1-A_0^2}\), \(g=B_0-A_0v\), and \(b=\beta c_1\ell^2g\). The remaining tilt on z is the projection of βc₁ℓ·1 onto this plane. The conditional projections of w,w² are
\[
 m_1=sv+bT_3(\lambda),\quad
 m_2=(sv)^2+2sv\,bT_3(\lambda)
          +\ell^2 T_3(\lambda)(1-v^2)+b^2 K_3(\lambda).
\]
This uses the projected B⁻¹ vector of squared norm 1−v² and dot product g against the projected 1. Both formulas remain valid at A₀=±1, s=±1, and at r=0. The exact conditional mean is therefore the scalar weighted average of \(2-C_2-m_2+2\beta c_2T_4(\beta r)(v-sm_1)\) against \(\ell e^{\beta c_1A_0s}Z_4(\beta r) Z_3(\lambda)\,ds\). Only c₁,c₂,A₀,B₀ and v are needed for this test.

## Positive rule and all-exterior error for an arbitrary polynomial

Let P have total real coordinate degree at most D₀ in X,Y and bounded size on the product sphere, with arbitrary fixed exterior coefficients. Use \(s=\cos\theta,\ell=\sin\theta\), full circle \(0\le\theta<2\pi\), with normalized law \(\sin^2\theta\,d\theta/\pi\); the second coverage is harmless by z→−z symmetry. At each θ integrate Y and z with actual angular tilts. Each Y-coordinate moment times its normalizer is a vector derivative of a radial \(Z_4\); since the field length r is independent of z, these derivatives are polynomials in z with scalar radial coefficients. Those polynomials are integrated under the remaining \(Z_3\) tilt by the same vector differentiation, with removable zero-field cases. The rule therefore has only the θ sampling dimension, counting each exact angular moment evaluation as one arithmetic component.

For a bound, compare the true integral and the equispaced rule before angular integration. For each fixed Y,z, write the exponent as the θ-constant \(\beta c_2\Re Y\) plus a degree-one trigonometric polynomial of modulus at most 6β. Taylor-expand that varying exponential to order L solely for the error estimate; the actual quadrature weights retain the full exponential. After multiplying by P and sin²θ the trigonometric degree is at most L+D₀+2. The rule is exact on this truncation for N>L+D₀+2, including the denominator P=1. In both the integral and the positive rule the uniform remainder is at most
\[
 \eta=e^{11\beta}(6\beta)^{L+1}/(L+1)! .
\]
The unnormalized errors are bounded by \(2\eta\|P\|_\infty\) and \(2\eta\) respectively. The original denominator Z is at least one by Jensen and independent Haar zero means for the three linear/shared terms. The positive quadrature denominator is nonzero, with \(|N_{\rm quad}(P)|\le \|P\|_\infty Z_{\rm quad}\). Subtract the ratios using the true Z as denominator and the preceding bound on the quadrature ratio. This gives error ≤\(4\eta\|P\|_\infty\), *uniformly* in all exteriors and without assuming a good exterior or replacing Z. Taking L+1≥12eβ makes the factorial ratio at most 2^(-L-1); raising L by O(β+log(1/ε)) makes the final relative-to-sup error at most ε. Node count is \(O(1+\beta+D_0+\log(1/\epsilon))\). This is a quadrature error theorem with exact angular moments; numerical rounding and evaluation of a chosen representation must be controlled separately.

## What precision is now available

At spacing a choose ε=a^q for any fixed q, either directly in the node count or via a lower logarithmic coupling clock and exp(−Rβ). A one-block original-source bound of order a^(-m-o(1)) can then be integrated to arbitrary fixed mesh powers by selecting q sufficiently large. For exterior F, the original equality for the conditional expectation implies that the pairing error is at most \(4\eta\|P\|_\infty\|F\|_{L^1(W)}\). In particular the degree and envelope of the fixed native polynomial suffice for this *error estimate* without identifying all coefficients. Actual evaluation of the resulting exterior function still requires them. This pays the single local integration error, not the retained mean or the complete relative-anchor comparison. No overlapping second projection is licensed by the fixed polynomial argument: the first ratio need not be polynomial in the remaining links. Physical propagation, original-period low spectral weights, and the inverse moment remain open.

Single-link and block multihit are established conditional-averaging tools (see [de Forcrand's lecture](https://www.eoinfnpr.it/SNFT_PISTP/2005/Deforcrand/Deforcrand.pdf#page=12)). Nothing here claims priority for that idea or for the spherical moment identities. The scope is a joint two-link elimination in the stated Wilson-square geometry and a uniform finite-frequency error control. An independent internal referee checked the geometry, degree and ratio bounds and the conditional scalar formula. [Deterministic fixtures](verify-wilson-two-link-scalar-quadrature.mjs) compare the scalar formula with a separately parameterized product-Haar Hopf cubature on six moderate-coupling or degenerate cases (max difference <9.2×10^-10); floating-point agreement does not certify the proof. The flat-case β times mean approached the independent 78/35 thermal check through β=100.

# Signed weak-coupling coordinate parity removes the first error for the even compact curvature source

**Scope:** continuation of the [polynomial-width compact planar patch comparison](./2026-12-01-polynomial-width-compact-patch.md). This tests which perturbation errors actually enter the chosen source. It is not a continuum statement or an improved three-dimensional spatial estimate.

Use q=β^(−1/2), but allow either sign in the rescaled face coordinates H_p=exp(q x_p), with Haar densities defined using |q|. Let J be simultaneous parity x→−x of all face Lie vectors. The same physical transfer in the two coordinate conventions satisfies exactly T_(−q)=J T_q J. Both the limiting Gaussian transfer T_G and the compact squared-curvature mark F_q are even under J (the imaginary parts all change sign together). Thus P_±=(I±J)/2 reduce T_G, and the diagonal parity blocks of T_q only see the average (T_q+T_(−q))/2. There is no claim that J commutes with T_q itself; an off-diagonal block may survive. The rotation-invariant physical subspace is preserved by J.

## Quantitative comparison after parity, not just a formal series

Keep the symmetric face/tree cutoffs R,S of the preceding proof, B=b+sqrt(log β), and total word input norm U=O(B⁴). For any required chord increment the scaled principal log of the quaternion word satisfies

    u(q)=u₀+q u₁+O(q² U³),       |u₁|≤C U²,

where u₁=Σ_(i<j) z_i×z_j for the ordered signed Lie input factors, with the appropriate order and signs of that word. This follows by expanding the exponentials/product/log through degree two, with the remaining absolute analytic series bounded by C(|q| U)³ before dividing by q. Accordingly the log Gaussian density correction is −q u₀·u₁+O(q² U⁴). The heat density, Haar and potential factors only add second-order errors aside from this chord argument response. Summing over the O(b²) factors, on these cutoffs the relative weight has the form exp(q L+O(q² B¹⁸)), where |L|≤C B¹⁴ uniformly for both choices of q. The Gaussian integrand and all cutoffs are the same for both signs. Averaging the two relative weights cancels q L and leaves absolute relative error O(q² B²⁸), using |q|B¹⁴=o(1). The same Gaussian conditional and compact absolute tree tail estimates apply to either sign, and off-face-box tails are handled as before.

After normalizing the operators here by Λ_G (the Gaussian leading eigenvalue, not yet the compact one), this yields

    ||P_± (T_q−T_G) P_±|| / Λ_G ≤ C d₀,
    ||P_− T_q P_+|| / Λ_G ≤ C e₀,
    d₀=B²⁸/β+β⁻⁸,   e₀=B¹⁴/√β+β⁻⁸.

Relative positivity gives the operator comparison from the pointwise absolute kernel error; the parity-specific improvement does not require a positive parity-projected integral kernel. Independently checked 540 ordered noncommuting quaternion words with signed q in the exact required-log Gaussian factor; symmetrizing ±q removed the linear term in the diagnostic. These checks do not replace the Taylor bound.

## What the chosen even source pays

The Gaussian even ground eigenvalue has relative isolation at least c/b from the rest, including odd vectors. The compact odd component of the ground vector is therefore O(b e₀) by its odd block eigenvector equation and the resolvent of the odd block. Substitution in the even equation bounds the relative eigenvalue shift by O(d₀+b e₀²). The even ground vector differs after coherent phase choice by O(b d₀+b²e₀²): project the even equation away from the Gaussian vacuum, and account for the norm of the discarded odd component squared. These estimates require b e₀=o(1).

The source multiplication is even; on the box it costs O(B⁵), and its difference from the Gaussian multiplier costs O(B⁷/β). Outside the box weighted ground-kernel tails apply. Subtract each source's own mean. The even source-vector error is O(B⁶ d₀+B⁷ e₀²+B⁷/β)+o(β⁻³), while its odd component is O(B⁶ e₀)+o(β⁻³). Centering obeys the same bounds by evenness and the weighted norm estimates. After true vacuum normalization the diagonal transfer perturbation remains O(d₀+b e₀²), off-diagonal O(e₀). In j=O(b) powers an even-to-even error needs a diagonal perturbation or at least two off-diagonal perturbations, by expanding the first Duhamel step and then the off-diagonal crossing. Their costs are O(j(d₀+b e₀²)+j²e₀²) when j e₀=o(1). The odd endpoint contributions are at least second order as well (two odd vectors, or one odd vector and one parity crossing). Thus the covariance of this **even** physical source pays no linear O(q) term; a conservative total error versus the same-b Gaussian expression is

    O(B¹² e₀²+B⁶ d₀+B⁷/β)+o(β⁻³),

which is small throughout the preceding b≤β^(1/60) regime.

This removes a real source-specific first-order loss, not the power in width that limits the proof: the crude comparison still pays high powers of B from the coordinate saddle, and the actual observable may mix through the odd sector. Next test what odd gauge-invariant modes physically exist and whether their contribution can be bounded in a target low spectral window without using an unweighted full-patch norm. These are pieces of a larger source-weighted batch, not a four-dimensional decay result.
# Finite-grid enclosures of actual signed stress-trace energy weights

December 3, 2026. The [positive full Wilson link grid](2026-12-03-actual-wilson-positive-grid-full-signed-source.md) preserves not only bounded physical transfer eigenvalues but also the **complete signed native source's weight in bounded two-energy windows**, without assuming isolation or nondegeneracy of any transfer level. The comparison is at the original matched period. Sharp windows can be enclosed by smooth brackets with controllable resolution. No smallness of the measured low-energy weight, threshold, or inverse moment is proved.

## Actual measure and matching the entire half source

Use a fixed compatible finite physical page with period N=2d, unnormalized original transfer T, vacuum scale Λ=||T||, A=T/Λ, and partition Z=Tr T^N. Let B be the true half-kernel with the complete real signed native source F, its original running coefficients and fixed clearances including at least one genuine blank step at each endpoint. Introduce the continuous polynomial face approximant T' and its half-kernel B' using the same full F (including temporal links and smearing), then evaluate that approximant by exact quadrature. Set A'=T'/||T'|| and Z'=Tr T'^N. These vacuum rescalings enter only the energy tests, not the unnormalized B, B'.

For α=0 or positive eigenvalues λ_i of A, define E_i=−a⁻¹log λ_i when λ_i>0 and set E_i=∞ at zero. A bounded compact two-energy test vanishes on either infinite argument. The complete finite-period weighted signed-source observation is the **positive measure** whose weight against f is
```
μ_B(f) = Z^(−1) Σ_(i,j) |B_ij|² f(E_i,E_j).
```
This is a squared reflected half-source construction; a general mixed signed product is not claimed to be pointwise positive. The definition is independent of the choice of basis inside a degenerate eigenspace. Define μ'_B' analogously using the exact finite approximant.

Write δ for the uniform relative comparison cost of one true step (with its share of space faces), i.e. C times the slice face count times the one-face Poisson error. As on the positive grid proof, ||A−A'||≤Cδ and |Z'/Z−1|≤C Nδ for Nδ small. Direct product comparison for the true original half cylinder now gives
```
|B−B'|(U,V) ≤ C dδ ||F||∞ T^d(U,V), 
||B−B'||_HS / sqrt(Z) ≤ C dδ ||F||∞ .
```
The second bound follows by squaring the positive kernel majorant and using ||T^d||_HS²=Z, not by giving B a positive sign. Also ||B||_HS/sqrt(Z)≤||F||∞. This pays at fixed physical size for the polynomial native envelope by choosing the face approximation error sufficiently small. It is not an assertion of a uniform coincident physical bound. A genuine blank at each endpoint places both ranges B' and B'^* in the sampled transfer's weighted polynomial space; the higher declared quadrature degree pays every integration through the signed source. Thus the finite source matrices used in μ' really are their continuous approximant expressions.

## Gap-free comparison and stable window brackets

Fix t>0 and m=ceil(t/a); write t_a=am and S=A^m, S'=A'^m. Then ||S−S'||≤C mδ by telescoping positive contractions. The physical energy map x↦−log(x)/t_a sends eigenvalues of S to the exact actual physical energies, without off-grid sampling of the source. For f smooth and compactly supported in bounded energies (smooth at zero via an extension), pull it back to φ on [0,1]² with those two energy maps. It vanishes near the zero axes and admits smooth compactly supported extensions with bounded Fourier first moments uniformly in t_a in a compact interval away from zero.

On the Hilbert space of Hilbert–Schmidt kernels left and right multiplication L_S,R_S are commuting self-adjoint contractions. The map φ(L_S,R_S) has Fourier representation by operators B↦e^(iuS) B e^(ivS). Duhamel for the exponential and the triangle inequality give
```
||φ(L_S,R_S)−φ(L_S',R_S')||_(HS→HS)
    ≤ C [∫ (|u|+|v|)|φhat(u,v)| du dv] mδ .
```
This is a direct Fourier version of standard operator continuity, cf. [Aleksandrov–Peller](https://arxiv.org/abs/1602.07994). There is no bound on sharp eigenvector rotation here. Combine with the exact normalization and half-kernel comparison to obtain
```
|μ_B(f)−μ'_B'(f)| ≤ C_f (N+m)δ ||F||∞² .
```
All these terms are on the matched finite page and may be made smaller than a prescribed mesh power. Smoothly supported functions of transition difference can be included once localized in bounded absolute energies, but this does not make transition cutoffs uniform at arbitrarily high common energies.

For a sharp rectangle [0,E₁]×[0,E₂], use two nonnegative smooth product cutoffs f_−≤1_rectangle≤f_+ with transition widths η and bounded supports. Positivity gives the rigorous enclosure
```
μ'_B'(f_−) − error_−   ≤   μ_B(rectangle)   ≤   μ'_B'(f_+) + error_+ .
```
No gap or simplicity of E_i is needed. For thresholds in a fixed bounded range, use smooth brackets with four derivatives bounded by C η^(−4) after the pullback. Their Fourier first moment in two dimensions is then O(η^(−4)) by integration by parts against (1+|k|²)^(-2). Thus even η=a^κ for any fixed κ can be used while still buying any desired mesh error via the selectable original pointwise accuracy. The **mass between the brackets** may remain substantial if the source has an atom or near-threshold concentration. The enclosure is not a finding of small weight and no finite calculation of a physical window is claimed here.

In particular a small transfer perturbation cannot by itself provide stability of a sharp cut: two near-threshold transfer eigenvalues can trade their positions across the cut, changing the weight of a fixed one-entry B by order one even when the operator difference tends to zero. The positive finite grid provides exact access to regularized full-source window tests at finite regulator; the still missing input is a uniform small-energy estimate on those genuine weights in the prescribed ordered limits. Neither a high-common-Gibbs tail, singular inverse spectral moment nor continuum mass threshold follows. Internal independent review checked true endpoint/source quadrature, the two-energy operator calculus and partition rebasing. [Finite bracketing fixture](verify-native-source-energy-grid-windows.mjs) exercises 64 near-threshold examples and 192 brackets, not physical data.

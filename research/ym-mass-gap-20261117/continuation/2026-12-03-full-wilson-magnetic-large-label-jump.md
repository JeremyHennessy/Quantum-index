# Full magnetic Wilson transfer: vacuum-relative bound for large single-link label jumps

Track A interacting finite-lattice inequality, uniform in spatial volume for a nondegenerate SU(2) cubic slice. It pays far changes of an electric label under the actual full-strength magnetic transfer, not physical energies or normalized stress-source weight.

On the raw link Hilbert space let T=M K M, where M=exp((β/2)Σ_p ReTr(U_p)/2) and K is the product of positive Wilson kinetic convolutions. The strictly positive continuous kernel gives a unique positive Perron vector. Gauge unitaries preserve it by uniqueness and positivity, so the raw Perron value Λ is the physical one. Set A=T/Λ.

For a given link let L_g be left translation by g on that coordinate. K commutes with L_g: its relative kernel is central, and simultaneous left translation conjugates the relative group element. Thus A_g=L_g A L_g^{-1} is the actual sandwich with rotated magnetic factors for real g, with norm one. For g=h diag(e^(iθ),e^(−iθ)) h^−1, each of the four incident faces is α cosθ+γ sinθ, with real α,γ, α²+γ²≤1, including inverse orientation. Its complex continuation at θ+is has real part cosh(s) times the real-angle value. Continue the magnetic multipliers, not an unbounded complex L_g. Positivity of the unchanged real-angle kernel yields
```
|A_(h,θ+is)(x,y)| ≤ exp[4β(cosh s−1)] A_(h,θ)(x,y),
||A_(h,θ+is)|| ≤ exp[4β(cosh s−1)] .
```
This is norm domination via pointwise positive kernels, not PSD operator comparison. No volume factor appears.

For the even axis-averaged orbit (average h over Haar), let c_j be full-circle Fourier coefficients. Shift the contour in the decaying direction to get ||c_j||≤exp[−js+4β(cosh s−1)], j≥0. Using θ-density (2/π)sin²θ and SU(2) character χ_j=sin((j+1)θ)/sinθ, the angular rank-j isotypic component for operator conjugation is
```
A^[j]=(j+1)∫ χ_j(g) A_g dg=(j+1)(c_j−c_(j+2)).
```
The components sum back to A in norm: the estimates give absolute convergence, and the sum telescopes to c₀+2Σ_(j≥1)c_j, the axis average at θ=0. On the block from label n to label m, the left action on Hom(V_n,V_m) is V_m⊗V_n*, with inert multiplicities. Clebsch–Gordan forces rank at least |m−n|. For two sets of labels I,J at distance D≥1, this gives on the physical transfer
```
||P_I A P_J|| ≤ 2 exp[4β(cosh s−1)−Ds]
 × [(D+1)/(1−e^(−s)) + e^(−s)/(1−e^(−s))²],  s>0 .
```
Low angular terms vanish even between full label sets by their direct-sum decomposition. The original label projectors preserve Gauss, though L_g for a general single-edge rotation does not. Taking s comparable to min(1,D/(1+β)) gives a polynomial prefactor times exp[−c min(D²/(1+β),D)]. Up to the prefactor this suppresses jumps sufficiently beyond sqrt(β log(2+β)), at arbitrary spatial volume and the full isotropic coupling. It does not suppress ordinary thermal-size jumps. With no incident plaquette the rotated transfer is exactly constant, giving exact no-jump transport as in two dimensions.

For the k-step unmarked power, positivity and the norm bound for the continued A_g^k give the same estimate with β replaced by kβ. It therefore does not pay the accumulation at a fixed physical delay as a→0. Neither the broad neutral overlap nor the normalized signed trace was estimated here. Do not replace its signed norm budget by absolute values or identify electric label differences with physical-energy differences. [Lüscher's transfer construction](https://doi.org/10.1007/BF01614090) underlies the setup. Independent internal referee review checked the contour, actual Perron normalization, angular projection and physical restriction. No external originality or mass-gap claim.

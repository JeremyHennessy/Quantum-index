# An actual compact Wilson even plaquette can retain soft vacuum weight

December 4, 2026 UTC · Track A / C–D1 · base `b6db4262f143d1abea642342a28815727f2d34f9`. The [even/odd vacuum split](2026-12-04-native-vacuum-endpoint-parity-split.md) gives a low-energy power for the odd vacuum response. Here the corresponding estimate is **false for general time-even scalar marks** even in an actual compact SU(2) Wilson transfer with positive magnetic coupling. A contractible plaquette has asymptotically order-one true vacuum weight at a collapsing frequency and the genuine original-period positive test grows. This is a strong-anisotropy comparison, not the isotropic physical limit or the full native stress source.

## Page, operator and local eigenvector

Fix a finite cubic spatial torus of side≥3 and lattice spacing a>0. Let temporal coupling β→∞ and spatial coupling ε=β^(−2)>0; spatial plaquettes remain in the true compact Wilson action on every page. Let K_β be normalized central temporal link convolution on the gauge-invariant slice space. Its link eigenvalue at SU(2) highest weight j is r_j=I_(j+1)(β)/I_1(β), with r_0=1. Gauge projection restricts the product-convolution operator because they commute. Write M_ε=exp[(ε/2)Σ spatial plaquette half-traces] and A=M_ε K_β M_ε/||M_ε K_β M_ε||. This is the vacuum-relative physical transfer, not an auxiliary update. Fixed spatial size gives ||A−K_β||=O(β^(−2)). Both factors are positive in the usual transfer construction; the ground is simple and positive on this page.

Take one actual contractible spatial plaquette p and ψ=χ_1(U_p), where χ_1 is the *fundamental* character (highest weight one, spin 1/2, not the spin-one character). Its four distinct independent Haar links give ∫ψ=0 and ||ψ||₂=1 under product Haar by character orthogonality; ||ψ||∞≤2. Gauge projection fixes it. Each of the four carrier links appears in the fundamental matrix representation, possibly inverted, so K_β ψ=r_1⁴ ψ. Products of link irreps diagonalize K_β; every nonconstant product has at least one j≥1. The recurrence I_j−I_(j+2)=2(j+1)I_(j+1)/β and positivity give max(I_2,I_3)/I_1 as an upper bound for all nontrivial link eigenvalues. Fixed-order Laplace expansion yields
```
I_k/I_1 = 1−(k²−1)/(2β)+O(β^(-2)),  k=2,3.
r_1⁴ = 1−6/β+O(β^(-2)).
```
For the expansion use the integral with e^(β cos θ)cos(kθ), expand the cosine difference over the Gaussian region θ=O(β^(-1/2)), and dominate the far region by the exponentially small tail (e.g. split at θ=β^(-2/5)). The common leading integral cancels in the ratio. This proves the K gap below the constant at least c/β, with no uniformity in the number of spatial links asserted. By min–max and the operator-norm error the second spectral value of A remains ≤1−c'/β. The normalized positive vacuum φ of A satisfies ||φ−1||₂=O(β^(-1)): project (I−K_β)φ=(A−K_β)φ off 1 and use the known K gap.

## True midpoint source and original period

Use one fixed original block of h=2g steps, g≥1, and insert the genuine reflection-even mark ψ(X_g) on its middle spatial slice. Its P=A^g M_ψ A^g has both vacuum orientations identical. Centering in either vacuum or the original period changes only the diagonal in physical eigenbasis and is immaterial here. For W_β={λ:|λ−r_1⁴|≤β^(-3/2)}, let Π_β be the physical A spectral projector onto this window. As ||(A−r_1⁴)ψ||≤Cβ^(-2), the leakage of ψ has norm at most Cβ^(-1/2). The vacuum multiplication satisfies ||ψφ−ψ||₂≤2||φ−1||₂. Hence
```
||Π_β Pφ||₂=||Π_β A^g(ψφ)||₂=1+o(1).
```
The window does not contain 1 for large β. Every such transition has physical energy ω=(6+O(β^(-1/2)))/(aβ). For the sake of testing the claimed uniform suppression, take each **original** periodic page to have N=h ceil(β²/h) steps from the start (there is no substitution of another heat trace). If m is the number of spatial links, the unrestricted convolution trace is at most C β^(3m/2): its kernel diagonal is the m-fold product of the single-link density value, bounded by Cβ^(3/2) from Haar normalization about identity. Restriction to gauge invariants cannot increase trace. The bounded sandwich and vacuum division preserve the polynomial bound on Tr A. Thus
```
0 ≤ Z_N−1 ≤ λ_2(A)^(N−1) Tr A = o(1).
```
The true vacuum pair mass from the window, in the convention counting both orientations, is 2||Π_β Pφ||²₂/Z_N=2+o(1). Other transitions have nonnegative weights and cannot cancel it in the positive four-frequency statistic. The open stationary source second moment tends to one, since μ=φ² approaches product Haar in total variation and ψ is bounded; centering does not change that conclusion. No cutoff-uniform positive power analogous to the odd vacuum bound can hold for this even source relative to that second moment.

For the first four nonzero Matsubara nodes at M=N/h, q_ℓ=4 sin²(πℓ/M)=O(β^(-4)). Put r=exp(−ahω) on W_β. Then 1−r≍β^(-1), 1−r^M→1, and each denominator (1−r)²+r q_ℓ≍β^(-2). The [actual kernel](2026-12-04-native-four-frequency-inverse-seven-certificate.md) is therefore bounded below by c_h a^7β^7 across W_β. The positive **original-period** response of this mark diverges at least at that scale along these matched pages. This claim applies to these nodes and the original period growing as β², not to fixed physical period or arbitrary frequency nodes.

## Decision

This explicit interacting but anisotropic countercontrol requires no invented low modes and uses a contractible gauge-invariant mark rather than a winding variable. It rules out deriving even soft suppression from compactness, local scalar character, midpoint parity, true transfer positivity or the exact Dirichlet kernel identity alone. The magnetic term here is parametrically weak compared with the temporal kinetic gap; it does **not** test isotropic strong magnetic dynamics, the actual normalization/matching cancellations of the full stress source, or the prescribed continuum limits. The physical sum, complete even predictor, and both-excited normalized weights remain open. Pivot to signed matched-source cancellations in the actual interacting law rather than trying to prove an even analogue of the parity-only bound.

[Verification fixture](verify-wilson-even-plaquette-soft-vacuum-control.mjs) passed 1,935 exact rational envelope checks and 91 numerical Bessel/kernel scale checks (not Wilson sampling). A first numerical range was too tight at small β and larger h; the executed code keeps those values and uses the stated narrower diagnostic only at β≥256. The analytic estimate does not depend on those heuristics. A separate internal review checked the kinetic eigenfunction, isolated vacuum estimates, original-page trace, two orientations, and the low Matsubara scale. No external review, deployment, or manuscript change.

# Two-sided open-link response bounds in the actual Wilson boundary transfer

December 3, 2026. In the [first closed neutral interface return](2026-12-03-actual-wilson-interface-first-neutral-return.md), each side's open-link response is a positive operator on neutral states. It differs from identity by at most O(k/beta+k a E_*) on a low physical band, but there is also a uniform **nonzero order-one loss at k of order beta** from the residual root charges. Thus these short physical-time returns cannot simply be evaluated as the unchanged neutral transfer. This does not establish how much *state-dependent centered response* remains after subtracting the vacuum.

## Root charge controls actual interacting partial transfer

Fix one residual unprojected boundary vertex v of a block with spatial degree d_v>=1. Use outgoing orientations on all incident edges (invert raw incoming links, preserving Haar), fix an incident pivot with variable g, and write the other incident links as g Z_f, leaving all other links in inactive coordinates. The gauge action at v is exactly left translation on g and leaves the inactive coordinates unchanged. The spatial magnetic factors are independent of g. The actual temporal kernel, with the away-from-boundary internal Gauss rotations fixed for the moment, uses at the star the product of exponentials of β times the real traces of g Z_f k_f (Z'_f)^* h^*, where h is the next slice pivot and k_f the appropriate neighbour gauge factor (identity at unprojected neighbours). By cyclicity this is, up to a constant independent of g,h, exp[β Re(h^* g S)], with S a sum of d_v unit quaternions, so |S|<=d_v. The pivot edge is included with Z=Z'=I. This conditional factorization leaves arbitrary interacting bulk and arbitrary inactive fields intact.

In the root Fourier block of highest weight n, convolution in h^*g for this fixed shape and gauge choice is the trivial-root scalar Haar integral times r_n(β|S|) and a unitary from the direction of S, where r_n(x)=I_(n+1)(x)/I_1(x). This follows from central character projection of exp(x Re g) and translates on the group. At S=0 it is scalar Haar, exactly zero in nontrivial blocks. The ratios r_n(x) are increasing in x: each consecutive I_(ν+1)/I_ν is the tilted expectation of a coordinate, whose derivative is its nonnegative variance, and r_n is the product of those ratios. Taking the vector norm and then integrating the remaining bulk and Gauss variables gives scalar pointwise domination of the root n matrix kernel by r_n(d_v beta) times the exact trivial-root scalar kernel. The positive-improving partial block transfer has a unique positive Perron vector, invariant under the residual root action, so its trivial block has exactly the full top. Hence, for the **actual partial transfer normalized by that top**,
```
|| B |_(root spin n) || <= r_n(d_v beta).
```
This is a uniform interacting spectral bound on the root charge, not on physical neutral states. It also multiplies over chosen nonadjacent residual roots (no shared incident edge): condition on the same internal gauges, take the disjoint pivot angular factors, then use the norm of their tensor product. Two adjacent roots do not give independent factors by this proof.

The actual open-link multiplication L_p sends a physical block vector to the fundamental charge at each end of that side link. Selecting one endpoint is enough. For G(k)=L_p* [(B^k)⊗I] L_p from the exact return formula, the residual charge appears in the B factor (the auxiliary slots merely contract it at the end), so
```
0 <= G(k) <= [r_1(d_v beta)]^k I .
```
This improves the first closed excursion bound by an extra factor from each side in addition to κ_1^(2k). It is not a claim that the underlying Feshbach cone is reflection positive entrywise.

## Lower comparison on the original neutral low band

Both ends of this spatial side link are residual unprojected boundary roots. Thus the exact G(1) kernel multiplies the original unprojected side temporal link kinetic factor by Re(U^*V), because the Frobenius pairing of the side unitary matrices in L_p equals that quantity. The away-from-boundary gauge projection does not rotate either end of the chosen edge. The remaining spatial multipliers and gauge average are unchanged; the resulting operator is then restricted to the full physical subspace. Denote its original neutral side transfer by D.

The marked edge is still a central convolution. With β fixed in all normalizing constants, its exact multiplicative ratio in kinetic mode n is
```
g_n(beta) = d/d beta log[I_(n+1)(beta)/beta]
          = n/beta + I_(n+2)(beta)/I_(n+1)(beta) .
```
Use the [Bessel differentiation formula](https://dlmf.nist.gov/10.29): the original e^(-beta) factor is not differentiated when multiplying by Re, and the normalized scalar of the full transfer is held fixed. This is a mode-by-mode PSD comparison, not a claim of pointwise lower bound by a positive multiple of the original kernel. To see the uniform lower value, write r=I_(ν+1)/I_ν, α=ν+1/2 with ν=n+1. The scalar Riccati method is classical; compare [Segura, J. Math. Anal. Appl. 374 (2011)](https://www.sciencedirect.com/science/article/pii/S0022247X10007742). From the tilted spherical coordinate and integration by parts,
```
r'=1−r²−2α r/beta.
```
For beta>α compare with f=1−α/beta. At beta=α, r>0=f, and at equality r'−f'=(α²−α)/beta²>0. A first crossing cannot occur. For beta<=α the lower bound holds by positivity. Therefore g_n>=1−3/(2 beta), uniformly in all n, and the positive-congruence comparison through the unchanged magnetic factors and projections gives
```
G(1) >= (1−3/(2 beta)) D .
```
In fact the lower estimate is meaningful for large beta, but valid with its stated sign even at small beta. There is no analogous upper bound on every g_n by 1+O(1/beta); high n may give g_n>1.

By spectral calculus for 0<=B<=I and isometry of L_p,
```
0 <= I−G(k) <= k (I−G(1)).
```
Compress to any actual spectral band P of D with eigenvalues >=exp(-aE_*). In combination with the boundary factor this gives
```
(1−r_1(d_v beta)^k) P <= P(I−G(k))P
 <= min(1, k[a E_*+3/(2 beta)]) P .
```
The norm statement uses inequalities on the compressed space, not commutation of G(k) with D. At k of order beta and a beta→0, the lower loss is bounded below by a positive constant when k/beta has positive lower bound: r_1(d_v beta)<=1/(1+3/(2 d_v beta)). On the same band D^k tends to I for k=O(beta). Thus it is not justified to replace the exact short open-link response by untouched neutral propagation, **even on low physical states**. This does not show variation between two such states (both may see the same scalar factor). There is no replacement of the earlier exact second-order factor, vacuum subtraction, or full t=1 restoration.

## Decision

The broad absolute-response mechanism has been checked in both directions on an actual boundary Wilson block. Further improving its uncentered constants cannot settle neutral covariance. The needed next input is control of the vacuum-centered part of G(k) through k proportional to beta, or a nonperturbative route that bypasses this blocked scalar approximation. The physical stress-trace moment stays open. Internal independent review checked the conditional-root vMF factor and charged norm domination; functional calculus and representation selection remain separate from the true neutral physical spectrum. [2,160 finite checks](verify-open-link-boundary-return-two-sided.mjs) exercise the scalar bounds and thermal time scale, not the continuum limit.

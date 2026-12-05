# Spatial depth profile of a noncontact pairing in the actual periodic Wilson slab

December 5, 2026 UTC · Track A C/D1 · base 3cf2d1cae12319d2272f0dc8d80a0b9baa0e8ae4.

The [whole-slab signed response](2026-12-05-wilson-two-pulse-signed-action-response.md) can include support contact. Test the spatial piece directly by removing the first \(d\) layers of faces from both measured slices. In the genuine compact two-pulse law, the weak-coupling-then-large-rectangle limit of its connected covariance with the squared boundary increment is
\[
 \frac{6q^{2(d+1)}}{1-q^2},\qquad q=3-2\sqrt2,
\]
for fixed \(d\). For \(d\ge1\) the spatial plaquette insertions use none of the boundary loop links or its root connector. The term is positive at any fixed lattice depth, but moving the cut arbitrarily deep makes the pairing vanish in the **iterated comparison**, even if the included interior has macroscopic area in lattice units. The observable here is the bare spatial action component; this is not the physically normalized signed native stress trace.

## Compact marks and fixed-box reduction

Use the same isotropic two-time-link periodic Wilson lattice with an open spatial \(w\times h\) rectangle, \(g=wh\), \(m=2(w+h)\). Let \(B\) be any subset of spatial faces, \(Q_{\beta,B}=\beta\sum_{p\in B,i=0,1}h(U_{i,p})\), and let \(Y_\beta\) be \(\beta/m\) times the squared log norm of the transported boundary loop difference. The [compact gauge and normal-coordinate argument](2026-12-05-wilson-two-pulse-rotor-boundary.md) applies on each fixed rectangle. Joint moments of the two marked quadratics converge by Gaussian dominance exactly as for the whole action: all chart quantities are bounded by a quadratic in the scaled normal coordinates there, and the complement is exponentially small against any polynomial. For general weak-coupling background see [Chatterjee](https://arxiv.org/abs/1602.01222), not as a result for this source.

In the limiting law conditional on closing holonomy \(H\), use face vectors \(a_i\), \(Z=m^{-1/2}\mathbf1^*(a_1-a_0)\), \(Q_B=\frac12\sum_{p\in B,i}|a_i(p)|^2\), \(Y=|Z|^2\). Let \(L=4I-\mathrm{Adj}\), \(u=\mathbf1-4(L+4I)^{-1}\mathbf1\). At a central holonomy the two color-diagonal cross covariances \(\operatorname{Cov}(a_i(p),Z)\) have values \(-u_p/\sqrt m,+u_p/\sqrt m\) times \(I_3\). Indeed the difference variance multiplier is \(2\ell/(\ell+4)\) and the two slice cross factors are its signed halves. Wick gives \(\operatorname{Cov}(Q_B,Y)=6\sum_{p\in B}u_p^2/m\) in that central Gaussian.

## Uniform subset comparison including exterior means

Put \(t=1-\cos\theta\) for the adjoint angle and \(D_\ell=\ell(\ell+4)+2t\). In the transverse color plane the same-slice variance multiplier is \(\ell(\ell+2)/D_\ell\), and the mixed block is \(\ell(I+R)/D_\ell\) up to transpose. Thus the two difference cross blocks have symmetric parts given by signed halves of \(f_t\) and skew parts bounded by \(\ell|\sin\theta|/D_\ell\le C\sqrt t\). The deviation of the symmetric part from the central value is at most \(Ct\). The rotor axis has exactly the central value. Orthogonality of face modes gives squared summed errors over all slice-face cross-covariance matrices bounded by \(Cgt/m\). The central summed squared norm is bounded independently of the rectangle: \(0\le u\le1\) and \(\sum u=O(m)\), by the previous ghost calculation. Wick and Cauchy–Schwarz therefore compare the conditional covariance for **every** subset \(B\) to its central value with error at most \(C(\sqrt{gt/m}+gt/m)\).

This does not yet control the ambient pairing. The retained \(H\) has density proportional to \(e^{-U}\), with
\[
 U=\sum_{\ell}\log(1+2t/[\ell(\ell+4)]),\qquad gt\le CU,\quad E U^2\le C(1+\log g)^2.
\]
The known rotor moment follows from the lower normalization and exponential bound in the [signed action calculation](2026-12-05-wilson-two-pulse-signed-action-response.md). The conditional mean of \(Y\) varies from its constant central value by at most \(CU/m\). For each \(i\) the same-slice covariance deviation in perpendicular colors is negative semidefinite, and its absolute eigenvalues are bounded by \(Ct/(\ell+t)\le C\log(1+2t/[\ell(\ell+4)])\). The trace on a selected subset is bounded by the trace of this absolute deviation on the whole slice. Therefore the conditional mean of \(Q_B\) varies from its central value by at most \(CU\), uniformly in \(B\) and in rotor orientation. The covariance of these two means is at most \(CE U^2/m\). In particular the complete weak-coupling covariance differs from \(6\sum_B u_p^2/m\) by at most
\[
 C\left(\sqrt{(1+\log g)/m}+(1+\log g)^2/m\right),
\]
without conditioning the rotor to be central or treating its covariance as zero.

## Spatial profile and negative control

For the depth subset \(B_d=\{p:\mathrm{dist}(p,\text{nearest boundary face})\ge d\}\), compare \(u\) with the sum \(S\) of the four side profiles \(q^{r+1}\) at depth \(r\) from a side. The previous ghost estimate gives \(\|u-S\|_1=O(1+m q^{\min(w,h)})\), so their squared sums differ by no more than a constant times that. Adjacent-side cross products sum to \(O(1)\); for opposite sides at distance \(h\) their product sum is \(wh\,q^{h+1}\) (and likewise for the other pair), hence total \(o(m)\) as both sides grow. Each side contributes its own squared profile summed past depth \(d\); for fixed \(d\) the tangential length removed is at most \(2d\), and the far truncation goes to infinity. Dividing by \(m\) gives the stated limit. Uniformly in \(d\) the own-square sums are at most \(Cm q^{2(d+1)}\), while cross and ghost errors remain \(o(m)\), so every diverging-depth sequence has vanishing pairing in this order of limits.

[Diagnostic](verify-wilson-two-pulse-spatial-depth-response.mjs): 9,312 transverse matrix inversions and 150 rectangle/depth comparisons. A separate internal review checked the Wick coefficient, rotor covariance and ghost argument. A corresponding Abelian Gaussian has the same central depth profile; this is not mass generation. The calculation identifies exactly where the bare magnetic pairing lives, and shows why a nonzero slab total cannot on its own support a fixed-distance floor. It does not rule out a normalized physical signal once actual four-dimensional exterior correlations and the full native signed source are retained. The next test should use an actual local native source with its prescribed subtraction, rather than refining this shrinking planar profile.

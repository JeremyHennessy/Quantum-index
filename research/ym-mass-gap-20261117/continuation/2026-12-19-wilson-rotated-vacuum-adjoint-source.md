# The native magnetic source survives vacuum and band rotation in the adjoint cluster
December 19 UTC · Track A C/D1 · finite spatial regulator, positive fixed temporal coupling

We test whether the [bare center-even regeneration](2026-12-19-wilson-same-center-magnetic-regeneration.md) disappears merely by using the actual moving vacuum and rotated energy band. It does not, for the magnetic source and the isolated kinetic adjoint cluster near zero spatial coupling. This is an actual vacuum-relative spectral coefficient, not a uniform weak-mesh infrared bound.

Use the same homogeneous compact SU(2) Wilson transfer \(T(s)=e^{sW/2}K e^{sW/2}\), \(W=\sum_p \chi_{1/2}(U_{\partial p})\), in finite volume and distinct mod-two plaquette boundaries as in the previous report. Write \(F_p=\chi_{1/2}(U_{\partial p})\), \(A_p=\chi_1(U_{\partial p})\), \(K F_p=u F_p\), \(K A_p=v A_p\), \(K1=1\). For the one-link temporal weight \(e^{z\cos\theta}\), \(z>0\), the central Fourier multiplier on the highest-weight \(n\) carrier is \(I_{n+1}(z)/I_1(z)\): integrate the character \(\sin((n+1)\theta)/\sin\theta\) against the Haar density \((2/\pi)\sin^2\theta\), use \(I_n-I_{n+2}=2(n+1)I_{n+1}/z\), divide by the dimension and normalize the trivial mode. Thus \(u=(I_2/I_1)^4\), \(v=(I_3/I_1)^4\), and the strict modified Bessel Turán inequality \(I_2^2>I_1 I_3\) gives \(0<v<u^2<u<1\). For strict \(u<1\) one can also use the strictly positive normalized kernel and nonconstant eigenfunctions. See [Baricz's primary Turán study](https://doi.org/10.1017/S000497271000002X).

Let \(\lambda(s)\) be the actual vacuum eigenvalue and \(\phi(s)\) its normalized real positive eigenvector, continued from 1. Let \(P_v(s)\) project onto the **entire** separated cluster continued from the eigenvalue \(v\) of \(K\), not only onto chosen edges or a nondegenerate eigenvector. \(K\) is compact on the finite regulator, and its positive kernel has simple top eigenvalue, so all needed Riesz contours exist at each fixed temporal coupling, allowing arbitrary multiplicity at \(v\). The cluster excludes \(u\) and the vacuum for small enough \(|s|\) at this regulator. Scalar shifts in \(T\) are irrelevant to the band-projected normalized insertion. Define \(J(s)=T'(s)/\lambda(s)\).

The vacuum derivative is
\[
 \phi'(0)=\frac{1+u}{2(1-u)} W1 ,
 \qquad T'(0)=\tfrac12(WK+KW).
\]
Given any fixed \(A_p\), product Haar and the mod-two selection rule give \(\langle A_p,W^2 1\rangle=1\), by the same-patch term only. Since \(W1\) lies in the \(u\) eigenspace, differentiating \([T,P_v]=0\) yields
\[
 \langle A_p,P'_v(0)W1\rangle
    =\frac{\langle A_p,T'(0)W1\rangle}{v-u}
    =\frac{v+u}{2(v-u)}.
\]
Combining both derivatives, with \(P_v(0)W1=0\),
\[
 \left.\frac d{ds}\right|_{0}\langle A_p,P_v(s)W\phi(s)\rangle
    =\frac{1+u}{2(1-u)}+\frac{v+u}{2(v-u)}
    =\frac{v-u^2}{(1-u)(v-u)}>0.
\]
The terms have opposite signs. In particular **the exact cancellation condition would be \(v=u^2\)**, which fails for the true single-link Wilson weight. The two-level moment identities alone do not distinguish that false cancellation. On the full connected native source use \(T'(s)=(WT(s)+T(s)W)/2\):
\[
 P_v(s)J(s)\phi(s)
   =\tfrac12(I+T(s)/\lambda(s))P_v(s) W\phi(s).
\]
It follows that the derivative in each \(A_p\) direction is \(b=(1+v)(v-u^2)/(2(1-u)(v-u))\); vacuum subtraction makes no difference to this projected vector. Different \(A_p\)'s are orthonormal by integrating a link belonging to only one support. Hence if \(|\mathcal P|\) is the number of plaquettes,
\[
 \lim_{s\to0}s^{-2}\Big\|P_v(s)\,[J(s)-\langle J(s)\rangle_{\phi(s)}]\phi(s)/\sqrt{|\mathcal P|}\Big\|^2
 \ \ge\ b^2>0 .
\]
The squared norm is the positive vacuum weight of this magnetic insertion in the actual physical transfer cluster, with frequencies \(-h^{-1}\log(\lambda_{\rm exc}/\lambda)\) for each fixed \(s\) there. The degeneracy and any extras in the cluster do not reduce the positive weight.

**Limit and pivot.** This is not the complete electric-minus-magnetic scalar source and not evidence of low-energy weight along isotropic refinement. The band isolation, perturbation radius and remainder are not uniform. No interchange of cooling, weak coupling, time, or volume is made; \(1/\sqrt{|\mathcal P|}\) is only finite-regulator extensive normalization, not a claim about the continuum stress units. A gapped finite model can have the same finite-band behavior; the Maxwell and logarithmically improved gapless controls, hidden states, correlated exterior, coherent/rare-field and signed-cancellation debts are unaffected. The numerical target remains the inverse fifth in physical frequency. After these two controlled magnetic tests, do not pursue more bare or rotated finite-order coefficients without a genuinely uniform long-distance mechanism. Pivot to the full signed retained spatial response or closed physical-time source estimate along the prescribed scaling.

[Exact check](verify-wilson-rotated-vacuum-adjoint-and-frobenius-lift-2026-12-19.mjs): 15,578 rational comparisons, including exact cancellation controls.

# Exact transverse cancellation and compact lowering for weak uniform Wilson flux

Track A C/D1 · December 17 UTC · base ddf5bb961fe232b374a080c39b74715bbff054cc. The preceding [six-link result](2026-12-17-wilson-six-link-coherent-flux-screen.md) missed weak flux; this construction removes that threshold for a genuinely extended **classical** Wilson perturbation, including finite-amplitude lowering. It does not lift the preceding quantum screening bound uniformly to growing blocks. The instability mechanism is known: [Nielsen–Olesen](https://doi.org/10.1016/0550-3213(78)90377-2); [Cea–Cosmai, §3, equations (16)–(21)](https://arxiv.org/pdf/hep-lat/9610028) give the lattice quadratic comparison, with the displayed dispersion obtained after dropping terms vanishing in the naive limit. Here no terms of the actual spatial Wilson Hessian are dropped, no eigenvalue formula or novelty priority is claimed, and the estimate is a variational witness with an exact local cancellation.

## Original compact variables

Use \(W=\sum_p(1-\operatorname{Re}U_p)\) on the spatial periodic lattice (unit quaternions). Choose a quantized \(0<\phi\le1/64\) with \(\phi L_xL_y\in2\pi\mathbb Z\). On an interior strip, use the embedded Abelian background \(U_x=e^{-i\phi y}\), \(U_y=U_z=1\), with the usual seam twist only outside the strip; \(xy\) plaquettes are \(F=e^{i\phi}\). The origin of \(y\) can be shifted by specifying the constant factor in \(U_x\); opposite staples align on every link and the background is stationary. A charged imaginary tangent is \(zJ\), \(z\in\mathbb C=\mathrm{span}(1,i)\), \(J^2=-1\), \(Ji=-iJ\). For uncut translations in \(x,z\), put tangents \(x_yJ\) and \(v_yJ\) on the outgoing \(x,y\) links (left exponential), leaving \(z\) links alone.

In the positively oriented \(xy\) loop commute the background factors to the right. The four charged coefficients, ordered as the actual links in the loop, become
\[
(z_1,z_2,z_3,z_4)=(x_y,\ e^{-2i\phi y}v_y,\ -e^{2i\phi}x_{y+1},\ -e^{2i\phi}v_y).
\]
Their pure quaternion squares are \(-|z_j|^2\), and \((z_jJ)(z_kJ)=-z_j\bar z_k\). The **coefficient of \(t^2\)** of the plaquette action under the left exponential is therefore
\[
Q_p={\cos\phi\over2}\left|\sum_j z_j\right|^2-\sin\phi\sum_{j<k}\Im(z_j\bar z_k).
\]
The second term must keep the written loop order; merging it into the positive covariant curl would change the actual Hessian. With parallel Abelian tangents it is absent and the resulting nonnegative curl square is consistent with the Maxwell comparator.

## Exact discrete curl cancellation at arbitrarily weak positive flux

Write \(R=\phi^{-1/2}\), \(f_y=(1-\phi(y+\tfrac12)^2)_+\), \(\theta_y=\phi(y+1)\). Where \(f_y\) or \(f_{y+1}\) is nonzero use \(g_y=(f_y-f_{y+1})/(2\sin\theta_y)\) for \(y\ne-1\), and \(g_{-1}=1\); set \(g=0\) otherwise. Choose \(x_y=e^{-2i\phi y}f_y\) and \(v_y=-i e^{-i\theta_y}g_y\). The strip and its adjacent plaquettes must fit strictly off the seam; sufficient is room for \(2\lceil R\rceil+4\) rows. Factoring out the same unit \(e^{-2i\phi y}\) gives ordered values
\[
(f_y,\ -g_y\sin\theta_y-i g_y\cos\theta_y,\ -f_{y+1},\ -g_y\sin\theta_y+i g_y\cos\theta_y).
\]
They sum to zero exactly, including at the center. With \(f_y-f_{y+1}=2g_y\sin\theta_y\), the ordered area sum is \(g_y\cos\theta_y(f_y+f_{y+1})\). Thus for each plaquette
\[
Q_p=-\sin\phi\, g_y\cos\theta_y(f_y+f_{y+1}).
\]
On the support \(|y+1|\le R+1\) so \(|\theta_y|\le\sqrt\phi+\phi<1/2\). Symmetry and monotonicity give \(g\ge0\); truncation is a contraction so \(g_y\le|\theta_y/\sin\theta_y|\le2\). On \(|y+1|\le R/2\), both profiles are in the quadratic interior and \(g_y=\theta_y/\sin\theta_y\ge1\), with the declared central limit. There are at least \(R-1\) such indices, with both \(f\)'s bounded uniformly below. Hence \(\sum_y Q_p\le-c_0\phi R\) and \(\sum_y (|x_y|^2+|v_y|^2)\le C_0 R\), for absolute constants. No Taylor expansion in \(y\phi\) was used; the sign in the actual Hessian survives arbitrarily small allowed positive flux. Stationarity and gauge invariance imply that gauge tangents lie in the Hessian kernel even at this reducible background, so a negative direction cannot be a gauge tangent.

## Finite supported block in all three spatial directions

Multiply both horizontal tangents by real envelopes \(\chi_x\xi_z\); they may be constant in a periodic direction, or the first discrete Dirichlet sine on an interval of \(s_x,s_z\) sites, extended by zeros with a collar. In an \(xy\) plaquette only the second ordered tangent uses \(\chi_{x+1}\) rather than \(\chi_x\). At fixed \(y\) write the plaquette quadratic form as \(A_y\chi_x^2+B_y\chi_{x+1}^2+C_y\chi_x\chi_{x+1}\), with the common \(\xi_z^2\) omitted. Here \(A_y+B_y+C_y=Q_p\) and \(\sum_y|C_y|\le C_1R\) since the four tangent magnitudes remain bounded and only \(O(R)\) rows are active. Summing \(x\) gives the *exact* correction \(-\frac12 C_y\|\nabla\chi\|^2\) relative to the original \(Q_p\|\chi\|^2\); it is quadratic in the cutoff gradient, not linear. In the \(xz,yz\) identity-background plaquettes the exact quadratic cost is \(\frac12\sum_y(f_y^2+g_y^2)\|\chi\|^2\|\nabla\xi\|^2\). Hence
\[
Q\le R\|\chi\|^2\|\xi\|^2
\left[-c_0\phi+C_2{\|\nabla\chi\|^2\over\|\chi\|^2}
+C_2{\|\nabla\xi\|^2\over\|\xi\|^2}\right].
\]
A Dirichlet sine yields ratio \(4\sin^2(\pi/(2(s+1)))\), directly from the difference equation including both boundaries. Choosing \(s_x,s_z\ge C_3 R\) where cut (or either periodic envelope constant) preserves half the negative rate. This assertion requires the specified block to fit in the box. It is not uniform in box size with arbitrary boundary conditions.

For these actual finite support perturbations, global conjugation by \(i\) fixes all background links and sends each charged tangent to its negative. Each plaquette action is consequently even in \(t\). Its fourth derivative is bounded absolutely since it is the trace of up to four unit quaternion exponentials with uniformly bounded generators. Summed over at most \(CR\|\chi\|^2\|\xi\|^2\) touched plaquettes for those envelopes, the Taylor remainder is bounded by \(C t^4 R\|\chi\|^2\|\xi\|^2\). Take \(t=\alpha\sqrt\phi\) with a universal sufficiently small fixed \(\alpha>0\). This proves a literal compact finite-amplitude decrease \(\Delta W\le-c_4\phi^2 R\|\chi\|^2\|\xi\|^2\) with the exterior held fixed. Normalized per supported lattice cell, this is of order \(\phi^2\), not an \(O(1)\) exceptional criterion.

## Exact unpaid bridge

If \(\phi\sim a_{\rm space}^2 B\), the block has length order \(1/\sqrt B\) physically and grows as a power of inverse spacing in lattice units. The earlier fixed-block Schrödinger infimum comparison used a fixed fibre dimension, fixed kinetic derivative constants, and a fixed positive excess cutoff. The present fibre dimension grows, and its per-cell decrease tends to zero. Reusing that estimate with hidden constants or treating a classically negative direction as the quantum transfer energy would be incorrect. The result gives a magnetic direction that a Wilson-specific conditional classical minimization can see at the relevant scale; it establishes no probability for typical nonflat Wilson fields, no signed exterior-mean bound, no normalized low-energy stress weight and no common gap. Conserved/global sectors and hidden low energies remain unexcluded. The next step is a quantum *collective coordinate* lift with costs controlled by its finite number of normalized directions, or a proof that averaging those directions cannot reach the required scale. Do not rerun this exact uniform-field calculation to improve constants.

[Reproducible fixture](verify-wilson-weak-flux-exact-transverse-2026-12-17.mjs): 21119 exact-identity, independent quaternion finite-difference, envelope and negativity checks. The independent quaternion multiplication route checks the actual ordered product and the cutoff-gradient correction. Internal verification only.

# The Gauss kinetic exterior mean is a second spatial difference

December 14, 2026 UTC · Track A C/D1 · base 03d9dcbadfd8ff90d3c4aade80eb826d564853f7. Filled cubic spatial torus; original period and the same time-refinement-then-hot order at each fixed spatial lattice as the [actual Gauss dynamics](2026-12-14-wilson-hot-gauss-dynamics.md). Spatial refinement below is at fixed physical circumference. No uniform passage back to the physical coupling ray is claimed.

**Result.** For the unmodified signed stress in the actual ordered hot law, the kinetic part of its position-conditioned mean is a constant plus a controlled second spatial difference. For a smooth, lattice-square-normalized packet on a fixed physical torus the remainder is \(O(a^{1/2})\) uniformly in the entire nonflat link configuration, with no statistics, small-field assumption or suppression of exceptional configurations. At rest the kinetic position mean is exactly constant on the principal stratum. Thus the kinetic mean no longer requires a separate bulk covariance mechanism in these units. The actual magnetic position mean is retained, not replaced by independent fields or by a different source.

## 1. Weighted trace identity with the original endpoint weights

Use real three-dimensional adjoint vertex and link fibers. Let \(D=D_U\), \((Dv)_e=v_x-O_ev_y\) on each stored oriented edge \(e:x\to y\), and \(A=D^*D\). The actual conditional law is \(p|U\sim N(0,P/2)\), \(P=I-DA^\dagger D^*\). Define \(w_e=(f_x+f_y)/2\) for a real source profile \(f\), and denote the diagonal edge operator with entries \(w_e I_3\) by \(W_f\). Then the native kinetic mark has conditional mean \(K_f(U)=\tfrac12\operatorname{Tr}(W_fP)\). The signed position mean is \(K_f(U)-z V_f(U)\), where \(V_f\) is the original plaquette action with the original corner-average weights.

For any real symmetric \(G=g(A)\), define \(g_x=\operatorname{tr}G_{xx}\) and \(h_x=\operatorname{tr}(AG)_{xx}\). Let \(\Delta_0\) denote the *positive* scalar graph Laplacian. The following is exact:
\[
 \operatorname{Tr}(W_f DGD^*)=\sum_x f_x h_x
                         -\tfrac12\sum_x(\Delta_0 f)_x g_x .
 \tag{1}
\]
To verify it, the edge diagonal trace is \(g_x+g_y-2c_e\), with \(c_e=\operatorname{tr}(O_e G_{yx})=\operatorname{tr}(O_e^*G_{xy})\) by symmetry. For each vertex the incident sum of \(g_x-c_e\) is \(h_x\). Subtracting the corresponding \(f\)-weighted incidence sum from the weighted edge trace leaves \(-\tfrac12\sum_e(f_x-f_y)(g_x-g_y)\). This is the displayed scalar graph-Laplacian pairing. The trace is sensitive to the two endpoint weights; a unilateral convention would not give this second difference. The connection-Laplacian framework is classical (e.g. [Kenyon, Spanning forests and the vector bundle Laplacian](https://arxiv.org/abs/1001.4028)); the claim here is the application of this elementary cancellation to the literal Gauss-conditioned Wilson kinetic mark, not a priority assertion.

## 2. Uniform regularization, including near-singular connections

Using the inverse directly can produce large diagonal entries near reducible configurations. Write \(L\) for the number of vertices per side, \(N=L^3\), \(t=L^{-2}\), and choose the bounded positive operator
\[
 G_t=2(A+tI)^{-1}-(A+2tI)^{-1},
 \qquad AG_t=I-q_t(A),\quad
 q_t(s)=\frac{2t^2}{(s+t)(s+2t)}.
\]
In particular \(q_t(0)=1\). On positive modes the edge remainder \(E_t=DA^\dagger D^*-DG_tD^*\) has eigenvalue \(q_t(s)\); on the kernel of \(D^*\) it is zero. Therefore \(E_t\ge0\), \(\operatorname{Tr}E_t\le\operatorname{Tr}q_t(A)\). No inverse of a covariantly constant mode appears.

The pointwise vertex heat trace is at most three times the scalar heat kernel diagonal: in the return-path expansion each orthogonal holonomy has trace at most three, and the scalar return weights are positive. The scalar diagonal bound is \(C[(1+u)^{-3/2}+L^{-3}]\) at heat time \(u\ge0\); use the exact elementary torus frequency formula as in the preceding [Gauss tail](2026-12-14-wilson-hot-gauss-momentum-tail.md). Hence \(0\le\operatorname{tr}(G_t)_{xx}\le C\) uniformly: dominate by twice the heat resolvent and integrate, using \(L^{-3}/t=L^{-1}\). Similarly \(q_t(s)\le\min(1,2t^2/s^2)\), and the heat counting bound on eigenvalues below \(b\le1\) is \(C(N b^{3/2}+1)\). Summation over \(s\le t\) and dyadic shells between \(t\) and one, then \(O(t^2)\) times rank above one, gives \(\operatorname{Tr}q_t(A)\le C\), with true zero modes counted. The quadratic tail of this regularization avoids a volume-sized first-order regulator cost.

Since \(\tfrac12\operatorname{Tr}W_f=\tfrac92\sum_x f_x\), inserting (1) gives the exact decomposition
\[
 K_f(U)-3\sum_x f_x =
 \tfrac14\sum_x (\Delta_0 f)_x\operatorname{tr}(G_t)_{xx}
 +\tfrac12\sum_x f_x\operatorname{tr}q_t(A)_{xx}
 -\tfrac12\operatorname{Tr}(W_f E_t).
 \tag{2}
\]
Both latter operators are positive, so their signed tests cost only \(C\|f\|_\infty\), uniformly in all nonflat and reducible \(U\). Thus
\[
 \sup_U |K_f(U)-3\sum_x f_x|
 \le C\big(\|\Delta_0 f\|_{\ell^1}+\|f\|_\infty\big).
 \tag{3}
\]
For constant \(f\) the exact right side of (2) reduces to \(f\dim\ker A/2\), which vanishes almost surely in the actual principal-stratum hot law. Flat and partially reducible configurations were retained in the uniform estimate, not falsely assigned the principal rank.

## 3. Fixed physical-scale consequence and remaining magnetic problem

On a fixed physical torus take \(a=\ell/L\), \(f_x=a^{3/2}\phi(ax)\) for a fixed periodic \(C^2\) profile. Scalar second differences give \(\|\Delta_0 f\|_1=O_\phi(a^{1/2})\), while \(\|f\|_\infty=O_\phi(a^{3/2})\). Centering costs at most a factor two. This proves strong \(L^2\), indeed uniform, convergence of the centered kinetic **position mean** to zero in the exact lattice-square-normalized hot units. The estimate holds even under arbitrary interacting position marginals. For any stationary joint law (including the actual hot flow) and any centered uniformly bounded-in-\(L^2\) second mark \(Y\), its mixed covariance with this projected kinetic mean is \(O_\phi(a^{1/2}\|Y\|_2)\) at any time by Cauchy–Schwarz. The autocovariance of the projected kinetic mean is \(O_\phi(a)\). This does not say that the *unprojected* kinetic momentum fluctuations are small at two different times.

At equal time the earlier conditional momentum tail pays the separated innovation term for this source. The exact remaining centered position mean is \(-z(V_f-EV_f)\) plus an error tending to zero in \(L^2\). To conclude that the **full covariance** differs by \(o(1)\) from the magnetic covariance for general smooth separated packets, one still needs a suitable second-moment bound for their magnetic marks (or a direct mixed estimate). At rest the pure position covariance is exactly magnetic, without this caveat, since the kinetic mean there is constant almost surely. At nonzero momentum, the result identifies the pure magnetic connected estimate as the next target; it does not supply it, nor does it bound time-evolved momentum innovations, fixed-coupling near-zero spectral weight, or the inverse-5/2 moment.

**Falsification controls.** Flat transverse Maxwell covariance has configuration-independent kinetic mean and therefore passes this mechanism while staying gapless. Logarithmically soft spectral weights and hidden neutral states are unaffected. Neither fixed physical circumference nor literal hot normalization implies bounds after volume growth at fixed smearing, joint isotropic refinement, or further physical renormalization; any amplification must be priced against (3). No below-threshold/continuum claim is made.

[Executable checks](verify-wilson-hot-kinetic-position-mean-2026-12-14.mjs): 36 signed-profile trace checks at two regulator values on flat, partially reducible, and fully noncommuting connections; independent column-space QR for the projection and the zero-mode subtraction; scalar sums on five tori. These support and challenge the proof but are not external peer review.

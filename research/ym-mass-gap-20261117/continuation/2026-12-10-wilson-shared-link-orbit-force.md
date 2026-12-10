# Exact orbit correction for a signed source on a shared compact Wilson link

December 10, 2026 UTC · Track A C/D1 · exact base ddc4ce75f2e3388ec2b38aee381eda31f3954697.

**Result.** Two or more actual Wilson plaquettes sharing an integrated link need not lose the inexpensive force estimate previously proved for separate strips. For a broad **signed** weighted sum of native plaquette marks on the shared-link subcomplex, an exact conditional projection and a divergence-free orbit correction give a literal weak flux with actual conditional-force charge \(O(\|c\|_2^2/(m\beta^3))\), including rare fields. The transverse component costing order \(\beta^{-1}\) in the uncorrected construction is canceled **without changing its weighted divergence or dropping any retained source**. This is a connected, generically noncollinear compact benchmark, not an intact-period fixed-physical-distance result. The first stress moment and the mass gap remain open.

## 1. Actual connected cut and its exact force

Take \(m\ge2\) original Wilson faces sharing one oriented link \(u\); their other edges can be chosen private and distinct, with no additional plaquettes. Two adjacent squares or a junction of up to six faces at one link realize this on a nonaliasing four-dimensional lattice subcomplex. The algebraic star identity below allows arbitrary \(m\), but more than six incident squares cannot be assumed at one such link. Orient each return path so its inverse holonomy \(b_i\) is a quaternion in the same oriented link convention as \(u\) and the mark is \(t_i=u\cdot b_i\). Product Haar on the private paths pushes forward to product Haar on the \(b_i\). Their compact conditional bath is the **actual static** Wilson integral
\[
 d\mu_\beta=z(\beta)^{-m}\exp(\beta u\cdot A)\,du\prod_i db_i,\qquad
 A=\sum_i b_i,\quad r=|A|,\quad s=A/r .
\]
When \(r=0\) use the isotropic Haar conditional moments; all divisions by \(r\) in the construction will be restricted away from zero. This is the same basic [one-link Wilson heat-bath mechanism](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.21.2308) as for an individual star. At fixed \(u\) the arms are independently tilted; at fixed endpoints their \(m\) forces act through **one common \(u\)**, so the cut marginal is interacting, not a product of independent two-link systems. Already its density \(z(\beta r)\) is not a product of single-link densities. In any private return path one may move one private link and hold the others fixed; \(b_i\) then changes isometrically and the given flux lifts to these actual distinct physical coordinates, with the same Haar divergence. No claim about a time transfer is made.

Write \(\ell(k)=(\log z)'(k)\). For any cut vector field \(V\), write \(J=\sum_i V_i\in\mathbb R^4\), \(J_\parallel=J\cdot s\), \(J_\perp=J-J_\parallel s\). The conditional force form on the actual marginal \(\rho\) of \(b\) is
\[
 \Gamma_b(V,V)=\beta\ell'(\beta r)J_\parallel^2+
                         \frac{\ell(\beta r)}{r}|J_\perp|^2.             \tag{1}
\]
Indeed the conditional force acting on \(V\) is \(u\cdot J\); the covariance is the Hessian of the radial log partition with longitudinal eigenvalue \(\ell'\) and transverse eigenvalue \(\ell/(\beta r)\). The field may itself depend on \(b\); the Hessian only characterizes its conditional charge, not its divergence.

Keep all weighted marks \(F_c=\sum_i c_i\beta(t_i-\ell(\beta))\), with arbitrary fixed real \(c_i\). The target is exactly \(H_c=E[F_c\mid b]\). There is no positive-source assumption and no projection on a selected set of excitation energies.

## 2. Exact lift from the one-link conditional equation

Given \(u\), for the \(m\) independent baths the spherical identities \(\Delta t_i=-3t_i\), \(|\nabla t_i|^2=1-t_i^2\) show that the negative weighted divergence of \(\nabla t_i/2\) is \(3t_i/2-\beta(1-t_i^2)/2\). Let \(x=\beta(1-t)\) for one bath. The residual between the intended centered mark and this divergence is exactly
\[
 R_\beta(x)=-\frac{(x^2-3x)-E(x^2-3x)}{2\beta}.
\]
Its centered constant follows either by integrating the divergence or by direct radial integration. Let \(p(x)\) be the bath density proportional to \(e^{-x}\sqrt{x(2\beta-x)}\) on \([0,2\beta]\), \(D=x(2\beta-x)=|\nabla x|^2\), and \(I(x)=\int_x^{2\beta}p(y)R_\beta(y)\,dy\). The weak radial field \(I\nabla x/(pD)\) has divergence \(R_\beta\), not just a marginal integration identity: the rotations fixing \(u\) are transitive on each interior level and average any smooth test to a radial one. Equivalently the one-bath flux is
\[
 v_\beta(b,u)=\big(1/2+\eta_\beta(x)\big)(u-tb),
 \qquad \eta_\beta=-\beta I/(pD).
\]
Here \(I\) vanishes at both endpoints. Uniform bath moments follow by comparison with \(e^{-x}x^{1/2}\); the lower normalization over \(0<x<1\) is uniform after dividing out \(\sqrt{2\beta}\). For \(x\le1\) use the lower end of the centered integral and the square-root ratio to get \(|I|/p\le Cx/\beta\). For \(x\ge1\), the upper end gives
\[
 |I|/p\le C(1+x^2)\min(1,2\beta-x)/\beta
\]
by \(p(y)/p(x)\le\sqrt{y/x}\,e^{-(y-x)}\) for \(y\ge x\). Thus \(|\eta_\beta|\le C(1+x)/\beta\) on \(x\le\beta\), \(|\eta_\beta|\le C\beta\) globally, and \(E[\eta_\beta^2(1-t^2)]\le C\beta^{-3}\). The last bound uses \(1-t^2\le2x/\beta\) and the exponential tail \(x>\beta\). These estimates justify the weak integrations and do not discard the endpoint region.

Now put \(W_i(b)=c_iE[v_\beta(b_i,u)\mid b]\). Conditional integration by parts at fixed \(u\), followed by projection, gives directly for every test \(\phi(b)\)
\[
        E_\rho\sum_i W_i\cdot\nabla_i\phi=E_\mu[F_c\phi]=E_\rho[H_c\phi].
                                                                    \tag{2}
\]
There is no unaccounted conditional mean on this exact subcomplex. Decompose \(W=W^{(0)}+W^{(1)}\) according to \(1/2\) and \(\eta_\beta\). Then
\[
 W_i^{(0)}=\frac{c_i\ell(\beta r)}2\big[s-(b_i\cdot s)b_i\big],\qquad
 E\!\left|\sum_i W_i^{(1)}\right|^2\le C m\|c\|_2^2\beta^{-3}.
                                                                    \tag{3}
\]
Jensen and the one-bath \(\eta\) moment prove the second inequality without assuming independent conditional force responses after marginalization.

## 3. Erase the expensive force direction without erasing the source

The uncorrected \(W\) is equivariant for simultaneous \(SO(4)\) on all endpoints. This compact symmetry preserves \(\rho\); it is the common left/right frame action, not a new invariance of arbitrary collections of Wilson cut coordinates. On \(r\ge m/2\), for the *complete* \(J=\sum_i W_i\), define
\[
     \Omega(b)=\big(sJ_\perp^\top-J_\perp s^\top\big)/r,\qquad
     V_i(b)=\Omega(b)b_i .
\]
Set \(V=0\) outside that region. It is skew, equivariant, and \(J(V)=\Omega A=-J_\perp\) on the region. The potentially discontinuous radial cutoff is invariant. This field has **exactly zero weak weighted divergence**: by equivariance and invariance of the marginal, its integral pairing with the gradient of any smooth function equals its pairing with the gradient of that function averaged over the common group. The averaged function is invariant, and \(V\) is tangent to its orbit at each point, so this pairing vanishes. Square integrability is immediate from \(\sum |V_i|^2\le m|J_\perp|^2/r^2\) and the cutoff. Hence \(\widehat W=W+V\) still solves (2) for the **same retained source**. No curvature mode was removed from the probability law or from \(H_c\).

To bound the surviving charge, on \(r\ge m/2\) use \(\delta_i=1-b_i\cdot s\) and \(x_i=\beta(1-b_i\cdot u)\). The exact inequalities
\[
   1-u\cdot s\le\frac{m-u\cdot A}{r},
   \qquad
   \delta_i\le 2[(1-b_i\cdot u)+(1-u\cdot s)]
   \le 2(x_i+2\overline x)/\beta
\]
give \(E[{\bf1}_{r\ge m/2}(\sum_i |c_i|\delta_i)^2]\le C m\|c\|_2^2/\beta^2\), using the independent-bath moments after conditioning on \(u\). By (3), \(J^{(0)}_\parallel=\ell(\beta r)\sum_i c_i[1-(b_i\cdot s)^2]/2\). On this region \(\beta\ell'(\beta r)\le C/(\beta m^2)\) from the radial bath variance. All transverse terms vanish after the correction, so (1) bounds the price from (3) by \(C\|c\|_2^2/(m\beta^3)\) (the correction in (3) actually costs \(O(\|c\|_2^2/(m\beta^4))\) here).

On \(r<m/2\), \(m-u\cdot A\ge m-r>m/2\) and the independent scaled-bath variables have uniform exponential moments in a fixed neighborhood of zero. Chernoff yields \(\mu(r<m/2)\le e^{-c_0\beta m}\) for sufficiently large \(\beta\), uniformly for \(m\ge2\). Since \(|\eta_\beta|\le C\beta\) and the conditional covariance of \(u\) is bounded by the identity, the uncorrected charge on this region is at most a polynomial in \(\beta,m\) times this true probability; it is absorbed in the same bound. In particular
\[
   -\operatorname{div}_\rho\widehat W=H_c,\qquad
   E_\rho\Gamma_b(\widehat W,\widehat W)\le
                          C\frac{\|c\|_2^2}{m\beta^3}.                \tag{4}
\]
Also \(E_\rho\sum|\widehat W_i|^2\le C\|c\|_2^2/\beta\), by Jensen on the original flux and the pointwise bound for \(V\). The force improvement is not purchased by blowing up a Euclidean flux norm. Nothing here assumes a finite-rank frozen frame or changes the covariance to its dimension-dependent trace.

## 4. The gain is real for a genuine signed mark

At every fixed \(m\), the independent variables in the small-angle chart at \(u\) converge with all fixed moments to standard three-dimensional Gaussians \(G_i\) after multiplying tangent displacements by \(\sqrt\beta\); the same exact bath density and exponential tail justify this. Write \(g_i=G_i-\overline G\). The untrimmed current satisfies \(\sqrt\beta J_\perp\to-\tfrac12\sum_i c_i g_i\) in second moments, while \(\beta J_\parallel\to\tfrac12\sum_i c_i |g_i|^2\). The one-bath correction (3) contributes \(o(1)\) to these rescaled limits for fixed \(m\). Applying (1) before and after correction yields
\[
 \lim_{\beta\to\infty}\beta E\Gamma_b(W,W)=
             \frac{3}{4m}\|c-\overline c\,\mathbf1\|_2^2,\qquad
 \lim_{\beta\to\infty}\beta^3 E\Gamma_b(\widehat W,\widehat W)
             =\frac{3}{2m^2}E\big[(\tfrac12\sum_i c_i |g_i|^2)^2\big].
\]
Explicitly, the second right side is
\[
 \frac{3}{8m^2}\left(
  6\big[(1-2/m)\|c\|_2^2+(\sum c_i)^2/m^2\big]
  +9(1-1/m)^2(\sum c_i)^2\right).
\]
For \(m=3\), \(c=(1,-1,0)\), the centered retained source has variance tending to \(1\) (Gaussian Wick variance of \(-\sum c_i |g_i|^2/2\)); the two distinct force constants are \(1/2\) and \(1/6\). Thus the gain is not an artifact of a vanishing signed source. For \(m=2,c=(1,-1)\) the conditional mark is identically zero and the latter constant vanishes, a useful separate check. The angle comparisons are made at a fixed graph and thermal coupling, not in a four-dimensional transfer spectrum.

**Scope and next test.** This pays a real shared, noncollinear compact star source including its conditional-mean divergence and rare endpoints. The cancellation uses the exact common orbit and the single integrated Wilson link: additional arms with different closing transports, a coupled second integrated link, and the rest of the isotropic slab do not automatically admit the same orbit correction. The next decisive test is a two-center connected cut in which neither common bath can be independently rotated, with the literal signed stress normalization and both conditional means retained. A Maxwell or other gapless comparator can share local flux cheapness. This gives no exponential spatial rate, no control of hidden or logarithmically soft physical states, and no proof of the inverse-5/2 moment or mass gap.

[Reproduction](verify-wilson-shared-link-orbit-force.mjs) checks the three geometric identities and the cancellation on 90,000 deterministic draws from the exact one-arm rejection sampler, with independent radial quadratures at \(m=2,3,6\) and two large couplings. The fixture uses the explicit leading flux actual bath law; the exact small correction and global estimates are proved above, not inferred from the sampling. This is internal checking, not outside referee review.

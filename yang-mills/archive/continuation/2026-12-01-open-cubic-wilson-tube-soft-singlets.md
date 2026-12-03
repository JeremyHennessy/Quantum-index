# Open cubic Wilson tubes: transverse polarizations and visibility of the softest singlet

**2026-12-01. Actual four-dimensional Wilson transfer on a fixed open three-dimensional spatial section, at weak coupling first.**

The [planar tube limit](2026-12-01-planar-wilson-tube-width-gap.md) used independent plaquette holonomies. A genuinely three-dimensional open section instead has plaquette constraints. Working on the linear cycle space, without treating plaquette coordinates as independent Haar variables, gives the corresponding limit and identifies which physical observables see the softest modes.

## Fixed section limit on the cycle space

Let \(Q\) be a three-dimensional open rectangular section of \(w_i\ge1\) edges in its coordinate directions. Tree gauge each slice using a common geometric tree. The \(m=E-V+1\) nontree edges have product Haar reference measure; keep these as coordinates. Flatness still forces their values to be identity because the open cubical complex is simply connected. On a fixed section, near identity the spatial Wilson energy is \(\frac12\|dA\|^2\) in rescaled tangent coordinates, with \(d\) the signed plaquette-edge incidence and \(A\) a tree-gauge array. This is coercive on those coordinates by the same discrete exactness. More globally, the sum of spatial plaquette energies is bounded below by \(c_Q\sum_{e\notin\mathrm{tree}}\theta_e^2\): this holds near identity by the Hessian, and away from it by compactness and uniqueness of flat tree gauge. Here \(\theta_e\in[0,\pi]\) is the group angle, so the coordinate-side Gaussian majorant used in the planar proof still applies, now on nontree edges. All constants may depend on \(Q\).

The temporal gauge projection is the same finite integral as for the planar Wilson kernel. Tree factors alone give the uniform scale \(\beta^{-3(V-1)/2}\). Around a common root rotation it converges after rescaling to the Gaussian integral over gradients; its result measures \(\|P(A-\operatorname{Ad}_g A')\|^2\), where \(P\) projects orthogonally off gradients. The rescaled kernels, with a common scalar removed, converge in Hilbert–Schmidt norm by the Gaussian majorant. This argument integrates the temporal gauge variables and does **not** remove spatial cube constraints by a fictitious product measure on face holonomies.

The map \(A\mapsto P A=q\) is an invertible linear map between the tree-gauge slice and the cycle space \(\ker\nabla^*\), with constant Jacobian. Its variation is only by this fixed linear change of coordinates in the limiting Hilbert space. Since \(dA=dq\), the limit after moving to orthonormal \(q\) coordinates is the global color projection of the Gaussian kernel
\[
 \exp[-\tfrac14(\|dq\|^2+\|dq'\|^2)-\tfrac12\|q-q'\|^2].
\]
The positive eigenvalues \(\kappa\) of the spatial curl stiffness \(d^*d\) on \(\ker\nabla^*\) therefore give the same oscillator ratios \(e^{-\operatorname{arcosh}(1+\kappa/2)}\) as in the planar case. The lowest gauge-invariant excitation requires two oscillator degrees.

## Exact soft transverse spectrum

For an open path of \(w_i+1\) vertices, the vertex Laplacian eigenvalues are \(\ell_i(k)=2-2\cos(\pi k/(w_i+1))\), \(0\le k\le w_i\). The oriented edge gradient sends each nonconstant normalized vertex mode to its paired normalized edge mode times \(\sqrt{\ell_i(k)}\). There is no edge counterpart to \(k=0\). In the threefold tensor cubical complex, each mode \(\mathbf k\) with \(s\) nonzero entries labels an \(s\)-dimensional one-form space (a component in each active edge direction). The gradient image in that space is one vector with entries \(\sqrt{\ell_i(k_i)}\). The signed face curl has squared norm equal to the norm of the wedge by that vector, so \(d^*d\) on its orthogonal complement is \(\sum_i\ell_i(k_i)\) with multiplicity \(s-1\). Modes with \(s<2\) supply no cycle. This proves
\[
 \kappa_{\min}=\min_{i<j}(\ell_i(1)+\ell_j(1)).
\]
For equal \(w_i=w\), the softest transverse space has dimension three (the three choices of active plane, one polarization each). Its degree-two color singlets are the six pairwise dot products of these mode variables, Wick-centered in equal-mode terms. They give the whole limiting first excited cluster, separated at each fixed section; any use of another mode or degree greater than two lowers the normalized transfer eigenvalue. Thus the fixed-section Wilson ratios satisfy
\[
 \lim_{\beta\to\infty}-\log[\lambda_1(T_{\beta,Q})/\lambda_0(T_{\beta,Q})]
 =2\operatorname{arcosh}(1+\kappa_{\min}/2);
\]
on a cube this again has inverse-width asymptotic \(2\pi\sqrt2/(w+1)\) in the iterated limit.

## A physical mark sees this cluster

Take the total spatial plaquette energy mark \(\beta S\) on a slice. In the limit it is \(\frac12\|dq\|^2=\frac12\sum_m\kappa_m|q_m|^2\). Multiplying the vacuum by this mark and subtracting the vacuum component gives nonzero projection onto the softest cluster, since on each lowest mode the centered squared-length oscillator polynomial has nonzero norm and coefficient \(\kappa_{\min}/2\). The unbounded rescaled mark causes no uncontrolled exchange here: in tree coordinates \(\beta S\le C_Q\sum_e|\sqrt\beta\log U_e|^2\) globally by the finite plaquette product Lipschitz bound. The same Gaussian majorant with this polynomial weight gives Hilbert–Schmidt convergence of the marked transfer \(M_{\beta S}T\); using the vacuum eigenvalue equation and its norm convergence then gives convergence of the marked vacuum vectors. The finite-\(\beta\) spectral projection onto the whole cluster converges by its fixed-width isolation. Hence the cluster is not merely a dark transfer sector for the total energy on this geometry. No rate uniform in width, nor attribution to a particular split eigenvalue at nonzero lattice coupling, follows.

Tensor-mode enumeration gave cycle counts \(5,28,74,1216\) for sections \(1^3,2^3,2\times3\times4,8^3\), matching \(E-V+1\), and the predicted soft multiplicities \(3,3,1,3\). The full four-dimensional continuum box limit needs control along simultaneous mesh refinement and growing sections, not the fixed-section Laplace limit proved here. Even the marked result provides no such uniform control.

# Finite Wilson flow can send the correctly centered stress weight to diverging Bohr energies

2026-12-13 UTC · Track A C/D1 · exact base dc7fe57d98c799945fd67643e5c6a072a58a334d · actual single spatial plaquette with free spatial boundary, full Gauss quotient and the original time-refined Wilson Gibbs law. This is a falsification benchmark for a proposed method, not a bulk four-dimensional infrared estimate.

**Result.** For the already corrected, signed electric–magnetic mark the compact flow at long lattice flow time gives **opposite** conclusions in two thermal norms. Its total one-sided forward and reverse squared weights grow exactly on the scale \(e^{4\tau}\), while its balanced squared weight, and its forward/reverse weight on any fixed Bohr band retaining both hot legs, vanish as \(O(e^{-16\tau})\). The divergence is not a residual contact or zero-energy plateau: forward mass escapes to positive energies of order \(e^{8\tau}/\kappa\), with an explicit limiting density. No scalar flow normalization can keep even one fixed genuine transition nonzero while maintaining the global one-sided bound. This does not exclude a band-first comparison on the actual bulk theory, but such a comparison needs relative matching to the unchanged source.

## 1. Exact compact quotient and mark

Use four oriented round SU(2) link variables in one closed square, \(W=U_1U_2U_3U_4\) and \(\Re W=\cos\theta\). Gauge fixing a spanning tree and then imposing the residual conjugation leaves precisely class functions, with probability Haar \(d\mu=(2/\pi)\sin^2\theta\,d\theta\), \(0\le\theta\le\pi\). The four link derivatives give \(|\nabla\theta|^2=4\) in the regular part (each link is an isometric translate in the holonomy). Hence the unchanged physical Hamiltonian and its ordinary period \(B\) are
\[
 H=-\frac{2}{\kappa}(\partial_\theta^2+2\cot\theta\,\partial_\theta)
        +\gamma(1-\cos\theta),\qquad \rho=e^{-BH}/\operatorname{Tr}_{\rm G}e^{-BH},
 \quad \kappa,\gamma,B>0.
\]
Under \(u=(2/\pi)^{1/2}\sin\theta\,\psi\), \(H\) is \(-2(\partial_\theta^2+1)/\kappa+\gamma(1-\cos\theta)\) with Dirichlet endpoints, hence compact resolvent, simple positive ground state and quadratic eigenvalue growth. This is the ordinary heat Hamiltonian of the time-refined compact Wilson transfer, not an auxiliary stochastic spectrum. Compare [Lüscher's transfer construction](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf) for positivity and [Lüscher's Wilson flow, §2](https://arxiv.org/abs/1006.4518) for the gradient-flow setup; neither concerns the endpoint thermal norms of this explicitly corrected spatial mark.

Flow only in space for this face, with potential \(A=1-\cos\theta\) and unweighted round metric. Then \(\dot\theta=-4\sin\theta\) and \(\tan(\phi_q(\theta)/2)=q\tan(\theta/2)\), \(q=e^{-4\tau}\). The gradient direction is transported along its own one-dimensional integral curve, with constant length of \(\nabla\theta\). Differentiating along that curve gives \(D\Phi_\tau\nabla\theta=\phi_q'(\theta)\nabla\theta(\Phi_\tau)\), so the **actual** pullback electric quadratic form on Gauss states has density \(4(\phi'_q)^2 f'g'\). Use the [previously corrected flux convention](2026-12-13-wilson-flowed-electric-contact.md) including both withdrawals:
\[
 S_q=-\frac{2}{\kappa}m^{-1}\partial_\theta\!\big(m(\phi'_q)^2\partial_\theta\big)
       -\gamma(1-\cos\phi_q),\qquad m=\sin^2\theta,\quad
 \phi'_q=\frac{q}{\cos^2(\theta/2)+q^2\sin^2(\theta/2)} .
\tag{1}
\]
No measure has been transported. Both terms are on the original \(\mu\), with the original \(H\)-energies and Gibbs factors. This geometry obeys the exact initial rest [matching identity](2026-12-13-wilson-flowed-signed-commutator.md#2-rest-frame-relative-response-on-the-unchanged-measure): the four-link Laplacian gives \(\Delta A=12(1-A)\), and the rest algebra uses only this identity. Thus failure at finite flow cannot be excused by losing the original first-order calibration.

## 2. Full forward mass and its actual escape scale

Let \(\psi_0\) be the real normalized ground state, with energy \(E_0\). Smooth class functions are even in the angular distance from either central endpoint. At \(\pi\),
\[
 w:=\psi_0''(\pi)=\frac{\kappa}{6}(2\gamma-E_0)\psi_0(\pi)>0.
\]
The endpoint value of the positive ground state is strictly positive: in the Dirichlet representation a zero derivative together with the zero endpoint value would force the ODE solution to vanish identically. The constant trial function gives \(E_0\le\gamma\), and the factor three in the radial Laplacian at an endpoint is exact.

Set \(y=\tan((\pi-\theta)/2)/q\). Then \(m(\phi'_q)^2=4y^2/(1+y^2)^2\) exactly, \(d\mu=(16/\pi)q^3y^2(1+q^2y^2)^{-3}dy\), and \(\phi_q=2\arctan(1/y)\). For the electric part of (1) and a smooth even test \(\psi\) this gives
\[
 q^2 S_q^{\rm el}\psi
 =\frac{(1+q^2y^2)^3}{\kappa q y^2}\partial_y
      \left(\frac{y^2\psi'(\pi-2\arctan(qy))}{(1+y^2)^2}\right).
\]
On fixed \(y\) this tends to \(-2\psi''(\pi)(3-y^2)/[\kappa(1+y^2)^3]\). To justify the full limit, use \(|\psi'|\le C\sin\theta\), \(|\psi''|\le C\). The absolute right hand side is bounded by \(C(1+q^2y^2)^2/(1+y^2)^2\); its square times the rescaled measure factor is bounded by \(Cy^2/(1+y^2)^3\). The magnetic multiplication is uniformly bounded, so it disappears in the \(q\)-weighted norm and cannot cancel the escaping component. Thus
\[
 q\|S_q\psi_0\|^2 \longrightarrow
  \frac{64w^2}{\pi\kappa^2}\int_0^\infty
        \frac{y^2(3-y^2)^2}{(1+y^2)^6}\,dy
 =\frac{6w^2}{\kappa^2}.                                      \tag{2}
\]
The integral is \(3\pi/32\). In particular the original Gibbs contribution from the ground column alone is asymptotically \(p_0\,6w^2/(\kappa^2 q)\), \(p_0=e^{-BE_0}/Z_B>0\).

This large norm occurs at a definite physical energy scale. In Dirichlet coordinates now set the *linear* variable \(x=(\pi-\theta)/(2q)\) and denote its unitary dilation by \(U_q\), including multiplication by \(\sqrt{2q}\). Extend functions by zero on the half line outside \(0<x<\pi/(2q)\). The vectors \(q^{1/2}U_q[(2/\pi)^{1/2}\sin\theta\,S_q\psi_0]\) converge strongly to
\[
 g(x)=-\frac{8w}{\kappa\sqrt{\pi}}\frac{x(3-x^2)}{(1+x^2)^3}.
\]
Local convergence follows from the above \(y=\tan(qx)/q\), and the total norm in (2) equals the limiting vector's norm; local convergence plus convergence of norms proves the assertion. On the same dilated Dirichlet intervals, \(q^2(H-E_0)\) is \(-\partial_x^2/(2\kappa)\) plus a uniformly \(O(q^2)\) bounded potential. The free Dirichlet resolvents converge strongly on compactly supported inputs by exhaustion of intervals (or their elementary Dirichlet Green kernels), then on all \(L^2\) inputs by the uniform resolvent bound. Resolvent identity removes the bounded potential. Applying continuous compactly supported energy functions and then using total norm convergence proves
\[
 q\sum_j |(S_q)_{j0}|^2\,\delta_{q^2(E_j-E_0)}
 \ \Longrightarrow\
  \left(\xi\mapsto\frac{\xi^2}{2\kappa}\right)_*
  \left(\frac{8w^2}{\kappa^2}\xi^4e^{-2\xi}\,d\xi\right).
\tag{3}
\]
Indeed the normalized sine transform of \(g\) is \(-2\sqrt{2}\,w\,\xi^2 e^{-\xi}/\kappa\). For an independent normalization use \(x(3-x^2)/(1+x^2)^3=-x/(1+x^2)^2+4x/(1+x^2)^3\) and differentiate the two elementary cosine integrals. The density has the mass in (2) and no atom at zero, and every fixed positive rescaled interval of nonzero length carries positive mass. The ground contribution is actual off-energy weight. The same proof holds for every actual eigenfunction with \(w_j=\psi_j''(\pi)\). The polynomial derivative bounds in §3 give \(q\|S_q\psi_j\|^2\le C(1+E_j)^N\) uniformly in \(q\le1\). Summing (3) by the original \(p_j\) with dominated convergence therefore gives the complete rescaled forward measure, with \(w^2\) replaced by \(W_B=\sum_j p_j|w_j|^2\); the reverse measure is its reflection. In particular both global squares are asymptotic to \(6W_B/(\kappa^2 q)\), not merely bounded below by the ground contribution. All common hot energies were retained. Even the prior calibration \(e^{-18\tau/b^2}\) on the **mark**, \(b^2=\kappa\gamma\), leaves its global one-sided square diverging for \(b>3\), with lower growth exponent \(4-36/b^2>0\).

## 3. Fixed windows retain all common hot energies without inheriting the explosion

For any fixed two smooth class functions \(u,v\), both their derivatives are \(O(\sin\theta)\), and the electric quadratic form divided by \(q^2\) has an integrable dominator: \(m |u'v'|/\cos^4(\theta/2)\) is bounded. The magnetic form divided by \(q^2\) is dominated by \(2m\tan^2(\theta/2)|uv|\), also bounded. Thus \(q^{-2}\langle u,S_qv\rangle\) tends to the finite form obtained by replacing \(\phi_q'/q\) by \(\sec^2(\theta/2)\), and \((1-\cos\phi_q)/q^2\) by \(2\tan^2(\theta/2)\). In the actual eigenbasis these dominators have constants polynomial in the two energies: the Dirichlet ODE and one-dimensional Sobolev embedding bound finitely many derivatives of \(\sin\theta\,\psi_j\) by polynomials in \(1+E_j\); the odd endpoint Taylor expansions of these functions bound \(\|\psi_j\|_\infty\) and \(\|\psi'_j/\sin\theta\|_\infty\) by the resulting \(C^4\) bounds. Quadratic eigenvalue growth lets us sum with \(\sqrt{p_i p_j}\) to obtain
\[
 \sum_{i,j}\sqrt{p_i p_j}\,|(S_q)_{ij}|^2=O_{\kappa,\gamma,B}(q^4).
\]
In the entire fixed window \(|E_i-E_j|\le\Omega\), \(p_i,p_j\le e^{B\Omega/2}\sqrt{p_i p_j}\), giving the same rate for both one-sided measures there, without discarding **any** common hot energy. By contrast, (2)–(3) force a scalar normalization \(c_q\) that bounds the full forward or reverse square to satisfy \(|c_q|=O(q^{1/2})\), which makes every fixed-band weight \(O(q^5)\). The unchanged \(S_1=H-2\gamma A\) has a nonzero ground-to-excited matrix element: \(A\psi_0\) is not proportional to \(\psi_0\). In a bounded band containing that transition the vanished proxy does not relatively approximate the original \(S_1\).

**Decision.** Do not use a global one-sided thermal bound to pass from the first derivative to a finite physical-flow proxy, or treat a smaller balanced low-frequency proxy as evidence that the native stress is small. The proper remaining mechanism must directly match the actual source in its physical band without requiring global equality of the escaping tail, or bypass this flow via the ambient source inequality. This calculation fixes the spatial graph before taking \(\tau\to\infty\); it neither asserts the rates uniformly at logarithmic bulk refinement nor gives a lower or an upper on the original continuum \(\sigma\). Gaussian Maxwell has no compact repelling endpoint of this type; conversely this finite compact system already has a discrete gap, so the effect is not an indicator of masslessness or mass generation. The log-soft, exterior, hidden-state and original normalization controls remain in force.

[Fixture](verify-wilson-flowed-one-face-escape.mjs) checks the norm constant independently by exact beta and Laplace arithmetic, the compact boundary-layer integral on a smooth character, six sine-transform quadratures and five fixed-pair form comparisons. This is an internal analytical cross-check, not a bulk simulation or external review.

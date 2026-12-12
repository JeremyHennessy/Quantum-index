# A fixed-physical scalar cone floor at positive mesh, even after any fixed local quadratic correction

December 12, 2026 UTC · Track A D1 · exact base e4b13a3caa288dbb814019a48612d3e85e94cfd7 · negative control with quantitative bounds.

**Result.** The full signed curvature-square **in the transverse Gaussian Wilson Hessian** pays the inverse-\(5/2\) annular budget after mesh removal, even at a nonzero temperature. Its exact continuum density on both sides of the cone is of order \(s^2\log(1/|s|)\) at each fixed finite period. But at every small positive mesh, after integrating spatial momenta, genuinely hard two-photon pairs contribute at least \(c a^4\,ds\) immediately above the **physical** light cone. No scalar electric–magnetic rebalance, and no regular bounded \(a^2\) correction of fixed finite local derivative order in the curvature fields, removes this floor with the Wilson dispersion held fixed. Thus the **direct** inverse-\(5/2\) integral need not exist at positive mesh even for this gapless comparator when it exists in its continuum. The result identifies a scale-order and local-improvement obstruction, not the actual interacting Wilson stress, not a refutation of the weaker energy-density route, and not a gap.

## 1. Keep the two polarizations, the true finite-period trace and the actual sign

At continuum, in a single canonical free transverse Maxwell color, take \(E_E=\partial_\tau A=[H,A]\) at the Euclidean slice and \(B=\nabla\times A\). Use
\[
 Q_+=\tfrac12:(E_E^2+B^2):,\qquad Q_-=\tfrac12:(E_E^2-B^2): .
\]
These are quadratic source probes; \(Q_+\) is **not** the identically zero Maxwell stress trace. Its smooth curvature-square corresponds to the native scalar's tangent sign convention only, not a subtraction prescription or a nonlinear normalization. Use momentum measures \(d^3k/(2\pi)^3\), the oscillator coefficient \(1/\sqrt{2|k|}\), and positive-frequency density relative to \(d\omega\,d^3\mathbf q/(2\pi)^3\). Let \(q=|\mathbf q|\) lie on a fixed compact positive annulus, \(s=\omega^2-q^2\), and \(B_0\le B<\infty\) be the actual original period. Write \(n_B(x)=(e^{Bx}-1)^{-1}\), \(c_B(x)=1+n_B(x)\). Changing constant Wick centering has no effect there.

If the two internal directions have dot product \(z\), choose the common normal and its perpendicular partners as the real transverse polarizations. In pair creation, after removing the common amplitude, the two matrices are \(\operatorname{diag}(1,z)\) and \(-\operatorname{diag}(z,1)\) for \(E_E^2\) and \(B^2\). Thus the sum and difference are orthogonal pointwise. In scattering, the electric derivative changes sign on the annihilated slot, as does one imaginary magnetic derivative, yielding the **negatives of the same matrices**. The orthogonality survives both channels and the Bose factors. The pair creation integral for \(Q_+\) uses \(k\ell(1-z)=s/2\), and scattering uses \(k\ell(1-z)=-s/2\). Their common angular Jacobian for the integrand \(d^3k/(k\ell)\) is \(dk/(4\pi^2q)\) in these Fourier units. The two pair-creation contractions versus the squared amplitude of the two \(a^\dagger a\) terms gives a relative factor 2 for scattering. Do not substitute Hermitian Minkowski electric signs into this Euclidean source.

At \(s>0\) the interval is \(k\in[(\omega-q)/2,(\omega+q)/2]\), and the thermal factor is \(c_B(k)c_B(\omega-k)\). At \(s<0\) the annihilated momentum length ranges over \(\ell\in[(q-\omega)/2,\infty)\), the created length is \(\ell+\omega\), and the thermal factor is \(c_B(\ell+\omega)n_B(\ell)\). For \(\omega>0\) the separate integrals follow from
\[
 c_B(k)c_B(\omega-k)=c_B(\omega)(1+n_B(k)+n_B(\omega-k)),\quad
 c_B(\ell+\omega)n_B(\ell)=c_B(\omega)(n_B(\ell)-n_B(\ell+\omega)).
\]
In particular the **full**, both-sided positive-frequency density is
\[
 \rho_+(\omega,\mathbf q)=\frac{s^2 c_B(\omega)}{64\pi^2q}
 \left[q\,\mathbf1_{s>0}
   +\frac2B\log\frac{1-e^{-B(\omega+q)/2}}{1-e^{-B|\omega-q|/2}}\right].
\tag{1}
\]
At any fixed finite \(B\), both approaches to the cone share the leading logarithmic coefficient \(c_B(q)/(32\pi^2 Bq)\) multiplying \(s^2\log(1/|s|)\); the pair vacuum term remains at \(B=\infty\). There is no hidden cone atom: the exceptional collinear set is null in the two transverse momentum integration, and the static sector is separate. The finite-period trace retained all Gaussian occupations before using Wick contractions. Equation (1) extends the [vacuum polarization calculation](2026-12-05-maxwell-polarized-local-matched-source-obstruction.md), not the separate [signed energy-density endpoint \(L^4\) problem](2026-12-11-signed-maxwell-endpoint-fourth-moment.md). For primary context see [Osborn–Petkou](https://arxiv.org/abs/hep-th/9307010); that vacuum conformal analysis is not being cited for the present finite-period lattice result.

Since \(d\omega=ds/(2\omega)\), (1) is \(O_{B_0}(\delta^3(1+|\log\delta|))\) in a \(|s|\le\delta\) tube, locally uniformly on the momentum annulus for all \(B\ge B_0\) and in the vacuum. Its direct weighted integral near \(s=0^+\) is finite, without any positive spectral threshold. In the same convention the vacuum \(Q_-\) density is \(q^4/(120\pi^2)\). Its positive-side finite-period factors add only bounded weight as \(s\downarrow0\), since their soft endpoint singularities are multiplied by the squared \((1-\mu^2)\) factor with \(\mu=(2k-\omega)/q\). Thus for any measurable bounded admixture \(Q_++d(s,\mathbf q)Q_-\), the additional positive-side weighted contribution is finite precisely when \(|d|^2s^{-5/2}\) is integrable there. A uniform-power precision test needs strictly more than \(s^{3/4}\), or at that power a log improvement stronger than log\(^{-1/2}\). Orthogonality prohibits hiding a contamination of this kind by a cross term. This is a test of what an approximation guarantee would have to pay, not a statement that the interacting selected source contains that admixture.

## 2. Positive mesh: the exact hard-pair floor above the physical cone

Now retain one transverse Gaussian color of the exact isotropic Wilson quadratic action at flat trivial holonomy. Work at spacing \(a>0\) with discrete original period \(B=Na\), first performing the spatial thermodynamic momentum integration **at this fixed mesh**. Fix zero harmonic flux and use the propagating transverse modes; no nonlinear Haar or color projection identification is used. The [existing exact-clock positive coarea result](2026-12-11-lattice-maxwell-positive-shell-coarea.md) concerned the energy-density channel rather than this cancellation. The present face-centered source is the spatial Fourier sum at the physical center of every included face; average the two temporal plaquette layers about the marked site, with the spatial plaquette at that site. Test the genuine noncontact spectral coefficient, not a pathwise square of a distributional derivative. The Wilson quadratic operator gives
\[
 \hat k_i=2\sin(ak_i/2)/a,\quad
 \epsilon_a(k)=2a^{-1}\operatorname{arsinh}(a|\hat k|/2),\quad
 R_a(k)=a/[2\sinh(a\epsilon_a(k))].
\tag{2}
\]
These follow directly by Fourier transforming the linearized plaquette difference and taking its time poles in the physical transverse sector; for the standard free gauge kernel see also [Ramos–Sint, §3](https://pmc.ncbi.nlm.nih.gov/articles/PMC4712257/). In particular a temporal difference on a creation mode, evaluated at its actual midpoint, has magnitude \(2a^{-1}\sinh(a\epsilon_a/2)=|\hat k|\). The two equal temporal layers give the exact \(\cosh(a\omega/2)\) factor multiplying the pair score. Making separate spatial clover averages would specify a different higher-order source, dealt with only under the correction class below.

Use a fixed nonzero momentum \(q e\), \(|e|=1\), and genuinely hard sharing:
\[
 k=r e+R\,n,\quad \ell=(q-r)e-R\,n,\quad
 r/q\in[1/3,2/3],\quad n\in S^1\subset e^\perp .
\]
The hard share restricts only a **positive lower submeasure**, not the original occupation law or the entire source. On this patch no reciprocal-lattice fold is needed. Conversely ε_a(k) bounded in a compact positive pair window forces |hat k| and hence |k| bounded on the primary Brillouin zone. Large transverse radii cannot add another root near the hard-pair cone, by the continuum triangle inequality and uniform convergence on this bounded region. From the exact sine and asinh expansions, uniformly in direction and share,
\[
 \epsilon_a(r e)=r-a^2 c_e r^3+O(a^4),\qquad
 c_e=(1+\sum_i e_i^4)/24,
\]
and
\[
 \Omega_a-q = H R^2-a^2 c_e(r^3+(q-r)^3)
             +O(R^4+a^2 R+a^4),\qquad H=q/[2r(q-r)] .
\tag{3}
\]
The corresponding radial error derivative is \(O(R^3+a^2)\). For all \(0\le s\le \eta a^2\), a fixed bounded \(\eta>0\), \(\Omega_a=\sqrt{q^2+s}\) thus has a unique local root with \(R\asymp a\), \(\partial_R\Omega_a\asymp R\); the two-dimensional radial Jacobian \(R/\partial_R\Omega_a\) stays bounded above and below. One can obtain the root by bracketing with \(R=c a,C a\) and use monotonicity there; no contact regularization or assumption of a flat light cone is made. \(R_a(k),R_a(\ell)\), and the actual pair Bose factors then give bounded positive multiplicative weights, uniformly for \(B\ge B_0\) including vacuum. A fixed positive Euclidean clearance in this compact energy window adds only another bounded positive factor and does not remove the floor.

Take the shared transverse polarization \(\nu=(\hat k\times\hat\ell)/|\hat k\times\hat\ell|\) for both quanta. It exists on this root and tends uniformly, up to an immaterial sign, to \(e\times n\). The complete centered \(Q_+\) matrix entry, omitting only the common normalization and positive residue, is
\[
 \mathcal M_a=|\hat k||\hat\ell|
       \{\cosh(a\Omega_a/2)-\hat z\},
 \qquad \hat z={\hat k\cdot\hat\ell\over|\hat k||\hat\ell|}.
\]
For this polarization the spatial curl contraction is exactly \(-\hat k\cdot\hat\ell\), not an approximate scalar channel. Squaring and integrating the positive coarea contribution yields \(c a^4\,ds\) near the fixed physical cone. Indeed
\[
 1-\hat z=\frac{s}{2r(q-r)}
       +a^2 c_e q\,\frac{r^3+(q-r)^3}{r(q-r)}+O(a^3).
\tag{4}
\]
This follows from the transverse angular difference \(R\,q/[r(q-r)]+O(a^2+R^2)\) and (3); both main terms have the same sign. The entire hard-sector polarization matrix is bounded by \(C(s+a^2)\) for \(s\ge0\) sufficiently small: the temporal factor minus the magnetic dot costs \(O(a^2+R^2)\) and each of the two transverse cross factors is \(O(R)\); the same radial argument extends with \(R\asymp\sqrt{s+a^2}\). Thus its density is at most \(C(s+a^2)^2\) and the floor is sharp in \(a,\delta\) on \(0<\delta\lesssim a^2\) for this patch. There is no scattering into the positive cone in this comparator, because (2) has unit Lipschitz bound (the sine derivatives and \(1/\sqrt{1+(a|\hat k|/2)^2}\) both contract the gradient). The lower does not depend on the exclusion: other terms in this positive spectral measure cannot cancel it.

## 3. A finite local repair cannot erase this geometric floor

**Even with scalar retuning.** Changing the magnetic coefficient to any scalar \(\zeta(a,\omega,\mathbf q)\) gives a shared-normal entry proportional to \(C-\zeta\hat z\), \(C=\cosh(a\Omega_a/2)\). The coarea and thermal weights on the hard patch are uniformly equivalent to product measure up to bounded positive kinetic/residue factors. The minimum over all real or complex \(\zeta\) of its normalized squared integral is \(C^2\operatorname{Var}(\hat z)/E(\hat z^2)\). In (4) the variation of \(1/[r(q-r)]\) between, for example, small share windows near \(q/3\) and \(q/2\) separates the exact \(\hat z\)'s by at least \(c a^2\), uniformly in azimuth; the \(s\) variation has the same sign. Therefore the optimized cost is still \(\gtrsim a^4\). Arbitrarily tuning to the measured physical shell does not eliminate the continuum of internal longitudinal shares.

**Any fixed finite regular local curvature improvement, with the action unchanged.** In the same matrix entry, (4) with \(\ell=q-r\) yields
\[
 a^{-2}\mathcal M_a
   =c_e q^4+\frac{s}{2a^2}
       +q^2(1/8-3c_e)r\ell+O(a).
\tag{5}
\]
Consider an order-\(a^2\) added quadratic source whose leading Fourier symbol is a fixed finite sum of local bilinears in the linearized field strengths and a bounded number of their ordinary derivatives. This includes fixed smooth centered stencil corrections with that local Taylor expansion. Require bounded normalized coefficients, and a uniform smaller remainder in this compact hard-pair matrix element. Such a regular gain does not change the dispersion (2). In the collinear limit, each field strength supplies one factor \(r\) or \(\ell\); all further derivatives are polynomials in those momenta or the external momentum. For each azimuth, the leading correction to (5) is accordingly \(r\ell P(r)\) of bounded degree in \(r\) after \(\ell=q-r\). This permits dependence on \(e,n,q,s/a^2\) in coefficients but no internal inverse derivative. It covers time, spatial and mixed derivative bilinears in the specified class. The curvature signature in (5) leaves a strictly positive constant \(c_eq^4+s/(2a^2)\). A fixed polynomial degree cannot approximate that constant arbitrarily well in the weighted hard interval with functions \(r\ell P(r)\).

For an explicit positive comparison in product measure put \(y=6(r/q-1/2)\), so the hard interval is \([-1,1]\) and \(r\ell=q^2(9-y^2)/36\). The best unweighted squared error of \(1\) against \((9-y^2)P_m(y)\), with normalized measure \(dy/2\), is
\[
 d_m=\left[\sum_{\substack{n\le m+2\\n\ {\rm even}}}(2n+1)P_n(3)^2\right]^{-1}>0 ,
\]
where \(P_n\) on the right is the ordinary Legendre polynomial. Indeed the residual polynomial is constrained to equal one at \(\pm3\); symmetrizing loses no norm, and finite-degree orthogonal evaluation at \(3\) has exactly the indicated squared norm. Its normalized reproducing vector attains equality and has the required factor upon subtracting one. Complex coefficients cannot improve the real error. Equivalent weighted measure and a uniform small \(O(a)\) error in (5) transfer the bound once \(a\) is sufficiently small at each fixed family. This proves an \(a^4 ds\) floor even with those regular finite corrections. It does not cover changing the action's dispersion, increasing the derivative degree during refinement, unbounded or nonlocal corrections, or a different clock. No implementation of an improved action is proposed.

## 4. Consequence for the physical-limit order, and distinct clock control

For every positive sufficiently small mesh the direct integral of \(s^{-5/2}\) over the hard floor diverges under spatial thermodynamic integration; the mesh-first continuum scalar has the finite (1). More quantitatively, cutting at \(s=\varepsilon\ll a^2\) leaves at least \(c a^4(\varepsilon^{-3/2}-(\eta a^2)^{-3/2})\) in that hard range. The corresponding hard-sector upper for the unretuned source up to fixed \(\delta_0\) is \(C(\sqrt{\delta_0}+a^4\varepsilon^{-3/2})\). The scale \(\varepsilon\asymp a^{8/3}\) is the hard-sector crossover: making the cutoff shrink faster causes a blowup in this very standard gapless control; choosing it slower only removes **this** hard artifact and does not control soft modes or actual Wilson interactions. Do not infer a uniform simultaneous summability statement at positive mesh merely because flat quadratic cancellation is correct at continuum.

A separate falsification check is the **single lattice photon** clock \(\epsilon_a(qe)\) rather than the physical value \(q\). The hard share has a positive margin above that clock:
\[
 \inf_R \Omega_a-\epsilon_a(qe)
   =3a^2 c_e q r(q-r)+O(a^4).
\]
The \(O(a^2R)\) linear drift can shift the minimum by only \(O(a^4)\), by completing the square near \(R=0\). Away from that neighborhood the ordinary continuum pair energy is separated on the hard patch. This shows why the previous floor cannot be copied to an arbitrary moving clock. The interacting theory has no given free one-photon clock or free shell, so substituting this reference does not pay the physical tail. The project may instead use the qualified ordered shell limit/positive energy-density route; the latter has a different power budget. The covariance of the selected normalized Wilson stress and its exterior means, actual thermal heat, nonlinear magnetic mixing and all dense-family gap obligations remain open.

[Verification](verify-wilson-hessian-scalar-mesh-cone-floor.mjs) independently reconstructs continuum thermal integrals by quadrature, the two threshold log coefficients, exact lattice radial roots and their Jacobian under several oriented external momenta, direct optimized scalar residuals, the shifted-clock margin, and the fixed-degree Legendre distance. These are internal checks of the precisely stated Gaussian control, not interacting computations or external referee evidence.

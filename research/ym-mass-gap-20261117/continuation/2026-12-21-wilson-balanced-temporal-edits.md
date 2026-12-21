# Balanced temporal Wilson edits: compare the laws using the squared primitive

December 21 UTC · Track A3. In the actual coupled compact Gauss-projected Wilson Hamiltonian path, a signed time-dependent plaquette coefficient change with zero time integral on each plaquette has a **quadratic, temporally cancellation-sensitive** nonlinear cost. This improves the prior [absolute support comparison](2026-12-21-wilson-supported-signed-coupling-profile.md) for balanced profiles on the same original period. It permits a specified dense, bounded-amplitude oscillatory perturbation through spatial refinement at fixed physical output volume and time, provided the explicit oscillation scale condition below holds. This is not a bound on the ordinary unmodified rest response.

## Exact law and estimate

Use the same periodic tori and parameter regime as the absolute comparison: \(b=\sqrt{I\gamma}\ge2\), \(t_*=\sqrt{I/\gamma}\), \(B\ge2t_*\), \(a_0=1/(2I)\), \(H=-a_0\Delta+\gamma\sum_p h_p\) on the physical subspace, and \(K=1+\log b/L\). Time continuum is taken first at fixed spatial regulator. For a bounded prescribed real profile \(\alpha_p(t)\) assume \(\int_0^B\alpha_p(t)\,dt=0\) separately for each plaquette. Write its primitive \(g_p(t)=\int_0^t\alpha_p(s)\,ds\) and
\[
 X=\gamma\int_0^B\sum_p\alpha_p(t)h_p(t)\,dt,\qquad
 \mathcal D={K\over t_*^3}\int_0^B\sum_p g_p(t)^2\,dt.
\]
For real \(z\) with \(16 |z| \max_{t,p}|g_p(t)|\le t_*\), the original normalized path satisfies
\[
     0\le\log\mathbb E_\mu e^{zX}\le C z^2\mathcal D .
\]
The lower bound is stationary: \(\mathbb E_\mu X=0\) at the exact original period. No sign assumptions on the instantaneous changes or their spatial correlations are used. When interpreting the edited coefficients as conventional positive Wilson couplings one may additionally impose \(|z\alpha_p(t)|\le1/2\); this is not needed for the bounded-potential finite-box path comparison itself.

## Eliminate the time derivative without dropping time ordering

Let \(U_z(t)\) be the ordered propagator solving \(\dot U_z=-(H-z\dot\Phi(t))U_z\), with \(\Phi(t)=\gamma\sum_p g_p(t)h_p\). Set \(C(t)=e^{-z\Phi(t)}U_z(t)\). These are multiplication operators commuting with \(\dot\Phi(t)\), so their explicit time derivatives cancel, and \(C'(t)=-H_z(t)C(t)\) with \(H_z(t)=e^{-z\Phi(t)}He^{z\Phi(t)}\). Crucially \(C(B)=U_z(B)\), since the same primitive vanishes at both boundaries. The trace is the unmodified Gauss-loop denominator times the original \(\mathbb E_\mu e^{zX}\). Neither the period nor its endpoint weight was edited in the comparison.

By the [Davies conjugated form](https://www.cambridge.org/core/books/heat-kernels-and-spectral-theory/39DC7EE2A5DCCE9DEF581D2F52A73E1F), \(\operatorname{Re}H_z(t)=H-a_0 z^2|\nabla\Phi(t)|^2\) as a quadratic form. Since each link belongs to four spatial faces and \(|\nabla_e h_p|^2\le2h_p\) on each, the complete gradient, including cross terms, is at most \(32\gamma^2\sum_p g_p(t)^2 h_p\). Hence the real form is bounded below by the self-adjoint comparison
\[
  H_-(t)=H-\gamma\sum_p w_p(t)h_p,\qquad
  w_p(t)=16z^2(g_p(t)/t_*)^2\le1/16.
\]
Kinetic and gauge sectors are unchanged. At fixed box all changes are bounded; smooth gauge-invariant functions are a common core. One can begin with piecewise smooth time coefficients: the fixed-box parabolic propagators preserve smooth spatial functions on each interval, energies are continuous for the piecewise Lipschitz primitive, and the squared-norm differential estimate integrates across joins. General bounded profiles follow by approximation in \(L^1(dt)\) of their finitely many real coefficients with preserved zero integrals. For the hard guard, first prove inside the bound and pass to its boundary by dominated convergence in the original path. This avoids differentiating spectral eigenvectors.

Let \(E_j(t)\) be the ordered eigenvalues of \(H_-(t)\) at each time, with multiplicities. On the antisymmetric \(k\)-fold physical space the sum of the instantaneous comparison forms is bounded below by \(\sum_{j\le k}E_j(t)\). Differentiating propagated squared norms in this space and integrating gives
\[
 \prod_{j\le k}s_j(C(B))\le
   \exp\left(-\int_0^B\sum_{j\le k}E_j(t)\,dt\right).
\]
Use the positive-part logarithmic argument of the [coherent increment estimate](2026-12-21-wilson-coherent-magnetic-increments.md), now with the averaged ordered log sequence, to get
\(\|C(B)\|_1\le\sum_j \exp(-\int E_j(t)\,dt)\).
This summability holds since \(H_-(t)\ge-a_0\Delta\) and the fixed-box heat trace is finite. For finite initial segments, log-sum-exp is convex in the vector of exponents, and Jensen over \(dt/B\) bounds the logarithm of the sum by \((1/B)\int\log \operatorname{Tr}e^{-BH_-(t)}\,dt\) (take the increasing limit of the finite segments). Thus
\[
 \log\mathbb E_\mu e^{zX}\le B^{-1}\int_0^B
     \log{\operatorname{Tr}e^{-BH_-(t)}\over\operatorname{Tr} e^{-BH}}\,dt.
\]
This uses the exact ordered propagator on the left; it does not commute \(H_-(t)\) at different times or take the trace of a time-averaged Hamiltonian.

For each single comparison time label \(t\), apply the absolute chessboard estimate to the **static** spatial coefficient \(w_p(t)\) throughout the same full thermal clock \(B\). The two time labels are distinct. Its exponent bound is \(C K M\sum_p w_p(t)\): one tile maximum is at most its sum of nonnegative assigned face coefficients, each face is assigned once over the eight grids, and there are \(M\le B/t_*\) time tiles. The guard for the static comparison is \(8\max w\le1/2\). Combining estimates gives \(Cz^2\mathcal D\), with no global heat-trace residual.

## Two-way marked error, actual limiting example, and limits

Let \(d\nu=e^X\,d\mu/Z\). If the guard holds for \(|z|\le2\), then
\[
 \|d\nu/d\mu-1\|_{L^2(\mu)}^2\le e^{4C\mathcal D}-1,\qquad
 \|d\mu/d\nu-1\|_{L^2(\nu)}^2\le e^{2C\mathcal D}-1 .
\]
For the forward expression use \(\mathbb E e^{2X}/Z^2-1\) and \(Z\ge1\); in reverse use \(Z\,\mathbb E e^{-X}-1\). This pays the difference of expectations of *the same* signed path probe in its original \(L^2\) norm, or its edited norm in the reverse direction. It keeps coherent exterior data and exceptional-field weighting instead of invoking a supremum of the physical source. A normalized source whose \(L^2\) norm diverges still needs its own calibration.

For a fixed periodic output domain take \(t_*\asymp a\), \(\#\text{plaquettes}\asymp a^{-3}\), and bounded \(K\), where \(a\) is spatial mesh, not the independently refined temporal mesh. On all plaquettes let the coefficient change alternate between a fixed \(+\alpha\) and \(-\alpha\) on successive half-periods of length \(d\), with \(B/(2d)\) integer and \(0<|\alpha|<1/2\). Each plaquette resets its primitive every period of length \(2d\); \(\int_0^B g_p^2= B\alpha^2d^2/3\). The previous absolute cell debit can grow like \(a^{-4}\); this one is \(O(a^{-6}d^2)\) and tends to zero for \(d=o(a^3)\). Thus the genuine full path laws converge in this comparison even with dense perturbations of fixed amplitude, in a very fast temporal averaging regime available after the ordered time limit. This example does not justify edits at the physical output clock or isotropic temporal spacing. A nonzero average on any plaquette leaves a boundary multiplier; deleting it would erase the very static low-frequency source we need. Gapless Maxwell dynamics is compatible with fast balanced averaging, and coherent static curvature, log-soft spectra and hidden neutral states are untouched.

The useful new conclusion is an actual nonlinear signed-path comparison with a feasible cancellation scale, not a time-increment moment or a new inverse-moment representation. Next apply it to a specifically justified source-bearing construction with the required cancellation and normalization, or move directly to the unmodified near-degenerate response. No isotropic continuum or mass-gap claim.

[Replay](verify-wilson-balanced-temporal-edits-2026-12-21.mjs): 87,330 exact checks of triangular primitive integrals, static pressure guard and scalar trace Hölder. The nonautonomous physical trace comparison is analytic. Internal only.

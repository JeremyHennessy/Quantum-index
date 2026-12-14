# The interacting determinant link kernel forgets arbitrary exterior replacements in a typical retained collar

December 14, 2026 UTC · Track A C/D1 · base 6be6d2fd4d5889dd3beead97416392139479ed0f. Ordered periodic SU(2) Wilson Hamiltonian, same-torus joint limit, \(4\mid L,\ L\ge8,\ 0\le z=Bg\le z_*\). No isotropic, physical normalized stress, or mass-gap assertion.

**Result.** In the actual retained link marginal \(\nu_z(dU)\propto e^{-zW(U)}(\det L_U)^{-1/2}dU\), an exact *one-link conditional density* can be compared to an explicit finite-domain Dirichlet density. The error in log odds, maximized over both proposed link values and **all simultaneous exterior replacements**, has exponentially small \(L^1(\nu_z)\) in collar radius. Once the retained collar is sampled, the supremum does not require the replaced exterior to be typical, small, close, or random. This improves conditioning stability of a full normalized distribution, not just locality of a derivative at an unchanged link. What remains is connected correlation transmitted through the retained neighboring links, or its cancellation by the original calibrated stress source.

## 1. A genuinely polynomial non-Abelian block debit

Use the [two-axis law and exact form](2026-12-14-wilson-two-axis-screen.md). In each fixed \(2^3\) cube use the root \(xy\) and \(xz\) plaquettes. Retain for integration the top (opposite root) \(x\)-edge of each plaquette. They have four distinct endpoints. Fix \(v\) and all other links. Under conditional reference weights ignoring \(W\), these two links independently have tilted Haar density
\[
 \frac{\exp(\kappa t)}{\sinh(\kappa)/\kappa},\qquad
 \kappa=r_xr_y/2,\quad t=\widehat v_x\cdot\operatorname{Ad}_{U_e}\widehat v_y .
\]
At \(\kappa=0\) the density is one. The maximum is \(2\kappa/(1-e^{-2\kappa})\le1+2\kappa\), because \(e^{2\kappa}\ge1+2\kappa\). The actual additional magnetic weight, after normalization, costs at most \(e^{16z_*}\): two links touch at most eight plaquettes with \(W_p\in[0,2]\). The Jacobians of the fixed left/right multiplications that take the two Haar links to the two rooted holonomies are one. The already proven independent-Haar angle argument gives probability at most \(\delta\) for \(\lambda_b:=\lambda_{\min}\sum_{i=1}^2(I-H_i)^*(I-H_i)<\delta\). Therefore, under the actual interacting conditional, the probability is bounded by
\[
 C_{z_*}\delta\prod_{x\ {\rm in\ those\ four\ endpoints}}(1+r_x).
\]
For different specified cubes their selected edges and endpoint sites are disjoint. Iterate after fixing \(v\) using the exact bounds (no conditional independence under the magnetic weighting is claimed). Then apply the [source-weighted chessboard moments](2026-12-14-wilson-radial-chessboard.md) with exponent one at distinct endpoints. For arbitrary prescribed distinct cubes and thresholds,
\[
 \nu_z(\lambda_{b_i}<\delta_i\text{ for all }i)\le \prod_i C_{z_*}\delta_i .
\]
The estimate is linear in each threshold and pays all radii. This replaces a large cutoff followed by an exponentially expensive density comparison in the previous proof. It also implies that for a fixed pool of four distinct cubes, the inverse square moment of the *best* holonomy constant is uniformly bounded, by the fourth-power tail. No inverse moment of a single uniformly bad cube is presumed.

## 2. Dirichlet and full log odds

For an edge \(e\) let \(S\) be its two endpoints and \(D\) the union of spatial cubes of coarse distance less than \(h\) from their cubes. \(h\) is an integer large enough that all plaquettes of \(e\) lie entirely in \(D\), and that four predetermined cubes of bounded distance from \(S\) avoiding \(e\) lie in \(D\). Such a pool already exists among neighboring cubes, including on a coarse torus of side four; if \(D\) covers the torus the comparison is exact without a pool. Keep all interior links other than \(e\) fixed, replace all other links (including boundary-crossing ones) by arbitrary group values \(U_{\rm out}\). For the two test values \(a,b\) on \(e\), compare the full log density ratio to the log ratio of the normalized Haar conditional constructed from the principal Dirichlet matrix of \(L_U\) in \(D\), with the same actual Wilson plaquettes touching \(e\). The principal matrix has the original degree on its diagonal, not the degree of a graph with boundary edges removed. Both magnetic contributions are exactly the same and cancel in this difference. The common \(U_{\rm out}\) can be fixed arbitrarily and need not have a finite-energy preparation.

Interpolate only on \(e\) by \(L_t=(1-t)L_{b,U_{\rm out}}+tL_{a,U_{\rm out}}\). The interpolation is positive: each summand is a true sum of edge energies, and any unaffected cube with \(\lambda_b>0\) eliminates a parallel kernel. The best of the four untouched cubes is positive almost surely in the sampled collar, so this applies to *every* exterior and every choice tested. The interpolated edge form dominates half of one of the two individual orthogonal edge forms; hence transport along any fixed bounded root path to the best untouched cube gives
\[
 \|(L_t^{-1})_{SS}\|\le K(1+\lambda_*^{-1}),
\]
uniformly in \(t,a,b,U_{\rm out}\), with \(\lambda_*\) the maximal holonomy constant in that pool. Indeed the root energy bound controls its norm by \(8Q/\lambda_*\), and over a path of length \(m=O(1)\) the transported differences sum in square with bound \(2mQ\). Taking the dual norm of boundedly many evaluations gives the displayed inverse-block inequality.

Mark as good only cubes inside \(D\) with \(\lambda_b\ge\delta_0\) that do not contain the changing edge internally. Everything exterior is marked bad by design. The weighted-distance argument of the [relative resolvent proof](2026-12-14-wilson-two-axis-screen.md) still works; \(L_t\) has orthogonal or convex-combined cross matrices of norm at most one, and the good internal cube quadratic debit is unchanged. For any \(f,g\) supported on \(S,D^c\) respectively, the normalized cross covariance is bounded by \(\rho\le\min(1,2e^{-\eta d_{\rm in}})\) where \(d_{\rm in}\) is the distance to the **first exit** from \(D\) in the retained good-good metric. Every simple pre-exit path of length \(m\ge h\) paying less than \(m/2\) has more than \(m/4\) distinct bad cubes, at most a bounded number of which is forced by the marked edge and the final exit. For \(m\ge16\) at least \(m/8\) are uncontrolled-by-definition and must satisfy the random bad event. Summation of \(6\cdot5^{m-1}2^{m+1}(C_{z_*}\delta_0)^{m/8}\) with fixed sufficiently small \(\delta_0\) gives
\[
 \nu_z(d_{\rm in}<h/2)\le K e^{-c h}.
\]
This bound uses only the retained area, so survives every exterior replacement. There is no union over possible exterior configurations.

By the exact block inverse identity, the principal Dirichlet Green block \(G^D_{t,SS}\) differs from \(G_{t,SS}\) by \(G_{t,ST}G_{t,TT}^{-1}G_{t,TS}\) with \(T=D^c\). In form order this is between zero and \(\rho^2 G_{t,SS}\). Jacobi's determinant identity and the fact that \(L'_t\) is bounded and supported on \(S\times S\) now give
\[
 \left|\frac{d}{dt}\log\det L_t
          -\frac{d}{dt}\log\det(L_t|_D)\right|
 \le K(1+\lambda_*^{-1})\,\min(1,4e^{-2\eta d_{\rm in}}).
\]
Integrating over the finite replacement, then multiplying by the true determinant exponent \(-1/2\), proves the exact log-odds bound uniformly over the replacements. Cauchy–Schwarz uses the bounded inverse square moment and the exponential path bound to pay its full average, with no fallback to a false pointwise uniform collar. If the oscillation of the full-minus-Dirichlet log density is \(\epsilon\), the log of their **normalized** Haar density ratio is bounded by \(\epsilon\) as well: normalization shifts by a number between the extrema. Total variation is bounded by \(K\min(1,\epsilon)\). In particular the supremum over exterior replacements of total variation has exponentially small expectation. This is for the one-link kernel conditional on *all* other links, not for the comparison of two different Gibbs measures whose inner collars also change.

## 3. What is genuinely new, and what the control rules out

Prior ingredients: the conventional connection Laplacian (see [Kenyon §2](https://arxiv.org/pdf/1001.4028#page=3)), the [Combes–Thomas weighted resolvent method](https://doi.org/10.1007/BF01646473), elementary conditional Haar normalization and determinant differentiation are not new. The quantified claim is about their combination on the actual determinant-power marginal with its supplied interacting radial moments, polynomial weak-holonomy costs, and uniform exterior supremum after *one actual sampled collar*. No physical spectral conclusion follows.

Finite-range conditional locality alone cannot control ambient neutral covariance. A low-temperature Ising mixture of the plus and minus states has an exactly nearest-neighbor one-site conditional rule but persistent correlation, by spontaneous magnetization [Griffiths' rigorous Peierls proof](https://doi.org/10.1103/PhysRev.136.A437) and nonnegative two-spin covariance within the plus and minus phases. Its far-exterior conditional-rule error is exactly zero, yet \(E(\sigma_x\sigma_y)\ge m^2>0\), while the mixed-state mean is zero. Similarly a common Gaussian variance mixture defeats the local-mean conclusion if the link variables retaining the parameter are correlated. It is the actual recursive influence through *retained neighbors*, or a source-weighted neutral cancellation, that must be bounded. Maxwell/flat adjoint and coherent common-axis controls do not pay the two-axis debit. Hidden light states, logarithmically softened spectra, relative source amplification and the original compact normalization remain unaddressed. Do not equate this with a spectral-gap or mixing theorem or transfer this unbounded log observable via the old absolute total-variation bridge.

The [internal fixture](verify-wilson-retained-link-odds-2026-12-14.mjs) checked 301 normalized density inputs, 16 full exterior replacements (including a flat exterior), 640 Schur quadratic comparisons, direct Jacobi/finite log-det consistency with numerical quadrature error below \(6.0\cdot10^{-5}\), and a fully aligned singular control. The algebraic estimates, not the finite numerical controls, establish the uniform theorem. **Next target:** pay a strict source-restricted retained-neighbor influence sum or use a different dynamical/normalization mechanism; merely improving another far-exterior rate would not close C or D1. The physical inverse-5/2 and common threshold are unchanged.

# Exact correlated two-square Wilson tube and its slower neutral signed mode

2026-12-16 UTC · Track A / C. A full two-square open cross-section, not a projected one-square state. All available plaquettes retain the same compact SU(2) Wilson coupling.

**Result.** Join two spatial squares along one edge, then extend this cross-section in Euclidean time and take both free temporal ends to infinity. Let \(M_j\) be beta times the sum of all seven temporal deficits in step \(j\), minus half the sum of both spatial deficits at each of the two slices. The rate for weak-coupling-uniform decay of its connected stationary covariance is sharply
\[
 R_*=\big((5-\sqrt{21})/2\big)^2=0.0435607626\ldots
\]
in the sense that every larger rate below one gives a uniform exponential upper bound at sufficiently large beta, whereas no smaller rate does. The analogous single-square rate was \(0.0294372515\ldots\). The slower term occurs in the *actual combined signed mark*, not just a transfer eigenvalue with unknown source overlap.

## Exact interacting step

After temporal gauge, the two loops can both start along the shared edge (reverse one loop's conventional orientation if needed; its deficit is unchanged). In a fixed old field \(A_e\), the seven new edges have increments \(h_e=A_e'A_e^{-1}\) with independent conjugation-invariant density \(\psi=e^{-\beta D}/\int e^{-\beta D}\), before inserting the two new spatial weights. For either loop, transport each increment through its old prefix. The shared first increment \(h\) is identical for both loops, and the other six transported increments are independent conditional on the old field, with the same laws and deficits as before transport. Thus exactly \(V_i=h Z_i W_i\), where \(W_i\) and \(V_i\) are old and new loop holonomies, and \(h,Z_1,Z_2\) are independent with densities \(\psi,\psi^{*3},\psi^{*3}\). The pair process closes before applying the spatial weights; it retains the shared increment, not an independent product approximation. The initial Haar pair is product Haar by integrating one independent edge on each loop.

The step on simultaneous-conjugation invariants of Haar \(L^2(\mathrm{SU}(2)^2)\) is convolution by that pair increment, sandwiched by the square roots of the original two-face spatial weight. The pair convolution is a diagonal shared convolution times a commuting independent central convolution. Both are self-adjoint positive semidefinite: \(\psi\) is positive definite since \(e^{\beta\chi_{1/2}/2}\) has a nonnegative sum of tensor-power character expansions; the diagonal operator decomposes the simultaneous left action into irreducibles. The resulting integral kernel is strictly positive and compact. For the signed insertion, mark each of the seven factors once by \(\beta D\), sum these seven replacements, and subtract the half-spatial deficit at both endpoints. Replacing a central factor preserves inversion symmetry of the commuting convolution factors, so the signed insertion is self-adjoint. Credit the general positive gauge transfer framework to [Osterwalder–Seiler](https://www.sciencedirect.com/science/article/pii/0003491678900398); no priority claim for transfer matrices.

## Hilbert–Schmidt limit, including the signed mark

The pair increment density is \(\int \psi(h)\psi^{*3}(h^{-1}u_1)\psi^{*3}(h^{-1}u_2)\,dh\). Its supremum, and that of its side-marked version, are \(O(\beta^3)\) by one marked or unmarked \(L^1\) bound on the shared factor and supremum bounds \(O(\beta^{3/2})\) on the two three-fold factors. The scaled two-loop Haar Jacobians in kernel coordinates cancel \(\beta^3\). The spatial weights give a global integrable Gaussian envelope times a fixed polynomial, as in the one-square argument. Local pointwise convergence follows directly by integrating the shared and two exclusive increments per square in scaled Lie-algebra coordinates and solving for the remaining exclusive increment in each square. The five integrated factors have Gaussian bounds there, also after marking one; the two solved densities and their marked versions are bounded after division by \(\beta^{3/2}\). Dominated convergence then gives Hilbert–Schmidt limits for both operators on the invariant space. Nonlocal fields have not been dropped.

In the limit the two three-dimensional increments have covariance
\(\Sigma\otimes I_3,\ \Sigma=\begin{pmatrix}4&1\\1&4\end{pmatrix}\).
This is the Gram matrix of the incidence of the seven independent tangent vectors. Diagonalizing gives common and relative modes with variances \(d=5,3\), respectively. The conditional mean of the seven scaled side deficits given increment \(\Delta\) is \(15/2+\tfrac12\Delta^\mathsf T(\Sigma^{-1}\otimes I_3)\Delta\): the projection onto the six constrained Gaussian coordinates has squared mean given by the inverse Gram, leaving fifteen independent normal coordinates of unit variance. The two spatial square weights remain unchanged.

## Exact source overlap and sharp rate

In mode \(d\) the symmetrized limiting transfer has Gaussian kernel proportional to \(\exp[-(|x|^2+|y|^2)/4-|y-x|^2/(2d)]\). The ground-state transform gives stationary variance \(v_d=(1+4/d)^{-1/2}\) per coordinate and autoregressive factor \(r_d=(d+2-\sqrt{d^2+4d})/2\). For example the Gaussian path precision has diagonal \(1+2/d\), off-diagonal \(-1/d\); both formulas follow by solving its inverse geometric kernel. The normalized operator eigenvalues in the two-mode Hermite basis are products of the respective powers of \(r_5,r_3\). Simultaneous conjugation is joint rotation of the two three-vectors, eliminating all degree-one invariants, but keeping the relative quadratic. Thus the largest non-vacuum invariant eigenvalue ratio is \(r_3^2\). Hilbert–Schmidt convergence and isolation of the vacuum transfer eigenvalue establish the uniform upper for every rate above this ratio, with bounded marked operator and stationary covariance identity
\(\lambda^{-2}\langle P_\perp B\phi,(T/\lambda)^{\ell-1}P_\perp B\phi\rangle\) for lag \(\ell\ge1\).

In the normalized Gaussian step, the conditional signed mark mean in mode \(d\), apart from constants, is \(a_d |x|^2\), where
\[
 a_d=\frac{(1-r_d)^2}{2d}-\frac{1+r_d^2}{4}
     =-\frac{(1-r_d)^2}{4}.
\]
The last equality uses \(dr_d=(1-r_d)^2\). The actual fixed-lag weak-coupling covariance is therefore \(\sum_{d=3,5}6 v_d^2 a_d^2 r_d^{2(\ell-1)}\). Both coefficients are strictly positive. A smaller rate uniform in beta and lag would pass to every fixed lag as beta goes to infinity and then contradict the slower positive term as lag diverges.

[Independent fixture](verify-wilson-two-square-signed-tube-2026-12-16.mjs): reconstructions of 1024 compact pair transitions and 32 direct open-chain Gaussian Wick checks using tridiagonal inversion. This is an internally checked interacting finite-width result. The mechanism also occurs in the Gaussian comparator. The comparison rules out carrying over the single-cell decay rate unchanged by factoring the shared increment. It supplies no estimate uniform in full transverse refinement or for the complete physically normalized four-dimensional response. Do not spend additional cycles enumerating narrow widths; pivot to a transverse exterior estimate or physical thermal window.

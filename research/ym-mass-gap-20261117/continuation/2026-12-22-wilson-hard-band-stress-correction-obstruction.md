# Actual hard Wilson bands rule out fixed-order spectral stress correctors

December 22 UTC · A2/D1 · original compact SU(2) connected strip of fixed finite length N, ordered Hamiltonian time, electric units and sufficiently large finite B. Original interacting Gibbs weights. No continuum or vacuum result.

**Result.** Let \(D=[H,\cdot]\), \(H=K+gV\) and \(S=(K-gV)/\sqrt N\). Fix any degree \(d\ge0\), primitive order \(k\ge2\), and relative tolerance \(\epsilon<1\) (nonnegative). There are \(d+1\) disjoint, fixed positive **hard** frequency bands \(J_d\) in the unchanged Wilson theory. If a correction \(A=p_g(D)S\), \(\deg p_g\le d\), achieves \(\|S-D^k A\|_{I_g}\le\epsilon\|S\|_{I_g}\) on the actual populated thermal bright band \(I_g=[a_Bg,b_Bg]\), then
\[
       \|A\|_{J_d}\ge c_{B,N,d,k}(1-\epsilon)g^{1-k}.
\]
Here \(\|X\|_J^2=\sum_{E_j-E_i\in J}p_i|X_{ij}|^2\) and \(J_d\) denotes the union. Thus even a **second** primitive restricted to bounded-degree differential corrections cannot have bounded forward norm: a divergent cost is forced into physically present hard transitions. General bounded second primitives are not ruled out by this assertion (their concentration obstruction was [already paid](2026-12-22-wilson-bright-primitive-debit.md)).

## 1. Populate as many fixed hard bands as the degree requires

Use the [actual crossing-face geometry and electric convention](2026-12-21-wilson-crossing-face-bright-resonance.md): every link Casimir indexed by \(j\) equals \(j(j+2)\). Choose one ordinary plaquette \(f\). The gauge-invariant test \(\psi_j=\chi_j(U_f)\) has norm one by Haar orthogonality; each of its four nontrivial links carries \(j\), so its electric energy is \(e_j=4j(j+2)\). This includes the constant at \(j=0\). Fundamental character multiplication has matrix element one from \(\psi_j\) to \(\psi_{j+1}\). Every other face \(f'\) contains at least one link outside \(f\); integrating its single fundamental matrix over that link kills its contribution between these two vectors. Thus the complete, unchanged \(V\), with crossing faces included, has \(|\langle\psi_{j+1},V\psi_j\rangle|=1\). This is not an assertion that the single-plaquette sector is invariant.

Let \(P_j(g)\) be the full spectral cluster of \(H(g)\) continuing the isolated \(K=e_j\) eigenspace. These clusters are finite rank on a fixed strip. Their norm continuity follows directly by the contour resolvent identity for bounded \(V\) (standard [Kato, Perturbation Theory for Linear Operators](https://link.springer.com/book/10.1007/978-3-662-12678-3), with this compact-resolvent isolated-cluster proof). The same resolvent estimate places their eigenvalues within \(g\|V\|\) of \(e_j\). The forward matrix block \(\|P_{j+1}(g)V P_j(g)\|_{\mathrm{HS}}\) is bounded below by \(1/2\) for small g, by testing between the unchanged normalized \(\psi\)'s and norm continuity. The Gibbs weights on the finitely many lower clusters are bounded below at fixed N and B: min–max bounds \(Z_B(g)\le e^{Bg\|V\|}Z_B(0)\) and their upper energies by \(e_j+g\|V\|\).

Set \(J_j=[8j+11,8j+13]\), \(j=0,\ldots,d\), containing \(e_{j+1}-e_j=8j+12\); reduce g so that \(2g\|V\|<1\). On their forward entries \(S=-2gV/\sqrt N\) exactly, because its remaining \(H/\sqrt N\) is stationary. Therefore each full band has \(\|S\|_{J_j}^2\ge l_{B,N,d}g^2\) with \(l_{B,N,d}>0\). Using all source entries retains possible extra interfering contributions inside each true matrix element; we neither sum magnitudes of individual face terms on the interacting band nor drop common hot energies. The lower bound is fixed-volume, not uniform in strip length.

## 2. Hard frequencies constrain the correction at the untouched soft band

Since \(D\) acts on a forward entry by \(-\omega\), for each \(J_j\) choose \(u_j\in -J_j\) with
\[
 |p_g(u_j)|\le (l_{B,N,d})^{-1/2}g^{-1}\|p_g(D)S\|_{J_j}.
\]
Taking a continuous minimum on each compact interval proves the assertion, so there is no need to choose a labeled eigenpair. The sample nodes stay uniformly bounded for fixed d and separated by at least six. Lagrange interpolation consequently bounds \(\sup_{|\omega|\le1}|p_g(-\omega)|\le C_{B,N,d}g^{-1}\|A\|_{J_d}\) for **every** choice of those nodes, including g-dependent ones. Coefficients may be complex and arbitrarily g-dependent.

The [actual populated soft window](2026-12-21-wilson-joint-strip-bright-window.md) makes \(\|S\|_{I_g}>0\) for every sufficiently small g. The hypothesized residual implies
\[
 (1-\epsilon)\|S\|_{I_g}\le\|D^k A\|_{I_g}
    \le(b_Bg)^k\,\sup_{\omega\in I_g}|p_g(-\omega)|\,\|S\|_{I_g}.
\]
Canceling the nonzero original norm and combining with interpolation proves the bound. No threshold value was assumed. The proof exploits the hard bands to constrain the *same* correction used on the soft band, not separate fitted polynomials.

## 3. Negative controls, scope and next pivot

If there are only d or fewer hard bands, an unconstrained polynomial can vanish on point hard frequencies while growing at zero, so the hard interval count genuinely matters. Allowing degree to grow invalidates our uniform interpolation constant, and general real-time or nonpolynomial corrections need not incur this hard-band divergence. In particular the frequency-selective compact-time approximation of the prior primitive note and this result concern different correction classes. This argument would apply to other models having the same hard and soft inputs; it is not a diagnostic of mass generation. Here both inputs are established for the very same actual Wilson scalar at fixed finite N and B, so fixed-degree time differentiation of that scalar is not a bounded repair. Stop pursuing that class. The next physical route must suppress the actual soft signal or establish the required source weight under the physical scaling, rather than moving it between frequencies.

[Exact fixture](verify-wilson-hard-band-stress-correction-obstruction-2026-12-22.mjs) checks the level-spacing and moving-node interpolation calculations, not the parent soft-window proof. Character multiplication, Haar orthogonality, elementary spectral stability and polynomial interpolation are prior tools. No external priority, review, full continuum bound, inverse-moment closure or threshold is established.

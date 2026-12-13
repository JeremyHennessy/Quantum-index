# A genuine magnetic Wilson two-square control: hot near-zero lines survive at exact positive coupling

December 13, 2026 UTC · Track A C/D1 · exact base e717bc08414247e3444a1373051bdaef8c73b692 · research only.

**Result.** The compact shared-Gauss hot-line mechanism survives **fixed, nonzero spatial Wilson action**. In a connected graph of two square plaquettes sharing a vertex (not an edge), at any given positive temporal and spatial couplings, including equal isotropic coefficients, the true positive transfer has a vacuum gap but a local signed joint plaquette mark has nonstatic positive lines accumulating at zero at the original period. A relative high-color Schur estimate and an explicit weighted sine calculation give the actual line scale \(8/(a n)\) and the source-weight scale \(\exp[-8 N n\log n+O(n)]\) for the selected pairs. No eigenvalue or matrix entry is replaced by its electric label. This rules out strict thermal detuning exclusion even with genuine nonzero magnetic action. The decoupled active class sector is exactly reducing here; this is not the full four-dimensional magnetic stress or its weighted annular measure.

## 1. The actual magnetic page and its physical sector

Take two length-four spatial square boundaries meeting at one vertex and attach each of the two genuine spatial faces. Extrude the graph through the original N-step time circle, step \(a>0\), period \(B=Na\). Attach the usual temporal faces along each spatial edge. Keep every temporal Wilson weight with coefficient \(\beta>0\) and both spatial face weights with coefficient \(\gamma>0\), using \(1-\frac12\Re\operatorname{Tr}\) as action density. Setting \(\gamma=\beta\) gives identical coefficients on all faces of this graph, not a full four-dimensional volume. Do not take a time-continuum limit.

Integrate gauge at the bivalent internal vertices in the transfer, keeping the square holonomies \(g_1,g_2\) based at their common vertex. As in the [original temporal Wilson derivation](2026-12-13-wilson-gauss-bouquet-detuning.md), the temporal kinetic per square is central convolution \(K_\beta^{4}\) on \(L^2(SU(2))\). The full shared vertex projection is simultaneous conjugation. The actual transfer, after canceling an irrelevant scalar common factor, is the restriction of \(T_\square\otimes T_\square\) to that space, with
\[
 T_\square=M K_\beta^{4} M,\qquad
 (Mf)(g)=e^{\gamma\cos\theta(g)/2}f(g).
\]
The unconstrained kernel is strictly positive, compact and trace class, and commutes with conjugation on each factor. Its simple Perron vector in each factor is a class function, by positivity and invariance under conjugation; their product survives the full Gauss projection and is also its simple vacuum. Thus the vacuum gap is strictly positive at this fixed page. The spectral gap on the full physical support need not equal the gap of the restricted class sector. The class×class subspace is reducing: the orthogonal class-averaging projections commute with \(K_\beta\) and \(M\) on the full space, and their tensor product has range inside the physical space. Do not assume that arbitrary independent conjugations act internally on the whole shared-Gauss Hilbert space.

On the single class sector with orthonormal characters \(\chi_n=\sin((n+1)\theta)/\sin\theta\), \(D=K_\beta^4\) has exact eigenvalues
\[
 \lambda_n=\left(\frac{I_{n+1}(\beta)}{I_1(\beta)}\right)^4,\quad n=0,1,\ldots .
\]
Write \(\mu_n\) in decreasing order for the positive class eigenvalues of \(MDM\). Ratios \(r_j=I_{j+1}/I_j\) satisfy \(r_j\le\beta/[2(j+1)]\) by termwise comparison of the positive power series in [DLMF 10.25.2](https://dlmf.nist.gov/10.25.E2); they are strictly decreasing and \(<1\) by the Turán inequality and \(I_1<I_0\) (cf. the original bouquet). Hence \(\lambda_n/\lambda_{n-1}=O_\beta(n^{-4})\). Bare kinetic levels are not assumed to be the true magnetic levels.

## 2. Relative estimate after the magnetic sandwich

Let \(w_j=M\chi_j\), \(E_n=\mathrm{span}(w_0,\ldots,w_{n-1})\), \(u_n=(1-P_{E_n})w_n\), \(d_n=\|u_n\|\), \(s=e^{-\gamma/2}\), \(S=e^{\gamma/2}\). Then \(s\le d_n\le S\) by the Riesz-basis distance bound. The nonzero eigenvalues of \(MDM\) equal those of \(D^{1/2}M^2D^{1/2}\) including multiplicity, so min–max gives \(s^2\lambda_n\le\mu_n\le S^2\lambda_n\). In particular the high modes are eventually simple and each selected band is isolated from neighboring bands *relatively*, not by a mesh-independent additive transfer gap.

Relative to \(E_n\oplus E_n^\perp\), write the matrix blocks \(A,C,C^*,J\). The partial sum \(\sum_{j<n}\lambda_j w_jw_j^*\) has range \(E_n\), and the smallest eigenvalue there is \(\ge s^2\lambda_{n-1}\) by the lower frame bound. Its cross blocks vanish. The remaining sum has norm \(\le S^2\lambda_n\); its part after the n-th term has norm \(\le S^2\lambda_{n+1}\). For sufficiently large n, \(\mu_n\le s^2\lambda_{n-1}/2\); the Schur equation is a rank-one problem on \(E_n^\perp\) with error at most
\[
 \left\|J-C^*(A-\mu_n)^{-1}C-\lambda_n u_nu_n^*\right\|
 \le S^2\lambda_{n+1}+\frac{2S^4\lambda_n^2}{s^2\lambda_{n-1}}.     \tag{1}
\]
The \(E_n\) component of the true eigenvector has norm at most \(2S^2\lambda_n/(s^2\lambda_{n-1})\). Dividing (1) by \(\lambda_n\) gives an error tending to zero. Since \(\mu_n\ge s^2\lambda_n\), spectral inclusion for the rank-one problem (or projection onto its range and complement) selects its nonzero eigenvalue, not zero. With a phase choice the normalized true eigenstate obeys
\[
 \mu_n=\lambda_n d_n^2[1+O_{\beta,\gamma}(n^{-4})],\qquad
 \|\psi_n-u_n/d_n\|=O_{\beta,\gamma}(n^{-4}).
\]
The estimate avoids dividing a fixed additive error by the factorially small \(\lambda_n\).

## 3. Compute the orthogonalizing factor rather than leave an unknown log error

In the sine realization of the class Haar space, functions are multiplied by \(\sin\theta\) and the inner product is \(2/\pi\) times the integral over \([0,\pi]\). To compute \(d_n\), take the distance of \(\sin((n+1)\theta)\) to the lower sines in the positive weight \(w=e^{\gamma\cos\theta}\). Put \(z=e^{i\theta}\), \(N_n=n+1\), and \(b(z)=e^{\gamma z/2}\). The odd function
\[
 q^*_n=\frac{z^{N_n}/\overline{b(z)}-z^{-N_n}/b(z)}{2i}
\]
is exactly orthogonal to the lower sines in this weight: \(w q^*_n=(z^{N_n}b(z)-z^{-N_n}\overline{b(z)})/(2i)\) has only sine modes of order \(\ge N_n\). It differs in supremum norm from the monic sine polynomial \(\sum_{j=0}^{N_n-1}(-\gamma/2)^j\sin((N_n-j)\theta)/j!\) by the superfactorial exponential-series tail. Projecting that monic polynomial to the weighted lower complement therefore gives the same norm as \(q^*_n\) up to that weighted error. Finally \(M q^*_n=\sin(N_n\theta+(\gamma/2)\sin\theta)\). Its squared sine norm differs from 1 by a Fourier coefficient of \(e^{i\gamma\sin\theta}\) at order \(2N_n\), also superfactorial at fixed \(\gamma\) by expanding \(e^{\gamma(z-z^{-1})/2}\). This is the explicit analytic-weight instance of the classical Szegő mechanism (compare [Szegő, §12.1](https://people.math.osu.edu/nevai.1/SZEGO/szego%3Dszego1975%3Dops%3DOCR.pdf#page=306)); no general orthogonal-polynomial asymptotics or priority claim is needed. Thus \(\log d_n=O_\gamma(n^{-k})\) for every fixed k, and
\[
                   \log\mu_n=\log\lambda_n+O_{\beta,\gamma}(n^{-4}).\tag{2}
\]

## 4. Actual two-leg source coefficient and positive detuning

Choose the actual bounded, signed physical mark \(F(g_1,g_2)=\chi_2(g_1)\chi_2(g_2)\); its support is the two adjacent spatial plaquettes, and no twist or auxiliary coordinate enters. Each contractible plaquette is invariant under the usual closed electric-center transformation; \(F\) is also even in each group argument before weighting. The spatial Wilson factor need not preserve the latter independent argument change, and no parity selection for the magnetic eigenbasis is presumed. Subtracting its actual thermal scalar mean does not affect unequal-energy matrix entries.

The top coefficient of \(\chi_2\chi_n\) in the class polynomial basis is precisely \(\chi_{n+2}\). Since \(u_n/d_n=M(\chi_n+\text{lower})/d_n\), Gram orthogonality gives \(\langle u_{n+2}/d_{n+2},\chi_2 u_n/d_n\rangle=d_{n+2}/d_n\). Use the relative eigenvector estimate and \(\|\chi_2\|_\infty=3\): the **actual magnetic** matrix entry is \(1+O_{\beta,\gamma}(n^{-4})\). This is not a banded-selection claim for all magnetic entries.

Set \(e_n=-a^{-1}\log(\mu_n/\mu_0)\), \(D(n)=e_{n+2}-e_n\). The actual product states \((n+1,n+2)\to(n+3,n)\) have energy difference \(\omega_n=D(n+1)-D(n)\) and squared \(F\) matrix entry \(1+O_{\beta,\gamma}(n^{-4})\). In the positive Bessel series write \(I_j=(\beta/2)^j h_j/j!\). Directly \(h_j=1+\beta^2/[4(j+1)]+O_\beta(j^{-2})\). The second difference of \(\log h_j\) is \(O_\beta(j^{-2})\): the leading rational part has an \(O(j^{-3})\) second difference and the uniform remainder charges at most four \(O(j^{-2})\) terms. The factorial second difference at center index \(n+2\) is \(\log((n+3)/(n+2))\) for the negative log. Using (2) on both differences therefore gives
\[
 \omega_n=\frac{8}{a n}+O_{\beta,\gamma}(1/(a n^2))>0
 \quad\text{for all sufficiently large }n .
\]
No eigenfunction sign cancellation can erase this particular source weight.

The original full physical Gibbs sum has \(Z_N=\operatorname{Tr}_{\rm phys}(T/\mu_0^2)^N\) finite, with no excluded common hot states. Each indicated pair's forward contribution is
\[
 Z_N^{-1}\,(\mu_{n+1}\mu_{n+2}/\mu_0^2)^N\,[1+O_{\beta,\gamma}(n^{-4})]
   =\exp[-8N n\log n+O_{\beta,\gamma,N}(n)]
\]
by the elementary factorial bounds or Stirling. The symmetric midpoint factor differs by \(\exp(-B\omega_n/2)\), tending to one. Other pairs can add to the same atom; the display describes this pair's contribution, not an upper bound on the entire atom. Thus every strictly positive near-zero interval \((0,\delta]\) contains genuine original-period magnetic spectral weight. All inverse-frequency moments of this particular sequence of contributions converge by the same bound. A large number of other allowed transitions has not been priced.

## 5. What changed and what did not

The previous shared-Gauss bouquet had no spatial magnetic faces and used exact kinetic selection. The new control has actual spacelike plaquettes and yields both eigenvalue and source-matrix asymptotics at fixed nonzero, arbitrarily chosen couplings. Its fixed-page soft lines demonstrate that simply adding a bounded positive Wilson magnetic multiplier to a gapped transfer does not recover a finite-period support threshold. The result is compatible with a nonzero vacuum threshold and the possibility of a small source-weighted integrated bound. The contractible squares meet only at a vertex, and the witness lies in their reducing class×class sector; shared-edge magnetic terms in bulk do not factor this way. The constants have not been paid in mesh, volume or growing \(\beta,\gamma\). No permission to exchange limits, no true native normalized scalar stress estimate, and no inverse-5/2 annular estimate follow. Hidden-state, Maxwell and coherent-field checks remain in force; the benchmark does not solve their relevance to the unchanged physical source. The viable next mechanism must quantitatively price source weight in the **coupled** magnetic sector, rather than demand a strict thermal exclusion.

[Fixture](verify-wilson-magnetic-hot-clock.mjs) independently checks sine orthogonality and normalization, Gram leading coefficients, finite magnetic spectral comparisons and the true positive-clock scale. Finite floating-point checks are not an external referee or evidence for a continuum theorem.

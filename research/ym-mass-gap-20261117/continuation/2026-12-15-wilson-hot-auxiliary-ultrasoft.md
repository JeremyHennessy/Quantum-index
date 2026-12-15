# Actual Wilson plaquette pins pay the ultrasoft auxiliary posterior cost

December 15, 2026 UTC · Track A C/D1 · base 0bdadcf6f74ec0901993c815e96e20afa405a34d. Same compact SU(2) hot ordered Gibbs law, filled periodic cubic mesh, \(4\mid L,\ L\ge8\), and small fixed magnetic ratio as in the [actual radial reduction](2026-12-15-wilson-hot-radial-posterior-reduction.md). This is not a bound on physical Hamiltonian energies.

Let \(D_Uv(xy)=v_x-\mathrm{Ad}_{U_{xy}}v_y\), \(A_U=D_U^*D_U\), \(N=L^3\), \(\nu_z\) the full position marginal. For \(0<d\le1\) and a vertex \(y\), put \(m_{<d}(y)=\mathrm{Tr}_y[A_U^{-1}1_{(0,d]}(A_U)]\). Then
\[
 \frac1N\mathbb E_{\nu_z}\mathrm{rank}\,1_{(0,d]}(A_U)
 \le C(d^{3/2}+N^{-1})d^3,\qquad
 \mathbb E_{\nu_z}m_{<d}(y)\le C(d^{7/2}+N^{-1}d^2).
\]
Thus the actual auxiliary ultra-soft score cost at \(d=L^{-2}\) has mean \(O(L^{-7})\) at a given link endpoint, and the complement of that band has a configuration-uniform diagonal inverse bound. Coherent fields are not deleted from the probability law or the source.

## 1. Actual local plaquette pins

Take the four elementary plaquettes incident to a selected coordinate link starting at \(y\), rooting them at \(y\). For their adjoint holonomies \(H_i\), define \(\kappa_y=\inf_{|u|=1}(\sum_i|(1-H_i)u|^2)^{1/2}\). For any vertex field \(f\), telescoping and orthogonality of parallel transports around each four-link plaquette give
\[
 \kappa_y^2|f(y)|^2\le 4\sum_{i=1}^4\sum_{e\in\partial i}|D_U f(e)|^2 .
\]
Summing the right side over roots charges each edge a bounded number of times. Conditional on the auxiliary variables and all links other than the four distinct opposite witness links, use the [same domination as the four-loop argument](2026-12-15-wilson-hot-odd-linear-chaos.md). Relative to independent Haar witnesses the density is bounded by \(C_z\prod_{e=xx'\ {\rm witness}}(1+r_xr_{x'})\), one factor per witness edge. The product has uniformly bounded annealed expectation by the same eight-endpoint radial estimate used there (each factor is bounded by \((1+r_x)(1+r_{x'})\)). Thus for events defined by the four holonomies, the true marginal probability is bounded by a constant times the independent Haar probability. The pointwise domination is before integrating the auxiliary radii; no independence of Gibbs holonomies is assumed.

For each fixed unit vector \(u\), a Haar adjoint rotation sends it to uniform surface measure on \(S^2\). The event \(|(1-H_i)u|\le3h\) has probability \(O(h^2)\) by the spherical cap area. If \(\kappa_y\le h\), choose a point from a deterministic \(h\)-net of \(S^2\) of size \(C h^{-2}\), within \(h\) of a minimizing unit vector. Since \(\|1-H_i\|\le2\), at that point the event holds for all four witnesses. Haar independence plus the net costs \(C h^{-2}h^8\), hence
\[
 \nu_z(\kappa_y\le h)\le C h^6\qquad (0<h\le1).
\]
All estimates apply on the declared periodic tori, where the four opposite witnesses share no endpoints. As a consistency check, the local inequality implies \(\mathrm{Tr}_y A_U^{-1}\le C\kappa_y^{-2}\) by the energy variational characterization of a diagonal inverse. In particular this local pin argument does not impose deterministic positivity on arbitrary links.

## 2. The improved auxiliary eigenvalue count

Set \(P_d=1_{(0,d]}(A_U)\), \(r_d=\mathrm{rank}\,P_d\), and \(n_d(y)=\mathrm{Tr}_yP_d\). The scalar return-kernel domination, in its discrete path form as in the [radial reduction](2026-12-15-wilson-hot-radial-posterior-reduction.md) (cf. [Hess–Schrader–Uhlenbrock](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-15/issue-1/Katos-inequality-and-the-spectral-distribution-of-Laplacians-on-compact/10.4310/jdg/1214435380.full) for the semigroup principle), gives the deterministic \(\sup_y n_d(y)\le C(d^{3/2}+N^{-1})\). Indeed \(P_d\le e\exp(-A_U/d)\); the matrix at a site is bounded in trace by three times the scalar return kernel by expanding the adjacency exponential, and the scalar Fourier sum is bounded by the displayed expression.

Call \(y\) good if \(\kappa_y>a\sqrt d\), for one fixed constant \(a\). Sum the local energy inequality over good sites and over an orthonormal basis of \(\mathrm{ran}\,P_d\). Since the global sum of the energy of the eigenvectors is at most \(d r_d\), this pays
\[
 \sum_{y\ {\rm good}}n_d(y)\le C a^{-2}r_d\le \tfrac12 r_d
\]
when \(a\) is large enough. Thus \(r_d\le 2C(d^{3/2}+N^{-1})\#\{y:\kappa_y\le a\sqrt d\}\). Taking expectation and the true pin small-ball bound proves the stated count, with constants enlarged for the bounded range where \(a\sqrt d>1\). No independence between bad sites is used. Almost-sure positivity of \(A_U\) follows either from the preceding local bound at every vertex or the preceding posterior-score proof. Translation invariance identifies the expected count per site with the expected diagonal spectral measure. Stieltjes integration by parts gives
\[
 \mathbb E m_{<d}(y)=F(d)/d+\int_0^d F(s)s^{-2}\,ds
 \le C(d^{7/2}+N^{-1}d^2),
 \quad F(d)=N^{-1}\mathbb E r_d .
\]
The boundary term at zero vanishes by the improved count. On \((L^{-2},1]\), the deterministic return estimate integrated dyadically against \(1/\lambda\) costs at most \(C\sum_{\lambda\ {\rm dyadic}\ge L^{-2}}\lambda^{1/2}\le C\); the part above one costs at most three. This proves the claimed complementary bound.

## 3. Consequence for the actual retained source, and what it does not pay

Apply this to the original retained \(R(U)=\mathbb E[G(r)\mid U]\) without changing the observable or replacing the Gibbs law. At fixed \(U\), split \(J=\delta_a D_U A_U^{-1/2}\) in the [exact score](2026-12-15-wilson-hot-posterior-score.md) into its columns in \((0,L^{-2}]\) and the complement. This is a split of the differentiated score, **not** differentiation through a moving cutoff. The two centered scores sum exactly, including mixed soft–hard Gaussian terms. With \(s(U)^2=\operatorname{Var}(G\mid U)\), both derivative contributions \(\mathcal D_{\rm soft},\mathcal D_{\rm hard}\) satisfy
\[
 |\mathcal D_{\rm soft} R[a]|\le \sqrt2\,s(U)\Big(\sum_e |a_e|^2m_{<L^{-2}}(y_e)\Big)^{1/2},
 \qquad
 |\mathcal D_{\rm hard} R[a]|\le C s(U)\|a\|_{\ell^2}.
\]
For deterministic link tests, the annealed soft pairing is at most \(C L^{-7/2}\|s\|_{2}\|a\|_{\ell^2}\) by the endpoint first moment and joint Cauchy; no independence from the source is assumed. For the physical current test \(a(U)=2\mathbb E[p\varphi\mid U]\), conditional Gaussian Bessel gives \(\|a(U)\|_{\ell^2}^2\le2\mathbb E[|\varphi|^2\mid U]\). The hard pairing therefore costs \(C\|s\|_2\|\varphi\|_2\) without a volume debit. The soft pairing does not follow uniformly for arbitrary normalized \(L^2\) tests: they may concentrate on large soft costs. A precise extension is available for \(\varphi\in L^{12}\). For \(X=\max_y m_{<L^{-2}}(y)\), \(\|X\|_1\le C L^{-4}\) by the mean bound and \(\|X\|_2\le C L^{3/2}\) by the pin inverse moment. Interpolating yields \(\|X\|_{6/5}\le C L^{-13/6}\). Conditional Jensen and Hölder now bound the soft pairing by \(C L^{-13/12}\|s\|_2\|\varphi\|_{12}\). No \(L^{12}\) estimate for the actual physical spectral projection is assumed. The split is gauge covariant and all conditional expressions are formed in the original law.

The gain uses curvature in the actual compact holonomies: a flat connection provides no such random pins. It prices auxiliary covariance in a physical-current test, not the physical inverse generator. Massless Maxwell, gapless logarithmic examples and hidden states still rule out inferring a low-frequency upper bound merely from a score or derivative norm. This argument does not rule out genuine neutral transmission, and does not compare these auxiliary eigenvalues to physical Bohr differences. Neither the absolute stress weight, spatial decay, physical coupling ray nor the inverse-5/2 moment is paid. The next test must extract a bound for the **actual restricted physical test** or find a source-structure estimate using this pinning, not tune its microscopic power.

[Reproduction fixture](verify-wilson-hot-auxiliary-ultrasoft-2026-12-15.mjs): 1,326 arithmetic checks of compact plaquette telescoping, finite-torus return-count normalization and the Stieltjes integral. The analytical pin/trace arguments above establish the interacting claim; fixtures are not external refereeing.

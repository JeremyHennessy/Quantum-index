# Localized full signed Wilson covariance from exact cubical pressure

December 14, 2026 UTC · Track A C/D1 A2 · exact reviewed base ba4fa940cd8e5e0eaf3f3620ee357fd8e8e0bce5. Use the actual compact SU(2) Wilson ordered heat trace and literal hot limit. Time refinement first and then hot electric limit at each fixed cubic spatial torus; only then compare spatial tori and meshes. The result averages over an interval of positive magnetic strengths. No simultaneous four-dimensional continuum or mass-gap claim.

**Advance.** The [plane-constant estimate](2026-12-14-wilson-ambient-signed-layer-pressure.md) extends to three-dimensionally localized smooth original-cell probes. A genuine cubical subdivision pays the total-pressure bound in **all transverse momenta**: it gives a uniform upper on the signed static variance for arbitrary cube weights in terms of the actual uniform-source susceptibility, without assuming sign of noncollinear correlations. Spatial transfer then gives a coupling-averaged \(O(1/R)\) bound at fixed physical separation \(R\) for localized probes separated in a coordinate. It also pays an absolute shift sum along one coordinate for such localized profiles. Both kinetic and magnetic terms and the correlation of exterior means are retained. This removes the whole-plane restriction, not the coupling averaging, hot order, or physical calibration limitations.

## 1. The actual local mark, with exact cube shares

Use the original law
\[
 d\mathcal P_z(v,U)\propto
 \exp\!\left[-\sum_e E_e(v,U)-z\sum_p W_p(U)\right]\,dv\,dU,\quad
 E_e=|v_x-\operatorname{Ad}(U_{xy})v_y|^2/4,\quad
 W_p=1-\tfrac12\operatorname{tr}U_p .
\]
It has the unchanged position marginal \(\nu_z(dU)\propto e^{-zW(U)}(\det D_U^*D_U)^{-1/2}dU\); \(W=\sum_p W_p\), \(z=Bg\), \(N=L^3\), \(4\mid L\), \(L\ge8\), and \(G=(D_U^*D_U)^{-1}\) almost surely. Conditional \(D_Uv/2\) has covariance \(P/2\), with \(P=D_UGD_U^*\); the actual hot quotient momentum has covariance \((I-P)/2\). The fixed rank is \(3N\). This keeps full Gauss constraints. Write \(Q=\sum_e E_e\), which has the \(\mathrm{Gamma}(3N/2,1)\) law independently of \(U\).

For every elementary spatial cube \(c\) let
\[
 J_c=\frac14\sum_{e\subset\partial c} E_e
          +\frac z2\sum_{p\subset\partial c}W_p .
\]
There are twelve edges and six faces; each oriented geometrical edge is in four cubes and each face in two. Hence \(\sum_cJ_c=Q+zW\) exactly. The **literal signed physical cube** \(S_c\) uses the same shares but \(|p_e|^2\) in place of \(E_e\) and \(-z W_p\) in place of \(+zW_p\). Neither work substitutes the auxiliary field for a physical dynamical coordinate.

## 2. Actual product of positive one-step factors for a tilted inhomogeneous law

Let \(t_c\) be arbitrary real numbers of sup norm less than \(1/2\). Denote the exact partition with exponent tilted by \(\sum_c t_cJ_c\) by \(Z_z(t)\), and \(Z_z(0)\) the original at the same period. Initially insert a common \(\eta\sum_x|v_x|^2\), \(\eta>0\), to make each transfer sandwich trace class. Use **any one** spatial direction as the transfer direction.

Fix the actual transverse pattern of \(t_c\) in a single step. A crossing edge belongs to four cubes of this step; its Gaussian coefficient is \(1-\frac14\sum_{c\ni e}t_c>0\). A crossing plaquette belongs to two cubes of this step; its compact Wilson coefficient is \(z(1-\frac12\sum_{c\ni p}t_c)\ge0\). The independent crossing kernels at longitudinal links set first to the identity are, respectively, Gaussian convolutions on the adjoint vector space and positive central compact Wilson convolutions. Their varying coefficients do not change commutation with the slice gauge transformations. A within-slice edge is incident to exactly two cubes at each neighboring step, and a within-slice face to one. Divide the original within-slice weight equally into the adjacent half multipliers; debit the cube shares in the specific associated step before summing them. Within any one step the left and right multipliers are copies of the **same transverse pattern**, including the uniformly split \(\eta\) factor. Reflecting a spatial link or plaquette replaces its orientation by its inverse and preserves the corresponding \(E_e,W_p\). This argument accounts for every shared boundary weight exactly once in the full cyclic product.

For slice gauge average \(\Pi\), the true step is the positive sandwich \(T_i=M_i K_i M_i\) restricted to \(\Pi\), with \(M_i\) the stated positive half multiplier. Restoring longitudinal integration yields precisely the physical trace of the product, with no truncated or probabilistically independent fixed faces. Positivity of the compact kernel follows from the positive character expansion; for the other factor it follows by the ordinary positive Gaussian Fourier transform. The diagonal of \(K_i\) is bounded at fixed finite slice, and \(M_i^2\) is integrable by the cutoff; \(K_i^{1/2}M_i\) is Hilbert–Schmidt. In particular \(T_i\) is trace class. This is the conventional gauge transfer construction of [Lüscher, Proposition 1](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf#page=7) with an explicit Gaussian adjoint factor.

Use Schatten Hölder on exactly \(L\) factors. Each \(\|T_i\|_L^L=\operatorname{Tr}(T_i^L)\) is the actual partition with **only that step's transverse pattern copied through all \(L\) steps**. It is neither an independent product across cubes nor a comparison by order of noncommuting transfer products. Do the same successively in the other two spatial directions in each copied partition. All intermediate patterns obey the same \(\|t\|_\infty\) bound and are on the same geometry. The result is the unit-cube dissemination inequality
\[
 \boxed{\quad \frac{Z_z(t)}{Z_z(0)}
     \le \prod_{c}\left(\frac{Z_z(t_c\mathbf1)}{Z_z(0)}\right)^{1/N}.\quad}       \tag{1}
\]
The argument first applies with \(\eta>0\). Both ratios converge as \(\eta\downarrow0\), since \(Q\) has a finite exponential moment at every exponent below one under the original unregulated law, \(W\) is bounded on each torus, and the absolute tilt is bounded by \(\|t\|_\infty(Q+zW)\). The same bound justifies differentiating in a neighborhood of zero. Pairing overlapping cubes never required an independence assumption or a bound on exceptional fields. Classical dissemination is credited to [Fröhlich–Israel–Lieb–Simon](https://www.math.caltech.edu/SimonPapers/93.pdf) and its use for scaled gauge-field moments to [Faria da Veiga–O’Carroll, Theorem 4](https://arxiv.org/pdf/2205.07376#page=30). The particular point here is the exact mixed electric/magnetic cube share, direct positive transfer of arbitrary patterns, and subsequent recovery of the actual signed covariance; no originality is claimed for dissemination.

## 3. All-transverse susceptibility without a noncollinear sign assumption

Apply (1) to \(t_c=\epsilon f_c\) for any real weights. At zero the linear terms agree by translation invariance; the quadratic inequality gives
\[
 \operatorname{Var}_{\mathcal P_z}J(f)\le
      A(z)\|f\|_{\ell^2}^2,\qquad
 A(z)=\tfrac32+z^2\chi_M(z),\quad
 \chi_M(z)=N^{-1}\operatorname{Var}_{\nu_z}W.                          \tag{2}
\]
This uses exact independence of \(Q\) and \(U\) and contains no assumption that covariances of different spatial plaquettes are everywhere nonnegative. By real polarization, (2) bounds the full static covariance operator, including Fourier modes with nonzero transverse momentum. The physical cube probe also satisfies
\(\operatorname{Var}(S(f))\le (3+z^2\chi_M(z))\|f\|_2^2\): the complementary Gaussian Wick computation adds only the same-edge defect \(\sum_e b_e^2(3/2-E\operatorname{tr}P_{ee})\) with \(b_e=\tfrac14\sum_{c\ni e}f_c\). Cubic symmetry and rank give \(E\operatorname{tr}P_{ee}=1\), and \(\sum_e b_e^2\le3\|f\|_2^2\) by the twelve/ four counts. Thus the contact was not silently dropped at coincident supports. In particular, \(z^2\chi_M(z)\) is still present, not implicitly assumed uniformly bounded at every \(z\).

For transverse vectors \(w,v\in\mathbb R^{L^2}\) put \(J_i(w)=\sum_{y,z'}w_{y,z'}J_{(i,y,z')}\) in the actual projection orientation. The weights can change sign and be arbitrarily localized. The centered one-step insertion for \(J_i(w)\) is self-adjoint, from the reflection of the closed cell and the same left/right coefficient argument; it is the kernel derivative at zero. At \(\eta>0\) this is Hilbert–Schmidt by the polynomial Gaussian bound. For \(1\le d\le L-1\) the covariance is the bilinear form
\[
 \frac{\sum_{mn}D^w_{mn}\overline{D^v_{mn}}\lambda_m^{d-1}
                                 \lambda_n^{L-d-1}}{\operatorname{Tr}(T^L)}.
\]
It therefore obeys Cauchy–Schwarz between the corresponding diagonal covariances at the **same** separation. Each diagonal is nonnegative and nonincreasing toward \(L/2\) by grouping \(m,n\) with \(n,m\), including zero eigenvalues via \(T^0=I\). Remove the cutoff by the finite torus moment bounds, as before. For each \(w\), the diagonal row mass, now including lag zero, is
\[
 \sum_{d=0}^{L-1}\operatorname{Cov}(J_0(w),J_d(w))
   =L^{-1}\operatorname{Var}\!\left(\sum_iJ_i(w)\right)
   \le A(z)\|w\|_2^2
\]
by (2) on the **same** spacetime law. With \(d_*=d\wedge(L-d)\), the spectral Cauchy argument gives the absolute bound
\[
 |\operatorname{Cov}(J_i(w),J_{i+d}(v))|
   \le \frac{A(z)\|w\|_2\|v\|_2}{2d_*-\mathbf1_{\{2d_*=L\}}}.         \tag{3}
\]
For \(d_*\ge2\) the electric edge sets are disjoint, and exactly the same bound holds on the full literal signed \(S_i(w),S_{i+d}(v)\). Indeed the conditional electric means complement to a fixed scalar per edge so that the two centered **signed** means are opposites. Their covariance is equal, not zero. The distinct-edge Wick blocks of \(P\) and \(I-P\) are opposites, whose squared norms agree. No transverse direction or exterior data has been filtered out. In particular singleton cubes at max-coordinate lattice distance at least two obey a coupling-averaged \(O(1/\|x-y\|_\infty)\) upper by choosing the transfer axis attaining that distance.

## 4. Fixed-physical localized native probes and what did not follow

For any interval \(I=[z_-,z_+]\subset[0,z_*]\), the **original** magnetic pressure satisfies \(\int_I\chi_M(z)\,dz=(E_{z_-}W-E_{z_+}W)/N\le6\). Put \(K_I=\tfrac32|I|+6z_*^2\). Take bounded smooth compactly supported profiles \(F,G\) in three physical spatial directions, with supports separated by \(R>0\) along one coordinate, say \(x_1\), on a fixed physical torus. Weigh cubic centers by \(a^{3/2}F(a x_c)\), where \(x_c\) is the center in lattice coordinates, and likewise for \(G\). Sum (3) with the longitudinal slices and use \(\sqrt a\sum_i\|f_i\|_{\ell^2}\to\|F\|_{L^1_{x_1}L^2_{x_\perp}}\). The support separation bounds the denominator below by \(2R/a-O(1)\). This yields for the cube profiles an averaged upper \(K_I\|F\|_{L^1L^2}\|G\|_{L^1L^2}/(2R)\) in the ordered spatial limit.

For the native site marker use weights \(a^{3/2}F(ax)\) at the exact vertices. On an edge, the endpoint average equals the four incident cube-center average for every affine profile, since they share the same midpoint. On a plaquette, the four-corner average equals the two incident cube-center average for every affine profile, since they share the same centroid. Their respective differences for the smooth profile are bounded by \(Ca^{7/2}\), with supported edges and faces \(O(a^{-3})\). Uniform individual \(L^2\) bounds for \(|p_e|^2,E_e,W_p\) give a replacement error \(O(a^{1/2})\), even on a larger surrounding torus for fixed compact supports. The average squared variance of any cube packet used here is bounded by (2) and its same-edge term integrated over \(I\). Cauchy–Schwarz therefore makes all mixed replacement errors vanish. Accordingly
\[
 \boxed{\ 
 \limsup_{a\downarrow0}\int_I
    |\operatorname{Cov}(S_{\rm native}(F),S_{\rm native}(G))|\,dz
 \le \frac{K_I}{2R}\,
    \|F\|_{L^1_{x_1}L^2_{x_\perp}}\|G\|_{L^1_{x_1}L^2_{x_\perp}} .\ } \tag{4}
\]
One may take an outer volume limit **after** this mesh limit, with the mixed norms fixed. No conclusion is taken for coordinate-overlapping supports without an additional partition or comparison. Spatially localized compact support and all common angular/neutral configurations are admitted in this result. It does not add a regulator-dependent calibration for the physical scalar stress.

There is also a **summable longitudinal-shift budget** in this declared geometry. For a fixed pair \(w,v\), sum the same-lag spectral Cauchy inequality over **all** lags, using ordinary Cauchy at lag zero. Cauchy in this sum and (2) give
\[
 \sum_{d=0}^{L-1}|\operatorname{Cov}(J_0(w),J_d(v))|
 \le A(z)\|w\|_2\|v\|_2 .
\]
For the physical cube marks the contact correction is supported in \(d=0,\pm1\bmod L\), and at each lag has absolute size at most \(\frac32\|w\|_2\|v\|_2\) by the edge weight bound. Thus the spatial shift sum for the physical cubes is at most \((A(z)+9/2)\|w\|_2\|v\|_2\). Apply this estimate for every pair of longitudinal slices of the two profiles and translate one whole packet by all \(ar\) in the chosen coordinate. Multiply by \(a\), integrate over \(I\), and use the same mixed-norm Riemann limits. Replacement of the native weights by the cube weights costs uniformly \(o(1)\) in each coupling-integrated covariance at fixed circumference. The \(a\)-weighted number of translates is just that circumference; its limit is taken only after mesh removal. In particular the native packet satisfies
\[
 \limsup_{a\downarrow0} a\sum_{r=0}^{L-1}
       \int_I |\operatorname{Cov}(S_{\rm native}(F),
                       S_{\rm native}(\tau_{ar\hat e_1}G))|\,dz
 \le (K_I+\tfrac92|I|)\|F\|_{L^1L^2}\|G\|_{L^1L^2}.
\]
This bound is independent of the outer circumference with the profiles held fixed. It sums one translation coordinate with the other two localization profiles held fixed; it is **not** an \(\ell^1\) bound over all three-dimensional translations.

The same \(\int_I A(z)\,dz\) makes (3) simultaneous for all transverse weights and separations on a set of proportion \(1-\varepsilon\) of each coupling interval on each torus, with the factor \(K_I/(\varepsilon|I|)\). That set may depend on the torus, so neither (3) nor (4) gives a bound at a nominated fixed coupling uniformly in the regulator. Neither gives a summable three-dimensional local power, the positive inverse-\(5/2\) trace moment, a nonzero physical gap, or exclusion of hidden light states. The spatial transfer eigenvalues are not physical Hamiltonian Bohr ratios. A massless Gaussian with a derivative local energy can have summable spatial energy covariance while retaining arbitrarily soft spectral weight; this upper cannot discriminate it or logarithmically soft spectra from a gap. The proof controls the signed ambient observable in this declared hot ordering, not arbitrary time or ultraviolet refinements on the physical ray.

**Next:** attack the fixed-coupling susceptibility or a genuinely sharper long-distance mechanism. Another conditional locality result or further cube-geometry optimization does not close D1.

[Independent fixture](verify-wilson-localized-ambient-signed-pressure-2026-12-14.mjs): 3,456 exact boundary multiplicity checks, 10,368 whole-step/half-factor splits along three axes, 96 periodically tilted Gaussian determinant inequalities, 1,344 native affine-moment matches and 188 cross-weight spectral Cauchy checks. These verify geometry and algebra, not the previously unresolved physical spectral claims.

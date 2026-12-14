# Full signed hot Wilson layers: ambient pressure bound without conditioning away neutral means

December 14, 2026 UTC · Track A C/D1, A2 · exact base 567a4965c31f057d45f4675d96156a94efbcfd73. Actual original-period compact SU(2) Wilson law. First refine time, then take the ordered hot limit at each fixed spatial cubic torus \(4\mid L\), \(L\ge8\), before comparing spatial meshes. This is a transverse-plane result, averaged over a real interval of magnetic strengths, not a fixed-coupling continuum or physical spectral gap theorem.

**Advance.** The complete literal electric-minus-magnetic equal-time cell has a coupling-averaged ambient upper at separated spatial layers, including the covariance of their exterior means. A reflection-symmetric placement gives a nonnegative, nonincreasing covariance at lattice layer distances \(2\le d\le L/2\) and an averaged upper \(C/d\). Smooth original native-site profiles of fixed width, constant transversely with the explicit plane normalization, then have an integrated \(C/R\) upper at physical separation \(R\), in this ordered hot limit, without altering the source's electric or magnetic sign. The step is an actual signed interacting estimate, not conditional corridor mixing. The unaveraged, point-local, fully calibrated and physical-time estimates remain open.

## 1. Use the exact complementary Gauss Gaussian

Let \(N=L^3\), let \(D_U v|_{xy}=v_x-\operatorname{Ad}(U_{xy})v_y\), \(G=(D_U^*D_U)^{-1}\), and \(P=D_U G D_U^*\), an orthogonal projector of rank \(3N\) almost surely in the actual hot law. Use its joint \(v,U\) representation
\[
 d\mathcal P_z(v,U)\propto \exp[-v^\top D_U^*D_U v/4-zW(U)]\,dv\,dU,\qquad
 W=\sum_p W_p,\quad W_p=1-\tfrac12\operatorname{tr}U_p .
\]
The position marginal is the unchanged determinant-weighted one. In the literal physical hot law the conditional momentum is \(p\mid U\sim N(0,(I-P)/2)\). In the auxiliary law \(D_Uv/2\mid U\sim N(0,P/2)\). Both laws are exact: compare the [original hot Gauss clock](2026-12-14-wilson-hot-gauss-dynamics.md) and the [static stress identity](2026-12-14-wilson-static-stress-leverage.md). The latter uses the auxiliary electric score \(\mathcal E_e=|D_e v|^2/4\); it is not a momentum or an auxiliary Hamiltonian excitation.

For any two finitely supported real geometric weights, with **disjoint electric edge supports**, the original literal signed covariance equals the covariance of the auxiliary \(\mathcal E+zW\) scores with the same weights. Indeed the two conditional electric means add to the fixed \(3/2\) on each edge, so after including the magnetic term and centering, the two \(U\)-conditioned means are negatives of one another. Their ambient mean covariances are therefore equal, not zero. For distinct edges the two Gaussian covariance blocks are opposites. The real quadratic Wick covariance is twice the square of their Hilbert–Schmidt norm, also equal. The momenta or \(v\) conditional on U need not be nondegenerate. If supports overlap, the exact difference of conditional Wick terms at an edge is \(3/2-\operatorname{tr}P_{ee}\); the equality here asserts nothing about that contact. The static Kubo identity has its own contact and is not substituted for the equal-time statement.

## 2. An exact reflection-symmetric layer source

Choose spatial direction 1 as the transfer direction, leaving the **original** thermal period \(B\) in the definition of \(z=Bg\). Per layer \((i,i+1)\), distribute half of every within-slice edge and plaquette at each of its two boundary slices, and all crossing edges and plaquettes of that step. Let
\[
 A_i=L^{-1}\,[\mathcal E(\text{half ends}+\text{crossing})
                +z W(\text{half ends}+\text{crossing})]
\]
denote the auxiliary step mark. The same allocation with \(\mathcal E_e\mapsto |p_e|^2\) and \(+z\mapsto-z\) gives the physical literal step mark. \(L^{-1}\) is inverse square root of transverse area, not per-area averaging or a new trace renormalization. Every original edge or plaquette counts exactly once in the sum of all unnormalized step marks. Write \(C_z(d)=\operatorname{Cov}(A_0,A_d)\); for \(2\le d\le L-2\) this is exactly the literal signed layer covariance by §1.

Here is the transfer argument with the noncompact variables controlled. Temporarily add \(\eta\sum_x|v_x|^2\) to the action, \(\eta>0\). The slice state is the two-dimensional collection of compact links and real adjoint vectors. At fixed longitudinal gauge links taken first to identity, the cross kernel \(K\) is a product of the positive Gaussian convolution in \(v\) and central compact Wilson convolutions of coupling \(z\) in the crossing plaquettes. A compact fundamental character exponential has nonnegative Fourier multipliers by its positive tensor-character expansion. The unnormalized Gaussian convolution is bounded positive. The exact longitudinal link integration is the full slice gauge average, acting on both links and \(v\), and commuting with \(K\) and the within-slice half factor \(M\). Thus the unmarked step is a positive \(T=MKM\) in the invariant space; the trace of \(T^L\) is the same periodic integral, not a different clock ensemble. For \(\eta>0\), \(K^{1/2}M\) is Hilbert–Schmidt: the kernel diagonal is a finite constant and the Gaussian cutoff makes the squared multiplier integrable. The real reflection-even \(A_i\) gives a self-adjoint marked kernel \(D\), Hilbert–Schmidt by the integrable Gaussian cutoff and its quadratic polynomial bound; after centering replace \(D\) by \(D-E[A_i]T\). The adjointness comes from interchanging step endpoints, including the inverse longitudinal links, not assuming an entrywise positive marked operator. This is the usual positive Wilson transfer construction of [Lüscher, Proposition 1](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf#page=7), with an explicit positive Gaussian factor.

In the transfer eigenbasis with eigenvalues \(\lambda_j\ge0\), the exact connected covariance for \(1\le d\le L-1\) is
\[
 C_{z,\eta}(d)=
 \frac{\sum_{mn}|D_{mn}|^2\lambda_m^{d-1}\lambda_n^{L-d-1}}
      {\operatorname{Tr}(T^L)}.
\]
For each pair \(m,n\), its symmetrized expression is symmetric in \(d,L-d\) and decreases toward \(L/2\); this is the discrete cosh inequality including the limit of zero eigenvalues, with zeroth powers equal to the identity. Both facts survive finite sums, their limits, and \(\eta\downarrow0\). Indeed unregulated hot partition finiteness is already proved, cutoff weights increase pointwise, and at each fixed torus every required polynomial in the link differences is integrable under the genuine conditional Gaussian: its normalized one-edge covariance is bounded by \(I/2\). \(W_p\) is bounded. This gives dominated convergence for the centered mark moments; no unregulated trace-class assertion on the \(v\) slice is needed. Also \(C_z(0)=\operatorname{Var}(A_0)\ge0\). Thus there can be no cancellation between lag zero, neighboring layers, and the distant positive tail in the *auxiliary* total susceptibility.

## 3. Pressure pays the original signed covariance, including retained means

The full auxiliary electric sum \(\sum_e\mathcal E_e\) is \(\mathrm{Gamma}(3N/2,1)\) independent of \(U\), since \(P\) has fixed rank. Therefore translation invariance, the plane normalization, and differentiation of the **unchanged** position law give
\[
 \sum_{d=0}^{L-1} C_z(d)
   =\tfrac32+z^2 \chi_M(z),\qquad
 \chi_M(z)=N^{-1}\operatorname{Var}_z W=-N^{-1}\frac{d}{dz}E_z W .
\]
There are \(3N\) faces, each in \([0,2]\). For any \(I=[z_-,z_+]\subset[0,z_*]\), \(\int_I\chi_M(z)\,dz\le6\), uniformly in \(L\). Let \(K_I=\tfrac32|I|+6z_*^2\). The nonnegative row and decreasing positive-lag kernel give
\[
 \int_I C_z(d)\,dz\ \le\
 \frac{K_I}{2d-\mathbf1_{\{2d=L\}}},\qquad 1\le d\le L/2 .
\]
For \(d\ge2\) this is an upper on the absolute full physical signed covariance, since it equals the positive auxiliary value at these distances. The electrical constant is not a subtraction from the observed physical source. With Chebyshev on the nonnegative row mass, the same bound holds pointwise in \(z\) with \(K_I\) replaced by \(K_I/(\epsilon |I|)\) on at least \(1-\epsilon\) of the interval, simultaneously for all \(d\) on that torus. The good coupling set can depend on \(L\). This proof measures an ambient neutral component regardless of its conditional split; no exterior variable has been frozen or decorrelated. It does not give a row bound at a particular fixed nominated \(z\).

## 4. Return to the native four-corner / two-endpoint site profile

Let \(B_i\) be the original normalized auxiliary **site-layer** score (the sum of the native two-endpoint electric and four-corner magnetic cells on slice \(i\), divided by \(L\)). Let \(U_i^\parallel\) be the analogous full within-plane score before adding crossings. The **exact weights**, for both edge and plaquette summands, give
\[
 B_i=\tfrac12(A_{i-1}+A_i)+\tfrac14(2U_i^\parallel-U_{i-1}^\parallel-U_{i+1}^\parallel).
\]
No physical source is removed. Uniform one-edge second moments of \(\mathcal E_e\) and bounded \(W_p\) imply \(\|U_i^{\parallel,\circ}\|_2\le C_{z_*} L\) by Minkowski alone. For \(f_i=a^{1/2}F(ai)\) with smooth fixed-width \(F\) and a fixed finite physical circumference \(\ell=aL\), the centered error in \(B(f)\) after moving the second difference onto \(f\) is \(O_{F,z_*}(\ell a^{1/2})\) in \(L^2\). There is no unknown point-local Green clustering in this charge. Centered \(A(f)\) has squared norm at most \(\|f\|_2^2\sum_d C_z(d)\) by convolution and the nonnegative row. After integrating over \(I\), Cauchy–Schwarz controls the mixed differences between \(B(f),B(g)\) and the corresponding neighbor-averaged \(A\) pair by a quantity tending to zero at each fixed \(\ell\).

If the supports of \(F,G\) on the physical circle are separated by \(R>0\), all contributing layers have disjoint kinetic edges at sufficiently small mesh. The equality in §1 therefore preserves the literal physical-site signed covariance before taking any limit. For the main \(A\) pair, lattice separation is at least \(R/a-O(1)\); the absolute sum of the two averaged profile weights is bounded by \(\|f\|_1\|g\|_1\), and \(a^{1/2}\|f\|_1\to\|F\|_1\). Thus in the stated ordered limit
\[
 \limsup_{a\downarrow 0}\int_I
   |\operatorname{Cov}(S_{\rm native}(f),S_{\rm native}(g))|\,dz
 \ \le\ \frac{K_I\|F\|_1\|G\|_1}{2R}.
\]
This bound is independent of the outer physical circumference once the stated support separation fits, with spatial mesh removal performed first. It is only a one-axis test with the transverse-constant plane normalization. It is not a compact three-dimensional physical bump estimate, a summable pointwise three-dimensional bound, or a result with simultaneous volume/mesh exchange.

## 5. Guardrails and decision

Reflection positivity and a pressure derivative are classical. The separate ingredient here is the exact complement-Wick match for the **full signed** native cell at separated supports, combined with the original interacting angular determinant law and the unchanged magnetic pressure. The finite hot Gibbs normalization and all exterior means are retained. Positive spatial-transfer eigenvalue ratios here are **not** the physical Hamiltonian Bohr differences. Averaging over an interval, losing transverse localization, and a \(1/R\) upper are all insufficient for the specified inverse-\(5/2\) moment. Maxwell and other massless comparators may satisfy analogous decrease and pressure constraints; log-soft, hidden-state, coherent rare-field and physical-amplification controls are not removed. No new spectral threshold, manuscript priority or continuum mass gap follows.

Next decisive step: seek control at the actual fixed coupling, transverse localization or a stronger weighted tail before connecting to the calibrated physical-time measure. Do not recycle another conditional-only collar bound.

[Finite independent controls](verify-wilson-ambient-signed-layer-pressure-2026-12-14.mjs): 1,270 nonnegative/monotone spectral-row checks including zero eigenvalues, 1,152 complementary-projector Wick checks, 2,540 native layer recombinations, and 128 independent pressure-integral comparisons. These support the identities, not the unproved fixed-coupling or physical-time bounds.

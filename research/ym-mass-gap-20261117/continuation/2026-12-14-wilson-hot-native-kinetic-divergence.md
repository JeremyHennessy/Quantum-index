# The native hot Wilson kinetic mean is an exact spatial Laplacian, not a cancellation of the retained stress

December 14, 2026 UTC · Track A C/D1 · exact base fa9f5a0f6ba6d1a9ded3ee5349f3317a86aa28cf. Ordered compact SU(2) Wilson Hamiltonian on cubic tori, \(4\mid L,\ L\ge8\). Fixed original thermal period \(B\); first the time continuum and hot \(\beta=B\Delta\to0\) limit at each finite spatial lattice, then growing/refined spatial tori. Fix a sufficiently small positive \(z=Bg\). This concerns the complete *literal* electric-minus-magnetic cell at equal time in this ordered limit, not a renormalized continuum trace.

**Result.** On the actual Gauss-projected hot law, the centered conditional mean of the native electric cell is exactly a spatial Laplacian of the diagonal connection Green trace. It is \(O(a^{1/2})\) in \(L^2\) for a smooth, fixed-size physical profile at mesh \(a\), without assuming ambient Green-trace clustering. The magnetic radial mean has a nonvanishing fluctuation floor in the same units for that very profile. Consequently the two terms **cannot cancel the retained radial signal** on these fixed-size profiles, nor on a quantitative growing family of low lattice Fourier modes. This settles the proposed static cancellation in this regime only. It places no weight in a specified positive-frequency shell.

## 1. Use the original cell and genuine compact position measure

Use the [hot Gauss quotient and native clock](2026-12-14-wilson-hot-gauss-dynamics.md). In dimensionless \(BH\) units the configuration and momentum law has position marginal
\[
 \nu_z(dU)\propto e^{-zW(U)}(\det L_U)^{-1/2}dU,
 \qquad D_U q\big|_{xy}=q_x-O_{xy}q_y,\quad L_U=D_U^*D_U,\quad
 O_{xy}=\operatorname{Ad}_{U_{xy}}.
\]
The quotient momentum at U is the centered Gaussian with covariance \(P_U/2\) in full edge coordinates, where \(P_U=I-D_U L_U^{-1}D_U^*\) projects onto the horizontal fiber. Almost every U is principal; two distinct non-Abelian holonomy axes rule out a parallel section. This describes the full Gauss law, not a restriction to selected colors. For \(e=xy\) and each face \(p\), the literal geometric averages are
\[
 a_e^f=(f_x+f_y)/2,\qquad b_p^f=\tfrac14\sum_{x\in p} f_x .
\]
Write \(T_f=\sum_e a_e^f|p_e|^2\), \(W_f=\sum_p b_p^f W_p\), and \(S_f=T_f-zW_f\), where \(W_p=1-\chi_1(U_p)/2\). The actual radial law attaches \(v\) to U with covariance \(2L_U^{-1}\) conditional on U, independently of p conditional on U. It is
\(d\mathcal P_z(v,U)\propto\exp[-zW(U)-v^TL_Uv/4]\,dv\,dU\).
Put \(r_x=|v_x|\). Choosing the independent conditional coupling is legitimate because the hot phase law on (U,p) and its radial auxiliary disintegration on (U,v) are both left intact. The auxiliary radius is **not** a physical dynamical coordinate.

## 2. Exact divergence identity on the same gauge-projected Gaussian

Write \(G=L_U^{-1}\), \(t_x=\mathrm{Tr}\,G_{xx}\) and \(c_{xy}=\mathrm{Tr}(O_{xy}G_{yx})=c_{yx}\). From the \(x,x\) block of \(L_U G=I\),
\[
 \sum_{y\sim x} c_{xy}=6t_x-3 .
\]
The trace of the edge block of \(D_U G D_U^*\) is \(t_x+t_y-2c_{xy}\). Sum with the actual endpoint weights, without changing the thermal law:
\[
 \begin{split}
 \sum_{xy} \frac{f_x+f_y}{2}(t_x+t_y-2c_{xy})
 &=\frac12\sum_x f_x(6t_x+\sum_{y\sim x}t_y)
       -\sum_x f_x(6t_x-3)\\
 &=3\sum_x f_x-\tfrac12\sum_x(\mathfrak D f)_x t_x ,
 \end{split}
\]
where \(\mathfrak D f(x)=6f_x-\sum_{y\sim x}f_y\) is the positive, unscaled **scalar** spatial graph Laplacian. In particular \(\mathfrak D\) is not a gauge Hamiltonian or a Bohr frequency. Since \(\sum_e a_e^f=3\sum_x f_x\) and the fiber Gaussian has covariance \(P_U/2\), we get the pointwise identities
\[
 \boxed{\ E(T_f\mid U)=3\sum_x f_x+\tfrac14\sum_x(\mathfrak D f)_x t_x
        =3\sum_x f_x+\tfrac18 E[\sum_x(\mathfrak D f)_x r_x^2\mid U]\ .\ }
                                                                    \tag{1}
\]
The trace in (1) is invariant under actual vertex gauge transformations. This uses the conventional connection Laplacian ([Kenyon §3.2](https://arxiv.org/pdf/1001.4028#page=5)), but the two coefficients, sign, and distinction between edge endpoints and face corners come from the native Gibbs cell. At rest the link-dependent part is exactly zero, in agreement with the independent kinetic Gamma law. At nonconstant f no independent link equipartition was assumed.

## 3. Pay the full electric conditional mean on fixed-size profiles

By the [verified multi-cube holonomy charge](2026-12-14-wilson-retained-link-odds.md), at four predetermined disjoint cubes a bounded distance from x, their largest two-axis coercivity constant \(\lambda_*\) has \(\nu_z(\lambda_*<s)\le C s^4\). This bound is simultaneous in the true interacting link marginal; no conditional independence of the four events is assumed. Along a bounded path from x to the root of the best cube the sum of transported edge increments gives a bound \( |q_x|^2\le C(1+\lambda_*^{-1})\,q^TL_Uq\), as the two rooted plaquettes control the root evaluation by the same energy. The evaluation norm relative to \(L_U\) is exactly the norm of \(G_{xx}\) by duality. Therefore
\[
   \sup_{x,L}\|t_x\|_{2,\nu_z}\le C ,
\]
uniform for bounded z in the tested law; this is stronger than assuming existence of a fourth moment from a borderline one-site radius tail. Now center \(T_f\) in the true Gibbs law and condition on r. Applying (1), subtraction of the mean in \(L^2\), Minkowski and contraction of conditional expectation gives
\[
   \big\|E[T_f-ET_f\mid r]\big\|_2\ \le\ C\|\mathfrak D f\|_{\ell^1}.
                                                                    \tag{2}
\]
The same bound holds on conditioning on all U, before radial projection. We made **no** claim on the electric momentum noise around its conditional mean.

Take a real, nonzero smooth \(F\) supported in a fixed ordinary spatial chart of a physical torus of side bounded below, and \(f_x=a^{3/2}F(ax)\), with mesh \(a\to0\), and the support staying strictly inside the chart. A fixed-size periodic smooth profile on a fixed physical torus is also allowed. Taylor's second differences give each \(|\mathfrak Df_x|\le C_F a^{7/2}\); only \(O_F(a^{-3})\) sites touch its support. Thus \(\|\mathfrak D f\|_1\le C_F a^{1/2}\). The source is the native mesh packet with \(\sum_x|f_x|^2\) of order one, not a constant-volume average and not a new physical renormalization prescription. This upper is independent of total torus volume even if the torus grows around that fixed-size support.

For \(f_x=N^{-1/2}e^{ikx}\), \(\mathfrak D f=\lambda(k)f\), \(\lambda(k)=2\sum_i(1-\cos k_i)\). Then (2) costs \(C\lambda(k)\sqrt N\). A cruder estimate of one link at a time would not yield either small cost.

## 4. The matching magnetic result uses the original four-corner weights

The [actual radial floor](2026-12-14-wilson-radial-mean-floor.md) gave the exact single-site response, with no unmarked variance assumption. For these weights its proof gives
\[
 E_z(W_f\mid r')-E_z(W_f\mid r)
 =-\frac z4\sum_{p\ni x} b_p^f(R_p(r')-R_p(r))
     +O(z^3\|b^f\|_\infty),                                       \tag{3}
\]
when only \(r_x\) changes. Indeed if all weights vanish the statement is trivial; otherwise divide the marks by their sup norm in the same bounded two-source analytic local pressure. The whole-volume logarithm difference for this radius replacement is a sum rooted in the changed link star. At \(z=0\) distinct-plaquette cross terms vanish by independent link-center flips and the simultaneous all-face flip makes the marked difference odd in z. Thus (3) applies equally to real signed weights and complex weights bounded by one after scaling, not just exact face phases.

For a smooth real packet choose a physical ball on which \(F\), after one common sign choice, exceeds \(c_F>0\). Use an inner ball so all incident plaquette averages at its sites also exceed \(c_F a^{3/2}\) for small a. Choose one physical chart position grid of sites separated by four lattice steps (discard a bounded-width chart boundary if needed). There are at least \(c_F a^{-3}\) such sites in the inner ball; at most one variable site occurs per plaquette. Condition on the links, axes and other radii precisely as in the original floor. Individual variable radii remain independent. With uniform positive probability all inessential exterior tail and near-zero constraints for one fixed star are paid, and the two fixed radial intervals in the floor proof retain one positive probability bound. Moving just one radius between those intervals produces a nonzero same-sign leading response on one suitable face; monotonicity of \(R_p=\prod L_1(r_xr_y/2)\) makes contributions of all other faces reinforce it. The local remainder in (3) is at most \(C_F z^3 a^{3/2}\). For \(0<z\le z_F\) the magnitude of the conditional shift is therefore \(\ge c_F z a^{3/2}\) on that moderate stencil. Orthogonal single-site projections under the genuine conditional product law, plus the outer average, yield \(\mathrm{Var}(E_z[W_f\mid r])\ge c_F z^2\). Independently resampling the selected set in two conditionally independent replicas and using the universal bounded single-site cost \(C_F z a^{3/2}\) gives fourth moment of the *difference* \(O_F(z^4)\) by the same bounded-increment estimate. Paley–Zygmund (or its direct Cauchy–Schwarz proof) gives an actual probability floor:
\[
 \big\|E[zW_f-EzW_f\mid r]\big\|_2\ge c_F z^2,\qquad
 \mathcal P_z\bigl(|E[zW_f-EzW_f\mid r]|\ge c_F'z^2\bigr)\ge c_F'' .
                                                                    \tag{4}
\]
No global fourth-moment bound on \(W_f\) is inferred from that of the replica difference.

For a Fourier profile through a face in the \(ij\)-plane, \(b_p^f=N^{-1/2}e^{ik\cdot c_p}\cos(k_i/2)\cos(k_j/2)\). For \(\|k\|_\infty\le1\) the extra two cosine factors are positive and bounded below. When rotating a site's response by the phase \(e^{-ikx}\), the real factor of the remaining face-center phase is at least \(\cos(1)\). Thus the earlier Fourier proof applies to the *native corner weights* with constants independent of L,k. The same norm and probability lower as (4) follows, with absolute constants for a common small z.

## 5. The full signed result and what is still unproved

At a fixed nonzero \(z\le z_F\), (2) and (4) give
\[
 \liminf_{a\downarrow0}\|E[S_f-ES_f\mid r]\|_2\ge c_F z^2,
 \qquad
 \liminf_{a\downarrow0}\mathcal P_z(|E[S_f-ES_f\mid r]|\ge c_F' z^2/2)>0.
                                                                    \tag{5}
\]
The probability follows by Chebyshev paying the electric cost at the fixed threshold and the magnetic probability lower; it is not derived from an unqualified second moment alone. For Fourier modes the norm lower holds whenever \(\lambda(k)\sqrt N\le c z^2\); the probability version holds for a smaller constant by the same argument. In \(N=L^3\), this includes nonzero lattice labels \(|m|\le c z L^{1/4}\) with \(k=2\pi m/L\) at sufficiently large L. The nonzero-k source is orthogonal to every function of total energy by translation symmetry; global energy subtraction does not remove its signal. These are ordered-hot statements even if the spatial profile size is fixed in physical coordinates. For example the prior [moving-frequency bound](2026-12-14-wilson-quadratic-current-interference.md) is a separate positive-shell theorem with a different electric regime and cannot be combined by silently taking its parameters here.

Projection is contractive, so (5) also bounds the equal-time variance of the **complete** source from below. The fixed-graph [hot dynamical limit](2026-12-14-wilson-hot-gauss-dynamics.md) identifies the entire limiting mass of the rescaled quantum spectral measure (at \(t=0\)); for this statement one first takes the hot limit on each actual finite graph with its declared packet. This route does not control the split between zero and positive weight as a tends to zero. The radial statistic is not conserved, a classical finite-time limit does not resolve collapsing atoms, and a lower on unsliced mass supplies no bound on the inverse-5/2 moment. No interchange with the physical coupling/refinement path, calibrated trace, Ward contact subtraction, or common threshold has been proved.

**Controls.** The divergence identity is a Gaussian Gauss-constraint identity, not mass generation. The constant zero direction of a flat Abelian connection must be removed before inversion, and for translation-invariant Abelian covariance the centered kinetic conditional mean can vanish altogether. Equal-time variance can remain in a gapped extensive system, massless Maxwell, or a log-soft positive spectrum. Nothing rules out hidden states, slow neutral transmission, coherent curvature, perimeter attenuation or relative normalization amplification after additional physical operations. The weak fixed-z result excludes a proposed static cancellation, not all dynamical electric/magnetic interference.

[Independent fixture](verify-wilson-hot-native-kinetic-divergence-2026-12-14.mjs): literal real SU(2) adjoint incidence and numerical inverse on two periodic graphs, 14 weighted projector-versus-Laplacian identities, 364 gauge invariance controls, six fixed-size sampling scales, and 18 face-average phase identities. The multi-cube moment bound, volume limit and source response follow analytically; the fixture is not a sampled Wilson dynamics or an external referee.

**Next:** do not ask static electric cancellation to erase these modes. To move D1, determine what fraction of the retained signal has positive slow **physical** transfer frequencies or establish suppression of the residual complete source after the actually justified dynamical/contact projection. Prove that projection in the original period and physical normalization; equal-time projection onto radii cannot stand in for it.

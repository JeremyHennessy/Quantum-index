# The full retained Wilson pressure drift is bounded uniformly in spatial volume

December 15, 2026 UTC · Track A C/D1 · exact base b1fff8e8f12e5c3af059fbecd9ecae70128ed7e3. Original compact SU(2) Wilson Gibbs law at its original period in the ordered time and hot-electric limits of the pressure-window theorem, fixed mesh and then arbitrary spatial volume on its filled cubic tori. Let \(N=L^3\), \(4\mid L,\ L\ge8\). Take \(0<|z|\le z_*\) small as in the analytic-pressure input.

**Result.** For the actual retained pressure \(B_z=Q_zP\), its entire retained magnetic drift \(J=Q_zL_zB_z=\{\mathcal W_z,B_z-2\mathcal W_z/z\}\) satisfies
\[
 \|J\|_{L^2(\pi_z)}\le C |z|^5\sqrt N,\qquad
 N^{-1/2}\|L_zB_z\|_2\le C (|z|^2+|z|^5).
\]
No coupling-dependent volume condition remains in this derivative estimate. This extends the [linear-chaos result](2026-12-15-wilson-hot-odd-linear-chaos.md) to every odd chaos of the actual bracket, and retains the previously bounded angular innovation of the [pressure-window theorem](2026-12-15-wilson-hot-retained-pressure-window.md). The mechanism is a genuinely summable, annealed spatial tail for the higher-chaos part of this **equal-time force**. It is not a spatial decay theorem for time-evolved stress or an absolute control of the full original signed observable.

## 1. Separated, nonindependent true momenta

Use the four-loop span of the [linear-chaos proof](2026-12-15-wilson-hot-odd-linear-chaos.md) at each selected edge. For two edges \(k,m\) farther apart than a fixed lattice distance their return-loop supports, and the endpoints of their eight opposite witness edges, are disjoint. The two horizontal spans are orthogonal, and the Gaussian covariance of the true pair \((p_k,p_m)\mid U\) is the sum of the block-diagonal contributions of these spans plus a positive semidefinite remainder. Write \(C_k^\circ,C_m^\circ\) for the contributions of the two spans at their own edges. In the notation of that proof, \(\det C_l^\circ\ge cD_l^2\) for \(l=k,m\).

Now interpolate the joint conditional Gaussian of two disjoint momentum supports from their independent copies to their true law by multiplying the cross block by \(t\in[0,1]\). Each such covariance is a convex combination of two positive semidefinite matrices. On the selected pair the same private block covariance may be subtracted at both endpoints of this interpolation, so it can also be subtracted throughout. Conditioning on the residual vector gives independent shifted Gaussians of covariances \(C_k^\circ,C_m^\circ\). For \(0<r,s<3\), Gaussian diagonalization and the arithmetic-geometric mean inequality give, uniformly in both offsets,
\[
 \mathbb E_t[|p_k|^{-s}|p_m|^{-r}\mid U]
 \le C_{s,r}\,D_k^{-s/3}D_m^{-r/3}.
\]
Indeed after scaling the eigen-directions, the one-dimensional shifted standard Gaussian inverse moments of powers \(s/3,r/3<1\) are uniformly bounded: use the bounded density on the unit interval around the singularity and a bound by one outside it. The determinant factor then follows. This pair argument does not require everywhere invertible covariance on either whole support.

The true joint radial-conditioned comparison to eight independent Haar witnesses applies: condition on the auxiliary radial variables and all other links, using the same finite face tilt bound (at most 32 affected faces) and at most sixteen fixed endpoint factors. Hölder pays all radial factors by uniform fixed-order moments. In the dominating reference the holonomy axes factor across the two groups of four, and the maximum determinant from each group has inverse moments of power strictly below two. Hence, for the specific exponents needed below,
\[
 \sup_{d(k,m)>d_0}
 \big\|D_k^{-s/3}D_m^{-2/3}\big\|_{L^q(\nu_z)}
 \le C,\qquad s=5/2,\quad q=9/4 .
\]
Both \(qs/3=15/8\) and \(2q/3=3/2\) are below two. The domination integrates the full true position law; no independent true compact positions or typical-field assumption is imposed.

## 2. A superlinear bound in the true cross covariance

Write \(F=J_{e,R}\), \(G=J_{f,S}\) for roots in the established pressure expansion, with supports \(U_F,U_G\) here denoting link *sets*, of sizes bounded by polynomials in \(1+R,1+S\). Let \(\rho=\|C_U|_{U_F,U_G}\|_{\rm HS}\). Let \(a_R=C|z|^5e^{-cR}\) as before; below polynomial factors in support sizes can multiply \(a_Ra_S\). At fixed \(U\), subtract from each root its first conditional chaos. Their conditional covariance is the bilinear form
\[
 K_U(F,G)=\mathbb E_1[FG\mid U]-\mathbb E_0[FG\mid U]
                  -m_F^{\mathsf T}C_U|_{U_F,U_G}m_G,\qquad
 m_F=\mathbb E[\nabla_pF\mid U].
\]
Oddness gives zero for the constant projection, the gradient formula follows from the previous proof, and orthogonality eliminates linear–higher cross terms. Translation-averaged spatial estimates below use the absolute value of this conditional covariance, not cancellation between positions.

Let \(F_\epsilon\) be the smooth even-length cutoff of the root eliminating every supported radius below \(\epsilon\) and equal to the root when all radii exceed \(2\epsilon\); similarly \(G_\epsilon\). The cutoff factor is even, not the odd root. The rooted estimates give each first derivative magnitude at most \(C a_R\sum_{l\in U_F}|p_l|^{-2}\) for both \(F\) and \(F_\epsilon\). A first derivative of \(F-F_\epsilon\) has this same bound times the union indicator of a supported radius at most \(2\epsilon\). This includes a differentiated cutoff, since \(\epsilon^{-1}\le2/|p_l|\) on its transition. Also every Hessian entry of \(F_\epsilon\) is bounded by \(C a_R\epsilon^{-3}\) for \(0<\epsilon\le1\). For the original bracket this follows from one additional normalized-axis/group derivative of the already used rooted-pressure expansion: use three local complex derivative parameters, with fixed radii, in the same small-polymer disk. These parameters touch at most three link stars and do not change polymer adjacency; repeated derivatives at one edge use compositions in its bounded chart. Each cotangent differentiation of a nonzero unit axis introduces one inverse radius. The explicit Lie-Poisson radius cancels one of its two inverse factors before differentiation. Thus the bracket has one inverse factor and its second derivative at most three inverse factors, with the stated rooted exponential bound. Differentiating the cutoffs adds only the same powers.

For sufficiently separated **supports**, apply [Gaussian covariance differentiation](https://arxiv.org/abs/1710.03576) along \(t\). The first derivative at \(t=0\) is exactly the subtracted first-chaos coefficient in \(K_U\). For the smooth pair, Taylor's formula at zero and two Hessian bounds give
\[
 |K_U(F_\epsilon,G_\epsilon)|\le C_{\rm poly} a_Ra_S\rho^2\epsilon^{-6}.
\]
For a difference pair \(K_U(F-F_\epsilon,G)\) or \(K_U(F_\epsilon,G-G_\epsilon)\), the first derivative formula and the bound on the derivative difference give
\[
 |K_U(\text{difference pair})|
 \le C_{\rm poly}a_Ra_S\,\rho\,\epsilon^{1/2}W(U),
 \qquad\|W\|_{9/4}\le C_{\rm poly}.
\]
For the last step, bound each small length indicator by \((2\epsilon)^{1/2}|p_n|^{-1/2}\). Within its own block, the factor \(|p_k|^{-2}|p_n|^{-1/2}\) is bounded by a weighted arithmetic mean of \(|p_k|^{-5/2}\) and \(|p_n|^{-5/2}\). Across the two blocks use the joint moment from section 1; the weight \(W\) is a finite sum of its position factors, not a pointwise bound on the compact law. Both the integrated derivative and its \(t=0\) value satisfy this bound. To justify differentiation for the singular marks, apply an additional cutoff tending to zero to each root, then pass in conditional \(L^2\) at the endpoints. The first-derivative integral admits the stated integrable uniform majorant from the private spans; the term involving the added cutoff vanishes under the same inverse moment estimates with its shrinking event. If the Gaussian list is singular, add diagonal regularization in the smooth identity and remove it; the private covariance lower remains valid with the added independent noise. Thus no nondegeneracy of a complete Gauss block enters.

When \(0<\rho<1\), choose \(\epsilon=\rho^{2/13}\) **inside the pair estimate at each fixed \(U\)**, after differentiating with a constant cutoff; it is not a change of any root or of the dynamics. Both terms cost \(\rho^{14/13}\). When \(\rho=0\), the pair is conditionally independent; when \(\rho\ge1\), conditional Cauchy and the same determinant weights give the estimate with \(1+W\) enlarged by polynomially many weights \((D_kD_m)^{-1/3}\) (each root square norm uses \(s=2\)). Therefore with \(p=14/13\),
\[
 E_{\nu_z}|K_U(F,G)|\le C_{\rm poly}a_Ra_S
                  \left(E_{\nu_z}\rho^2\right)^{p/2}.
\]
This last Hölder step uses \(q'=9/5\) and \(pq'=126/65<2\); replacing the two private witnesses by a global Cauchy estimate on the two inverse weights would not provide the necessary exponents.

## 3. Sum only after removing the linear chaos

For fixed radii and an origin root, take dyadic shells of root separation \(D\) larger than a constant times \(1+R+S\). The actual [Gauss covariance tail](2026-12-14-wilson-hot-gauss-momentum-tail.md) implies \(\sum_{f\text{ in shell}}E\rho^2\le C_{\rm poly}D^{-3}\): expand the block Hilbert–Schmidt square, use the supported link multiplicity on the second root, and apply the tail from each link of the first root. Periodic distances of order the side length use the same bound with \(D\) replaced by \(\min(D,cL)\), comparable within constants. At most \(CD^3\) roots lie in such a shell. Concavity or discrete Hölder therefore bounds its sum of \((E\rho^2)^{p/2}\) by
\[
 C_{\rm poly}D^{3(1-p/2)}D^{-3p/2}
 = C_{\rm poly}D^{-3/13}.
\]
The dyadic tail is summable. For nearby or overlapping supports, use ordinary annealed Cauchy of the root \(L^2\) norms (the true inverse-second moment), and the polynomial count \(C(1+R+S)^3\). The \(N\) roots and the two exponential radius sums give an \(O(N |z|^{10})\) squared norm of the sum of residuals. The whole first-chaos component is already \(O(\sqrt N |z|^5)\) by the earlier proof. Their conditional \(L^2\) orthogonality and the previously established angular innovation bound prove the claim. The Hessian bound alone did not imply this result: it is used with a **pair-dependent** cutoff, with the actual joint force-weighted cost of its discarded part.

## 4. Exact consequence and unclosed obligations

The true spectral multiplier on a band \(I\subset\{|u|\ge\eta>0\}\) gives
\[
 \|E_I(2z B_z/\sqrt N)\|_2\le C (|z|^3+|z|^6)/\eta .
\]
This is \(O(|z|^{5/2})\) for the direct retained pressure on the genuine \(\eta\asymp\sqrt{|z|}\) band, now **without a volume restriction**. It does not bound the complementary direct source, the different even retained paired-resolvent mean, the full signed stress trace, or unequal-time propagation. The \(\eta^{-1}\) factor prevents a fixed-\(z\) dyadic claim. Maxwell, logarithmically soft responses, hidden states and gapped systems with small thermal Bohr differences are not excluded by an equal-time covariance estimate. Physical rescaling and rare-event amplification cannot be waived. The inverse-5/2 moment and common mass gap remain open.

[Executable checks](verify-wilson-hot-retained-pressure-uniform-2026-12-15.mjs): exact cutoff/Hölder/dyadic exponents, singular shifted 1D moment controls, and Gaussian interpolation identities after linear subtraction. These support the proof's estimate bookkeeping, not external peer review or numerical evidence of mass generation.

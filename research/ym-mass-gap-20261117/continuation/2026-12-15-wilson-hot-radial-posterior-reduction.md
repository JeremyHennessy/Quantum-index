# The hot Wilson rest response reduces to a posterior radial mean at arbitrary volume

December 15, 2026 UTC · Track A C/D1 · base 8ac539724eb015484163827c34c77e92098df711. Same original-period, time-then-hot ordered compact SU(2) law on filled cubic tori \(4\mid L,\ L\ge8\), spatial volume \(N=L^3\). This is a fixed-mesh weak-magnetic statement. All conditional operations below use an exact static augmentation of that law.

**Result.** Let \(M=DQ_z(A_T-zVY_T)\) be the exact configuration-only remainder of the [symmetric rest reduction](2026-12-15-wilson-hot-rest-configuration-remainder.md), and let \(r\) be the original auxiliary radii in the joint periodic Gauss limit. Define the genuine configuration observable
\[
 R_{z,T}(U)=\mathbb E[\mathbb E[M(U)\mid r]\mid U].
\]
Uniformly in spatial volume,
\[
 \|M-R_{z,T}\|_2/\sqrt N\le C z T^4\quad(T\ge1).
\]
For any strict original interacting hot band \(I\subset\{0<|u|\le c\sqrt z\}\), the same full signed rest mark therefore obeys
\[
 \|E_I(S_{\rm rest}-2z R_{z,T})/\sqrt N\|_2\le C_c z^{10/9},
 \qquad T=z^{-2/9}.
\]
The full remaining projection of \(R_{z,T}\) is unpaid. This is a stronger reduction of the live variable carrying the unresolved response, not an improvement in the previously bounded error exponent or an absolute bound on \(S_{\rm rest}\).

## 1. True auxiliary conditional mixing and local square sums

The [exact compact Gauss augmentation](2026-12-14-wilson-periodic-center-neutral.md), marginalizing over auxiliary \(v\), is the actual position law. Given \(v\), its links have product one-link base weights proportional to \(\exp(v_x\cdot\operatorname{Ad}_{U_e} v_y/2)\), tilted by \(e^{zP(U)}\). The one-link bases need not be uniformly comparable to Haar; they are conditioned on and kept unchanged. Each magnetic conditional oscillation is \(O(z)\) on the bounded incidence graph. Thus at small \(z\) the [Dobrushin comparison theorem](https://arxiv.org/abs/1308.4117) gives influence tails \(Ce^{-cd}\) uniformly in \(v\), including with any subset of sites clamped.

Here is the square-sum version needed for possibly unbounded local **errors**. For disjoint link blocks \(A,B\), impose two configurations on \(B\) and expose \(A\) one link at a time, clamping the previously exposed links identically in both laws. At the next link its conditional density relative to its own base is a mixture of single-link Gibbs densities: each is bounded above and below by \(e^{\pm C z}\), depends on a fixed star, and has bounded oscillations as a function of that star at fixed density argument. Comparison on the star bounds the difference between the two mixture densities pointwise by \(Ce^{-c\,d(A,B)}\), uniformly in the exposed coordinates and in \(v\). The lower bound converts this to a ratio on each exposed link. The chain rule gives a joint density ratio between the two \(A\) laws bounded by \(\exp(C|A|e^{-c\,d(A,B)})\) and its reciprocal. Integrating one boundary law yields the same ratio to the unconditional-on-\(B\) marginal (still at fixed \(v\)). Consequently if \(|A|e^{-c\,d(A,B)}\le1\), the conditional covariance of local \(f,g\) is bounded by \(C|A|e^{-c\,d(A,B)}\|f\|_{2\mid v}\|g\|_{2\mid v}\). Otherwise use ordinary conditional Cauchy. For functions supported in radius \(b\ge1\) about individual plaquettes, split at separation \(C(1+b)\), choosing the constant large enough to absorb the block count. The absolute covariance row sum with these deterministic envelopes costs \(Cb^3\). Annealing via Cauchy in \(v\) proves
\[
 \left\|(1-\mathbb E[\cdot\mid v])\sum_i f_i\right\|_2
 \le C b^{3/2}\sqrt N\,\sup_i\|f_i\|_2.                 \tag{1}
\]
No independence between auxiliary sites is used. This applies to functions of compact positions and their gauge-transport covariances, not to physical time evolution of the marginal.

## 2. A pointwise bound for covariance *increments*, not the full projection defect

Write \(A_U=D_U^*D_U\), \(B_U=D_UD_U^*\), \(\mathsf P_U=1_{\{0\}}(B_U)\), and \(J_m=k_m(B_U)^2\) with the Fejér polynomial in the [Gauss covariance tail note](2026-12-14-wilson-hot-gauss-momentum-tail.md). The true covariance is \(\mathsf P_U/2\), and \(J_m\ge\mathsf P_U\). For dyadic \(m\le L/2\) (and \(m\ge1\)) let \(K_m=|J_{2m}-J_m|\). The two bounds used are
\[
 \operatorname{Tr}K_m/N\le C m^{-3},\qquad
 \sup_{U,l}\operatorname{Tr}_{l}(K_m)\le C m^{-1}.       \tag{2}
\]
The first follows from the two existing Fejér trace error bounds, since everything here commutes with \(B_U\). For the second, on a positive eigenvalue \(\lambda\) the scalar increment is at most \(C\min(m^2\lambda,(m^2\lambda)^{-2})\): the low end follows from the cosine polynomial/Fejér expansion and the high end from the squared masks. For positive eigenpairs of \(A_U\), the corresponding \(B_U\) eigenvector is \(D_U\phi/\sqrt\lambda\). At link \(l=xy\), \(|D_U\phi(l)|^2\le2(|\phi(x)|^2+|\phi(y)|^2)\). The vertex diagonal spectral counting measure satisfies \(\mu_x([0,\lambda])\le C(\lambda^{3/2}+L^{-3})\) for \(0<\lambda\le1\): dominate the diagonal of \(e^{-tA_U}\) by three times the scalar return kernel using the orthogonal transports on each return path, not just its spatial trace. Thus the contribution below \(L^{-2}\) is at most \(C m^2 L^{-3}\le C/m\), as the increment vanishes linearly at zero. Dyadic shells from \(L^{-2}\) to \(m^{-2}\) are bounded by \(Cm^2\lambda^{3/2}\) and those above \(m^{-2}\) up to one by \(C m^{-4}\lambda^{-3/2}\); both sums cost \(C/m\). Above one the bound costs \(Cm^{-4}\).

At the final \(m\simeq L\), split the defect \(J_m-\mathsf P_U\) at \(\lambda=L^{-2}\). Its high part satisfies the same diagonal \(C/m\) and average \(Cm^{-3}\) estimates by the shell argument, now without needing to sum below \(L^{-2}\). Its low part (excluding zero) has rank and trace bounded by a constant, directly from the vertex return bound. It need not have a small pointwise diagonal. In particular one must not use the second part of (2) for the whole projection defect: a very soft vertex mode can put a sizable fraction of its normalized derivative at a sparse defect.

## 3. A fifth moment of the conditional inverse-radius cost

The [true four horizontal return loops](2026-12-15-wilson-hot-odd-linear-chaos.md) give a single-link covariance lower \(cAA^{\mathsf T}\). With eigenvalues ordered \(\lambda_1\ge\lambda_2\ge\lambda_3\), their geometry gives \(\lambda_1\ge c\), \(\lambda_2\ge c S_l^2\), \(\lambda_3\ge c D_l^2\); here \(S_l=\max_{j=2,3,4}|\sin\theta_{1j}|\), and \(D_l\) is the two-triple maximum determinant from that proof. For the middle eigenvalue use the two-axis principal quadratic form with second eigenvalue \(1-|\cos\theta_{1j}|\); the last bound uses the determinant and bounded upper eigenvalues of the loop contribution. Every Gaussian covariance interpolated between the true covariance and its polynomial upper bounds has this same lower. With independent standard Gaussian coordinates and weighted geometric mean exponents \(((1-\delta)/2,(1-\delta)/2,\delta)\), \(\delta=1/100\), its inverse-square expectation at link \(l\) is at most
\[
 W_l=C_\delta S_l^{-(1-\delta)}D_l^{-2\delta}.
\]
The one-dimensional inverse powers of the standard Gaussian are all strictly below one. In the independent product-Haar reference on the four witnesses, \(\Pr(S_l\le t)\le Ct^6\) (three separate axes must be within angle \(O(t)\) of the same unoriented line), and \(D_l\) has every inverse moment strictly below two. Hölder exponents \(11/10,11\) give the fifth moment since \(5(1-\delta)11/10<6\) and \(10\delta\cdot11<2\). Actual witness domination integrates the same eight endpoint radial weights using the joint radial moments, as in the original four-loop proof. Thus \(\sup_l\|W_l\|_{L^5(U)}\le C\). The stronger annealed exponent uses the large first eigenvalue and the rarity of **all four** nearly parallel axes; a determinant-only estimate would give at most the borderline power here.

## 4. Approximate the actual configuration mark and sum its conditional innovations

For each face, or each bounded-neighborhood force pair, write the angular mean of its signed \(A_T-zVY_T\) part as a local mark in a ball of radius \(a\) by dropping all angular interactions outside that ball (only in this approximation). Conditional angle comparison as in the symmetric rest note makes its **uniform** error \(CzT^2 e^{-ca}\): the missing interactions are remote from the bounded mark footprint, and both angle specifications have the same local product Haar reference. For the complete bounded sum of these angular means, use the following local estimates. The \(A_T\) part and its momentum derivatives have zero Haar mean and cost \(O(z)\) after the local tilt; occurrence of a derivative of the tilt itself carries an explicit \(z\). The force-pair part already carries its own \(z\). Taking two momentum derivatives of a finite-angle expectation uses the product rule for the numerator and denominator. A first derivative of the tilt touches at most the face star of the differentiated link, a second at most the two fixed stars; covariance and third cumulant terms are bounded by the product of the same pointwise derivative envelopes. The direct Hessian of the untwisted mark costs at most \(CzT^4\) after the above tilt/force factors (the third real free-flow momentum derivative of \(Y_T\) integrates \(O(t^3)\)). Each angle-axis derivative contributes an inverse length, so each Hessian entry after tilt is bounded by
\[
 C z T^4(1+I_l^{-2}+I_k^{-2})
\]
for its two differentiated links \(l,k\); a mixed product \(I_l^{-1}I_k^{-1}\) obeys this same bound. The constants are uniform in angular ball size. Unweighted pointwise mark bounds are \(CzT^2\), by the same bounded local tilt in the \(A\) term. Oddness of individual positions is not used.

Choose a radius \(a_m=a_0+C_0\log(2m)\) large enough to make the angular-only error \(O(zT^2 m^{-4})\); on a finite torus use the exact angular mean once the ball covers it. At spatial scale \(m\) evaluate each such truncated moment with the polynomial Gaussian covariance \(J_m/2\) on its local momentum footprint. These are approximants of \(M(U)\), not altered configuration laws. Their position supports have radius \(O(m+a_m)\). For an increment from \(m\) to \(2m\), separate the angular truncation error bounded uniformly as above. For the covariance change, Gaussian differentiation on the convex covariance segment bounds the conditional mean change at \(U\) by
\[
 C zT^4 \operatorname{poly}(1+a_m)\sum_{l\text{ in footprint}}
       \operatorname{Tr}_{l}(K_m)\sum_{k\text{ in footprint}}(1+W_k).
\]
Indeed absolute covariance entries are bounded by the geometric mean of the two corresponding diagonals of the operator absolute difference, hence by their arithmetic mean. Differentiation is first performed with smooth length cutoffs and positive regularization; the covariance lower is preserved. Derivatives of a cutoff cost no more than the same inverse-square envelopes on the shrinking annuli. Conditional dominated convergence, using that radius moment and nondegenerate single-link marginals, proves the displayed comparison also for the uncut mark.

For each \(X_l=\operatorname{Tr}_{l}K_m\), translation invariance and (2) give \(E X_l\le Cm^{-3}\), and \(X_l\le C/m\) pointwise. Therefore \(\|X_l\|_{10/3}\le Cm^{-8/5}\). By Hölder against \(1+W_k\) in \(L^5\), each increment has annealed \(L^2\) size at most \(C zT^4\operatorname{polylog}(2m)m^{-8/5}\). Applying (1) gives normalized conditional fluctuation \(C zT^4\operatorname{polylog}(2m)m^{-1/10}\), summable in dyadic \(m\). The first approximant is paid by (1) at bounded support. At the last scale \(m\simeq L\) the high part of the covariance defect costs the same, using (2)'s high-part analogue and ordinary triangle over the full spatial sum, with \(\sqrt N\) now comparable to \(m^{3/2}\). The remaining very low part does not have a local small diagonal: bound its total contribution in the spatial mark by \(C zT^4\operatorname{polylog}(2L)(1+\max_l W_l)\operatorname{Tr}(1_{(0,L^{-2})}(B_U))\). Each link occurs in at most a polynomial in \(a_m\) of the mark footprints. The rank is bounded and \(\|\max_l W_l\|_2\le C N^{1/5}\), giving a normalized vanishing cost up to logarithms. The last angular truncation cost also vanishes. These estimates control \(N^{-1/2}\|(1-\mathbb E[\cdot\mid v])M(U)\|_2\) by \(CzT^4\).

Conditional expectation of \(M(U)\) given \(v\) depends only on the radii: pointwise vertex changes of auxiliary orientation are transported by gauge transformations of \(U\), under which the mark is invariant. Conditional expectation back to \(U\) is an \(L^2\) contraction, so the first displayed theorem follows. Use it inside the original spectral projection; in the symmetric rest proof the six errors plus \(zT^4\) at \(T=z^{-2/9}\) are all \(O(z^{1/9})\) before multiplying by \(2z\). No auxiliary \(v\)-dynamics or comparison of auxiliary and physical energies is invoked.

**Scope.** The two-stage mean is not put to zero. The actual [fixed-torus radial transmission](2026-12-14-wilson-periodic-center-neutral.md) already rules out this inference for the ordinary magnetic signal. The present comparison is for the original flat signed source in the ordered hot relation, not fixed physical coupling, unequal-time decay of its radial projection, or the weighted physical moment. Maxwell, log-soft spectral measures, hidden neutral states and extensive gapped hot populations remain valid controls. The remaining task is a source-specific connected radial bound or signed cancellation, not another conditional link mixing estimate.

[Executable checks](verify-wilson-hot-radial-posterior-reduction-2026-12-15.mjs): independent Fejér increment and finite-dimensional soft-mode localization controls, conditional moment and spatial exponents. They do not replace the proof or external review.

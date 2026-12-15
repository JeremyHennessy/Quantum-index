# A local signed Wilson source comparison at the same original period

December 15, 2026 UTC · Track A D1 · base c44f183810c6c6baf4da99f344c9ba5658f54327 · research only.

**Result.** At fixed spatial regulator, the actual native Wilson electric-plus-magnetic **or** electric-minus-magnetic one-step source, with spatially varying coefficients, differs from the corresponding Hamiltonian cell by \(O(a)\) per weighted link in the strict-positive forward thermal amplitude. Here both use the actual **finite-step** Wilson spectrum, and the Hamiltonian cell carries an explicit, bounded-below native anchor factor. The estimate is uniform in spatial volume for a fixed finite stencil and in momentum average for normalized Fourier packets. It pays no shorter-period partition ratio and keeps all common energies. It is a comparison of sources, not an upper bound on the surviving Hamiltonian stress weight.

## 1. Exact full interacting starting point

Take the [finite-step transfer and original electric guard](2026-12-12-wilson-electric-guard-light-front.md) on a nonaliasing periodic cubic spatial lattice with fixed spatial spacing and fixed \(\kappa,\gamma,B>0\). Use \(a=B/N\), even N, and \(b=\kappa/a\ge1\). On the full physical Gauss space write \(T=A K A\), \(A=e^{-aV/2}\), \(V=\gamma\sum_p(1-w_p)\), with normalized elementary Wilson trace \(w_p\). The additive vacuum-independent spatial scalar in this convention is harmless. \(K\) is the exact product of positive single-link convolutions restricted to the physical space; its single-link eigenvalues are \(r_m=I_m(b)/I_1(b)\), \(m=j+1\), with \(j\) the highest weight. This is the genuine [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349). Put \(D_e=-\Delta_{\mathrm{LB},e}/(2\kappa)\), with eigenvalues \((m^2-1)/(2\kappa)\). For real edge coefficients \(f_e\) and face coefficients \(f_p\), let \(D_f=\sum_e f_e D_e\), \(V_f=\gamma\sum_p f_p(1-w_p)\), and \(H_f^\pm=D_f\pm V_f\). In the symmetric cell convention these coefficients are respectively endpoint and corner averages of a site packet. A complex packet is defined by linear extension.

Let \(K_{b,f}'\) denote the sum of independent **link** temporal logarithmic-coupling derivatives of the product K, weighted by \(f_e\) (differentiate each \(b_e\) before setting it equal to b). The precise self-adjoint source for real f is
\[
 P_f^\pm= A K_{b,f}' A/a \ \pm\tfrac12\{V_f,T\}.
\]
The spatial term differentiates both actual half slices. A change of any scalar normalization adds a multiple of \(T\), immaterial for what follows. Let \(Z=\operatorname{Tr}T^N\), \(\rho=T^N/Z\), \(\tau_i=e^{-aE_i}\). For matrix entries \(j,i\) with \(\omega=E_j-E_i>0\), the genuine one-sided amplitude is \(\tau_i^{N/2-1}(P_f^\pm)_{ji}/\sqrt Z\).

## 2. A logarithmic temporal bound that keeps the whole kinetic heat factor

The key stronger scalar estimate is
\[
 \boxed{\quad \left|b\partial_b\log r_m-\frac{m^2-1}{2b}\right|
       \le C\,\frac{(m^2-1)^2}{b^2},\quad m\ge1,\ b\ge1 .\quad} \tag{1}
\]
The previous [quadratic estimate for the difference from \(1-r_m\)](2026-12-15-wilson-rotor-balanced-native-rate.md#2-a-uniform-quadratic-temporal-defect-and-a-relative-one-shift-bound) did not retain a factor of \(r_m\). That distinction matters for the two entire thermal endpoints.

For \(m=1\) both terms are zero. For \(2\le m\le c\sqrt b\), the real Haar integral \(r_m=E_b[\sin(m\theta)/(m\sin\theta)]\) gives \(1-r_m\le C(m^2-1)/b\) and
\[
 b\partial_b r_m=(m^2-1)/(2b)+O(m^4/b^2).
\]
Indeed the cosine weight expansion is \(1-\sin(m\theta)/(m\sin\theta)=(m^2-1)\theta^2/6+O(m^4\theta^4)\), with the differentiated Haar expectation \(b\operatorname{Cov}_b(\theta^2,1-\cos\theta)=3/b+O(b^{-2})\). The latter and the \(O(b^{-2})\) error from \(b\operatorname{Cov}_b(O(\theta^4),1-\cos\theta)\) follow from the same Gamma comparison as in the rotor proof. Choose c absolute so \(r_m\ge1/2\), then dividing introduces only the allowed quadratic error.

For larger m use the genuine [positive integral for \(I_m\)](https://dlmf.nist.gov/10.32.E2), where the normalized variable \(y=1-t\in[0,2]\) has density proportional to \(y^{m-1/2}(2-y)^{m-1/2}e^{-by}\). This is Gamma(shape \(m+1/2\), rate b) multiplied by a nonincreasing factor (extended by zero). Thus its first two moments are at most \(C(m+1)/b\) and \(C(m+1)^2/b^2\). This stochastic upper bound follows by pairing any increasing test with the decreasing likelihood factor, whose covariance with the test is nonpositive. Integrating the derivative of \(e^{bt}(1-t^2)^{m+1/2}\) gives \(bE_m(1-t^2)=(2m+1)E_m t\); no boundary term survives. Differentiate the same defining integral to obtain
\[
 b\partial_b\log I_m = b-\tfrac12+\tfrac{2m+1}{2} E_m y-\tfrac b2 E_m y^2 .
\]
The first two terms cancel exactly between m and 1. Thus \(|b\partial_b\log r_m|\le C(m+1)^2/b\). If \(m>c\sqrt b\), that and the explicit quadratic term are each bounded by the right side of (1). There is no unproved inverse estimate on a high representation.

Define \(\Delta_e\) to be the scalar temporal defect operator. Its eigenvalue is \(a^{-1}b\partial_b\log r_m-(m^2-1)/(2\kappa)\). Equation (1) says \(|\Delta_e|\le C_\kappa a(1-\Delta_{\mathrm{LB},e})^2\) as diagonal operators. Exact product differentiation gives \(K_{b,f}'/a =K(D_f+\sum_e f_e\Delta_e)\). The logarithm is only used through this scalar identity and polynomial domain bound; no inverse heat is applied to vectors.

## 3. The full magnetic action cancels out of each local conjugation

Let \(A_e=\exp[-a\sum_{p\ni e}\gamma(1-w_p)/2]\). Every other magnetic face factor is independent of link e and commutes with \(D_e\) and \(\Delta_e\). On the compact smooth core,
\[
 R_e=A^{-1}(D_e+\Delta_e)A-D_e
     =A_e^{-1}(D_e+\Delta_e)A_e-D_e .
\]
Despite the global product \(A\), this is a bounded-stencil correction in the graph norm of a **single** link. In fact both \(R_e\) and its adjoint satisfy the bound
\[
 \|R_e\psi\|+\|R_e^*\psi\|\le C_{\kappa,\gamma}\,a\|(1-\Delta_{\mathrm{LB},e})^2\psi\|.
\]
All ordinary-link derivatives of \(A_e^{\pm1}\) up to order four are bounded (positive orders by \(Ca\)) because the number of incident Wilson faces is fixed. The \(D_e\) difference is a first-order product-rule term plus a scalar, both \(O(a)\); the \(\Delta_e\) term uses (1), the local multiplication bound on the fourth-order Sobolev domain, and the single-link elliptic norm equivalence on the fixed round sphere. For its adjoint exchange \(A_e\) and \(A_e^{-1}\). This calculation holds uniformly with all other links fixed as parameters; integrating their Haar laws makes the displayed graph bound valid on the full Hilbert space. All the original operators preserve the physical space. Their domains on energy eigenvectors are justified at each fixed compact regulator by the smooth compact heat kernels (nonzero transfer eigenvalues), or by the corresponding link cutoffs and the following moments.

For the original finite-step \(\rho\), the [finite-step gauge-averaged electric guard](2026-12-12-wilson-electric-guard-light-front.md#2-pay-the-gibbs-local-moment-without-changing-the-period), with any fixed nonzero imaginary rotation and the genuine half-period, gives a uniform single-link moment of every fixed power. Apply it at \(B_0=B\) so the construction uses the exact \(N/2\) steps. In particular \(\|(1-\Delta_{\mathrm{LB},e})^2\rho^{1/2}\|_2\) is bounded independently of spatial volume and a; no shift of period is used in this proof. We get
\[
 \|R_e\rho^{1/2}\|_2+\|R_e^*\rho^{1/2}\|_2\le C_{B,\kappa,\gamma}a .
\]

## 4. Keep the positive orientation before dividing the anchor

By self-adjointness for a real mark and then linear extension, the exact error relative to the retained site comparison is
\[
 P_f^\pm-\tfrac12\{H_f^\pm,T\}=
 \tfrac12\sum_e f_e(T R_e+R_e^* T).
\]
The \(+\) or \(-\) magnetic source cancels from the **comparison error** identically; it is still present in the actual signed comparison. For \(\omega>0\), the original amplitude of this error equals
\[
 \frac{\tau_i^{N/2}}{2\sqrt Z}
 \sum_e f_e\big[e^{-a\omega}(R_e)_{ji}+(R_e^*)_{ji}\big].
\]
This is the point of keeping \(K\) intact. On the first term the exact ratio is at most one, and on the second the missing time step is paid by the full initial heat. The comparison anticommutator gives \(\tau_i^{N/2}(1+e^{-a\omega})(H_f^\pm)_{ji}/(2\sqrt Z)\). Dividing by that bracketed factor **including the one-half** costs at most two, with no lower bound on either thermal eigenvalue. Therefore the oriented, de-anchored complete mark differs from the corresponding site cell in original-period positive-frequency \(L^2\) by at most \(C a\sum_e|f_e|\), also on any subwindow. This statement is forward positive-frequency; reversing endpoints gives the reverse-frequency analogue, not a free orientation swap at fixed positive \(\omega\).

For \(f_k(x)=|\Lambda|^{-1/2}e^{ikx}\) and endpoint-averaged \(f_{e,k}\), sum squared errors over k and divide by \(|\Lambda|\). Drop the individual positive spectral projections **only in the nonnegative error budget**, retain the norms for each endpoint ordering, and use Plancherel on each of the three link orientations; the edge average has a multiplier bounded by one. Thus the momentum-averaged squared error is \(\le C a^2\), with no volume guard. No such improvement is asserted separately for all momenta; the edge \(\ell^1\) bound still applies to one general packet.

## 5. Limits and what is still missing

This comparison uses the spectrum of the **same finite-step \(T\)** for both sides. The [actual opposite-edge current](2026-12-12-wilson-opposite-edge-thermal-current.md) concerns the ordered time-refined Hamiltonian's spectrum; it is not being identified with that of \(T\) at nonzero a. At the ordered limit fixed spatial regulator this result removes a time-mesh source error with both action terms intact. It does not license using global energy conservation to subtract a moving energy cell, nor does it say that the electric-minus-magnetic remainder is small. The surviving positive low-band weight, exterior means and refinement-uniform physical normalization require their own estimates. The electric guard constants depend on the fixed spatial parameters. Separately the Maxwell and logarithmically soft controls exhibit arbitrarily low spectral support; bounded absolute source error on the original law cannot furnish the inverse moment, remove rare relative amplification or restore a perimeter-attenuated source. No higher-dimensional threshold or novelty claim.

**Checks:** [Independent numeric fixture](verify-wilson-local-native-source-same-period-bound-2026-12-15.mjs) uses stable continued fractions rather than the tilted integral to verify 7,992 one-link log-derivative cases, including 7,847 above the square-root scale, and 48 ordered Gibbs matrix fixtures. The proof is analytic; the fixtures neither certify asymptotics nor simulate physical Wilson gaps.

**Next:** apply this comparison to the calibrated source components with their own coefficients, then bound the original moving magnetic/current low-band covariance beyond the already-paid cell-unit current envelope.

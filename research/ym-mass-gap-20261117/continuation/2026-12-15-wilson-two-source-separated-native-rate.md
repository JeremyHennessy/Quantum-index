# Second-order comparison of two actual separated Wilson action marks

December 15, 2026 UTC · Track A D1 · base 10dfefed15e8e2fafa91b4f6a53e76b1c954c8d9.

**Result.** For two local electric-plus-magnetic or electric-minus-magnetic Wilson marks, use the original fixed physical period and keep both insertions at separated native steps. Their **connected** two-source response admits a second-order comparison to the matching site Hamiltonian cells, with an explicit first-order electric coefficient \(1+1/b\) in the *comparison*, not a retuning of the actual source or action. The bound is volume independent for fixed stencils, at fixed spatial parameters and positive time clearance. It includes the stationary block and the genuinely connected expectation. It gives no small bound on the unchanged site stress correlation at large spatial separation and does not pay the inverse moment.

## 1. A refined one-link logarithmic coefficient

Keep the exact physical Gauss space, \(a=B/N\), \(b=\kappa/a\), \(A=e^{-aV/2}\), \(T=AKA\), \(r_m=I_m(b)/I_1(b)\), and \(D_e=-\Delta_e/(2\kappa)\) of the [original-period one-source comparison](2026-12-15-wilson-local-native-source-same-period-bound.md). In that notation \(-\Delta_e\) has eigenvalues \(\lambda=m^2-1\). We now need
\[
 \left|b\partial_b\log r_m-\frac{\lambda}{2b}(1+1/b)\right|
 \le C\lambda^3/b^3,\qquad m\ge1,\ b\ge1.                    \tag{1}
\]
The coefficient agrees with the fixed-order [Hankel expansion](https://dlmf.nist.gov/10.40.E1), but fixed-order asymptotics alone would not justify an uncut thermal trace. Here is a genuinely uniform argument.

For \(m=1\) both sides vanish. For \(m\ge c\sqrt b\), use the previously proved \(|b\partial_b\log r_m|\le C(m+1)^2/b\) from the tilted positive \(I_m\) integral. The explicit comparison is of that same order, bounded by \(C_c\lambda^3/b^3\) in this range. Otherwise \(2\le m<c\sqrt b\) and choose c so \(r_m\ge1/2\). For the normalized Haar tilt write \(h=1-\cos\theta\), \(y=bh\). The density is proportional to \(y^{1/2}e^{-y}(1-y/(2b))^{1/2}\) on \([0,2b]\). Relative to the Gamma(shape \(3/2\), rate one) moments, a Taylor expansion of the last factor gives, on each fixed-degree polynomial, its linear tilt \(1-y/(4b)\) with \(O(b^{-2})\) normalized error. On \(y\le b\) use the Taylor bound \(C y^2/b^2\); the Gamma tail on \(y>b\) is \(O(b^{-J})\) for each fixed J via higher moments. Thus \(\operatorname{Var}(y)=3/2-3/(4b)+O(b^{-2})\) (the first correction is minus the third centered Gamma moment divided by \(4b\)), and \(\operatorname{Cov}(y^2,y)=15/2+O(b^{-1})\). Since \(\theta^2=2h+h^2/3+O(h^3)\) and \(\theta^4=4h^2+O(h^3)\),
\[
 b\operatorname{Cov}_b(\theta^2,h)=3/b+1/b^2+O(b^{-3}),
 \qquad b\operatorname{Cov}_b(\theta^4,h)=30/b^2+O(b^{-3}).
\]

The finite normalized character is the average of cosines of the weights \(m-1,m-3,\ldots,1-m\). Their second and fourth averages are \(\lambda/3\) and \(\lambda(3m^2-7)/15\), respectively, by summing the two even powers. Its cosine remainder after order four is \(\le C m^6\theta^6\). Differentiating the normalized Haar expectation by covariance with \(-h\) and using its moments for the remainder gives
\[
 b\partial_b r_m=\lambda/(2b)+\lambda(3-m^2)/(4b^2)+O(m^6/b^3).
\]
Also \(r_m=1-\lambda/(2b)+O(m^4/b^2)\). Division in the declared \(r_m\ge1/2\) range gives (1), using \(m^2\asymp\lambda\) for \(m\ge2\). In particular the defect operator \(\Delta^\#_e=a^{-1}b\partial_b\log r_m-(1+1/b)D_e\) costs \(C_\kappa a^2(1-\Delta_e)^3\) in the single-link graph norm. Here the \(\Delta_e\) without a superscript is the group Laplacian. No inverse heat is inserted.

## 2. An exact first-order skew term, not a discarded error

Take the original one-step marked kernel
\[
 P_f^\pm= a^{-1} A K'_{b,f} A\ \pm \{V_f,T\}/2 ,
\]
where \(K'_{b,f}\) is the sum of literal temporal logarithmic derivatives with link weights \(f_e\), before setting those couplings equal to b; \(V_f=\gamma\sum_p f_p(1-w_p)\). All coherently signed couplings and their finite-step normalizations are unchanged. Use real stencils for clarity. Set \(D_e^\#=(1+1/b)D_e\) and \(H_{f,\#}^\pm=\sum_e f_eD_e^\#\pm V_f\). This comparator retains **both** signed components and the explicit finite-step kinetic coefficient.

The global magnetic multiplier cancels in the conjugation of each link defect except the actual incident face sum \(V_e=\gamma\sum_{p\ni e}(1-w_p)\). With \(A_e=e^{-aV_e/2}\), write
\[
 A_e^{-1}(D_e^\#+\Delta_e^\#)A_e=D_e^\#+L_e+Q_e,\quad
 L_e=-a[D_e^\#,V_e]/2 .
\]
\(L_e\) is skew, real on the smooth core. The exact conjugation of the second-order differential \(D_e^\#\) by this multiplication ends after the double commutator; that double commutator with \(V_e\) is a **bounded multiplication** by a local squared gradient. Its coefficient is \(O(a^2)\). For \(A_e^{-1}\Delta_e^\# A_e\) and its adjoint use (1) and local multiplication in the single-link Sobolev norm of order six. All derivatives of those bounded smooth incident-face factors up to order six are uniformly bounded in other links at the fixed spatial parameters. These give, in the genuine \(\rho=T^N/Z\),
\[
  \|L_e\rho^{1/2}\|_2\le Ca,\qquad
  \|Q_e\rho^{1/2}\|_2+\|Q_e^*\rho^{1/2}\|_2\le Ca^2 .
\]
The fixed single-link polynomial moments are provided by the [native original-period electric guard](2026-12-12-wilson-electric-guard-light-front.md#2-pay-the-gibbs-local-moment-without-changing-the-period), with its exact half-period and no volume-dependent partition ratio. Thus the comparison does not condition away exceptional fields or assert that an arbitrary Gibbs multiplier is bounded.

In the actual T eigenbasis, define the matrix \(\widehat P_{f,ji}=2(P_f)_{ji}/(\tau_i+\tau_j)\) (entrywise, not division by an inverse heat operator). Exact kinetic placement before symmetrizing is \(T A^{-1}(D_f^\#+\Delta_f^\#)A\). Taking its self-adjoint half sum gives
\[
 \widehat P_f^\pm-H_{f,\#}^\pm
 = \sum_e f_e\left[
 \frac{\tau_j-\tau_i}{\tau_j+\tau_i}(L_e)_{ji}
 +\frac{\tau_j(Q_e)_{ji}+\tau_i(Q_e^*)_{ji}}{\tau_j+\tau_i}\right]_{ji}. \tag{2}
\]
The first coefficient is \(-\tanh(a\omega/2)\) for \(\omega=E_j-E_i\). That exact factor is what makes the \(O(a)\) skew term a second-order error at separated times. At \(\omega=0\) the term vanishes, including any degenerate block; the stationary **signal** of the comparator is still present.

## 3. Two-source placement, genuinely connected and volume independent at fixed stencils

For \(0<t<B\), define the same-period two-sided thermal form
\[
 C_t(F,G)=Z^{-1}\sum_{ij}\tau_i^N e^{-t(E_j-E_i)}F_{ij}G_{ji} .
\]
On real self-adjoint operators its associated quadratic norm is positive, and Cauchy–Schwarz applies to cross terms. At \(\omega>0\) its weight is at most \(\rho_i\); at \(\omega<0\) write it as \(\rho_j e^{-(B-t)|\omega|}\). If \(t,B-t\ge\delta\), the square-root weight times \(|\tanh(a\omega/2)|\) is bounded by \(\rho_{\mathrm{lower\ energy}}^{1/2} C a/\delta\) using \(|\tanh x|\le |x|\) and \(\sup_{v\ge0}v e^{-\delta v/2}=2/(e\delta)\). Use \(L_e^*=-L_e\) for the reversed orientation. In (2) both Q weights are at most one; the two fixed same-period endpoint norms handle both directions. Thus
\[
  \|\widehat P_f^\pm-H_{f,\#}^\pm\|_{C_t}
   \le C a^2(1+\delta^{-1})\sum_e|f_e|.            \tag{3}
\]
The local Hamiltonian forms have bounded C-norm from the same fixed polynomial electric and bounded magnetic norms; all common energies remain in the sums. The connected means are matched to \(O(a^2)\sum_e|f_e|\), because \(\operatorname{Tr} T^{N-1}P_f/Z=\operatorname{Tr}\rho\widehat P_f\) and the L term is absent on the diagonal. This comparison does not falsely discard a stationary covariance.

Now place the two literal one-step insertions with \(\ell\) blank steps between them, over the original N steps. The exact gluing identity for their two-point expectation is
\[
 \frac{\operatorname{Tr}\big(T^{N-2-\ell}P_f T^\ell P_g\big)}Z
   =\tfrac14 C_{\ell a}(\widehat P_f,\widehat P_g)
     +\tfrac12 C_{(\ell+1)a}(\widehat P_f,\widehat P_g)
     +\tfrac14 C_{(\ell+2)a}(\widehat P_f,\widehat P_g).
\]
Indeed \((\tau_i+\tau_j)^2/4\) supplies the three powers. Write \(s=(\ell+1)a\) and assume \(s,B-s\ge2\delta\), \(a\le\delta\). Comparison with the corresponding site cells at each of these three arguments uses (3). Replacing this symmetric time mixture of site cells by \(C_s\) costs \(O(a^2/\delta^2)\|H_{f,\#}^\pm\|_{\rho,2}\|H_{g,\#}^\pm\|_{\rho,2}\) up to an absolute orientation factor: the difference weight is \(e^{-s\omega}(\cosh(a\omega)-1)/2\), and on either orientation \(|\cosh(a\omega)-1|\le (a|\omega|)^2 e^{a|\omega|}/2\). The remaining exponential dominates \(\omega^2\) on both legs. Subtracting the same-period means now gives \(O_{B,\kappa,\gamma,\delta,f,g}(a^2)\) error for the connected pair, uniformly in their spatial separation and total spatial volume for fixed stencils. This is an **absolute** comparison; no lower bound on the source signal or external means is used.

## 4. Scope and tests

The cancellation concerns the *error* between two representations of the source, not cancellation of the physical electric and magnetic contributions. The comparator still uses the exact finite-step spectrum. Uniformity in \(\delta\downarrow0\) or in spatial parameters approaching the isotropic continuum is not claimed. No bound on the retained two-marker covariance or its spatial sum is implied; even a gapless Maxwell comparison can possess a second-order discretization rate, and logarithmically soft weight, hidden neutral states, rare relative amplification and perimeter attenuation are not ruled out. In particular no finite inverse-\(5/2\) moment follows by integrating the absolute error with a singular weight.

**Verification:** [Executable fixture](verify-wilson-two-source-separated-native-rate-2026-12-15.mjs) independently checks 7,992 log-score coefficients by a continued fraction instead of the tilted integral, and 36 two-mark and mean placement cases, with 27 refinement ratios in finite thermal matrices. These are algebra and rate checks, not physical gauge simulations. The proof supplies uniformity conditional only on the cited fixed-parameter local guard. Next estimate the actual connected magnetic/current part in the fixed physical annulus, not another numerical correction of the native source.

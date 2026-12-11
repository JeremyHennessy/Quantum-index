# A finite-time split of the Wilson thermal covariance, and a genuine conserved winding contribution

December 11, 2026 UTC · Track A C/D1 · base 0a5ad3a96990065b1e4b20cf4725abc7545b3cf9.

**Result.** The residual Kubo–Mori covariance from the [mixed-log separation](2026-12-11-wilson-mixed-log-crossed-commutator.md#4-what-can-still-transmit-including-the-exact-thermal-term) has an exact finite-real-time localization: only the near-zero-frequency low-pass form needs an independent source estimate. Both scalar filters are nonnegative, the original heat period and source normalizations stay unchanged, and a separately proved crossed locality bound therefore gives spatial decay of the high part with an explicit leakage estimate. The retained zero band is not empty in the actual periodic Wilson law. Distant cut representatives of the same electric-center operator agree by Gauss invariance, and the genuine isotropic coupling score has nonzero overlap with it at sufficiently small positive coupling parameter \(\beta\), with a computed leading order. This is a finite-regulator diagnostic, not an assertion that the normalized scalar stress couples to it in the physical limit.

## 1. Keep all original thermal energies and retain the entire zero band

Take the original positive physical transfer \(T=e^{-a H}\) at fixed regulator (common positive scalar shifts are harmless), period \(B=Na>0\), and normalized \(\rho=T^N/\operatorname{Tr}T^N\). For bounded Hermitian \(F,G\) put \(D_F=\Phi_{\log T}(F)\), \(D_G=\Phi_{\log T}(G)\), with the exact Wilson-log multiplier \(\phi(x)=x/[2\sinh(x/2)]\). Define the real symmetric Kubo–Mori form
\[
 {\cal K}(F,G)=\operatorname{Re}\int_0^1
       \operatorname{Tr}(\rho^{1-v}D_F^c\rho^v D_G^c)\,dv ,
 \quad D_F^c=D_F-\operatorname{Tr}(\rho D_F)I .
\]
Write \(H u_i=E_i u_i\) and \(p_i=e^{-BE_i}/\operatorname{Tr}e^{-BH}\). The **whole equal-energy block**, not merely diagonals in a chosen basis, contributes
\(K_0(F,G)=\operatorname{Re}\sum_{E_i=E_j}p_i F_{ij}^c G_{ji}^c\).
For \(E_i<E_j,\ w=E_j-E_i>0\), the remaining form is
\[
    {\cal K}(F,G)-K_0(F,G)=\frac2B\sum_{E_i<E_j}
       (p_i-p_j)\frac{\phi(aw)^2}{w}\operatorname{Re}(F_{ij}G_{ji}).
 \tag{1}
\]
No common-energy cutoff is used. Absolute convergence for bounded marks follows from \((p_i-p_j)/(Bw)\le p_i\), Cauchy–Schwarz in the entry sums, and \(|\phi|\le1\). The Kubo reading is a standard thermal susceptibility (cf. [Adiabatic Evolution of Low-Temperature Many-Body Systems, Eq. (3.26) and Appendix B](https://link.springer.com/article/10.1007/s00220-023-04903-6)); the following compact-time split targets this particular dressed original-period form, not an equivalence between static and dynamic susceptibilities.

## 2. Positive compact-time split and exact leakage

Pick a real even probability density \(\nu\) supported in \([-R,R]\) whose characteristic function \(r(w)=\int\cos(wu)\nu(u)du\) is nonnegative. Then \(0\le r\le1\). Define \({\cal K}_{\rm low}\) by multiplying the distinct-energy weights in (1) by \(r(w)\), **keeping \(K_0\) in full**, and \({\cal K}_{\rm high}={\cal K}-{\cal K}_{\rm low}\). Both are positive semidefinite bilinear forms on the real space of Hermitian marks. With \(k_R(t)=2\nu([t,R])\) for \(0<t<R\),
\[
 \int_0^R k_R(t)\sin(tw)\,dt=(1-r(w))/w
\]
by a direct probability integral. In particular \(0\le k_R\le1\). Let \(\tau_t(A)=e^{itH}A e^{-itH}\) be the true real time and
\[
 C_{F,G}(t)=\frac i2\operatorname{Tr}\rho
       \bigl([\tau_t(F),G]+[\tau_t(G),F]\bigr).
\]
Then the exact expression at the **same original period** is
\[
 {\cal K}_{\rm high}(F,G)
 =\frac1B\int_0^R k_R(t)\, C_{D_F,D_G}(t)\,dt .
 \tag{2}
\]
For bounded \(F,G\), the finite time integration and thermal matrix-entry sums can be interchanged before applying (1). The centering drops from (2) since constants commute. No Markov approximation or new cutoff in physical energies is hidden in the kernel.

Use \(\nu\) as the convolution of \(m\ge1\) independent copies of the triangular probability \((1-|u|m/R)_+m/R\). (These auxiliary integration variables say nothing about independence of Wilson fields.) Then \(r(w)=\mathrm{sinc}^{2m}(Rw/(2m))\), where \(\mathrm{sinc}(0)=1\); this is a compact real-time average of width \(R\). For \(m=1\), \(k_R(t)=(1-t/R)^2\), with integral \(R/3\). In general its integral is \(\mathbb E|u|\le R/\sqrt{6m}\) by the triangular variance. In particular,
\[
 {\cal K}_{\rm low}(F,F)\le {\cal K}^{\le\Omega}(F,F)+
       \min(1,(2m/(R\Omega))^{2m})\,{\cal K}(F,F) ,
 \tag{3}
\]
where \({\cal K}^{\le\Omega}\) means the exact original positive energy-difference cutoff of (1) including \(K_0\). For \(\Omega R\ge8\), choose \(m=\lfloor\Omega R/4\rfloor\); the leakage factor in (3) is at most \(\exp[-(\log2)\Omega R/4]\). For arbitrary distinct complete signed marks this low form obeys
\[
 |{\cal K}_{\rm low}(F,G)|\le
       \sqrt{{\cal K}_{\rm low}(F,F)\,{\cal K}_{\rm low}(G,G)}
\]
by scalar Cauchy–Schwarz on the positive measure in (1) and the equal-energy part. The signs of \(F\) and \(G\) themselves have not been changed.

In a setting with a verified **source-specific** bound \({\cal K}^{\le\Omega}(F,F)\le C_F\Omega^\alpha\) for all small \(\Omega\), uniform total form size, and a fixed \(m\) with \(2m>\alpha\), the low contribution is \(O(R^{-\alpha})\): split at \(2m/R\) and sum on successive frequency doublings using the polynomial envelope for \(r\). Such an input in particular rules out \(K_0(F,F)\). Neither (2) nor (3) pays that input.

## 3. Quantitative spatial consequence where the actual dynamics is local

The log dressing \(\Phi_{\log T}\) is real-time convolution with \(\ell_a(u)=\frac{\pi}{2a}\operatorname{sech}^2(\pi u/a)\) under the original thermal \(H\). Translating both factors normally leaves the thermal expectation invariant, so \(C_{D_F,D_G}\) is the convolution of the original \(C_{F,G}\) with the distribution of \(u-v\) for two such integration variables. This is a useful physical guard: no absolute original source values or Gibbs ratios replace its commutator. The discarded time mass if either \(|u|>s\) or \(|v|>s\) is at most \(4e^{-2\pi s/a}\).

Suppose a crossed commutator has actual locality bound
\[
 \|[\tau_t(F),G]\|,\|[\tau_t(G),F]\|
 \le 2M\min\{1,K e^{-\mu d+\Gamma|t|}\},\qquad M=\|F\|\|G\|,
\]
with \(d>0\) the spatial support distance on the declared graph. Then from (2) and \(0\le k_R\le1\),
\[
 |{\cal K}_{\rm high}(F,G)|
 \le \frac{2MR}{B}
    \bigl(K e^{-\mu d+\Gamma(R+2s)} +4e^{-2\pi s/a}\bigr).
 \tag{4}
\]
For \(\Gamma>0\), choose \(R=\mu d/(4\Gamma),\ s=\mu d/(8\Gamma)\); the two exponents are at most \(-\mu d/2\) and \(-\pi\mu d/(4a\Gamma)\). The \(\Gamma=0\) case is taken directly from (4) rather than by an invalid division. At fixed verified local constants, frequencies beyond \(O((\log d)/d)\) can therefore be assigned exponentially small spatial high part and polynomially small leakage into the retained low part; with the actual cumulative low-frequency input following (3) the latter can be bounded by a power of \(d\) without a log penalty. This is a quantitative isolation of the obstruction, not a new decay result where no crossed estimate is available.

A true instance is the [finite spatial Wilson Hamiltonian comparison with its block-crossing interaction graph](2026-12-09-wilson-four-mode-real-time-locality.md#3-pay-only-magnetic-faces-crossing-a-declared-block-partition) (see [the Lieb–Robinson theorem with unbounded on-site terms](https://arxiv.org/pdf/1410.8174#page=10)). The original period and arbitrary common hot energies are preserved. The finite isotropic Wilson log \(H=-a^{-1}\log T\) does **not** inherit the required uniform constants just by naming it a Hamiltonian. Final physical refinement may also rescale graph distance and \(\Gamma\) adversely.

## 4. An actual conserved Wilson signal across separated cuts

Take the faithful compact pure SU(2) Wilson theory on a nonaliasing spatial periodic \(L_1\times L_2\times L_3\) lattice, with the full Gauss-invariant space including both electric-center sectors. On every positive direction-1 link crossing a transverse cut at \(x_1=c\), multiply by \(-I\). The corresponding unitary involution \(C_c\) commutes with the spatial Wilson multiplier (each plaquette sees zero or two flips), the central temporal convolution, and the Gauss projection. It commutes with the actual positive site transfer. For any different cut \(c'\), the product \(C_c C_{c'}\) is a gauge transformation by \(-I\) at every vertex of the intervening strip and identity elsewhere. Hence these two disjoint link-support representatives are **the same** \(C\) on the physical subspace. This is standard electric center-flux symmetry and Gauss law (see [de Forcrand–von Smekal, §II on electric-flux sectors](https://arxiv.org/abs/hep-lat/0107018)); it is not evidence of two independent local degrees.

The even sector contains the constant. A gauge-invariant fundamental spatial winding trace through direction 1 is odd and nonzero, so both sectors are nonempty. Since \(T\) is injective and its powers have finite trace, \(Z_\pm=\operatorname{Tr}_{C=\pm1}T^N>0\). The Kubo–Mori covariance of the two distinct support representatives is exactly
\[
  {\cal K}(C_c,C_{c'})=1-(\omega(C))^2
       =4Z_+Z_-/(Z_++Z_-)^2>0 .
\]
It is **all** in \(K_0\), with no crossed real-time commutator. These are gauge-invariant operators, not bare plaquette multiplications; they test what a thermal argument can miss, not the projected local stress itself.

There is also a genuine coupling-score overlap. Fix this regulator and \(N\). Normalize each temporal SU(2) Wilson convolution by its trivial coefficient, with multipliers \(r_n=I_{n+1}(\beta)/I_1(\beta)\). This scalar convention does not affect normalized covariance. Use \(M=e^{-\beta S_{\rm sp}/2}\) and \(T=MKM\). In a spin network, \((-1)^{n_e}\) is the center sign of link \(e\), and each star has an even number of odd labels by Gauss invariance. The odd-label subgraph therefore has a cycle decomposition modulo two. An odd crossing parity through a transverse cut implies one cycle winds oddly in direction 1, and contains at least \(L_1\) edges. The total electric grade \(\sum_e n_e\) is at least \(L_1\). Equality requires a single straight \(n=1\) winding cycle and no other nontrivial links. At each vertex on that cycle its two fundamental carriers give a unique singlet. There are exactly \(m=L_2L_3\) such distinct gauge-invariant states.

The Bessel series \(r_n=(\beta/2)^n/(n+1)![1+O_n(\beta^2)]\), multiplicity at most \(\prod_e(n_e+1)^2\), and finite number of links make the off-minimum-grade trace \(O_{L,N}(\beta^{N(L_1+1)})\) in the odd kinetic sector. The full midpoint \(K^{1/2}M^2 K^{1/2}\) obeys \(e^{-C_L\beta}K\preceq K^{1/2}M^2 K^{1/2}\preceq K\), even on each center sector. Minimax and trace give
\[
 Z_-=m(\beta/4)^{NL_1}\bigl(1+O_{L,N}(\beta)\bigr),
 \qquad Z_+=1+O_{L,N}(\beta).
\]
The expansion can be differentiated at zero: the normalized Bessel ratios have a removable zero in the denominator at \(\beta=0\), and their series after dividing by the common \(\beta\) are dominated on a small complex disk by \(C(|\beta|/2)^n/(n+1)!\). With the same multiplicity bound, \(K_\beta\) is trace-norm analytic there, as are \(M_\beta K_\beta M_\beta\) and the sector traces. No differentiation of an unexplained little-oh remainder is needed.

Use the static diagonal score \(A_i=\beta\langle u_i,T'_\beta u_i\rangle/t_i\) in any common transfer/center eigenbasis (\(T_\beta u_i=t_i u_i\)). Its \(C\)-covariance is well-defined and exactly \(\beta\,\partial_\beta\omega(C)/N\) by differentiating sector traces. Therefore
\[
 \operatorname{Cov}_\rho(C,A)
   =-2 L_1 m(\beta/4)^{N L_1}\bigl(1+O_{L,N}(\beta)\bigr).
 \tag{5}
\]
For completeness, the diagonal score is in original thermal \(L^2\): the multiplication part contributes \(2\beta M'M^{-1}\), and the kinetic part in the midpoint coordinates is the diagonal \(d=\beta K^{-1}K'\). The Bessel positive series gives \(|\beta\,\partial_\beta\log r_n|\le n+\beta^2\) for fixed \(\beta>0\), so \(\operatorname{Tr}K d^2<\infty\). Indeed in the series for \(I_{\nu}\), \(j\,a_j=(\beta^2/4)a_{j-1}/(\nu+j)\). By vector Cauchy–Schwarz on the midpoint eigenvectors, the kinetic contribution is bounded by \(\operatorname{Tr}[(K^{1/2}M^2 K^{1/2})^N d^2]\), finite from \((K^{1/2}M^2 K^{1/2})^N\preceq \|(K^{1/2}M^2 K^{1/2})\|^{N-1} K\). The species remain the original transfer states. Since \(\operatorname{Var}_\rho C\sim4m(\beta/4)^{N L_1}\), the squared projection of the centered score onto the conserved line spanned by \(C-\omega(C)\) is
\[
 L_1^2 m(\beta/4)^{N L_1}\bigl(1+O_{L,N}(\beta)\bigr).
\]
It lies in the genuine zero-frequency form. This statement concerns the full bare **isotropic coupling tangent** at fixed lattice and sufficiently small \(\beta\), not a thermodynamic lower bound, the stress normalization, or the \(\beta\to\infty\) physical limit. It does not extend to a calculation deliberately restricted to one center sector.

## 5. What changed

This establishes a real upper bound for the thermally weighted dynamic region whenever the declared clock has locality, and isolates an unavoidable residual form containing exact static information. The original near-null **positive-frequency** content can also persist with a vacuum gap (the prior hot-doublet and hidden-state controls remain applicable); eliminating the conserved line would not prove its disappearance. Maxwell and logarithmically soft gapless comparators can satisfy the real-time hypotheses, so (4) cannot by itself imply a gap. The remaining task is an original physically normalized, complete **center-neutral** signed stress estimate against the retained exterior means and low physical frequencies after correct time and volume limits. The inverse-\(5/2\) moment, null exclusion and common physical threshold are still open.

[Runnable checks](verify-wilson-kubo-finite-time-center-floor.mjs): 80 exact-target compact-time quadratures, 35 distinct original Gibbs matrices and low-form tests, 20 dressing checks, 24 finite-time leakage controls, 534 lattice strip identities, five minimal-winding counts and 36 normalized Bessel controls. These corroborate the analytic statements, not independent peer review or a four-dimensional continuum simulation.

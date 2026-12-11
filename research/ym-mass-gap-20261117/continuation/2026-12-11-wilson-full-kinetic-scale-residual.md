# The calibrated kinetic score on the full Wilson lattice has an all-color thermal error bound

December 11, 2026 UTC · Track A D1/C · base f9a7d0d3265bb4c4d6a2651386c147b25e8bac41.

**Result.** On the original finite nonaliasing **isotropic** periodic SU(2) Wilson lattice, the fundamental-clock-calibrated temporal score can be replaced by the true logarithmic **kinetic** score, with a proved same-period signed marked-packet error at most \(C/\beta\) per link (or \(C\|w\|_1/\beta\) for any supported signed link weights). The scalar estimate is uniform through every electric label, not a fixed-representation Bessel expansion. The interacting kinetic-midpoint Gibbs tail pays its growth, so no absolute physical transfer-energy cutoff, global partition upper bound, independence of interacting links, or change of thermal period enters. The \(1/\beta\) pointwise price is sharp at ordinary thermal-size color labels. This pays one explicitly identifiable replacement error in the complete signed source, **not** the reference logarithmic kinetic term, its magnetic cancellation, or a part of the physical trace moment by itself.

## 1. Actual Wilson coefficients; an all-label derivative equation

Use normalized one-link convolution eigenvalues \(r_n(b)=I_{n+1}(b)/I_1(b)\), and put \(\nu=n+1,\ e_n=(\nu^2-1)/2,\ E_n=-\log r_n\). Let \(\tau=E_1/e_1\), the exact fundamental matching coordinate; it is not an identification of a link label with a physical Hamiltonian eigenvalue. Define, for \(b\ge2\),
\[
 \epsilon_n(b)=(\tau\partial_\tau)\log r_n(b)-\log r_n(b).
\]
Then \(\epsilon_0=\epsilon_1=0\), and with an absolute constant,
\[
 |\epsilon_n(b)|\le C e_n(\nu^2-4)/b^3\quad(n\ge2).
 \tag{1}
\]
Moreover for any fixed \(M\), uniformly over \(n\ge2,\ \nu^2\le M b\), as \(b\to\infty\),
\[
 \epsilon_n(b)=\frac{e_n(\nu^2-4)}{6 b^3}
                 +O_M\!\left(\frac{e_n(\nu^2-4)}{b^4}\right).
 \tag{2}
\]

Here is a direct proof including the high-label domain. Set \(L_\nu=b\,I_\nu'/I_\nu-b+1/2\). The ordinary [Bessel integral](https://dlmf.nist.gov/10.32.E2), using \(y=b(1-t)\) in the angular formula, gives
\[
 I_\nu(b)=e^b(2\pi b)^{-1/2}\,
   \mathbb E\big[(1-Y/(2b))_+^{\nu-1/2}\big],
 \qquad Y\sim\Gamma(\nu+1/2,1).
\]
Thus \(L_\nu\ge0\); it is the logarithmic \(b\)-derivative of the positive, increasing expectation. Its initial limit is \(\nu+1/2\). The [Bessel differential equation](https://dlmf.nist.gov/10.25.E1) gives
\[
 b L_\nu'=\nu^2-\tfrac14-(2b-1)L_\nu-L_\nu^2 .
 \tag{3}
\]
The constant \(\nu+1/2\) is a supersolution on \(b>0\), and the small-\(b\) expansion \(L_\nu=\nu+1/2-b+O_\nu(b^2)\) places the solution below it. In particular all quantities below satisfy \(0\le L_\nu\le\nu+1/2\). For integers \(\nu>\mu\ge1\), the nonnegative difference \(Y_{\nu,\mu}=L_\nu-L_\mu\) solves
\[
 Y_{\nu,\mu}'+\Big(2+\frac{L_\nu+L_\mu-1}{b}\Big)Y_{\nu,\mu}
       = \frac{\nu^2-\mu^2}{b}.
\]
Nonnegativity follows from its positive initial difference and this linear equation. On \([b/2,b]\) the coefficient is at least one when \(b\ge2\). The initial bound \(Y(b/2)\le\nu+1/2\le C(\nu^2-\mu^2)\), followed by the integrating-factor estimate, gives \(Y_{\nu,\mu}(b)\le C(\nu^2-\mu^2)/b\), uniformly in both labels.

For \(\nu\ge2\), write \(f_\nu=(L_\nu-L_1)/e_{\nu-1}\). It solves
\[
 f_\nu'+\Big(2+\frac{L_\nu+L_1-1}{b}\Big)f_\nu=2/b,\qquad
 b(\log r_n)'=e_n f_\nu .
\]
We have \(f_\nu\le C/b\); moreover \(f_2\ge c/b\) by integrating its positive source on \([b-1,b]\), where that particular coefficient is bounded above by an absolute constant. The difference \(F=f_\nu-f_2\) solves the same positive-coefficient equation with forcing \(-Y_{\nu,2} f_2/b=O((\nu^2-4)/b^3)\). Again integrate on \([b/2,b]\). The initial difference bound \(C/b\), with the exponential endpoint factor, gives
\[
 |f_\nu-f_2|(b)\le C(\nu^2-4)/b^3\qquad(\nu\ge3);
\]
the \(\nu=2\) case is identically zero. Bounded intervals \(1\le b\le2\) used in those initial estimates follow directly from the supersolution and positive integrals.

Now \(\tau=\int_b^\infty f_2(t)\,dt/t\), and \(\tau'=-f_2(b)/b\ne0\). The integration follows from \(\log r_n(\infty)=0\) at each fixed \(n\); there is no exchange of a sum over \(n\) with that limit. Thus
\[
 \epsilon_n/e_n = \int_b^\infty \frac{(f_\nu-f_2)(t)}t\,dt
                     -\tau(b)\frac{(f_\nu-f_2)(b)}{f_2(b)} .
 \tag{4}
\]
Equation (1) follows with \(\tau=O(b^{-1})\).

For (2), over \(t\ge b\) with the fixed parameter \(\nu^2\le M b\), the coefficient in the difference equation is \(2+O_M(t^{-1})\) on each interval \([t/2,t]\); use \(L_\nu=L_1+O(\nu^2/t)\) there. Comparing \(Y_{\nu,2}\) to \((\nu^2-4)/(2t)\) leaves residual \(O_M((\nu^2-4)/t^2)\), paid by the same integrating factor. Comparing \(f_2\) to \(1/t\) leaves \(O(t^{-2})\). Using these two bounds (also on \([t/2,t]\) with a harmless change of \(M\)), compare \(F\) to \(-(\nu^2-4)/(4t^3)\); the residual is \(O_M((\nu^2-4)/t^4)\) and the endpoint error is exponentially small. Substitute in (4), using \(\tau=1/b+O(b^{-2})\). The two coefficients are \(-1/12\) and \(+1/4\), giving \(1/6\). Hence if \((n+1)/\sqrt b\to c>0\) then \(b\,\epsilon_n\to c^4/12\). This is a pointwise sharpness statement at thermal labels, not a claim about their precise frequency in the interacting ensemble.

## 2. The full isotropic interacting midpoint gives a genuine thermal moment

Let \(b=\beta\) on every plaquette of the original spacetime lattice, use the actual physical site transfer \(T=M K M\) with spatial half-action \(M\), normalized product temporal convolution \(K\) restricted to gauge singlets, \(R=K^{1/2}M\), and positive kinetic midpoint \(A=RR^*\). Thus \(T=R^*R\), \(Z=\operatorname{Tr}T^N=\operatorname{Tr}A^N\) at the original even period. The standard [Wilson positive transfer](https://bib-pubdb1.desy.de/record/396349) and central convolution commute with the Gauss projection. The link operator knowing \(n_e\) is central in the individual kinetic convolution variables. It is not diagonal in the actual interacting Hamiltonian.

For the genuine midpoint law and any one link, let \(P_H\) be the electric projection onto \(h_n=n(n+2)/(\beta+n+1)\ge H\). The following unmarked moment consequence of the [proved kinetic-midpoint cut bound](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md) uses no sign assumption on the later marked source:
\[
 \operatorname{Tr}(P_H A^N)/Z\le C e^{-cH}.
 \tag{5}
\]
For clarity, keep the **unnormalized** Wilson factors \(e^{-b(1-\cos\theta)}\) temporarily on the step, so increasing the one selected temporal coupling to \(b_+=3\beta/2\) makes its actual positive site kernel \(T_+\) pointwise no larger than \(T\). The common old scalar normalization may be divided out of both steps. The comparison of these two step quadratic forms with an electric cutoff follows from the one-link ratios. Under density proportional to \(e^{b x}(1-x^2)^{\nu-1/2}\), the mean is \(I_{\nu+1}/I_\nu\) and its derivative is the variance. With \(Q=b(1-x^2)-(2\nu+1)x\), integration by parts gives \(EQ=0\), \(E[(x-Ex)Q]=-E(1-x^2)\) and \(EQ^2=E[(1-x^2)(2bx+2\nu+1)]\). Cauchy then yields
\[
 (\log(I_{\nu+1}/I_\nu))'\ge
 (2\nu+1)/[b(2b+2\nu+1)] .
\]
Sum for \(\nu=1,\ldots,n\) and integrate over \([\beta,3\beta/2]\) to get \(\log(r_n(b_+)/r_n(\beta))\ge c h_n\). The unnormalized trivial coefficient loses at most a constant over that interval because \(E(1-x)\le C/b\) for its square-root Haar density (compare the \(1/b\) radial cap denominator with the decaying radial numerator). Hence \(R^*P_H R\le C e^{-cH}T_+\) by exact coefficient order and the spatial sandwich. This is an operator order *with the cutoff*; it is not a claim of PSD order \(T_+\le T\). Cyclicity and positivity now give (5) by \(\operatorname{Tr}(P_H A^N)=\operatorname{Tr}(T^{N-1}R^*P_H R)\) and the real nonnegative kernel bound on the last trace. No trace from a new time period or decoupled law has been substituted.

The quadratic inequality defining \(h_n\) implies \(\nu^2\le C(1+\beta h_n+h_n^2)\). Equations (1) and (5), without any upper truncation of \(n\), thus imply for each fixed \(p\ge1\)
\[
 \left(\operatorname{Tr}(|\epsilon_{n_e}(\beta)|^p A^N)/Z\right)^{1/p}
 \le C_p/\beta. \tag{6}
\]
Indeed \(|\epsilon_n|\le C(\beta^{-1}(1+h_n)^2+\beta^{-3}(1+h_n)^4)\), and (5) uniformly integrates all fixed powers. This moment is measured in the **actual interacting midpoint Gibbs law**, even for arbitrarily high common physical transfer energies. Equation (2) explains why no uniformly smaller estimate follows merely from replacing the pointwise order at thermal-size labels. It does not prove that (6) is a lower bound for a particular observable or that the link labels are independent.

## 3. Carry the replacement through the original signed packet

Let \(w=(w_e)\) be real coefficients supported on actual links of the marked temporal step. The exact site score for varying those temporal coupling factors with fundamental clock \(\tau\), holding the spatial multipliers fixed at their actual isotropic value on this step, is \(R^* (\sum_e w_e \tau\partial_\tau\log K_e)R\), up to the explicit trivial-normalizer scalars. Replace **only** those centered kinetic pieces by \(\log K_e\) with the same weights. Any other signed spatial or temporal term stays unchanged. A scalar center can be kept exactly if diagonal matrix elements are desired. The difference is \(R^*{\cal E}R\), \({\cal E}=\sum w_e\epsilon_{n_e}\).

In a complete source packet whose changed step has blank lengths \(\ell,r\ge0\) with \(\ell+r=N/2-1\), carry the difference via the true polar map of \(R\). It becomes \(Z^{-1/2}A^{\ell+1/2}{\cal E}A^{r+1/2}\) on the midpoint physical support. All \(K\)-dependent unbounded scores here are defined as differentiated kernels or by the corresponding label cutoffs; the central Bessel coefficients give well-defined cutoff limits at the finite regulator. For self-adjoint \({\cal E}\), in the actual interacting spectrum of \(A\), the weighted arithmetic-geometric inequality gives
\[
 \begin{split}
 \big\|Z^{-1/2}A^\lambda{\cal E}A^\rho\big\|_2^2
 &=Z^{-1}\sum_{ij}\lambda_i(A)^{2\lambda}\lambda_j(A)^{2\rho}
                |{\cal E}_{ij}|^2\\
 &\le Z^{-1}\operatorname{Tr}({\cal E}^2 A^N),
 \qquad \lambda=\ell+1/2,\quad\rho=r+1/2,\quad 2(\lambda+\rho)=N .
 \end{split}
\]
The symmetry of \(|{\cal E}_{ij}|\) joins the two arithmetic terms; it is not assumed to commute with \(A\). Applying (6) and the Hilbert–Schmidt triangle inequality yields
\[
 \big\|Z^{-1/2}A^{\ell+1/2}{\cal E}A^{r+1/2}\big\|_2
       \le (C/\beta)\sum_e |w_e|.
 \tag{7}
\]
Any genuine fixed positive physical frequency/momentum contraction costs at most the same bound in the square root of its marked spectral weight. The comparison keeps interference of the full signed mark **before** taking the reflected norm. Because (7) concerns a one-step replacement in a separably padded full source, it does not authorize replacing coefficients inside an arbitrary rearranged source block. A declared physical prefactor must multiply (7), and a sum of different step placements incurs its real cumulative cost unless a separate signed cancellation is proved. In particular the total lattice-volume price \(\sum|w_e|\) is not dropped.

## 4. What was paid, and what remains unpaid

This transports a genuine calibrated electric matching error to the **full isotropic Wilson regulator**; the previous thin-bridge [exact recurrence matching](2026-12-11-wilson-bridge-matched-signed-scale.md) and fixed-label [cubic scalar calculation](2026-12-11-calibrated-wilson-scalar-clock-response.md) did not give the all-label estimate (1) with the actual full Gibbs payment (7). Standard kinetic convolution, Bessel ODEs, the established positive cut comparison and Schatten norms are credited. The support-specific analytic comparison is the result; no independent novelty assessment or external referee is claimed.

The residual \(\log K\) is **not** the logarithm of the full Wilson transfer. The necessary comparison of its signed source against the complete magnetic/other original score remains open; no sign or decay guarantee for it has been obtained. A physical stress normalization may amplify the \(1/\beta\) error over many spacetime positions. Thermal moments can stay bounded in Maxwell or suitable gapless systems, so they cannot by themselves generate a mass. The inverse-5/2 stress moment, null exclusion, large-separation retained exterior covariance, and common dense-family threshold all remain open. The next mathematical issue is a source-weighted comparison of the **remaining logarithmic kinetic-plus-magnetic block** with the actual physical \( \log T \) or a directly small spectral weight, including the total physical normalization.

[Verification](verify-wilson-full-kinetic-scale-residual.mjs): 117 scalar all-label checks through \(n=512\), 351 kinetic-strengthening checks, 20 independent continued-fraction checks of the thermal-label asymptotic, and 80 normalized noncommuting heat-weight comparisons. These are internal formula and stability checks; the operator estimate is analytic and is not a numerical continuum simulation or an external priority claim.

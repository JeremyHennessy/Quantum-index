# An original-period Wilson bound for dynamic magnetic weight from half-bridge innovations

2026-12-12 UTC · Track A C/D1 · exact base df5d1bf59b040f0fe06caf0971bf2610240a19c5 · finite compact regulator.

**Result.** A single real sine-wave coupling probe controls positive physical difference-energy weight of the actual Wilson spatial magnetic multiplier on any fixed band **away from zero**, using only the innovation within one reflected half. The full common exterior mean cancels exactly for this probe; no approximation to the boundary law is used. A positive same-period band budget integrated over a real coupling interval follows from the actual weak-coupling plaquette bound, with size \(O(a/\beta)\) for fixed bare support and fixed physical frequency band. The budget is coupling-integrated and does not gain the band's width. It is not a fixed-coupling estimate for the full normalized stress.

## 1. Actual slices, actual period, and a sine score

Keep the compact SU(2) gauge-physical transfer \(T=T_u\) with original physical step \(a>0\) and even period \(N\ge4\), \(B=Na\). Use the actual time-independent deformation that changes the spatial plaquette coupling on each slice to \(\beta+u w_p\), with fixed real signed coefficients \(w_p\) on a finite set of distinct spatial faces \(\Gamma\); temporal plaquettes are unchanged. Work in the regime of the [original Wilson plaquette exponential moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md). On one slice let \(V=\sum_{p\in\Gamma}w_p h_p\), \(h_p=1-\Re\operatorname{Tr}U_p/2\); \(V_j\) denotes the same original multiplication mark at slice \(j\). No assumption is made that \([T,V]=0\). At \(u=0\) a cosine or sine spatial coefficient can restrict \(V\) to the two true translation momenta \(\pm p\), if multiplied by the appropriate complete orientation selection. A spatially nonuniform tilt breaks translations; do not label the deformed spectral bands by this momentum without a comparison.

Put \(\alpha=2\pi/N\), \(M=N/2\), and \(D_{\sin}=N^{-1}\sum_{j=0}^{N-1}\sin(\alpha j)V_j\). It is exactly the normalized response to a real harmonic coupling **at the unmodulated \(u\)-law**, not the response at a finite wave-deformed law. Reflect about the original sites 0 and \(M\). The sine coefficients are zero on the seams and change sign between the two halves. Thus with \(E\) the complete two-seam field and \(Y=\sum_{j=1}^{M-1}\sin(\alpha j)V_j\) the genuine positive-half score,
\[
 E_u D_{\sin}=0,\qquad
 \operatorname{Var}_u D_{\sin}={2\over N^2}E_u\operatorname{Var}_u(Y\mid E).
 \tag{1}
\]
Indeed the reflected signed sum has the form \((Y-Y')/N\), with \(Y,Y'\) independent and identically distributed **conditional on \(E\)**. Their entire shared mean is subtracted exactly; the distribution of \(E\) remains its Wilson marginal. Formula (1) is not a claim that the exterior contribution to the **original scalar source** is static in four dimensions. It is a precise cancellation for this purposely driven observable.

## 2. An explicit coercive estimate on a positive physical band

Let energy differences \(\omega_{ij}=-a^{-1}\log(\lambda_j/\lambda_i)>0\) use the actual transfer eigenvalues, and \(p_i=\lambda_i^N/\operatorname{Tr}T^N\). Include **all** common thermal energies in the positive measure
\[
 \nu_{u,V}=\sum_{E_i<E_j}(p_i+p_j)|V_{ij}|^2\,\delta_{\omega_{ij}}.
\]
For the finite compact Wilson transfer with positive coupling the kinetic channel is injective on its gauge-physical space; all formulas can also be read on positive spectral support. The sum for a bounded mark is absolutely convergent as a trace moment, with no rank or common-energy cutoff. Entire equal-energy blocks, including nontrivial degeneracies, are separate. This finite regulator uses the positive site transfer of [Lüscher, §II](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf#page=7).

The normalized ordered shutter at site lag \(k\) has scalar pair kernel \(c_x(k)=(e^{-kx}+e^{-(N-k)x})/(1+e^{-Nx})\) for \(x=a\omega\), directly from the two terms of the original trace. Summing the two finite geometric series gives, at discrete phase \(\theta=2\pi m/N\),
\[
 \sum_{k=0}^{N-1}c_x(k)e^{-ik\theta}
    =\tanh(Nx/2){\sinh x\over\cosh x-\cos\theta}
   \quad(x>0).
\]
The Fourier sine mode has squared norm \(N/2\). Its coefficient sum is zero, annihilating the full constant (equal-energy) sector even in the presence of degenerate eigenvalues. Therefore
\[
 \operatorname{Var}_uD_{\sin}
  =\int w_{N,a}(\omega)\,d\nu_{u,V}(\omega),\quad
 w_{N,a}(\omega)
  = {\tanh(B\omega/2)\sinh(a\omega)\over
          2N[\cosh(a\omega)-\cos(2\pi/N)]}.
 \tag{2}
\]
This is positive for every positive \(\omega\). For \(0<\omega_0\le\omega\le\omega_1<\infty\) with \(a\omega_1\le1\), use \(\sinh x\ge x\), \(\cosh x-1\le x^2\), and \(1-\cos y\le y^2/2\). Equations (1) and (2) imply the upper bound
\[
 \boxed{\;
 \nu_{u,V}([\omega_0,\omega_1])
 \le {4B(\omega_1^2+2\pi^2/B^2)\over
       N^2\omega_0\tanh(B\omega_0/2)}
       E_u\operatorname{Var}_u(Y\mid E).
 \;}                                                     \tag{3}
\]
The more practical replacement of the last variance is the actual mean-square error of **any** measurable prediction of \(Y\) from \(E\). This uses conditional \(L^2\) optimality, not a proposal to assume independent seams or delete them. For a compact positive annulus in \(\omega\) and fixed \(B\), (3) is uniform in mesh and volume when using the physical half mark \(Y/N\); shrinking the band to a neighborhood of a fixed positive \(\omega=|p|\) does not divide by its *width*. For \(\omega_0\downarrow0\), the coefficient grows like \(\omega_0^{-2}\) on comparable bands. This loss is genuine because at fixed \(a,N\), \(w_{N,a}(\omega)\sim (a\omega)^2/[4(1-\cos(2\pi/N))]\). When \(B\) increases at fixed positive band, the multiplier cost is of order \(B\), not uniformly bounded. No interpolation across thermal periods is claimed.

## 3. A signed bare Wilson bound on the integrated positive band

Set \(L_1=\sum_p|w_p|\), \(L_\infty=\max_p|w_p|>0\); for a zero mark all bounds are trivial. Write \(S=\sum_j V_j\), \(\Phi(u)=\log Z_u/Z_0\). The real tilt has \(\Phi''=\operatorname{Var}_u S\). To extend the positive-score [original thermometry](2026-12-12-wilson-integrated-magnetic-thermometry.md) to this signed multiplier, use the actual joint plaquette bound for all subsets of its temporal family. If \(c_p=|w_p|/L_\infty\), Jensen over auxiliary independent face inclusions of probabilities \(c_p\) gives
\[
 \log E_0 \exp(\eta\beta\sum_{j,p} c_p h_{j,p})
 \le \sum_{j,p}\log(1+(C_\eta-1)c_p)
 \le C_\eta' N L_1/L_\infty .
\]
The independence here is only in the auxiliary subset selector, not in the Wilson fields. Thus \(\Phi(u)\) is bounded in absolute value by \(C_\eta N L_1/L_\infty\) for \(|u|\le\eta\beta/L_\infty\): the upper bound follows from the exponential moment and the lower from Jensen and the single-face means. All changed couplings are positive along the admitted path. Secants of this convex function bound its first derivative at both ends of the half-width interval, giving
\[
 \int_{-\eta\beta/(2L_\infty)}^{\eta\beta/(2L_\infty)}\operatorname{Var}_u S\,du
     \le C_\eta N L_1/\beta .
 \tag{4}
\]
For the constant clock \(D_0=S/N\) the dynamic multiplier is \(\hat c_x(0)/N\). It dominates the sine multiplier because \(\cosh x-1\le\cosh x-\cos\alpha\), and \(D_0\) has a further nonnegative centered equal-energy variance. Hence \(\operatorname{Var}D_{\sin}\le\operatorname{Var}D_0\). Inserting (4) into the lower bound from (2), for any subinterval \(I\) of the interval in (4),
\[
 \int_I \nu_{u,V}([\omega_0,\omega_1])\,du
 \le C_\eta {aL_1\over\beta}
 {\,\omega_1^2+2\pi^2/B^2\,\over \omega_0\tanh(B\omega_0/2)} .
 \tag{5}
\]
The gain compared with the unscaled slice variance bound is the **period average before integration**, not an independent-temperature or independent-slice approximation. This is an actual upper estimate on an interacting bare **dynamic** magnetic band; the site multiplier and the signed weights never become an unsigned squared surrogate in the band itself.

## Falsification and remaining problem

A genuinely conserved contribution commuting with \(T\) has exactly zero weight in (2), not merely small weight. This fits the [actual 2D static seam signal](2026-12-12-wilson-fixed-area-neutral-plateau.md) as a separation test; that example's local action was a time-edge mark, so its coincident contacts cannot be injected in a site identity. A suitable finite matrix with one increasingly close nonzero transition shows the quadratic zero-frequency sensitivity, and convexity alone still permits concentration of (4) near the isotropic endpoint. The finite annular estimate is compatible with a positive shell floor in the [massless transverse Maxwell control](2026-12-11-lattice-maxwell-positive-shell-coarea.md), with logarithmically soft and hidden states, and with extensive gapped systems. It is not a proof of spacelike locality or of an improvement proportional to tube width. At full normalization \(L_1\) and the required kernel span can exhaust the gain; coherent/rare source-weighted nonlinear terms and the temporal-electric part of the complete trace remain unpaid.

The decisive next test is to bound a **physically normalized** positive-half waveform innovation on the original isotropic law with a rate in the positive near-cone shell, or transfer (5) to that law by an independently paid source-weighted comparison. Do not claim a bound on the full trace from the magnetic site sector or from averaging in \(u\). The first inverse-5/2 moment, exact null exclusion and common continuum gap remain open.

[Reproduction](verify-wilson-original-period-magnetic-sine.mjs): 432 finite Fourier kernels, 36 zero-frequency tests, 915 uniform band inequalities and 13 complete finite path-half enumerations. Floating-point controls of the analytic identities, not a gauge simulation or external verification.

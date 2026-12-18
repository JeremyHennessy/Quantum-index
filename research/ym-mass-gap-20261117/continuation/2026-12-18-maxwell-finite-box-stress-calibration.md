# Finite-box calibration of the Maxwell stress readout used to test Wilson

December 18, 2026 UTC · Track A/A1–D1, exact negative-control calculation. A massless theory can show **no sharp low-frequency signal in an undersized periodic box**, yet show an exponentially small finite-size correction to the smooth readout at a fixed positive scaled temperature. Neither is a gap. We compute the joint size/clock scaling and the signed finite-size error of the same compact-time filter, including the opposite cold regime's positive algebraic correction. This sets a quantitative comparison target for the [qualified finite local Wilson measurement](2026-12-18-wilson-local-finite-dynamics-readout.md); no Wilson source measurement or mass-gap conclusion is asserted.

## 1. The same signed rest observable, geometry and scale

Use the transverse lattice Maxwell comparator of the [sharp diagonal-to-rest note](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md) in a periodic spatial cube of side \(L\); omit the magnetic zero mode. The exact lattice frequency is \(\omega(p)=2\sqrt{\sum_i\sin^2(p_i/2)}\) for \(p=2\pi j/L\). With the complete scalar rest mark, subtracting the stationary total-energy part if using the magnetic representative, the positive frequency transitions consist of opposite-momentum pairs with frequency \(2\omega(p)\). Their squared matrix element is proportional to \(\omega(p)^2\) (the two transverse polarizations, constant Wick factor and fixed source factor are absorbed in one positive constant). The original Gibbs *commutator* weight is multiplied by \(\coth(B\omega(p)/2)=1+2n(B\omega(p))\), not the forward Bose-square factor. See [Laine–Vuorinen–Zhu, primary free-bulk comparison](https://arxiv.org/abs/1108.1259), and the already established [same-period Maxwell harmonic check](2026-12-18-wilson-higher-native-harmonic-cooling.md). This is a nonzero free \(E^2-B^2\)-type rest scalar, not the identically zero conformal Maxwell stress trace.

Take the same odd positive-lobe compact-time \(h_\eta(w)=(w/\eta)\operatorname{sinc}(w/(4m\eta))^{2m}\), integer \(m\ge5\). Suppress only the fixed common positive amplitude and denote the full genuine rest test on this comparator by
\[
 W_{\eta,L,B}=L^{-3}\sum_{p\ne0}\omega(p)^2h_\eta(2\omega(p))\coth(B\omega(p)/2).
\]
At zero temperature use the value 1 for the last factor. Set \(\gamma=L\eta,\ \theta=B\eta\), and
\[
 f_\theta(r)=2r^3\operatorname{sinc}(r/(2m))^{2m}\coth(\theta r/2),\qquad
 {\cal W}_\theta(\gamma)=\gamma^{-3}\sum_{j\in\mathbb Z^3} f_\theta(2\pi|j|/\gamma).
\]
The \(r=0\) term is zero; for the vacuum write \(f_\infty\) by replacing \(\coth\) by 1. Then for \(\gamma\ge\gamma_0>0,\theta\ge\theta_0>0\) (including \(\theta=\infty\)),
\[
 \big|\eta^{-5} W_{\eta,L,B}-{\cal W}_\theta(\gamma)\big|
 \le C_{m,\gamma_0,\theta_0}\eta^2,\qquad 0<\eta\le1.
\]
In the lattice sum use the minimum-image representatives and \(r=|p|/\eta\). The elementary sine inequalities give \(\omega(p)/\eta\asymp r\) and \(|\omega(p)/\eta-r|\le C\eta^2r^3\). Uniformly in \(\theta\ge\theta_0\), \(f_\theta'\) is \(O(r)\) for \(r\le1\) and \(O(r^{3-2m})\) for \(r\ge1\); this uses \(\theta\,\mathrm{csch}^2(\theta r/2)\le C_{\theta_0}r^{-2}\) and the derivative of sinc. Thus the termwise error divided by \(\eta^2\) has an integrable radial majorant (large-radius power \(r^{6-2m}\) in three dimensions). Counting grid points in unit shells gives uniformly bounded normalized sums for grid spacing \(2\pi/\gamma\le2\pi/\gamma_0\); use one ball for the bounded-radius terms. The omitted beyond-Brillouin tail is \(O(\eta^{2m-6})\). This proves the estimate without substituting a continuum momentum integral at fixed \(\gamma\).

For the **sharp** shell \([\eta,2\eta]\), if \(\gamma<2\pi\) fixed, the finite torus has no pair in that window for all sufficiently large \(L\): \(2\omega_{\min}=4\sin(\pi/L)>2\eta\). The thermodynamic comparator still has a strictly positive order-\(\eta^5\) shell. The smooth \(h_\eta\) does see higher frequencies. In the vacuum its scaled answer is at most \(C_m\gamma^{2m-6}\) as \(\gamma\downarrow0\), by the absolute envelope \(f_\infty(r)\le2(2m)^{2m}r^{3-2m}\) and the convergent cubic shell sum. Thus even the smooth test can substantially underread a massless theory in a box too short for the requested frequency.

## 2. The vacuum image correction has a fixed positive sign

Use the Fourier convention \(\widehat f(\xi)=\int_{\mathbb R^3}e^{-i x\cdot\xi}f(|x|)\,dx\), and \({\cal W}_\theta(\infty)=(2\pi)^{-3}\widehat f_\theta(0)\). [Poisson summation](https://dlmf.nist.gov/1.8#iv) yields
\[
 {\cal W}_\theta(\gamma)-{\cal W}_\theta(\infty)
   =(2\pi)^{-3}\sum_{j\in\mathbb Z^3\setminus\{0\}}\widehat f_\theta(\gamma j).
\]
The spatial sums and the image sums below converge absolutely; this identity also follows by periodization and computing its absolutely summable Fourier coefficients.

For the vacuum let \(Y\) be the sum of \(2m\) independent uniforms on \([-1/(2m),1/(2m)]\), so \(\mathbf E e^{irY}=\operatorname{sinc}(r/(2m))^{2m}\), \(|Y|\le1\), and \(\mathbf E Y=0\). At radial Fourier argument \(\rho=|\xi|>1\) the radial sine transform and an Abel regulator give the exact identity
\[
 \widehat f_\infty(\rho)=\frac{192\pi}{\rho}\,\mathbf E(\rho+Y)^{-5}.
\]
Indeed \(r f_\infty(r)=2r^4\mathbf E\cos(rY)\). With \(e^{-\varepsilon r}\) inserted, \(\int_0^\infty r^4e^{-\varepsilon r}\sin(\sigma r)\,dr=\operatorname{Im}[24/(\varepsilon-i\sigma)^5]\); symmetry in \(Y\) and \(\rho>1\) justify dominated removal of the regulator on the \(Y\)-side, while \(r f_\infty\) is integrable on the other side. This positive expression gives an **above-limit** correction for every \(\gamma>1\); Jensen and the support bound sandwich it:
\[
 \frac{24}{\pi^2}\gamma^{-6}\!\!\sum_{j\ne0}|j|^{-6}
 \le {\cal W}_\infty(\gamma)-{\cal W}_\infty(\infty)
 \le \frac{24}{\pi^2}\gamma^{-6}(1-\gamma^{-1})^{-5}
                  \!\!\sum_{j\ne0}|j|^{-6}.
\]
The leading coefficient is exact with remainder \(O_m(\gamma^{-8})\) as \(\gamma\to\infty\): expand the bounded symmetric variable \(Y\) and use the absence of its linear term. No numerical sign of a nearly cancelled trigonometric sum supplies this conclusion. At \(m=5\), a convenient independent thermodynamic check is \({\cal W}_\infty(\infty)=10^6\pi^{-2}\int_0^\infty \sin^{10}x\,x^{-5}dx\); expanding the finite cosine polynomial and integrating by parts four times makes this an elementary log sum (the fourth-derivative coefficients sum to zero). For example at \(\gamma=1/4\) the scaled smooth finite readout is about 0.002 times its infinite-volume value in that check; this is a gapless comparator, not unusually good interacting convergence.

## 3. Fixed positive scaled temperature changes the *finite-size error*, not the gap

For \(0<\theta<\infty\) fixed, the odd radial sine-transform integrand
\[
 g_\theta(z)=2 z^4 \operatorname{sinc}(z/(2m))^{2m}\coth(\theta z/2)
\]
is analytic at the origin and has its first upper-half-plane pole at \(z=i\lambda,\ \lambda=2\pi/\theta\). Its residue there is the strictly positive number
\[
 R_\theta=\frac{4\lambda^4}{\theta}
          \left[\frac{\sinh(\lambda/(2m))}{\lambda/(2m)}\right]^{2m}.
\]
The nearest singularity is a Bose pole, not a positive threshold of the vacuum spectrum. Since \(g_\theta\) is odd, extend the half-line sine transform to the whole line and shift the contour above the first pole but below the second. The shifted integrals are absolutely integrable by the sinc power, and vertical sides vanish. It follows that
\[
 \widehat f_\theta(\rho)=\frac{4\pi^2 R_\theta}{\rho}e^{-\lambda\rho}
              +O_{\theta,m}(\rho^{-1}e^{-s\rho}),
 \quad \lambda<s<2\lambda .
\]
Use \(s>\sqrt2\,\lambda\) and the six nearest cubic images. For fixed \(\theta\),
\[
 {\cal W}_\theta(\gamma)-{\cal W}_\theta(\infty)
 =\frac{3R_\theta}{\pi\gamma}e^{-\lambda\gamma}
    +O_{\theta,m}(\gamma^{-1}e^{-\sqrt2\,\lambda\gamma})
 \quad(\gamma\to\infty).
\]
Thus an apparently exponential finite-size refinement of a signed readout can occur in a massless theory at fixed scaled temperature, while the vacuum correction is polynomial and the vacuum inverse fifth still diverges. The exponential estimate is not uniform as \(\theta\to\infty\); taking that limit first recovers the preceding vacuum result. This supplies a precise falsification of inferring a physical threshold from a good-looking finite-size extrapolation of the finite-temperature local reading.

## 4. Use in the next Wilson comparison

Match the original clock, period, window, source normalization and geometry before comparing any computed Wilson readout. A too-short periodic surrogate can underread even a massless signal, and a finite-temperature image error is not a decay bound for the unchanged physical spectral weight. The actual Wilson method uses a finite causal region and the **original reduced Gibbs marginal**, rather than replacing it by the Gibbs state of a small torus; this calibration quantifies the risk if a periodic surrogate is used to test it. A Wilson value below the calibrated Maxwell window at one finite resolution would still need controlled errors and a dyadically summable improvement in the physical limits. No such Wilson upper bound is claimed here. This is a new check on the existing Maxwell control and not a claim of originality for Poisson, Bose factors or Paley-type contour estimates.

[Independent fixture](verify-maxwell-finite-box-stress-calibration-2026-12-18.mjs): exact finite cosine moment identity, 253 sharp-shell size checks, positive image formula and oscillatory quadrature at five arguments, thermal residue checks, and squared-mesh convergence samples at 12 finite tori. Numerical values are checks of the analytic estimates, not a Wilson simulation or certified rounding intervals.

# Radial annulus averaging pays atomic thermal lines with a spatial half-moment

December 10, 2026 UTC · Track A D1/C · exact base c9275c3e33f05e093c4930913bfce66d30cc179a.

**Result.** For the original-period, positive-frequency spectral measure, annulus averaging can supply the two-sided collar regularity even when the frequency measure at **each** momentum is atomic. A weighted spatial total-variation sum of order \(\alpha>1/2\) for the actual source's frequency-measure coefficients suffices for summable sideband noise. Angular averaging in three dimensions saves one spatial power. A positive flat-line family attains the derived \(O(\delta^{2+\alpha})\) order. A translation-invariant array of genuine compact Wilson cells satisfies the criterion exactly, including excited-to-excited lines with the original Gibbs normalization. The missing interacting input is now a spatial-frequency measure bound, not necessarily a pointwise frequency density. No such spatial bound is established on the full Wilson stress.

## 1. Use the actual positive-frequency coefficients

Keep the [joint annular observable](2026-12-10-native-joint-momentum-cone.md), the original source and transfer denominator, and the sign convention for \(s=\omega^2-|p|^2\). Use the [sideband function](2026-12-10-annular-sideband-thermal-cancellation.md) \(L_\delta\) with a translated smooth compact bump, \(\int L_\delta\,ds=\int s L_\delta\,ds=0\), one on the positive shell \([\delta/2,\delta]\) and the two compensated parts strictly spacelike. Choose a fixed radial \(\chi\in C_c^\infty((q_0,q_1))\), \(q_0>0\). Work first on an already reconstructed thermodynamic spatial momentum measure, or on the exact spatial-cell translation lattice below, with the annulus strictly inside the Brillouin zone there. For sufficiently small δ only a fixed compact positive frequency interval \(I\) contributes.

The hypothesis on a component \(M\) of the genuine joint measure is a **measure-valued spatial Fourier expansion**, with Fourier coefficients \(m_x(d\omega)\) restricted to I:
\[
 M(d\omega,dp)=\sum_{x} e^{ip\cdot x}m_x(d\omega)\,\frac{d^3p}{(2\pi)^3},
 \qquad
 K_\alpha=\sum_x(1+|x|)^\alpha \|m_x\|_{\mathrm{TV}(I)}<\infty,
 \quad 0<\alpha\le1 .
\]
The statement also holds with an integral in x when that norm is integrable. The coefficients may be complex signed measures; their total variation is **before** integrating frequency or taking spatial ensemble averages. Ordinary Euclidean correlator decay at a few positive times, cancellation of conditional means, and pointwise probabilities of rare fields do not supply this stronger hypothesis. No reconstruction of a signed Gibbs-minus-vacuum component is assumed; such a decomposition, if used in the native application, is an additional obligation. The whole native measure need not have this expansion. A positive atomic vacuum shell or a continuum relativistic spectrum with slow infrared tail must not be replaced by a presumed smooth nuisance.

## 2. Exact spherical average and controlled sideband rate

Write \(r=|x|\), \(q=\sqrt{\omega^2-s}\), using only q in the support of the cutoff and zero otherwise. Under angular integration and \(q^2dq=-q\,ds/2\), the Fourier contribution's collar density multiplier is
\[
 w_x(s,\omega)=\frac{2\pi}{(2\pi)^3}\,\chi(q)\,q\,\frac{\sin(qr)}{qr}.
\]
Indeed the normalized directional integral is \(\frac12\int_{-1}^1e^{iqr u}du\). For \(r>0\) the q **outside** the sinc cancels its q denominator; the r=0 expression is continuous. The cutoff vanishes on a neighborhood of q=0, so extension by zero contributes no endpoint distribution. With \(\partial_s=-(2q)^{-1}\partial_q\) on the annulus, uniformly in \(\omega\in I\),
\[
 |w_x|\le C/(1+r),\qquad |\partial_s w_x|\le C,\qquad
 |\partial_s^2w_x|\le C(1+r).
\]
For \(r\le1\) these follow from the analytic sinc form. Therefore increments of the first derivative are at most \(C\min(1,(1+r)|s-t|)\), and at most \(C(1+r)^\alpha|s-t|^\alpha\). Pass through the coefficient series using the stated absolute norm. The **integrated** collar density has a genuine \(C^{1,\alpha}\) bound with seminorm at most \(C K_\alpha\), no matter how singular each \(m_x(d\omega)\) is in frequency. This is the useful estimate, not an assumption of joint smooth density. The compensated statistic is at most \(C K_\alpha\delta^{2+\alpha}\), which is summable in the inverse-5/2 dyadic test when \(\alpha>1/2\). The angular integration saves one power from the stronger direct directional C² requirement.

For an exact grid of spatial momenta with spacing h whose coefficients are the same array Fourier coefficients, an independent uniform quadrature bound is \(C K_\alpha(h^\alpha+h/\delta)\) in the compensated statistic at fixed small δ. Partition supported momentum space into grid cubes; the phase difference is bounded by \(C(h|x|)^\alpha\), and the smooth cutoff times sideband shape has Lipschitz constant \(C/\delta\) on this bounded window, uniformly in I. Summing cube volumes proves the bound, with no differentiation of the frequency measures. This verifies the ordered grid limit and specifies an additional rate if one tried to take both limits together. It does not assert that the actual Wilson refinement obtains this norm or this prescribed limit rate.

## 3. Pass an exact compact Wilson thermal line, not a fitted density

Put identical, independent periodic two-dimensional compact SU(2) Wilson cylinders in spatial cells of a three-dimensional array, with translation acting by cell permutation. This is a disconnected test geometry, **not** the connected four-dimensional Wilson action. Each cell uses the genuine gauge-projected character transfer in the [compact exact model](2026-12-10-compact-wilson-thermal-bohr-arithmetic.md); see [Diakonov–Petrov, §4, Eq. (21)](https://arxiv.org/pdf/hep-th/9912268#page=9) for the established 2D Wilson character expansion. At any original finite cell regulator the normalized physical transfer is the direct tensor product. The ordered cell limit has energies \(E_n=\kappa n(n+2)\), \(\kappa>0\), and \(Z_B=\sum_n e^{-B E_n}\). The local gauge-invariant source \(\chi_2\) has a genuine forward \(n=1\to3\) thermal line at \(12\kappa\), of weight \(e^{-3\kappa B-12\kappa}/Z_B\) in the earlier one-unit anchored convention. Its vacuum line is instead \(8\kappa\). Choose the annulus and fixed frequency window to include \(12\kappa\) and exclude \(8\kappa\) and \(16\kappa\). No continuum dispersion is inserted.

All positive-frequency cross-source coefficients outside common support cells vanish exactly, at every finite array and temporal regulator. A matrix element of one local mark changes only states in that mark's spatial support; a disjoint mark cannot give that same positive-energy transition in the product eigenbasis. The partition factors for every spectator cancel exactly; the fixed supported source's total mass is bounded by its norm squared in the original anchored positive spectral convention, independent of the array size. Thus the infinite translation limit has finite support in x and satisfies \(K_1<\infty\), including this positive excited-state line at every lattice momentum. A source \(F_y+\eta F_{y+x_0}\) gives the genuine Fourier factor \(1+\eta^2+2\eta\cos(p\cdot x_0)\). The compensated integrated line is cubic although no pointwise-in-momentum frequency density exists. A bounded fixed finite-cell source, including one that couples several compact degrees within its own support, obeys the same finite-range argument. No mass has been inferred from a gap in the fitted fluctuation dynamics or from independence between nearby fields on the actual 4D lattice.

## 4. Sharpness of the weighted input and the genuine remaining obstacle

Fix an interior annulus frequency \(q_*\) with \(\chi(q_*)>0\). In the class of positive measures take the flat line
\[
 \gamma_r(1+\cos(p\cdot x_r))\,\delta_{\omega_r}(d\omega)\,\frac{d^3p}{(2\pi)^3},
 \qquad |x_r|=r\to\infty,\quad \gamma_r=(1+r)^{-\alpha}.
\]
Its \(K_\alpha\) stays bounded. This momentum dependence is also realized, up to a fixed positive constant, by an amplitude-scaled sum of two translated exact cell marks at separation r, with cell line \(12\kappa_r=\omega_r\). The tested source support need not stay fixed in this sharpness family; do not transfer the family to the literal fixed native stress.

Set \(\delta=c/r\) with a fixed small \(c>0\), and choose \(\omega_r=q_*+O(1/r)\) so the phase \(r\omega_r\) aligns as follows. For \(s=\delta u\) on the fixed support of \(L_1\),
\[
 r\sqrt{\omega_r^2-\delta u}
    =r\omega_r-\frac{c u}{2q_*}+O(r^{-1})
\]
uniformly. The oscillating term in the compensated statistic is \(\gamma_r\delta/r\) times the imaginary part of \(e^{ir\omega_r}\int L_1(u)e^{-icu/(2q_*)}du\), up to the fixed positive cutoff factor and a relative \(o(1)\) error for an aligned nonzero value. Its Fourier integral is nonzero for all sufficiently small \(c>0\) by the first nonzero second moment of \(L_1\). Choose the phase to make its imaginary part positive. The constant-in-p term is only \(O(\gamma_r\delta^3)\) and cannot cancel. Thus the actual order is \(\gamma_r\delta/r\asymp\delta^{2+\alpha}\) in this family. In particular no better dyadic rate from a uniformly bounded \(K_\alpha\) at the endpoint \(\alpha=1/2\) is available by this argument alone.

The [previous gapped transfer obstruction](2026-12-10-annular-sideband-thermal-cancellation.md) put its thermal atom at a **single fixed momentum**. That does not contradict this result: its Fourier coefficients are not absolutely summable. The exact array calculation shows why the objection has to concern the actual momentum-resolved source, not just the existence of individual thermal lines. On connected Wilson pages localized source matrix elements may keep long neutral correlations in a **frequency-restricted** variation norm, even if typical fields or several time moments are harmless. The needed bound concerns those surviving components; it cannot be assumed from exponential connected decay, since that would be circular here. Maxwell, log-soft vacuum spectra, singular thermal backgrounds and hidden states are not ruled out. Next test the actual restricted spatial coefficient norm or a genuinely interacting substitute; do not refine the disconnected cell example. The inverse-5/2 moment, null exclusion and common physical mass gap remain open.

[Reproducible fixture](verify-annular-angular-thermal-smoothing.mjs): 28 independent angular quadratures, 504 discrete translation checks, and four positive long-distance phase tests approaching the predicted nonzero coefficient. These audit the Fourier and scale calculation, not a Wilson simulation or a separate referee.

# Spatially localized Wilson deformations: exact rest calibration and its cost

December 21 UTC · Track A1/A3/C/D1 · original periodic spatial SU(2) Hamiltonian, ordered continuous-time setting. Test whether spatial support avoids the blind spot of the [balanced timing estimate](2026-12-21-wilson-finite-pulse-mean-separation.md) without needing an ambient estimate.

## 1. Exact zero-momentum projection at every physical frequency

Let \(\Lambda_{\rm sp}\) be the periodic spatial torus of \(V\) sites, \(M_x=\gamma/4\) times the sum of the plaquette prices incident at the four corners counted per anchor site (equivalently \(M_x=(\gamma/4)\sum_{p:x\in p} h_p\)). Then \(\sum_xM_x=\gamma U\). Define \(F_w=\sum_x w_x M_x\) for a deterministic real spatial profile \(w\), and \(F=V^{-1/2}\sum_xM_x\). The actual normalized signed rest source agrees with \(2F\) up to sign and an affine function of \(H\) on every strictly positive Bohr pair. There is no such equality for a nonconstant signed kinetic-minus-magnetic packet, which is not substituted here.

For any nonnegative bounded positive-frequency filter \(u\), use the original Gibbs pairing
\[
 \langle A,C\rangle_u=\sum_{E_j>E_i}
 (p_i-p_j)u(E_j-E_i)\,\overline{A_{ij}} C_{ij}.
\]
Use joint physical translation and energy eigenvectors, or simply note that translations commute with \(H,\rho_B\) and the difference filter, including within all equal-energy blocks. The group average \(\mathcal P_0\) over spatial translations is the self-adjoint orthogonal zero-momentum projector in this semidefinite pairing. At fixed finite regulator all \(M_x\) are bounded and both thermal factors are unchanged. Thus
\[
 \mathcal P_0 F_w=\frac{\sum_xw_x}{\sqrt V}F,\qquad
 \langle F,F_w\rangle_u=\frac{\sum_xw_x}{\sqrt V}\|F\|_u^2,\qquad
 \|F_w\|_u^2=\frac{|\sum_x w_x|^2}{V}\|F\|_u^2
        +\|(1-\mathcal P_0)F_w\|_u^2 .
\]
These exact statements include all common hot energies and every strictly positive difference, however small. The mixed readout does remove every nonzero momentum exactly, with no restriction on moving-mode singularities. The price is that it still measures the actual global observable \(F\) on one leg. The auto-response lower comparison comes with the identical squared geometric coefficient and does not require some guessed covariance length.

Among probes supported on at most \(m\) sites with unit \(\ell^2\) profile, the maximum geometric fraction \(|\sum w|^2/V\) is \(m/V\), attained by the untapered constant profile on those sites. Allowing negative or oscillating weights makes no improvement; a mean-zero deformation sees none of the exact rest signal in this mixed pairing. Thus even exact positivity of the patch shell upper bound cannot certify the complete rest shell at a smaller multiplicative budget than \(V/m\) without a further restriction on the spectral covariance. Calibrating the packet by a factor \(\sqrt V/|\sum w|\) is an exact source change, not a free probe normalization.

## 2. An original-period pressure certificate cannot hide this calibration

The actual static spatial perturbation \(\int_0^B F_w(t)\,dt\) has plaquette coefficients \(a_p=\frac14\sum_{x\in p}w_x\) in the [support-priced signed path bound](2026-12-21-wilson-supported-signed-coupling-profile.md); constants may absorb \(\gamma\) exactly as in that note. These coefficients obey the **signed** identity \(\sum_p a_p=3\sum_x w_x\), since each cubic site belongs to twelve plaquettes and each face has four corners. Hence \(\sum_p |a_p|\ge3|\sum w|\), without needing any lack of local sign cancellations. In any fixed time tile the absolute-tile amplitude cost \(S_{\rm slice}\) is the sum of maxima over assigned spatial tiles. Each tile contains at most a numerical constant \(C_4\) assigned faces, so \(S_{\rm slice}\ge C_4^{-1}\sum_p |a_p|\). Multiply by the number \(M\) of original time tiles for a time-static change. A packet calibrated so that its spatial zero-momentum component equals \(F\) has \(|\sum w|=\sqrt V\); its explicit absolute-budget expression is at least \(3M\sqrt V/C_4\), independent of how supports and signs were chosen. At a strength \(|z|\ll1/(M\sqrt V)\) this obstruction to a small **certificate** goes away, but extracting a response derivative divides by the same strength. This is a lower bound on the comparison theorem's debit expression, **not** a lower bound on the actual Wilson likelihood divergence.

For completeness a nonlinear averaged-source statement follows just from original periodic translation symmetry: if \(X_w=\int F_w\), then
\[
 \log\mathbb E_B e^{z(\sum w/\sqrt V)\int F}
 \le \log\mathbb E_B e^{zX_w}
\]
by pointwise exponential convexity over translates and equality of their original laws. It keeps the nonzero mean exactly and has the same calibration. It does not compare a locally deformed Gibbs state to the global one, or identify their second derivatives as equal. This distinguishes two spatial strategies: a mixed original-law measurement can isolate rest but needs a global leg; a normalized patch-only auto-measurement has unavoidable geometric dilution given just this information.

## 3. Sharp control and implication for the research route

On a translation-invariant array of independent identical three-level cells with energies \(0,E,E+\delta\), \(E\ge1\), take just the self-adjoint excited-doublet swap at every site as the magnetic-like mark. Its state has a unique vacuum with gap \(E\), exact onsite retarded locality, no stationary mark, and a strictly positive thermal line at \(\delta\) with weight \((e^{-BE}-e^{-B(E+\delta)})/(1+e^{-BE}+e^{-B(E+\delta)})\). For a filter supported on this line its spatial spectral covariance is a scalar multiple of the identity, so a unit packet can only place fraction \(m/V\) in the projected rest part even though there are no spatial long-range correlations at all. This realizes sharp geometric dilution at arbitrarily low physical frequency without invoking a gapless vacuum or the already established massive scattering edge. The opposite geometry, a covariance supported in pure spatial zero momentum, would saturate the comparison rest-versus-patch and makes \(V/m\) the best universal upper recovery factor from *one* patch. The latter is an algebraic kernel statement, not a proposed Wilson covariance. The two controls test different claims.

The exact mixed formula means spatial support avoids the balanced pulse's vanishing at zero **only** if it keeps a nonzero spatial mean and pays the global leg or calibration. It gives no information that the retained original stress has the desired inverse-\(5/2\) moment. Stop trying to recover a volume-free exact-rest statement from a small support debit alone. A usable next step must bound the mixed source response with that global leg, or prove interacting spectral covariance beyond the positive momentum projection. No change to the actual Wilson lattice spacing or period, and no proof of a mass gap.

[Internal replay](verify-wilson-spatial-patch-rest-calibration.mjs): 268,736 exact Cauchy, cyclic averaging, and positive-circulant quadratic-form identities. The native source and spectral comparison are analytical.

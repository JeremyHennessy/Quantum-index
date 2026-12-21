# Fixed physical clustering and a vacuum gap do not pay the timelike thermal rest shell

December 21 UTC · Track A C/D1 · single-species relativistic massive comparator. The positive-frequency floor is at **exactly zero spatial momentum**, not on a moving spacelike cut. It survives exact removal of the zero-Bohr plateau and comes from common energies close to a fixed \(2m\), not an arbitrarily high-energy resonance. This constrains what a fixed-physical-block Wilson clustering estimate would actually have to prove.

## Statement and limits

Use a free real relativistic scalar of mass \(m>0\) in three spatial dimensions with the original period \(B\), and the fixed local source \(O=:\phi^4:_0\), Wick ordered in the vacuum. In a periodic cube take the rest Fourier source with \(V^{-1/2}\) normalization. Take the spatial-volume limit first. At fixed \(B\), let the positive frequency shell \([\eta,2\eta]\) shrink. The forward shell is of order \(\eta\), and the KMS commutator shell is of order \(\eta^2\). More precisely for \(B m\ge1\), \(0<\eta\ll m\), and \(B\eta\le1/2\), taken uniformly,
\[
 S_{\rm fwd}\asymp_m \eta B^{-7/2}e^{-2Bm},\qquad
 S_{\rm comm}\asymp_m \eta^2 B^{-5/2}e^{-2Bm}.
\]
A vacuum vector made from the unchanged score has four particles and threshold at least \(4m\). The equal-time connected thermal correlation in this example decays exponentially at fixed physical separation as that separation grows. Neither property implies the commutator shell needed for the inverse fifth. This is not the Yang–Mills stress trace, nor does it invalidate an actual vacuum-first or source-specific estimate. [Prior moving two-leg floor](2026-12-15-wilson-moving-thermal-soft-floor.md) is spacelike and excludes one-particle scattering from the rest positive continuum; it does not cover this two-to-two channel. General thermal cuts are standard; compare [Brandt, Das, Espinosa, Frenkel and Perez](https://arxiv.org/abs/hep-th/0607196). The bound here is a scoped project falsification test, not a priority claim.

## Exact nonzero rest cut

The thermal Wick expansion of the unchanged vacuum mark is \(O=:\phi^4:_B+6d_B:\phi^2:_B+3d_B^2\), where \(d_B=\langle:\phi^2:_0\rangle_B\) is finite. The two nonconstant chaoses are mutually orthogonal in the thermal two-point function (Wick contractions across the marks only, of unequal orders); the constant contributes only a plateau. In the fourth chaos each orientation assignment gives \(4!=24\) cross contractions and there are \(\binom42=6\) assignments with two legs in each direction, so their coefficient is \(144\). Equivalently it is \(\binom42^2(2!)^2=144\) using normal-mode matrix elements. Every branch in the forward Wightman measure is nonnegative. The quadratic thermal chaos has only the plateau and the pair channel above \(2m\) at rest. The four-creation channel is above \(4m\). Three incoming to one outgoing cannot have positive energy difference at fixed total momentum. No lower bound below uses the exact-frequency-zero subspace.

For total momentum \(P\), energy \(E\), and \(e(p)=\sqrt{|p|^2+m^2}\), define \(\Phi_2(P,E)\) with the product of \(d^3p/[(2\pi)^3 2e(p)]\), the spatial constraint \((2\pi)^3\delta^3(P-p_1-p_2)\), and energy \(\delta(E-e(p_1)-e(p_2))\). Lorentz invariance of this measure and direct radial integration in its pair rest frame give
\[
 \Phi_2(P,E)=(16\pi^2)^{-1}
    \sqrt{1-\frac{4m^2}{E^2-|P|^2}}\ {\bf1}_{E\ge E_*(P)},\qquad E_*=\sqrt{4m^2+|P|^2}.
\]
In the rest frame the derivative in the energy delta is \(2|p|/e(p)\); substituting leaves \(|p|/(16\pi^2 e(p))\). At zero transfer spatial momentum the two independently integrated pairs have this same \(P\) and energies \(E,E+\omega\). Their Bose factor is \(e^{-BE}\prod_{i=1}^4(1-e^{-B e_i})^{-1}\), so it is between \(e^{-BE}\) and \((1-e^{-Bm})^{-4}e^{-BE}\), relative error \(O(e^{-Bm})\) as \(B\to\infty\). The absolute cutoff is therefore genuinely a common-pair energy, not a fictitious gap between individual oscillator levels. The unweighted integral (constant \(144\), with \(d^3P/(2\pi)^3\)) compares both ways to the exact interacting-test comparator density:
\[
 I_B(\omega)=\int d^3P\int_{E_*}^\infty e^{-BE}
                     \Phi_2(P,E)\Phi_2(P,E+\omega)\,dE.
\]
The finite-volume shell converges to the cuts: compact momentum restrictions give ordinary Riemann convergence since the two positive shell boundaries have Lebesgue measure zero, and the incoming exponential, energy relation and polynomial phase space control the tails. At positive \(\omega\) these are different energies; deleting diagonal or equal-energy rows cannot delete this contribution.

## The cooling debit

Put \(\ell=E-E_*\). For \(0\le\omega\le B^{-1}\), extract \(e^{-BE_*}\) and use \(u=B\ell\), \(P=\sqrt{m/B}\,y\). Near the origin the product of the two square roots in the pair factors is comparable to \(\sqrt{\ell(\ell+\omega)}/m\); obtain a uniform lower bound by \(u\in[1,2],\ |y|\le1\). Globally the squared square-root factor is at most \((2E_*\ell+\ell^2)/(4m^2)\), and the same bound with \(\ell+\omega\) works on the other leg. Since \(E_*-2m\ge c_m\min(|P|^2,|P|)\), the upper integral pays all common energies and scales by \(\asymp_m B^{-7/2}e^{-2Bm}\). Dominated convergence at \(\omega=0\) gives the more precise coefficient for \(I_B\):
\[
 \lim_{B\to\infty}B^{7/2}e^{2Bm} I_B(0)
 =(16\pi^2)^{-2}\,8\pi^{3/2}\sqrt m,
\]
as \(B(E_*-2m)\to |y|^2/4\), \(B\) times the product of square roots tends to \(u/m\), and \(\int_0^\infty u e^{-u}du=1\). This is a right-hand density, not an atom at zero. The one-to-three branch would require \(m^2+2\omega E+\omega^2\ge9m^2\), i.e. \(E\ge(8m^2-\omega^2)/(2\omega)\). Three-body phase space is bounded by a polynomial in invariant energy (decompose into an intermediate pair with invariant mass between \(2m\) and \(\sqrt{s}-m\), and use the bounded two-body factors). The remaining one-particle momentum integral has polynomial Jacobian. With Bose factors bounded as above this gives an exponentially smaller \(e^{-c_m B/\omega}\) bound after absorbing a polynomial into half the thermal exponential, uniformly in the stated range of \(B,\eta\). This justifies the two-sided estimate for the **full** original mark. The detailed-balance multiplier \(1-e^{-B\omega}\asymp B\eta\) on the shell gives the commutator estimate.

A direct coordinate check of spatial decay: the free finite-period two-point function is an imaginary-time sum of the massive Euclidean kernels on images \(nB\). At separated equal times each image is bounded, for spatial radius \(\ge1\), by \(C_m e^{-c_m\sqrt{r^2+n^2B^2}}\). Summing using \(\sqrt{r^2+n^2B^2}\ge(r+|n|B)/\sqrt2\) and Wick expanding already gives exponential connected decay of the original mark. This does not bound its low-frequency response.

In particular a dyadic inverse-fifth term at fixed period is of order \(\eta^{-3}\) with a positive period-dependent coefficient. If instead the period is chosen per shell as \(B=(\alpha/m)\log(1/\eta)\) in fixed units, \(\alpha>0\), the test term has order \(\eta^{2\alpha-3}(\log(1/\eta))^{-5/2}\). The comparator cost is unsummable for \(\alpha<3/2\) and summable for \(\alpha\ge3/2\), including the logarithmic endpoint. This is **not** a recommendation to retime the original finite-period Wilson measure or identify a shell-dependent family with a single spectral measure.

[Reproduction](verify-rest-timelike-two-particle-thermal-floor-2026-12-21.mjs) runs 50,630 numerical/arithmetic checks, including independent radial quadrature approaching the analytical cold coefficient, exact kinematic form evaluated in two ways, and the critical cooling power. The analytic derivation, not quadrature, establishes the bounds. No Wilson spectral inequality was closed. The required next comparison must control the actual original signed-source matrix elements between nearly equal positive energies (or prove the exact vacuum comparison with its correct limit order), not merely fixed-block spatial clustering, plateau deletion, or the timelike momentum selector.

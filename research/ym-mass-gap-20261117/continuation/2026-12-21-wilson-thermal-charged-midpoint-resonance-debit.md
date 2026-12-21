# The ultra-near charged midpoint contribution is locally summable at the original thermal period

December 21 UTC · Track A C/D1 · actual continuous-time compact SU(2) spatial Wilson Hamiltonian, unchanged finite-volume Gauss Gibbs state. This bounds a specified part of the original signed scalar response, including high common energies, without using a charged gap there. The wider intermediate charged band and normalized spatial coherence are still open.

## Native identity and exact midpoint weighting

Use \(H=aK+\kappa W\), \(K=-\Delta\) on unit-round links and \(D_\alpha\) a skew-adjoint unit invariant derivative on one link. \(F_\alpha=D_\alpha W\) is the literal magnetic force, \([H,D_\alpha]=-\kappa F_\alpha\), and \([F_\alpha,D_\alpha]=-D_\alpha^2W\) on the smooth core. Thus
\[
 \kappa\Delta W=\sum_\alpha [[H,D_\alpha],D_\alpha].
\]
Every elementary face has four link factors and fundamental Laplacian eigenvalue 3 per link, so \(\Delta W=12(N_p-W)\). For \(S=(aK-\kappa W)/\sqrt V\), all strictly positive Bohr matrix entries are therefore exactly those of \((6\sqrt V)^{-1}\sum_\alpha[[H,D_\alpha],D_\alpha]\). This is the shifted-metric normalization in the [corrected native force identity](2026-12-21-wilson-exact-charged-force-localization.md). Each derivative sends a physical state to its actual tail adjoint sector. The formula does not assert a relative lower bound on charged energy above an arbitrary high physical thermal input.

In a positive shell \(\eta\le E_i-E_j\le2\eta\), the intermediate charged energy \(E_b\) occurs in the coefficient \(E_i+E_j-2E_b\). Let \(c_{ij}=(E_i+E_j)/2\), \(0<r\le\eta\), and \(\chi\in C_c^\infty([-1,1])\), even, equal to one on \([-1/2,1/2]\). The precise contribution to be estimated uses this coefficient times \(\chi((E_b-c_{ij})/r)\) with the **same** two ordered \(D_\alpha\) matrix elements. This keeps the cancellation at the exact energy midpoint, not at either endpoint. Denote this one-link-component shell array by \(M_{\alpha,r}\). All weights below are those of the original \(H\), \(p_j=e^{-BE_j}/Z_B\); a harmless global energy shift leaves the formulas unchanged.

## Small midpoint cost at all common energies

Use disjoint external energy cells of width \(r\). On an output/input cell pair \((I,I')\) allowed by the shell, put in one charged spectral projector \(Q\) containing the interval of radius \(2r\) about the midpoint of the two cell centers. It includes every intermediate energy for which the cutoff contributes. Let \(g(y)=-2y\chi(y)\). The matrix multiplier \(r g((E_b-c_{ij})/r)\) has an absolutely integrable Fourier representation. Each Fourier mode is a product of the charged phase \(e^{itH_Q/r}\) and the two external phases \(e^{-itH_I/(2r)},e^{-itH_{I'}/(2r)}\). All are unitaries on their original ranges. This is the basic separated-symbol argument for multiple operator integrals, cf. [Peller, Chapter 2](https://arxiv.org/abs/1509.02803); no abstract unproved operator-Lipschitz conclusion is used.

Set \(d_I=\|D_\alpha P_I \rho_B^{1/4}\|_{S_4}\) on each physical cell. Each frequency mode sandwiched by \(\rho_B^{1/4}\) on both exterior legs factors into these two bounded \(S_4\) pieces and a contraction through \(Q\); the sign from \(D_\alpha^*=-D_\alpha\) is irrelevant to the norm. Thus the rectangular Hilbert–Schmidt norm is bounded by \(C_\chi r d_I d_{I'}\). Restricting matrix entries to the true shell only decreases this Hilbert–Schmidt norm. In that shell changing from the two \(1/4\) thermal powers to the single incoming \(1/2\) power costs at most \(e^{B\eta/2}\) in norm, since the weight ratio is \((p_j/p_i)^{1/4}\). At most \(C(1+\eta/r)\) partner cells occur for each input or output. Summing, with \(d_I^2d_{I'}^2\le(d_I^4+d_{I'}^4)/2\), needs no number of occupied bins, absolute energy projection, band rank, or another partition function. The exact pinching budget is
\[
 \sum_I d_I^4
 =\sum_I\sum_{i,j\in I}\sqrt{p_i p_j}
             |(D_\alpha^*D_\alpha)_{ij}|^2
 \le \operatorname{Tr}\rho_B(D_\alpha^*D_\alpha)^2 .
\]
The last inequality uses \(\sqrt{p_i p_j}\le(p_i+p_j)/2\) and then enlarges the sum over the second physical state. \(D_\alpha^*D_\alpha\) need not itself preserve Gauss for one component; the unrestricted physical-to-full sum can only enlarge it, yielding the displayed true local marginal. The cell products are well-defined on finite-energy eigenvectors; a finite number of cells proves the bounds first and monotone summation with the finite marginal justifies removal of that cutoff.

After applying original detailed balance only on the external positive shell, the earned one-component bound is
\[
 \left(\sum_{\eta\le E_i-E_j\le2\eta}
    (p_j-p_i)|M_{\alpha,r;ij}|^2\right)^{1/2}
 \le C_\chi e^{B\eta/2}\sqrt{\min(1,B\eta)}\,
         \sqrt{r(r+\eta)}\,
         \big(\operatorname{Tr}\rho_B(D_\alpha^*D_\alpha)^2\big)^{1/2}.
\]
Constants absorb the factor two in the detailed-balance window. This bounds a subset of *charged intermediate* amplitudes in the complete signed neutral response, not a neutral spectral threshold.

## Consequence and exactly what remains

The [original Gibbs electric-label estimate](2026-12-18-wilson-thermal-electric-label-exponential.md) gives a uniform bound \(C_{B_0}\kappa\) on the last square-root factor for \(a=(2\kappa)^{-1}\), large \(\kappa\), and \(B\ge B_0>0\): the derivative commutes with its own link Casimir, and its fourth moment is bounded by a fixed fourth moment of the highest-weight label with thermal scale \(\sqrt\kappa\). This is the only input concerning local electric occupation; it does not identify electric labels with the physical energies in the cut. At any fixed \(B,\kappa\), taking dyadic \(r=\eta^{3+\varepsilon}\) in fixed energy units yields a squared inverse-fifth debit \(O_{\chi,B,\kappa}(\eta^\varepsilon)\) per component, even though charged transitions can occur near arbitrarily high common \(E_i,E_j\). It also applies to any finite spatial linear combination at its explicit \(\ell^1\) coefficient cost. For the homogeneous original rest mark, a bare triangle over components costs \(O(\sqrt V)\) in amplitude; this is not a volume-uniform result for that mark. The previous [smooth exterior force-cone estimate](2026-12-21-wilson-center-two-quench-cone.md) controls a different finite-time representation and cannot automatically be assigned to this narrowing midpoint cutoff, whose Fourier times grow as \(r^{-1}\).

The sharp issue is the physically relevant **wider middle intermediate band** and the genuinely connected spatial summation. The small midpoint contribution proved here must not be used to assume that the remaining charged resolvent can be replaced by the vacuum charged floor at high common energies. Maxwell and massive thermal scattering retain genuine neutral weight; nothing here rules those signals out.

[Reproduction](verify-wilson-thermal-charged-midpoint-resonance-debit-2026-12-21.mjs): 19,960,718 exact elementary checks of energy-cell coverage, the midpoint support enlargement, thermal arithmetic-mean inequality, and dyadic power. The analytic separated-symbol and original Gibbs estimates, not this discrete replay, establish the bound.

# Native Wilson sign agreement reveals a slower even singlet

December 7 UTC · Track A C/D1. In the **homogeneous compact two-square strip**, the product of two consecutive endogenous plaquette-contrast signs detects the slow even singlet which is exactly absent from either sign separately. Its coefficient is nonzero in the fixed-graph weak-coupling limit. The same detected singlet couples to the actual spatial plaquette-action sum. Neither external sign pins nor asymmetric couplings are used.

## Exact transfer reduction for two-slice readout

Use the [stationary, vacuum-normalized homogeneous Wilson strip](2026-12-07-native-two-square-exterior-sign-budget.md) with Markov transition Q and invariant ground law μ. The sign \(\chi=\mathrm{sgn}\,\beta[(1-\operatorname{Re}U)-(1-\operatorname{Re}V)]\) is odd under the exchange of the two shared-edge squares. Use the endogenous block observable \(B_t=\chi_t\chi_{t+1}\), which is even under that exchange, and define \(g=\chi Q\chi\). Reversibility makes \(g\) the conditional mean of either adjacent block at its inside endpoint. For nonoverlapping blocks with ℓ steps between their inside endpoints, Markov conditioning gives
\[
\operatorname{Cov}(B_0,B_{\ell+1})
 =\langle g-\mu(g),\,Q^\ell(g-\mu(g))\rangle_\mu .
\]
For \(\ell\ge1\) the blocks are disjoint. On the physical invariant space \(g\) is even, and its overlap with the leading even excited state \(\varphi_e=\psi_e/\psi_0\) is
\[
d_\beta=\langle\varphi_e,\chi Q\chi\rangle_\mu
       =\langle\psi_e,\chi T\chi\psi_0\rangle .
\]
The original sign's two-point function is exactly odd, with its first pole at \(r_{o,\beta}<r_{e,\beta}\). We prove that \(d_\beta\) is uniformly nonzero for sufficiently large β; parity alone would not prove it.

## Nonzero even overlap with the original sign readout

The weighted chart and physical spectral separation from the [fixed-graph calculation](2026-12-07-two-square-boundary-parity-leak.md) apply at fixed spatial width. Transfer convergence in norm, eigenfunction convergence in \(L^2\), and bounded chart sign multipliers converging strongly give convergence of the displayed exact \(d_\beta\). For the multiplier, convergence holds off the Gaussian null set \(X\cdot Y=0\); the same estimate applies to each sign in the joint matrix element. In the Gaussian ground law choose unit-variance coordinates: \(X,Y\) are independent three-color vectors, with two independent one-step OU maps having coordinate correlations \(\rho_x=(5-\sqrt{21})/2\) and \(\rho_y=(7-\sqrt{45})/2\). The first even singlet is \((|X|^2-3)/\sqrt6\). Let \(X'\) and \(Y'\) be the next slice.

Given \(X,X'\), the two signed projections of \(Y,Y'\) are centered bivariate normals with correlation \(\rho_y\widehat X\cdot\widehat X'\). Their sign product expectation is \((2/\pi)\arcsin(\rho_y\widehat X\cdot\widehat X')\). To derive the formula directly, rotate the two representing unit vectors in the isotropic plane; disagreement covers angular fraction \(\arccos(c)/\pi\) for correlation c.

Given \(R=|X|=r\), rotate \(X\) to the first direction, and couple the future \(X'\) across all r with the same standard normals \(Z_1,Z_2,Z_3\). The cosine equals
\[
\frac{\rho_x r/\sqrt{1-\rho_x^2}+Z_1}
{\sqrt{(\rho_x r/\sqrt{1-\rho_x^2}+Z_1)^2+Z_2^2+Z_3^2}}.
\]
It is strictly increasing in r almost surely because \(Z_2^2+Z_3^2>0\). The arcsine is strictly increasing as well since \(\rho_y>0\). Therefore the conditional sign agreement \(h(r)\) is strictly increasing. Its covariance with \(R^2\) is strictly positive: for independent \(R,\widetilde R\), the product \((R^2-\widetilde R^2)(h(R)-h(\widetilde R))\) is positive almost surely. This proves a strictly positive limiting \(d_\infty\), not just a numerical overlap. It also identifies why prior single signs fail: a time-local product encodes magnitude information about the relative field without retaining either sign on its own. If either coordinate persistence coefficient vanishes, this mechanism instead gives zero overlap.

## Decay with the actual compact eigenvalue and spatial action link

For large β the slow even eigenpair is simple and separated from the other centered even eigenvalues by a uniform relative factor θ<1. Bounded \(g\) and the overlap give
\[
\operatorname{Cov}(B_0,B_{\ell+1})=
 d_\beta^2 r_{e,\beta}^{\ell}+O((\theta r_{e,\beta})^{\ell}),
 \qquad d_\beta\longrightarrow d_\infty>0.
\]
The exact compact rate tends to \(\rho_x^2\approx0.04356076\), slower than the single-sign rate tending to \(\rho_x\rho_y\approx0.03045069\). No interchange of separation with the weak-coupling limit is needed for this uniform relative spectral comparison.

For an actual action-source check use \(H=\beta(2-\operatorname{Re}U-\operatorname{Re}V)\) on a slice. Its centered leading even matrix element \(a_\beta=\langle H,\varphi_e\rangle_\mu\) tends to \(v_x\sqrt6/2>0\), where \(v_x\) is the original relative-mode ground variance before scaling to unit variance. This follows from \(H\to(v_x|X|^2+v_y|Y|^2)/2\) in the weighted ground chart. For a block an ordinary gap of ℓ steps away, \(\operatorname{Cov}(H_0,B_\ell)=a_\beta d_\beta r_{e,\beta}^\ell+O((\theta r_{e,\beta})^\ell)\), by the same spectral split and uniformly bounded ground \(L^2\) norm of H. Thus the collective even signature is not a consequence of an ad hoc seam perturbation: it occurs in the exact same homogeneous Wilson law and is visible to the literal spatial sum. H is not the full signed and physically normalized stress trace.

## Checks and limit

The independent fixture checks the bivariate angular formula by angular integration, the monotonic conditional profile on a numerical grid, and the radial Gaussian overlaps at two numerical resolutions (2,413 checks; \(d_\infty\) numerically about 0.006526). The monotonicity proof establishes the sign independently of quadrature. The decay proof assumes only the already established fixed-strip compact spectral comparison; no fixed-physical-distance conclusion follows. Gaussian models also permit this composite transmission, so it is a negative control against borrowing the odd-sector rate for collective or trace estimates. The next decisive question concerns a true wider spatial separator or a native spatial-minus-temporal source cancellation, not further variations of a sign threshold on this fixed strip.

[Verification fixture](verify-native-two-square-sign-agreement-even-mode.mjs).

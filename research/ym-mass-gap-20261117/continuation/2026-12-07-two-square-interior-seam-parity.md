# Interior Wilson seams: parity conversion and the retained-sign covariance

December 7 UTC · Track A C/D1. On the actual compact shared-edge two-square strip, keep both endpoint preparations exactly symmetric. One interior asymmetric pair of spatial prices cannot pass the slower even channel down a symmetric section to these odd endpoint observables. Two separated asymmetric slices can, and reversing one asymmetry reverses the sign of the slower connected term. In a reflection-symmetric mixture which retains a shared sign, the exterior-mean contribution has a nonzero plateau even though the two conditional connected responses decay. The sign mixture is a comparator made from actual compact Wilson laws, **not a claim about the typical exterior of the homogeneous law**.

## Set-up and exact one-slice identity

Use the gauge-invariant transfer and notation of [the shared-edge study](2026-12-07-two-square-boundary-parity-leak.md). Let T denote the compact isotropic transfer divided by its maximum eigenvalue; let S swap U,V. End vector a=M (take its L² norm to be one) and observable F=β[(1−Re U)−(1−Re V)] remain unchanged. Put W=a∧Fa. Changing the two spatial plaquette prices at just one interior slice from β,β to β(1−ε),β(1+ε) inserts multiplication by exp(εF). With one ordinary step on each side, its transfer is Jε=T exp(εF) T. All prices are positive for |ε|<1. No temporal weight is deleted. Write P=∧²T and Bε=∧²Jε. They act in the wedge of the physical simultaneous-conjugation invariant space. The compact parity identities are SJS=J with the sign reversed, and (∧²S)W=−W.

The exact connected numerator for one seam with m,n ordinary steps around J is ⟨P^m W,Bε P^n W⟩; divide by the square of the corresponding unmarked amplitude. This is the determinant of the two-by-two matrix of marked and unmarked amplitudes, not an uncentered correlator. Both long sections have odd wedge states regardless of ε. This proves exclusion from both sections for one seam, including arbitrary fixed ε in a compact subinterval where J is defined. It does not assert that an internal vertex of the seam is odd.

## Two slices transmit the even state

With m ordinary steps outside each seam and ℓ between the seams, set Yε=Bε P^m W and hε=Jε T^m a. The normalized connected response is
\[
C_{\varepsilon,\delta}=\frac{\langle Y_\varepsilon,P^\ell Y_\delta\rangle}{\langle h_\varepsilon,T^\ell h_\delta\rangle^2}.
\]
Because \(Y_{-\varepsilon}=-(\wedge^2 S)Y_\varepsilon\) and \(h_{-\varepsilon}=S h_\varepsilon\), equal signs give a sum of two nonnegative wedge-sector norms in the numerator; opposite signs give the odd norm minus the even norm. This is an exact compact identity at all m,ℓ. The unmarked amplitude is strictly positive and cannot change the sign.

Write \(e=\psi_0\wedge\psi_e\), \(o=\psi_0\wedge\psi_o\), with the isolated compact parity eigenvectors from the preceding study. The compact ratios \(r_e>r_o>0\) tend to \(0.0435607626\) and \(0.0304506927\), with a uniform relative margin in the corresponding wedge parity sectors. The two actual amplitudes, for β and m sufficiently large and |ε| sufficiently small, obey
\[
|\langle o,Y_\varepsilon\rangle|\asymp r_o^m,\qquad
|\langle e,Y_\varepsilon\rangle|\asymp |\varepsilon|r_o^m .
\]
Indeed \(r_o^{-m}P^mW=\langle o,W\rangle o+O(\theta^m)\) with \(\langle o,W\rangle\) bounded away from zero. In the odd coefficient the zero-tilt multiplier is \(r_o^2\). In the even coefficient the derivative at zero is, on the leading incoming vector, \(r_e r_o\langle\psi_e,F\psi_o\rangle\). On the fixed Gaussian limit of the chart this matrix element is a positive multiple of \(E[(|X|^2-E|X|^2)(X\cdot Y)^2]=2\cdot3\, v_X^2 v_Y>0\), where \(v_X,v_Y>0\) are one-coordinate ground-density variances. The even incoming-to-outgoing map vanishes exactly at zero tilt, so that the \(O(\theta^m)\) incoming remainder enters the even coefficient multiplied by |ε|. For uniform differentiation, absorb \(\exp(\varepsilon F/2)\) into each of the two dressed kernels in J. The total positive spatial weights at that slice dominate \(F^k\), \(k\le 3\), in the squared kernel integrals for ε in a sufficiently small fixed interval. The fixed-graph weighted chart estimate then gives convergence and uniform bounds for the differentiated sandwiched kernels in Hilbert–Schmidt norm. The induced wedge operators inherit the bounds. In particular the full even projection of \(Y_\varepsilon\) is \(O(|\varepsilon|r_o^m)\); a pointwise Taylor expansion of an undressed transfer is not needed.

Let \(H_\varepsilon=\langle\psi_0,h_\varepsilon\rangle\); it is bounded below uniformly and does not change under sign reversal. The denominator is \(H_\varepsilon^4(1+O(r_e^\ell))\) for either sign pairing, by the ordinary spectrum. With \(g_i=|\langle i,Y_\varepsilon\rangle|^2/(H_\varepsilon^4r_o^{2m})\), this yields the relative-scale expansion
\[
C_{\varepsilon,\pm\varepsilon}=r_o^{2m}
  [g_o r_o^\ell\ \pm\ g_e r_e^\ell+
  O(\theta^\ell(r_o^\ell+\varepsilon^2r_e^\ell))],
\]
uniformly in large m,ℓ and β, with \(g_o\asymp1,\ g_e\asymp\varepsilon^2,\ \theta<1\). Use θ enlarged to include the denominator error. For opposite signs the response becomes negative past \(2\log(1/|\varepsilon|)/\log(r_e/r_o)+O(1)\); no uniqueness of a sign change is asserted. The ordinary end segments still pay the odd attenuation \(r_o^{2m}\). The displayed ratios are exact compact ones, not substituted Gaussian ratios at growing separation.

## Averaging symmetry is not a bound on retained means

Choose a prescribed shared random sign ζ=±1 equally likely before sampling the **normalized** two-seam Wilson law, with both signs ζε. The joint mixture is exactly S-symmetric. Both ambient endpoint means vanish. At fixed m, as ℓ→∞, ordinary transfer projection gives the conditional left mean
\[
M_\varepsilon=\frac{\langle T^m Fa,J_\varepsilon\psi_0\rangle}{\langle T^m a,J_\varepsilon\psi_0\rangle}.
\]
The right conditional mean is identical. Reflection gives \(M_{-\varepsilon}=-M_\varepsilon\). Derivative of the numerator at zero is \(\langle T^{m+1}Fa,F\psi_0\rangle\). Its leading term is \(r_o^{m+1}\langle Fa,\psi_o\rangle\langle\psi_o,F\psi_0\rangle\), both overlaps having a strictly positive Gaussian limit in the same phase choice. Higher odd modes have a uniform relative margin. Uniform sandwiched derivatives bound the remainder by \(O(|\varepsilon|^3r_o^m)\) in the numerator (oddness removes the second derivative). Hence \(|M_\varepsilon|\asymp|\varepsilon|r_o^m\). The first term of the total covariance, the expectation of conditional connected responses, tends to zero. The second term tends to \(M_\varepsilon^2\asymp\varepsilon^2 r_o^{2m}\). Thus a reflection-invariant averaged law can have a nonzero retained-mean plateau. For opposite signs constrained by the same ζ it is negative. As a separate control, annealing independent signs **at the unnormalized Boltzmann-factor level** replaces J by its sign-even average, which commutes with S and introduces no parity conversion. This last construction is not averaging separately normalized laws. The distinction is necessary when attempting to use a symmetry of the exterior.

## Limits and checks

The independently computed four-variable Gaussian precision fixture verifies both slow signs, the absence of the slow channel with just one seam, and the exact Wick coefficient (7,328 checks). It is an ordered fixed-geometry control; the determinant and parity arguments establish the compact statement. Double conversion and a latent sign can also occur in Gaussian or gapless models and do not prove mass generation. The seams are prescribed; the mixture does not establish that such a sign survives under the actual native exterior distribution, or that it can be neglected. The selected fixed two-square observable is not the full stress trace, and neither its ratios nor this plateau imply a bound on physical invariant mass. The next meaningful test must use an endogenous correlated exterior in an actual homogeneous coupling geometry, or a source-relative estimate excluding such transmission, rather than another deterministic seam adjustment.

[Independent fixture](verify-two-square-interior-seam-parity.mjs).

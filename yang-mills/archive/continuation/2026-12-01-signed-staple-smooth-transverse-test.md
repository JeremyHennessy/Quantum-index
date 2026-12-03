# The signed staple source retains the leading smooth transverse field

This is a diagnostic of the exact [signed-source heat-bath identity](2026-12-01-signed-wilson-staple-source-checkerboard.md). The disappearance of the scalar heat-bath term does **not** cancel the leading long-wavelength electric or magnetic curvature. The argument is for a smooth connection embedded in a commuting subgroup of SU(2); it is not a typical weak-coupling estimate.

For a selected i-link e with midpoint x, move its unit quaternion to identity by multiplying each staple by the inverse of the actual link in the same commuting circle. Label the phases of the resulting six unit numbers by \(b_{k,\pm}\), \(k\ne i\). They are the oriented plaquette fluxes with orientations chosen by the common staple link orientation. In a fixed smooth Abelian connection, using exact link line integrals,
\[
b_{k,\pm}=\pm a^2 F_{ki}(x)+O(a^3),\qquad
b_{k,+}+b_{k,-}=O(a^3).
\]
This is Stokes plus the displacement of the two oppositely oriented adjoining plaquettes by \(\pm a\hat k/2\). More precisely the paired squared sum is \(2a^4 F_{ki}^2+O(a^6)\) for fixed smooth derivatives, because the \(O(a^3)\) terms in the two phases are equal up to \(O(a^4)\). The common sign convention per k does not affect these conclusions. Let \(\delta=\arg\sum_{k,\pm}e^{i b_{k,\pm}}\); then \(\sigma=6+O(a^4)\), \(\delta=O(a^3)\). The true one-link conditional mismatch is \(1-c_p=1-\cos(b_p-\delta)\).

Use constant star weights \(w_{0,\pm}=1\), \(w_{k,\pm}=-1/2\) for spatial \(k\ne i\). Since their sum is zero,
\[
\begin{split}
\sum_p w_p[(1-\cos(b_p-\delta))-(1-\cos b_p)]
&=(1-\cos\delta)\sum_p w_p\cos b_p-\sin\delta\sum_p w_p\sin b_p\\
&=O(a^6).
\end{split}
\]
Here \(\sum w_p\sin b_p=O(a^3)\) by the opposite-staple cancellation, and \(\sum w_p\cos b_p=O(a^4)\). Consequently the scalar-free conditional star response at this one smooth input is
\[
\beta r_1(\beta\sigma)
\left\{a^4\left(F_{0i}(x)^2-\frac12\sum_{k>0,\ k\ne i}F_{ki}(x)^2\right)+O(a^6)\right\}.
\]
On dividing by \(\beta a^4\) and letting a go to zero and \(\beta\) go to infinity it retains the displayed quadratic form, rather than acquiring an extra infrared derivative. In the full checkerboard sum at constant weight the density of active links for each i is 1/2, and the two magnetic counts reproduce the overall signed \((|E|^2-|B|^2)/2\) classical density. This uses only proper local incidence, not a stress-renormalization claim. For general nonconstant test, the separate residual radial second-difference term in the preceding note has not been removed at the physical normalization.

For example choose only \(A_i(x)=\sin(k\cdot x)\), with \(k_i=0\); this is a transverse Abelian plane wave. A purely temporal \(k\) gives a positive local electric response away from its nodes, while a nonzero purely spatial \(k\) transverse to i gives a negative magnetic response. Thus the individual longitudinal frame cancellation and scalar heat-bath cancellation are compatible with a nonzero local classical transverse signal. This is not a claim about decay of a Gaussian field or a nonzero vacuum overlap in quantum Yang–Mills.

A stable squared-sine evaluation checked 120 configurations (24 choices of frequencies and phase, spacings \(1/8\) through \(1/128\)); the maximum \(|\mathrm{projected}-\mathrm{bare}|/a^6\) over this finite set was 41.24. The analytic estimate is independent of the finite checks.

**Decision.** There is no automatic extra long-wavelength factor from this local conditional projection itself. The decisive next problem is a **statistical** estimate of the signed pair-loop correlations in the original vacuum. A promising concrete test is whether spatially integrating the true stress source at zero momentum is an exact lattice energy Ward term or needs a separate cutoff-dependent adjustment; any such cancellation must then be distinguished from the nonzero-spatial-momentum probes used to see the massive stress thresholds. No physical gap or absence of a gap is established here.

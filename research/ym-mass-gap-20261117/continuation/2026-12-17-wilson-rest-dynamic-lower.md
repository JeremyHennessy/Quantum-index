# A uniform strictly dynamic component of the original weak Wilson rest mark

December 17 UTC · Track A D1 · actual finite periodic three-dimensional spatial SU(2) Wilson Hamiltonian in the continuous-time, fixed-spatial-lattice convention. The preceding [two-dimensional torus control](2026-12-17-wilson-torus-static-sector-control.md) could carry only stationary covariance. Here the **whole original** homogeneous signed Wilson rest mark cannot be stationary: its true positive-frequency first moment has a volume-uniform positive lower bound in the stated cold weak-coupling regime. The proof uses the original compact law and no rectangular chart, source replacement, spectral truncation or assumed physical gap. It is a nonvanishing result, not the required infrared upper bound.

## 1. A two-sided original-law inequality

With the conventions of the [first-moment upper bound](2026-12-17-wilson-weak-rest-fsum.md), put \(H=T+\kappa W,\ T=-a\Delta,\ a=(2\kappa)^{-1}\), and \(M=2\kappa W/\sqrt V\). Here \(V\) is the number of spatial sites, \(W=\sum_p(1-\operatorname{Re}U_p)\), and there are \(3V\) plaquettes with four distinct links each. The signed rest mark differs from \(M\) by a multiple of \(H\) and at most an overall sign in this convention, so it has exactly the same strictly positive-frequency spectral weights. These are the standard compact spatial [Kogut–Susskind variables](https://doi.org/10.1103/PhysRevD.11.395). The original finite-volume state may be the physical Gibbs state or the physical vacuum. Denote by \(\mu\) the positive oriented commutator measure, \(m_j=\int_{(0,\infty)} w^j\mu(dw)\).

Use normalized physical eigenstates as full product-Haar functions on the gauge-invariant subspace. For smooth individual eigenstates integration by parts gives
\[
 \langle\Delta W\rangle=-2\operatorname{Re}\langle\nabla W\,\psi,\nabla\psi\rangle .
\]
Sum with the actual Gibbs weights (or take the vacuum), and apply Cauchy–Schwarz to the combined thermal and coordinate integral, not separately in distant regions. All terms converge at positive period by finite-volume compact heat trace and bounded \(\nabla W,\Delta W\). Hence
\[
 |\langle\Delta W\rangle|^2
 \le \frac{4}{a}\langle T\rangle\langle|\nabla W|^2\rangle .
\]
For the unit quaternion link metric, \(\Delta W=12(3V-W)\). This is exact: the real quaternion coordinate has Laplace eigenvalue \(-3\) on each incident link, and there are four incident links for a plaquette. The exact original sum rule is \(m_1=a\langle|\nabla M|^2\rangle=(2\kappa/V)\langle|\nabla W|^2\rangle\). Combining the two identities yields
\[
 m_1\,\frac{\langle T\rangle}{V}
 \ \ge\ 36\Big(3-\frac{\langle W\rangle}{V}\Big)^2.
\]
It also holds in the product form if \(\langle T\rangle=0\), without dividing by zero. No positive cross covariance, convexity of the ground law or lower bound on a mixed Hessian was assumed. The derivative identity keeps all colors and the true exterior, including compact exceptional configurations.

Write \(\mathcal E=\langle H\rangle/V\). Since \(T,W\ge0\), the prior upper bound and the new lower bound imply
\[
 \frac{36(3-\mathcal E/\kappa)_+^2}{\mathcal E}\ \le\ m_1\ \le\ 64\mathcal E
\]
when \(\mathcal E>0\). The actual earlier energy estimate is \(\mathcal E\le C\) in the vacuum and \(\mathcal E\le C[1+B^{-1}\log(2+\kappa/B)]\) at physical transfer period \(B\) **in these lattice units**. Therefore for \(\kappa\) sufficiently large, at \(B\ge b\log(2+\kappa)\) with fixed \(b>0\) or in the vacuum, there are constants \(0<c_b\le C_b\) independent of spatial volume and \(\kappa\) with \(c_b\le m_1\le C_b\). This does not assert uniform cooling or that local energies are physical excitation thresholds. At a fixed \(B\) the displayed nonuniform energy estimate may instead deteriorate with \(\kappa\).

## 2. The activity is visible before the ultraviolet limit

The [actual third-moment upper bound](2026-12-17-wilson-rest-third-moment.md) gives \(m_3\le C_{3,b}\) on the same states. There is a finite lattice-frequency \(\Lambda_*=\sqrt{2C_{3,b}/c_b}\) such that \(\int_{(0,\Lambda_*]}w\,\mu(dw)\ge c_b/2\), since the upper tail is at most \(\Lambda_*^{-2}m_3\). In particular this dynamical signal is not all at arbitrarily large energy differences. It is also not all stationary, which has exactly zero first moment. This interval has **no lower edge away from zero**. The original positive three-harmonic estimator with resolution \(r>0\) satisfies
\[
 \frac{c_b}{2(\Lambda_*^2+r^2)(\Lambda_*^2+4r^2)(\Lambda_*^2+9r^2)}
 \ \le\ D_{\rho,r}\ \le\ \frac{C_b}{36r^6}.
\]
This time operator sees a strictly positive signal on the unmodified original law, at fixed regulator, uniformly in volume. Pointwise comparison of the kernel with \(w\) on the interval suffices; do not infer a physical spectral gap from strict positivity of a regulated measurement. Likewise for \(s\ge0\), Jensen applied to the probability measure \(w\mu/m_1\) gives
\(\int w^{-s}\mu(dw)\ge m_1(m_1/m_3)^{(s+1)/2}\) in the extended sense, since its mean of \(w^2\) is \(m_3/m_1\). This is only a **lower** bound on the target inverse moment.

## 3. Referee controls and next use

The exact two-dimensional torus mark from the previous control is a row-transfer **diagonal sector mark**, not this three-spatial-dimensional multiplication mark; the theorem does not turn its stationary covariance into a transition. A massless or locally gapped spectator model can satisfy a positive finite first moment and finite third moment without a gap inference. A measure \(\epsilon^{-1}\delta_\epsilon\) has unit first moment, third moment \(\epsilon^2\), and diverging inverse fifth \(\epsilon^{-6}\): this falsifies any inference of soft-weight suppression from our two-sided sum rule. Adding a fixed nonzero-frequency line allows even a third moment bounded away from zero in that countertest. No parity, dense-state coverage or source calibration on the physical weak path is furnished. Rescaling frequency by \(c\) and source amplitude by \(Z\) changes \(m_1\) by \(c|Z|^2\); a lattice lower bound does not establish nonvanishing of the continuum-normalized mark.

Independent check: 13,227 assertions. Direct quaternion rotations check the face trace, gradients, and Laplace factors; independent Haar class quadrature on a one-face trial checks the integrated derivative identity, while varied positive spectral fixtures test the regulated lower bound and inverse-moment direction, including collapsing lines. The proof is analytic on the actual compact Wilson Hamiltonian; the fixtures do not simulate its vacuum spectrum.

What changed: the original whole-source response is demonstrably **not merely stationary or exclusively ultraviolet** on the weak Wilson lattice. What remains is the upper bound on its small-positive-frequency share, its allocation to retained exterior covariance, and the exact physical normalization. The next target is a genuine estimate distinguishing the small positive frequencies inside \((0,\Lambda_*]\), not stronger bounds on integrated moments or another proof of nonvanishing. No inverse-5/2 upper estimate, positive threshold or mass-gap result.

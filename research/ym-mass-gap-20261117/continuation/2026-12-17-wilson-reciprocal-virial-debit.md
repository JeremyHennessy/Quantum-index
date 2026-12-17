# Symmetric magnetic lowering forces a reciprocal Gauss-sector kinetic debit

December 17 UTC · Track A C/D1 · actual finite periodic spatial SU(2) Wilson magnetic potential and electric Dirichlet form, continuous time. The obstruction applies even to nonlocal deformations and to averaging a map with its inverse. It rules out a uniform all-state inexpensive change of variables, not an estimate projected onto the true low-energy band.

## Setup and theorem

Let \(\mathcal M=SU(2)^{\rm links}\) have product Haar measure and the product bi-invariant metric with unit Cartan generator of fundamental eigenvalues \(\pm i\). Let \(W=\sum_p(1-\frac12\mathrm{ReTr}\,U_p)\) count unoriented elementary plaquettes once, and \(\mathcal E(u)=a\int|\nabla u|^2dU\), \(a>0\), be the actual electric quadratic form. No weak-coupling quadratic replacement of the Hamiltonian is made. See the original [Kogut–Susskind Hamiltonian formulation](https://doi.org/10.1103/PhysRevD.11.395).

Take a smooth diffeomorphism \(T\) of \(\mathcal M\) commuting with gauge transformations and spatial translations and fixing the identity configuration \(I\). It may be nonlocal, and it need not preserve Haar. Put \(T_+=T,T_-=T^{-1}\), define \(J_\pm\) as the positive Haar Jacobians (relative to the Riemannian density), and use the unitary physical pullbacks
\[
 \mathcal U_\pm u(x)=J_\pm(x)^{1/2}u(T_\pm x).
\]
The Jacobians are invariant since gauge transformations act by isometries and preserve Haar. Work at one nonzero axis Fourier pair \(\{\theta,-\theta\}\) with \(\theta\ne-\theta\) modulo the reciprocal lattice. Let \(G_\theta\) be the longitudinal gauge-gradient subspace and \(V_\theta=G_\theta^\perp\) in that real Fourier pair. Use unit \(v\in V_\theta\), and \(U(s)=\exp(sv)\) linkwise, a bona fide compact configuration. If
\[
 m=\lim_{s\to0}\frac{W(TU(s))+W(T^{-1}U(s))}{2W(U(s))},
\]
then \(m>0\) and
\[
 \sup_{u\in C^\infty(\mathcal M)^{\rm Gauss},\,\mathcal E(u)>0}
 \frac{\tfrac12(\mathcal E(\mathcal U_+u)+\mathcal E(\mathcal U_-u))}{\mathcal E(u)}
 \ \ge\ \frac1m .
\]
In particular, lowering by fraction \(\delta>0\) even after inverse averaging forces a symmetric kinetic ratio at least \((1-\delta)^{-1}\). Any uniform upper ratio \(1+\varepsilon\) therefore permits at most \(\varepsilon/(1+\varepsilon)\) fractional lowering in this test.

## 1. The original magnetic Hessian and the exact quotient

At \(I\) Wilson's compact magnetic potential has Hessian \(d_1^*d_1\), with \(d_1\) the plaquette incidence curl. This follows by expanding each actual ordered four-link holonomy to first order in Lie algebra; since the real normalized trace near identity is \(1-\frac12|\xi|^2+O(|\xi|^4)\), the quadratic energy uses precisely that first derivative. On the Fourier pair under test \(d_1^*d_1=\lambda P_{V_\theta}\), \(\lambda=2-2\cos\theta>0\). For example with momentum along \(i\), only curls on \(ij\) planes survive and each transverse component contributes a copy of the same squared \(i\)-difference.

Equivariance and \(T(I)=I\) imply \(T(gI)=gI\) on the entire pure-gauge orbit, so its derivative fixes \(G_\theta\) pointwise. Translation commutation prevents mixing other Fourier pairs. The derivative therefore induces an invertible transverse block \(A\) on the Euclidean quotient, and the inverse induces \(A^{-1}\). The exact magnetic limit is \(m=(\|Av\|^2+\|A^{-1}v\|^2)/2\); \(\lambda\) cancels. In particular no physical Hamiltonian energies have been equated with \(\lambda\).

## 2. Weighted pullbacks and actual Gauss-singlet probes

For either sign, the coefficient of the leading term in the electric energy of \(\mathcal U_\pm(\chi e^{iN W})\), divided by \(N^2\), is
\[
 \int |\chi(y)|^2\,\big|dT_\pm(T_\pm^{-1}y)^*\,\nabla W(y)\big|^2 a\,dy .
\]
This follows by the chain rule and the exact Jacobian cancellation after changing variables. Terms involving derivatives of \(\chi\) and of the square-root density are lower order at each fixed box and fixed cutoff; one can also use the averaged real sine/cosine probes. The denominator similarly tends to \(\int|\chi|^2|\nabla W|^2 a\,dy\). For fixed small \(s\ne0\), \(\nabla W(U(s))=s\lambda v+O(s^2)\) in smooth product coordinates. This vector is horizontal along the actual orbit because \(W\) is invariant. The two integrand ratios with denominator \(|\nabla W|^2\) are continuous nearby and constant on that orbit. Choose smooth nonzero invariant cutoffs supported in arbitrarily small invariant neighborhoods of the orbit, e.g. by averaging a nonnegative small bump over the compact gauge group. Localize after \(N\to\infty\) at fixed \(s\), then send \(s\to0\). This avoids assuming the quotient is smooth at \(I\) or trying to prescribe a horizontal covector at its singular orbit.

The Gauss-sector supremum is consequently at least \(k=(\|A^*v\|^2+\|(A^{-1})^*v\|^2)/2\). The adjoints are actual transverse restrictions: a covector annihilating the gauge directions still annihilates them under pullback, because the derivative fixes those directions. No estimate uses nonphysical oscillatory tests.

## 3. Reciprocal inequality and negative controls

The reciprocal pairings \(\langle Av,(A^{-1})^*v\rangle=\langle A^{-1}v,A^*v\rangle=1\) give
\[
 k\ge\tfrac12\big(\|Av\|^{-2}+\|A^{-1}v\|^{-2}\big)\ge m^{-1}.
\]
The second step is the arithmetic/harmonic inequality. The estimate is sharp as transverse matrix algebra: \(A=\left(\begin{smallmatrix}0&r\\-r^{-1}&0\end{smallmatrix}\right)\), \(v=e_2\), gives \(m=r^2\), \(k=r^{-2}\) and determinant one. This establishes sharpness of the reciprocal bound given the compressed differential, not construction of a preferred global nonlinear Wilson deformation. It also demonstrates why Haar or symplectic-volume analogues alone do not cancel the debit. Maxwell in the same wavelength band has the identical reciprocal obstruction, so this is not a mass-generation effect.

## Consequence

The [microscopic virial obstruction](2026-12-17-wilson-local-gauge-virial-obstruction.md) forbids even order-one magnetic response from bounded shrinking stencils. The present result pays the next independent test: making the map nonlocal to restore substantial symmetric magnetic lowering still cannot give \(o(1)\) **uniform** relative electric-form cost, even after inverse averaging and restricting to Gauss singlets. The restriction \(T(I)=I\) and a leading coherent-mode lowering are essential; this is not a statement about all framed translations based at nonflat fields. The probe uses arbitrarily high electric frequencies to detect the required all-state norm, and therefore cannot refute a true low-band weighted inequality. No low-frequency stress upper bound, no inverse spectral moment and no common gap follow. Pivot to an estimate for unchanged *dynamic* magnetic correlations, or demonstrate genuinely state-weighted compensation in the actual low transfer band; do not construct another uniformly controlled deterministic dilation variant.

The companion exact arithmetic fixture checks reciprocal pairings, the gain/debit product, rational equality cases and direct periodic incidence. All verification here is internal.

# Ultrasoft auxiliary score is removable against sharp physical bands

December 15, 2026 UTC · Track A C/D1 · base 68674361fc4d53c9436524f8c99756a5aaeec766. Retain the exact compact SU(2) Wilson hot position–momentum law and original period/order of limits of the [radial posterior reduction](2026-12-15-wilson-hot-radial-posterior-reduction.md). Let \(R(U)=\mathbb E[\mathbb E[M(U)\mid r]\mid U]\) be its full signed retained source at finite \(T\), \(L\) the lattice width, \(N=L^3\). No changes to the flow, physical frequencies, action or source.

**Result.** For the exact hot interacting generator \(\mathcal L_z\), the derivative \(\mathcal L_z R\) has an exact score split \(F_{\rm soft}+F_{\rm hard}\), separating *only* the score columns below auxiliary threshold \(L^{-2}\). It satisfies
\[
   \|F_{\rm soft}/\sqrt N\|_2 \le C zT^2 L^{-1/2}.
\]
This bounds the force in honest \(L^2\), including when the test is the actual sharp physical spectral projection. In particular if \(I\subset\{u:\eta\le |u|\le\ell\}\) with \(\eta>0\), then
\[
 N^{-1/2}\|E_I R-(\mathcal L_z|_I)^{-1}E_I F_{\rm hard}\|_2
 \le C zT^2/(\eta\sqrt L).
\]
Thus after infinite spatial volume at fixed positive hot band distance from zero, the soft debit vanishes. The surviving hard force and deep infrared at fixed interaction remain open. Inverse-band notation is bounded spectral calculus on \(I\) only.

## 1. Use rarity before allowing any test to concentrate

On the positive-definite chart for \(A_U=D_U^*D_U\), write the true score as in the [uncapped score lemma](2026-12-15-wilson-hot-posterior-score.md). Let \(K=D_UA_U^{-1/2}\), \(J[a]=(\delta_aD_U)A_U^{-1/2}\). Replacing \(J[a]\) by \(J[a]1_{(0,L^{-2}]}(A_U)\) in the centered Gaussian quadratic form defines a linear functional \(g_{\rm soft}(U)\cdot a\) after covariance against the retained mark \(G(r)=\mathbb E[M(U)\mid r]\), with its original score sign. The complement defines \(g_{\rm hard}(U)\), and their sum is \(\nabla R\). No derivative of the cutoff is taken; mixed soft–hard quadratic terms are included by linearity.

Let \(s(U)^2=\operatorname{Var}(G\mid U)\) and \(X(U)=\max_y \mathrm{Tr}_y[A_U^{-1}1_{(0,L^{-2}]}(A_U)]\). The same Gaussian Hilbert–Schmidt estimate, taking a supremum over unit link vectors at this fixed \(U\), gives
\[
   |g_{\rm soft}|^2 \le 2s(U)^2 X(U).
\]
The key trade is not an assumption on the physical test. The full, unchanged source itself satisfies a deterministic *extensive* bound. The [radial reduction’s mark estimates](2026-12-15-wilson-hot-radial-posterior-reduction.md) bound each local angular mean by \(C zT^2\) uniformly in all genuine links and momenta, and the bounded-incidence count of terms is \(O(N)\). Conditional expectation contracts the essential supremum twice; hence \(s(U)\le C N z T^2\) everywhere needed. Although not uniform in \(N\), this cost can be paid: the [four-plaquette result](2026-12-15-wilson-hot-auxiliary-ultrasoft.md) gives \(\mathbb E X\le\sum_y\mathbb E m_{<L^{-2}}(y)\le C L^{-4}\). No factorization of the rare event, the marked variance, or the physical test is used.

In canonical compact link variables, the derivative of a configuration function along the actual hot Hamiltonian flow is \(2p\cdot\nabla R\) (the compact-link Hamiltonian convention is classical; cf. [Kogut and Susskind](https://doi.org/10.1103/PhysRevD.11.395) and [Boguslavski et al., Hamilton equations](https://doi.org/10.1140/epjc/s10052-024-12725-6)). Set \(F_\bullet=2p\cdot g_\bullet(U)\). The conditional momentum covariance is exactly \(\mathsf P_U/2\), with \(\mathsf P_U\) the *true* Gauss projection, hence
\[
   N^{-1}\|F_{\rm soft}\|_2^2
    = 2N^{-1}\mathbb E|\mathsf P_U g_{\rm soft}|^2
    \le 4N^{-1}\mathbb E[s(U)^2 X(U)]
    \le C(zT^2)^2 L^{-1}.
\]
The earlier sufficient \(L^{12}\) assumption on the test is not needed for this actual bounded local-sum source. The result is also valid for a fixed-scale locally finite marked sum with the same pointwise extensive bound, but no unrestricted conclusion follows for general unbounded radial tests.

## 2. Justify the physical generator rather than differentiating across a singular chart

At fixed finite torus, the conditional Gaussian density yields smooth \(R\) in \(U\) on \(A_U>0\), even with only bounded measurable \(G\): differentiate the normalized Gaussian integral on compact subsets of that chart. Under the stationary, genuine Hamiltonian flow the chart is not left in a finite time interval almost surely. To see this, fix one rooted pin \(\kappa_y(U)\) of the four-plaquette proof. It is Lipschitz on the compact finite link product (the norm of four matrix displacements is uniformly Lipschitz and taking the infimum over a fixed sphere preserves that constant). If \(A_U\) has a null vector, parallel transport makes its length constant and nonzero across the connected torus; the rooted holonomies fix its value, so \(\kappa_y=0\). On any compact time interval, restrict to paths whose pin Lipschitz constant is at most a fixed \(B\ge1\). This restriction exhausts all trajectories as \(B\to\infty\) because the flow curves are smooth and the momenta are finite on compact intervals at each finite torus; the magnetic forces are bounded. A hit of zero on such a path forces \(\kappa_y\le h\) at a deterministic grid time of spacing \(\le h/B\). Stationarity and the actual \(\Pr(\kappa_y\le h)\le C h^6\) give a union bound \(O_B(h^5)\), tending to zero. Take the countable union over integer \(B\) and intervals.

The hard contribution is in \(L^2\) at every finite torus because its pointwise score cost is bounded by \(C s(U)\) and \(\mathsf P_U\le1\); the soft contribution is in \(L^2\) by the estimate above. The ordinary pathwise chain rule therefore gives the \(L^2\) integral identity \(R\circ\Phi_z^t-R=\int_0^t(F_{\rm soft}+F_{\rm hard})\circ\Phi_z^s\,ds\). Strong continuity of the stationary Koopman unitary group follows first for bounded continuous observables by dominated convergence and then by density and unitarity. Applying it to the integrand identifies the \(L^2\) generator and validates the spectral inverse on \(I\). The null space is not inverted and no commutation of a spatial, posterior or Gaussian projection with \(E_I\) is used.

## 3. Remaining physical obstacle

The already established strict-band comparison for the **original** \(S_{\rm rest}\) now has two explicit errors: \(Cz^{10/9}\) from the radial reduction at \(T=z^{-2/9}\), and \(Cz^2T^2/(\eta\sqrt L)\) from deleting this score column in the retained term \(2z R\). Neither error estimates \(E_I F_{\rm hard}\), compares auxiliary eigenvalues to physical Bohr energies, nor yields the inverse-5/2 moment at fixed coupling. Controlling \(\|\mathcal L_zR\|\) alone gives a positive frequency moment, not an inverse moment. An abstract log-soft density \(C/[u\log^2(1/u)]\) at small positive \(u\) has finite mass and all positive moments but fails the required inverse moment; hidden states and massless transverse Maxwell remain controls. The finite-width proof removes genuinely soft auxiliary contributions against a sharp physical test, not actual soft physical states. It does not address nonzero physical momentum, the ultraviolet physical ray, or the full stress-trace gap.

Next: engage the surviving *hard-column source* with a genuine magnetic response/cancellation. This result exhausts the need to tune the auxiliary small-eigenvalue exponent for fixed positive hot-band windows.

[Verification fixture](verify-wilson-hot-sharp-auxiliary-score-2026-12-15.mjs): 1,508 independent Gaussian score-split, mixed-term, scale and inverse-window arithmetic checks. The analytical chain-rule argument, not the fixture, establishes the physical-domain assertion. No external refereeing.

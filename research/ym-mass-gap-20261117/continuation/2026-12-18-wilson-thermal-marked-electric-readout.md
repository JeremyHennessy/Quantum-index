# A source-weighted local electric cut for the original real-time Wilson Gibbs readout

December 18, 2026 UTC · Track A A2/C–D1. Original compact spatial \(SU(2)\) Wilson Hamiltonian after ordered time refinement, unchanged physical Gauss Gibbs law and all common thermal energies. The previous local pressure estimate now controls the electric-label tail of an **actual marked thermal vector after arbitrary real time**, not just an unmarked marginal or a vacuum/low absolute-energy band. The weighted cost uses the original mark's squared weight and Dirichlet heating; in particular a genuinely rare smooth marked field is not charged as if it were present with probability one. This is a local readout approximation and does not bound the unchanged ordinary low-frequency stress signal.

## 1. Exact energy and entropy bookkeeping for a smooth Wilson mark

Let \(\rho=e^{-BH}/Z_H\), \(B\ge B_0>0\), \(H=-a\sum_e\Delta_e+\kappa W\), \(a=(2\kappa)^{-1}\), on the physical Gauss space of the finite regulator in the [local electric pressure theorem](2026-12-18-wilson-local-electric-energy-readout.md). Use a bounded real smooth gauge-invariant multiplication mark \(F\), with its actual units, and \(M=2\|F\|_\infty\). If \(F=0\) all ensuing estimates are trivial. Put \(f=F/M\), \(g=\sqrt{1-f^2}\), \(p=\rho(f^2)\), so \(0<p\le1/4\) unless the marked vector is zero. Set \(\tau_f=f\rho f/p,\ \tau_g=g\rho g/(1-p)\) as states for the purpose of the comparison. These states are not substituted for the original Gibbs law in the source measurement. Their mixture \(\sigma=f\rho f+g\rho g\) is exactly the average of the two unitary conjugates by \(f+ig\) and \(f-ig\), because the cross-pulse terms cancel. Entropy concavity therefore gives \(S(\sigma)\ge S(\rho)\). All multipliers and pulses are gauge invariant.

The exact product rule gives a form identity
\[
 fHf+gHg-H=a(|\nabla f|^2+|\nabla g|^2),\qquad
 |\nabla f|^2+|\nabla g|^2\le\frac{4}{3M^2}|\nabla F|^2.
\]
The magnetic potential commutes with both pulses, and the first derivative terms cancel because \(f^2+g^2=1\). This is a local heating price, not the extensive total energy. Smooth bounded multipliers preserve the common form domain. At fixed regulator the original Gibbs energy is finite, so both marked states and their mixture have finite energy and entropy; the latter follows by Gibbs variational comparison at a smaller positive inverse temperature. No summation over eigenvectors outside the physical space is introduced.

For the noncommutative relative entropy \(D\), write the exact decomposition
\[
 pD(\tau_f\|\rho)+(1-p)D(\tau_g\|\rho)
   =D(\sigma\|\rho)+S(\sigma)-pS(\tau_f)-(1-p)S(\tau_g).
\]
The last three terms are the ordinary Holevo mixing information. Their upper bound \(h_2(p)=-p\log p-(1-p)\log(1-p)\) follows directly from \(\sigma\ge p\tau_f,\,(1-p)\tau_g\) and operator log monotonicity (regularize the logarithm on kernels). This uses standard quantum entropy algebra, e.g. [Petz's quasi-entropy framework](https://math.bme.hu/~petz/pdf/32quasi.pdf), not an originality claim. Since the mixture entropy did not decrease, \(D(\sigma\|\rho)\le B\,a\,\rho(|\nabla f|^2+|\nabla g|^2)\). Discard the nonnegative relative entropy of the other branch, obtaining
\[
 pD(\tau_f\|\rho)\le \frac{4B a}{3M^2}\rho(|\nabla F|^2)+h_2(p).
\]
If \(\tau_f(t)=e^{itH}\tau_f e^{-itH}\), the left side is unchanged for every real \(t\), because the reference is stationary and entropy is invariant. This explains why the estimate needs neither a global low-energy sector nor a second bound growing with propagation time.

## 2. Apply the established local Wilson pressure to the *marked* state

For a prescribed set of links \(A\), let \(K_A=-a\sum_{e\in A}\Delta_e\), \(J_A=K_A+\kappa\sum_{e\in A}D_e\) with the unchanged staple excesses, and \(q\) the fixed number of colors in the previous local pressure proof. Its exact same-period estimate is
\[
 \log Z_{H-J_A/(2q)}-\log Z_H\le \frac{C_{B_0}(1+B)}q |A|.
\]
For any admissible state \(\tau\) test the **same** form-deformed partition with \(\tau\). Nonnegativity of the relative entropy to its Gibbs state gives
\[
 \frac B{2q}\operatorname{Tr}(\tau J_A)
 \le D(\tau\|\rho)+\log Z_{H-J_A/(2q)}-\log Z_H .
\]
In particular this holds for \(\tau_f(t)\) at every \(t\), whose finite full energy is conserved. Combine the two inequalities and undo the rescaling. With \(\alpha_t(F)=e^{itH}Fe^{-itH}\) and \(Q_{\Lambda,A}=\mathbf1_{[0,\Lambda]}(K_A)\), obtain
\[
\begin{split}
 \|(1-Q_{\Lambda,A})\alpha_t(F)\rho^{1/2}\|_{\rm HS}^{2}
 &\le \Lambda^{-1}\operatorname{Tr}[\alpha_t(F)\rho\,\alpha_t(F)J_A]\\
 &\le \Lambda^{-1}\!\left[
   C_{B_0}(1+B^{-1})|A|\,\rho(F^2)
   +\frac{8q}{3} a\,\rho(|\nabla F|^2)
   +\frac{2q}{B}M^2 h_2(p)\right].
\end{split}
\]
The constant \(C_{B_0}\) may be enlarged but is independent of exterior volume, \(\kappa\) in the prior large-coupling regime, time, cut radius, common Gibbs energy, and the supplied source scale. The precise \(|A|\) remains. At fixed regulator the bound is also valid along arbitrary late cooling. It is **not** a claim of an exponential kinetic moment or independent rotor decorrelation. The operator studied is the actual Gibbs marked vector on the full gauge Hilbert space.

If \(F\) and its derivatives are supported in an event of original Gibbs probability \(\epsilon\), and \(\||\nabla F|\|_\infty\le C_F M\) on that support, then \(\rho(F^2)\le M^2\epsilon/4\) and \(h_2(p)\le (\epsilon/4)[1+\log(4/\epsilon)]\). For example this uses the actual smooth exceptional multiplier and its fixed-stencil derivative support in the [rare-rest argument](2026-12-18-wilson-rare-rest-aggregation.md). The entire cut price is then at most
\[
 \frac{C M^2\epsilon}{\Lambda}
       \left[(1+B^{-1})|A|+a+B^{-1}(1+\log(4/\epsilon))\right]
\]
with constant depending also on the fixed derivative budget. The \(\epsilon\) factor is not lost even though the marked state evolves and can leave its pointwise rare support. This is genuinely different from applying the older unmarked reduced-state estimate after multiplication by a supremum norm.

## 3. Consequence for the actual signed two-time measurement

Let \(E_F\) denote the bracket in the display for \(F\), and \(E_G\) that for a second real mark \(G\). For unaltered times \(t,s\), inserting the keep projection once between the two actual operators changes the original expectation by at most
\[
 \left|\rho\big(\alpha_t(F)(1-Q_{\Lambda,A})\alpha_s(G)\big)\right|
 \le \Lambda^{-1}\sqrt{E_F E_G}.
\]
Indeed this is the Hilbert–Schmidt inner product of the two rejected Gibbs marked vectors, and uses their two relative budgets, not an operator norm times the ambient volume. The corresponding commutator error is no more than twice the same bound. Integrate with the original bounded \(L^1\) odd time window to compare any actual finite packet in the [two-packet signed rest readout](2026-12-18-wilson-two-packet-exact-momentum.md), keeping its cross signs. The error is \(1/\Lambda\) rather than the single-state \(1/\sqrt{\Lambda}\) estimate when both marked ends have been paid. This is comparison with one intermediate finite-rank operator on the region \(A\). It does **not** stop the full thermal spectrum, constitute a projected semigroup, or assert that the projected comparison alone has a positive KMS spectral measure. Large packets still pay their actual \(\rho(F^2)\), derivative and entropy budgets; no uniform long-distance covariance is supplied by this step.

The binary information price cannot be removed in general. In a commuting two-state Gibbs example, an event of weight \(p\) can be selected with zero energy injection; its conditional state has relative entropy \(\log(1/p)\), so \(p\log(1/p)\) is a necessary possibility in the weighted debit (rescaling the mark for the displayed \(M\) only changes a constant). Conversely finite weighted electric error does not establish the continuum inverse moment: the ordinary source in the massless Maxwell control survives its local measurement approximations. The surviving task is a Wilson-specific bound on the actual signed ordinary response, with source calibration and exterior correlations intact. No physical spectral threshold, same-slope gap, or scientific priority claim.

[Independent finite fixture](verify-wilson-thermal-marked-electric-readout-2026-12-18.mjs): 28,936 checks of noncommuting thermal states, entropy of the flagged instrument, real-time invariance, deformed pressure and rare outcomes. The Wilson heat pressure and continuum limitations are established separately above, not extrapolated from the fixture.

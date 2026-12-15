# Quadratic moving-momentum debit for the actual Wilson signed thermal shell

December 15, 2026 UTC · Track A D1 · exact base 8f8074531cf11e1375c5b171b9d805a70a1f2ed5 · branch research only.

**Result.** In the actual compact SU(2) Wilson spatial Hamiltonian after the ordered temporal refinement, the difference between the smooth positive-frequency **commutator** weights of the complete signed cell \(S\) and twice its magnetic cell \(2M\) is \(O(|k|^2)\) at a fixed strictly positive frequency window in cell units, at each momentum, uniformly in spatial volume at fixed coupling. This is stronger in \(k\) than a triangle or separate cross-norm bound. It uses the signed thermal commutator, spatial inversion, exact total-energy conservation, and locality **in the interacting model**. It includes every common thermal energy. It does not bound the magnetic weight itself or give an infrared exponent at fixed \(k\ne0\).

## 1. Exact cell and mixed response

Use the original Gauss Gibbs state \(\rho=e^{-\mathcal B\mathcal H}/Z\) at the original period of the [collective magnetic f-sum](2026-12-12-wilson-collective-magnetic-fsum.md), including its electric-moment hypotheses. Work in the full tensor product upstairs for locality estimates and restrict invariant observables to the same Gauss state for expectations. In its cell units put \(D_e=-\Delta_e/(2b)\), \(M_p=b(1-\Re U_p)\) and \(\mathcal H=\sum_eD_e+\sum_p M_p\). At a site let \(Q_x\) be its complete energy cell (each incident edge half, each incident face quarter), \(M_x\) its magnetic part, \(S_x=Q_x-2M_x\). All are scalars under site inversion, with \(Q=\sum_xQ_x=\mathcal H\). Write \(A(k)=|\Lambda|^{-1/2}\sum_x e^{ikx}A_x\) for any such cell. The real-time motion is \(\alpha_t(A)=e^{it\mathcal H}Ae^{-it\mathcal H}\). Define
\[
 U_z(t)=\operatorname{Tr}\rho[\alpha_t(M_0),Q_z].
\]
Then \(U_z(t)=U_{-z}(t)\) by actual inversion, and \(\sum_z U_z(t)=0\) by stationarity with the full \(\mathcal H\). Both equalities concern the signed commutator, not a symmetrized covariance. Products with the single unbounded \(Q_z\) are legitimate as Gibbs traces: \(Q_z\rho^{1/2}\) is Hilbert–Schmidt by the existing polynomial guard, \(M\) is bounded, and on each finite regulator the trace can be expanded in the smooth physical eigenvectors. The total-energy trace is zero termwise in this eigenbasis. No identity asserts that an individual \(Q_z\) is conserved.

## 2. Volume-uniform thermal locality despite unbounded electric cells

Work at fixed \(b\) and fixed spatial spacing. A moved gauge-invariant source remains physical because the full Hamiltonian commutes with the gauge action; its norm on the Gauss space is bounded by its full tensor-product norm. Each on-link \(D_e\) is self-adjoint, and the bounded finite-range \(M_p\) have size at most \(2b\) and uniformly bounded incidence degree. The interaction picture of the product on-link units preserves each interaction's support and norm. Applying [Nachtergaele–Sims–Young, §3, Theorem 3.1](https://arxiv.org/pdf/1810.02428#page=20) gives the usual finite-range bound \(C\|A\|\|B\|e^{-\mu(d-v_b|t|)}\) for the bounded stencils upstairs; one can use the link graph of the torus, since the exponentially decreasing \(F\)-norm convolution constant is uniformly bounded by the cubic shell counts. Finite overlap is included by increasing the constant. The velocity is an estimate controlled by the bounded interaction strength, not a continuum propagation speed.

Let \(Q_{z,R}\) replace each \(D_e\) in this one cell by \(D_e\,{\bf1}_{D_e\le R}\). This is a bounded, gauge-invariant probe on the same links, \(\|Q_{z,R}\|\le C_b(1+R)\); the Hamiltonian, state and other insertion are not truncated. The [same-period adaptive electric guard](2026-12-12-wilson-adaptive-electric-guard.md) gives \(\operatorname{Tr}\rho D_e^4\le C_b\) using its single-link polynomial moment, without a ratio of extensive traces. Thus \(\|(Q_z-Q_{z,R})\rho^{1/2}\|_2\le C_b/R\) for \(R\ge1\). The trace commutator error is at most \(2\|M_0\|\|(Q_z-Q_{z,R})\rho^{1/2}\|_2\), by Hilbert–Schmidt Cauchy–Schwarz and adjoints. With \(u=\mu(d(0,z)-v_b|t|)\ge0\), choose \(R=e^{u/2}\); the cutoff term \((1+R)e^{-u}\) and the omitted term \(1/R\) are both \(O(e^{-u/2})\). Inside the cone the untruncated trace has a bounded first-moment estimate. Therefore
\[
 |U_z(t)|\le C_b \exp[-\tfrac\mu2(d(0,z)-v_b|t|)_+] .
\]
This is a bound on the **full** signed thermal response, not conditional fluctuations or an ambient ordinary covariance bound. It acts on a state of unrestricted entanglement across the seams. It does not imply that the full covariance of conditional exterior means is small.

In the unitary Fourier convention the mixed commutator is \(U(k,t)=\sum_z e^{ikz}U_z(t)\). By inversion and the zero sum, replace the exponential by \(\cos(k\cdot z)-1\), exactly, using minimal torus representatives (ties give the same cosine). Then \(|\cos(k\cdot z)-1|\le |k|^2d(0,z)^2/2\). Summing the localized shell bound with \(\#\{z:d(0,z)=r\}\le C(1+r)^2\) gives
\[
 |U(k,t)|\le C_b\,|k|^2(1+v_b|t|)^5.                 \tag{1}
\]
No assertion of analyticity or bounded covariance in a \(k\)-neighborhood at arbitrarily late time is used. The estimate is spatial-volume-uniform for fixed \(b\), also on tori smaller than the time cone.

## 3. A resolved-shell consequence strictly beyond a triangle bound

For smooth nonnegative \(h\) supported in \((0,\infty)\) bounded away from zero, let
\[
 W_h(A,k)=\sum_{E_j>E_i}(\rho_i-\rho_j)h(E_j-E_i)\,|A(k)_{ji}|^2 .
\]
Let \(W_h(M,Q;k)\) use \(\overline{M(k)_{ji}}Q(k)_{ji}\) instead of the squared modulus. The full real-time \(U(k,t)\) has the corresponding Lehmann series with phase \(e^{-it(E_j-E_i)}\); Fourier testing by \(h\) selects positive \(\omega\) and pays the complex cross term, not just one of its operands. With \(h(\omega)=\int \widehat h(t)e^{-it\omega}dt\) the sign of \(t\) in the test is as in this phase convention (changing the convention does not change the absolute estimate). By (1),
\[
 |W_h(M,Q;k)|\le C_b|k|^2\int |\widehat h(t)|(1+v_b|t|)^5dt .
\]
The [interacting energy f-sum](2026-12-12-wilson-collective-magnetic-fsum.md) bounds \(W_h(Q,k)\le C\,d(k)^2\sup_{\omega>0}h(\omega)/\omega\). Its real-packet bound applies also to the complex wave: decompose it into cosine and sine, or use parity to equate the two oriented momentum weights. Expansion of \(S=Q-2M\) on each exact transition now gives
\[
 \left|W_h(S,k)-4W_h(M,k)\right|
 \le C_b |k|^2\left[\sup_{\omega>0}h(\omega)/\omega
       + \int |\widehat h(t)|(1+v_b|t|)^5dt\right] .             \tag{2}
\]
This is the new cancellation: the mixed response has no contribution linear in \(k\) for the full Wilson source at resolved windows. One cannot get (2) by inserting the separate \(O(k)\) norm debit for \(Q\) into a triangle bound. The state, spin constraints and signed operators have not been changed. It is a commutator-measure statement; for forward weight with a fixed smooth positive window use the test \(h/(1-e^{-\mathcal B\omega})\), not a uniform approximation near zero.

## 4. Limits and falsification standard

For \(h_\eta(\omega)=h(\omega/\eta)\) supported in \(\eta(1,2)\), this proof yields a mixed debit bounded by \(C_{b,h}|k|^2(1+v_b/\eta)^5\), not a vanishing shell bound as \(\eta\downarrow0\) at fixed \(k\), and no source-normalization margin in the isotropic continuum. The [moving thermal soft floor](2026-12-15-wilson-moving-thermal-soft-floor.md) remains compatible with it, as do hidden states and the zero-harmonic exterior term. No absolute small bound on \(W_h(M,k)\) follows. This is not the physically normalized scalar trace or the inverse-\(5/2\) moment, and it makes no threshold or mass-gap claim. Maxwell and massive free controls also have local commutator mechanisms; they cannot distinguish mass generation. Genuine coherent fields and rare amplification were not removed to bound the commutator; the spatial sum on ordinary connected covariance is still unpaid. Next: attack the \(4W_h(M,k)\) term, or obtain a time-decay bound for the source-weighted mixed kernel that actually improves the shrinking-window budget.

[Internal checks](verify-wilson-quadratic-moving-shell-debit-2026-12-15.mjs) verify the inversion and conserved subtraction on odd/even tori, the oriented signed spectral expansion on an independent finite ring, and the cutoff balance. They are not a simulation of the compact Wilson spectrum.

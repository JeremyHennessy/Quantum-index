# Linear-density local thermal-to-vacuum cooling in compact Wilson theory

Track A C/D1. Actual compact ordered-time SU(2) Wilson Hamiltonian, fixed spatial regulator, **only in the already known gapped strong-electric regime**. Base `dd22a83491d1afd8836f02104178a0e62e2ed0ed`.

**Result.** On any kinematic link block \(B_R\) of radius \(R\), the original (undressed) physical Gibbs and vacuum reduced densities satisfy
\[
 \|\rho_{B}|_{B_R}-\rho_0|_{B_R}\|_1
 \le \min\{2,C(1+R)^3e^{-6(1-C_0g)B}\}.
\]
No volume appears outside the local ball. The key distinction is a **linear** occupation cost, rather than the square root obtained by comparing a general mixed reduced state to a pure product block. At the bare point the leading fixed-volume coefficient actually grows cubically in box size. This fills the local-state budget from the [previous commutator comparison](2026-12-16-wilson-local-commutator-vacuum-comparison.md) in a controlled phase, not on the required continuum weak-coupling path.

## 1. Apply the soft filter to the expectation test, not to the source

Use the exact gauge- and translation-covariant strong-electric unitary \(U\) which sends the tensor constant \(\Omega\) to the genuine unique ground of \(H=K-gW\). Let \(G=U^*(H-E_0)U\) and \(\widetilde\rho_B=U^*\rho_B U\); the admitted [endpoint pressure](2026-12-16-wilson-endpoint-cooling-momentum-budget.md) pays \(\operatorname{Tr}\widetilde\rho_B Q_r\le C(1+r)^3\varrho\), \(\varrho=e^{-6(1-C_0g)B}\), where \(Q_r\) is the complement of the local tensor constant. There is a uniform gap \(\gamma>0\) on the whole kinematic link Hilbert space in this strong-electric regime, as used in [exact vacuum dressing](2026-12-15-wilson-dressed-vacuum-cooling.md) and based on [Yarotsky, Theorem 1](https://arxiv.org/pdf/math-ph/0412040#page=3). The upstairs gap matters: the trace-norm dual tests below need not be gauge invariant. The physical Gibbs state extended by zero to the other sectors still commutes with the upstairs dynamics. We do not infer occupation or a gap for the original bare vacuum at nonzero \(g\).

For arbitrary bounded self-adjoint \(A\) supported in \(B_R\), \(\|A\|\le1\), take a real even Schwartz time kernel \(w\) with \(\widehat w(0)=1\) and supported frequency in \((-\gamma,\gamma)\). Write
\[
 F=U^*\left(\int w(t)\alpha_t^H(A)\,dt\right)U-\langle A\rangle_0 I .
\]
Stationarity, not proximity of the states, gives \(\langle F\rangle_{\widetilde\rho_B}=\langle A\rangle_B-\langle A\rangle_0\). Also \(F=F^*\) and \(F\Omega=0\) by the fixed band excluding all off-vacuum transitions. This filter is applied only to a bounded dual expectation test; it does not truncate the physical spectrum of a stress insertion or alter the Gibbs action.

## 2. Linear local debit and growing ball constant

For extra buffer \(L\ge1\), \(F\) has an approximant supported in \(B_{R+L}\) of operator norm error at most
\(C_N(1+R)^p(1+L)^{-N}\) for every fixed required \(N\) and some fixed support exponent \(p\). To see the support dependence, first truncate the dynamics to \(B_{R+L/2}\) for \(|t|\le cL\). Summing the original finite-range interaction boundary error over links in \(B_R\) gives a factor at most its size times the exponential buffer tail; the complementary times have arbitrarily rapid integrated decay. The quasi-local map \(U^*\cdot U\) from the same exact spectral flow gives a support-size polynomial times another arbitrarily rapid buffer error; replace \((1+R+L)^p\) by \((1+R)^p(1+L)^p\) and take enough original decay powers. This uses the original onsite interaction picture and the local-map bounds of [Nachtergaele–Sims–Young](https://arxiv.org/abs/1810.02428), not a gap claim for a compressed rotor. At radii containing the finite torus the error is zero.

Let \(\mathcal E_r\) be the dressed product-vacuum compression outside \(B_r\), embedded with identity outside. It is contractive, preserves support, and \(\mathcal E_r(F)\) kills the local vacuum on both sides. Telescope at dyadic radii \(r_j=2^{j+1}\max(1,R)\), starting at \(r_0\) rather than at \(R\) with a fixed thin buffer. The first piece has bounded norm and is supported between \(Q_{r_0}\)'s. The remaining differences are each supported between \(Q_{r_j}\)'s and have norm at most \(C_N(1+R)^p(1+r_{j-1})^{-N}\). The local form bound
\[
 |\langle Q_r X Q_r\rangle_{\widetilde\rho_B}|
     \le \|X\|\langle Q_r\rangle_{\widetilde\rho_B}
\]
uses positivity, not Cauchy–Schwarz on only one side. Thus the expectation is bounded by \(C\varrho(1+R)^3\) for the first term plus at most \(C_N\varrho(1+R)^p\sum_{j\ge1}(1+r_j)^{3-N}\) for the tail, dominated for \(N>p+4\). Duality over all self-adjoint contractions proves the stated trace norm. In particular no extensive trace or overlap with the pure **global** cold state enters.

Inserted into the previously derived causal-ball comparison, the local state contribution is at most \(C M^2 (1+v/\eta)^3(1+R)^3 e^{-6(1-C_0g)B}\) for a bounded normalized stencil, in addition to the already explicit tails. This is not claimed sharp in frequency and does not replace the stronger subgap cooling bounds tailored to the signed source. The new statement is about the full local reduced density and can control other localized tests within the same known phase.

## 3. Bare Wilson lower check and limits

At \(g=0\) and at fixed even periodic side at least eight, the exact physical electric vacuum is the tensor constant. The reduced Gibbs state is block diagonal between local vacuum and its complement, since local Casimir projectors commute with the bare Hamiltonian and Gauss projection. Its trace distance is exactly twice the probability of a nontrivial label on at least one selected link. Energy six is first in the Gauss space: a nonempty link graph cannot have a degree-one site; fewer than four nontrivial links cannot close a cycle and each costs at least \(3/2\). Equality means precisely an elementary square with fundamental labels, one singlet state per plaquette. If a box has \(r^3\) vertices and includes all outgoing links there, \(1\le r<L\), a plaquette in each of three planes intersects those links precisely when its base lies in the union of that box with its two single-step translates in the negative face directions. Each union has \(r^3+2r^2\) bases. Therefore at fixed box and torus, \(B\to\infty\), the exact leading coefficient of \(e^{-6B}\) is \(2(3r^3+6r^2)\). This is not a volume-uniform lower asymptotic, and it does not identify the actual nonzero-\(g\) excitation energies. [Fixture](verify-wilson-local-vacuum-plaquette-coefficient-2026-12-16.mjs) independently enumerates 9,720 simple four-edge cycles on three tori and 27 exact box incidence counts.

Global spectators are harmless because only the block probability is used; spectators inside the block matter to the full local trace norm. Maxwell and gapless neutral comparators do not furnish the fixed positive upstairs filter interval used above. No arbitrary near-vacuum weight is discarded from the physical source. The unbounded normalized source, actual weak-physical local state estimate, inverse-5/2 moment, continuum and common gap remain open.

# Joint electric-label tails on the actual compact Wilson low band

December 17 UTC · Track A C/D1 · base bad9d4c1e307acbb6be92b48fa2eea8938713364. This pays a specific part of the [shared-stem kinetic obstruction](2026-12-17-wilson-transported-stem.md) on the **actual** low physical band: for any finite chosen cut or link set, large accumulated local Casimir labels, including high one-link derivatives, have a controlled joint tail. Also paid is the commutator of a cut-label exclusion with the original normalized rest source. The estimate does not bound the coherent cross terms of the retained low labels.

## 1. Exterior floor and representation steps

Use the earlier finite-volume compact spatial Wilson Hamiltonian \(H=-a\Delta+\kappa W\), \(a=(2\kappa)^{-1}\), \(\kappa\ge1\) and \(W=\sum_p(1-\operatorname{Re}U_p)\) on a periodic three-dimensional lattice with distinct plaquette vertices, on the full or Gauss-invariant Hilbert space. The full and physical ground energies agree by positivity and uniqueness. Write \(N_e\) for the highest weight of link \(e\) in the Peter–Weyl decomposition. It is gauge invariant, and \(-\Delta_e=N_e(N_e+2)\) with the unit sphere metric. Denote the actual physical vacuum-relative band by \(P_\Lambda=1_{[E_0,E_0+\Lambda]}(H)\); the \(N_e\)'s are not eigenvalues of the interacting \(H\).

Fix a nonempty link subset \(S\) and color its plaquette conflict graph in \(1\le K\le13\) nonempty classes. The [exact selected-link floor](2026-12-17-wilson-collective-exceptional-screen.md) gives, for a class \(S_i\),
\[
 H\ge E_i+a\sum_{e\in S_i}N_e(N_e+2),\qquad E_0-E_i\le C|S_i|\kappa^{1/3}.
\]
The first bound keeps the nonnegative staple excess, the second uses the normalized compact trial lift with the exterior still quantum, not a guessed conditional state. Average these inequalities and set \(b_S=C|S|\kappa^{1/3}/K\), \(H_*=H-E_0+b_S\), and \(L_S=a\sum_{e\in S}N_e(N_e+2)\). Then \(H_*\ge L_S/K\). A singleton needs no coloring and \(K=1\). All constants are independent of full spatial volume and exterior link state.

Multiplication by a matrix entry of an SU(2) forward link or inverse link carries fundamental representation and connects \(n\) only to \(n\pm1\) by the Clebsch–Gordan tensor rule. Thus a plaquette multiplication shifts each of at most four selected labels by \(\pm1\) and leaves the other selected labels fixed. At most 16 displacements occur, regardless of the dimensions of the representation or exterior Hilbert spaces. For a fixed displacement, its block operator has norm at most one: different source multiindices map to different target multiindices, and each block is a compression of a bounded plaquette multiplier. No entrywise sign is assumed. This is a compact Wilson application of weighted difference-operator estimates, not a general priority claim; compare [Klein–Rosenberger](https://arxiv.org/abs/1706.06331). [Draper–Gupta](https://arxiv.org/abs/2610.23681) study relative ground-state irrep probabilities in SU(3), not this low-band cut norm.

## 2. Joint superexponential heat weight

For \(\epsilon=1/64\), define
\[
 f(n)={1\over4}\sum_{j=0}^{n-1}\operatorname{arsinh}(\epsilon j/\kappa),\qquad
 F_S=\sum_{e\in S} f(N_e).
\]
For a finite cap \(A\), use \(F=\min(F_S,A)\). This preserves domains of the kinetic form and operator because the bounded functions of labels commute with the entire kinetic operator. For \(0\le s\le1\), taking the real part of \(e^{sF}H_*e^{-sF}\) changes a plaquette block of displacement only by the factor \(\cosh(s(F_{\mathbf n}-F_{\mathbf m}))-1\). In either endpoint let \(d_e\) be the positive absolute single-edge increment (zero off changed links). The cap cannot enlarge the net difference, and convexity of cosh, inserting zeros up to four terms, gives
\[
 \cosh(s(F_{\mathbf n}-F_{\mathbf m}))-1
 \le {1\over4}\sum_{e\text{ shifted}}(\cosh(4d_e)-1),\qquad
 \cosh(4d_e)-1\le {\epsilon^2\min(n_e,m_e)^2\over2\kappa^2}.
\]
Apply \(2\|v_{\mathbf n}\|\|v_{\mathbf m}\|\le\|v_{\mathbf n}\|^2+\|v_{\mathbf m}\|^2\) separately to each block, using the estimate at **both** endpoints. Each link belongs to at most four plaquettes, each with at most 16 displacements, so the absolute real form error is at most \(64\epsilon^2 L_S\) (a conservative factor). Also \(0\le F\le(\epsilon/4)L_S\) from \(\operatorname{arsinh}x\le x\). With \(64\epsilon^2+\epsilon/4<1/13\), the evolution \(v(s)=e^{sF}e^{-sH_*}u\) satisfies \(d\|v\|^2/ds\le0\). This can first be differentiated on the Hamiltonian operator domain for each cap, where the bounded conjugations preserve the domain, then extended by norm continuity. At \(s=1\), monotone removal of the cap gives
\[
      \|e^{F_S}P_\Lambda\|\le e^{b_S+\Lambda},\qquad
      \|1_{\{F_S\ge x\}}P_\Lambda\|\le\min(1,e^{b_S+\Lambda-x}).
\]
This is a joint cutoff with no product probability assumption. The estimate is on the full physical spectral band, not merely the vacuum, and the angular-energy labels never replace physical energies. For one link, \(f(n)\gtrsim n\,\operatorname{arsinh}(c n/\kappa)\) for \(n\ge4\), giving a Gaussian-type bound in the range below order \(\kappa\) and an \(n\log(n/\kappa)\) tail far above. It is nontrivial at sufficiently large multiples of \(\kappa^{2/3}\) in a bounded relative window, not at the natural thermal \(\sqrt{\kappa}\) scale. For the kinetic derivative on a singleton,
\[
 \|\nabla_e 1_{\{N_e\ge q\}} P_\Lambda\|
 \le e^{b_{\{e\}}+\Lambda}\sup_{n\ge q}\sqrt{n(n+2)}\,e^{-f(n)}.
\]
This is a real local derivative debit; it needs no bound on the total vacuum kinetic energy.

## 3. Normalized source: safe removal of the cut boundary commutator, not the retained source

For \(Q_q=1_{\{\max_{e\in S}N_e\ge q\}}\), take the unchanged homogeneous rest multiplication \(M=2\kappa W/\sqrt V\). Its positive-frequency elements equal those of the signed homogeneous mark in the same Hamiltonian conventions (the difference is diagonal in \(H\); see [the original rest f-sum](2026-12-17-wilson-weak-rest-fsum.md)). Only plaquettes touching \(S\) contribute to \([Q_q,M]\); all other terms commute. By one-step bandwidth, the input of that commutator is supported where the largest label is \(q-1\) or \(q\), so \(F_S\ge f(q-1)\) for \(q\ge1\). Bounding the touched terms using \(|\operatorname{Re}U_p|\le1\) proves
\[
 \|[Q_q,M]P_\Lambda\|\le {16\kappa |S|\over\sqrt V}
  \min(1,e^{b_S+\Lambda-f(q-1)}).
\]
No equally small bound is asserted for \(Q_qMP_\Lambda\): the commuting piece \(MQ_qP_\Lambda\) still needs a source amplitude estimate. Nor does the joint label bound control the actual shared-stem coherent electric cross terms below the cutoff. Even fixed finite electric labels in a multibody system need not imply a physical threshold, and logarithmically soft or hidden low-energy neutral states can survive a high-label tail. Maxwell, gapped spectators, both exterior conditional contributions and rare relative amplification remain admissible controls.

The mechanistic next test is now specific: pay the **retained signed cut insertion** in electric labels at or below this threshold, with its physical source overlap and correlated neighboring cuts. Raising the angular cutoff or converting it into a physical-frequency threshold will not do that. The normalized stress inverse moment, physical continuum and common dense spectral threshold remain open.

[Independent arithmetic fixture](verify-wilson-low-band-cut-label-tail-2026-12-17.mjs) completed 100,072 tests: signed one-step cost at both endpoints, exact integer SU(2) character recurrence, finite-label weight growth and cutoff regimes. Internal only; it does not numerically replace the band form proof.

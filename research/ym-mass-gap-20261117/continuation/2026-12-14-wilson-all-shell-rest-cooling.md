# Full-shell cooling of the original Wilson timelike rest band

December 14, 2026 UTC · Track A C/D1 · exact base 201a95bf849e7df0ab761055be6d6e68c9ca297c. Actual ordered compact SU(2) on fully filled homogeneous even tori at fixed spatial spacing, not the physical weak-electric continuum regime.

**Finding.** In the narrow positive band about the exact six-loop slope difference \(\sqrt3 g\), the **entire** signed Wilson rest readout, including all hotter shells and the original partition, has weight of order \(g^4 e^{-9B}\) on \(g=L^{-14},\,B=\tfrac12\log L+b\). For \(B=\alpha\log L+b\), any fixed \(\alpha>1/2\), the six-loop pair accounts for the entire leading weight. Two interacting ingredients make the upper possible: the second-order virtual operator is a sum of overlapping local commutators up to an irrelevant scalar, and at least one of the two hot endpoints in this band must come from a kinetically resonant magnetic direction. The combinatorics charges the **number of those directions**, not all states in a populated shell. No kinetic relaxation rate is treated as a physical spectral frequency.

## 1. Same source, partition, geometry and physical clock

Use \(V=L^3\), even \(L\ge8\), \(K=-\frac12\sum_e\Delta_e\), \(W=\sum_p W_p\), \(W_p=\chi_1(U_p)/2\), and \(H'=K-gW\), dropping just the common \(3gV\) energy shift from the ordered Hamiltonian. The full rest cell is \(S_0=V^{-1/2}(K+gW)\) up to the same constant; for every unequal-energy pair it has entry \(2V^{-1/2}K_{ji}\). Fix
\[
 I_g=g[\sqrt3-1/8,\sqrt3+1/8],\quad
 Z'_B=\operatorname{Tr}_{\rm phys}e^{-BH'},\quad
 M_{B,g}=Z_B'^{-1}\sum_{E_j-E_i\in I_g}e^{-B(E_i+E_j)/2}|(S_0)_{ji}|^2 .
\]
Here \(E_i,E_j\) are true physical transfer energies in the ordered time-continuum, and \(B\) is its actual original period. No source extension, absolute input-energy cutoff, removal of spectators from \(Z'_B\), or projection replaces that definition. Take the exact ordered limit at each finite lattice before changing \(g,B,L\).

The [six-loop contrast](2026-12-14-wilson-six-loop-opposite-slope-rest.md) gives exact asymptotic weight \((\kappa_*+o(1))g^4 e^{-9B}/Z'_B\) for its opposite-extremal pairs, with \(\kappa_*=4d_0^2+1/13824>0\); the proof is uniform for these \(B=O(\log L)\). It uses a genuine harmonic in the magnetic second-order matrix. The question here is whether that order survives in the presence of **all** thermally occupied pairs.

## 2. Localize the virtual source, not the spectral cut

For any kinetic eigenvalue \(\lambda\), let \(P_\lambda\) be its projector and \(P^g_\lambda\) the true cluster continued from it. Bare spacing is at least \(\Delta=1/2\); all clusters remain distinct when \(g\|W\|<\Delta/8\). Let \(\Omega_\lambda\) be the exact canonical polar transport between them and \(D_\lambda(g)=\Omega_\lambda^* H'\Omega_\lambda\). Uniform Riesz resolvent estimates as in the [all-cluster rest debit](2026-12-13-wilson-rest-kinetic-cluster-selection.md) yield
\[
 D_\lambda(g)=\lambda-gP_\lambda W P_\lambda+O(g^2 V^2),\quad
 \Omega_\lambda^*(K-\lambda)\Omega_\lambda=-g^2 M_{2,\lambda}+O(g^3 V^3),\quad
 M_{2,\lambda}=P_\lambda W Q_\lambda(\lambda-K)^{-1}Q_\lambda W P_\lambda.       \tag{1}
\]
For the second identity, put \(Q_\lambda=1-P_\lambda\) and \(R_\lambda=Q_\lambda(K-\lambda)^{-1}Q_\lambda\). Then \(Q_\lambda\Omega_\lambda=gR_\lambda WP_\lambda+O(g^2V^2)\), and the exact eigenblock equation gives \((K-\lambda)Q_\lambda\Omega_\lambda=gQ_\lambda WP_\lambda+O(g^2V^2)\). Their product gives (1) without applying \(K\) to a bare norm-controlled remainder. The stated norms are uniform over \(\lambda\) and its finite multiplicity, with all common hot levels included.

Use the actual periodic adjoint kinetic rotation with period \(2\pi/\Delta\) to define the zero-grade average \(\mathsf P_0\) and the local inverse \(Y_p\) with matrix element \((W_p)_{ji}/(K_j-K_i)\) for unequal kinetic energies and zero otherwise. The sawtooth integral and graph-domain justification are as in the [local inverse construction](2026-12-14-wilson-collective-neutral-gradient-debit.md). \(Y_p\) acts only on its four links on the full rotor space, is gauge invariant, skew-adjoint and uniformly bounded. In the actual kinetic basis, at each \(\lambda\),
\[
 M_{2,\lambda}=P_\lambda B_2 P_\lambda,\qquad
 B_2=-\tfrac12\sum_{p,q:\,p\cap q\ {\rm has\ a\ link}}\mathsf P_0[W_p,Y_q].       \tag{2}
\]
Indeed on the \(\lambda\)-block the two ordered terms of the commutator give opposite denominators and twice the resolvent with sign reversed. Disjoint supports commute before the average. This is the same local normal-form operator algebra as the [earlier magnetic source correction](2026-12-14-wilson-signed-cell-neutral-normal-form.md); the new step here is the uniform **per-cluster source debit below**, not the existence of a commutator expansion.

Each Hermitian term \(B_X\) in (2), with \(X\) its union of links, commutes with \(K_X=\sum_{e\in X}K_e\) on the full rotor space by the exact zero grade and locality. The \(K_X=0\) eigenspace is one-dimensional on those links; \(B_X\) acts on it by its local vacuum scalar \(b_X\). Subtract \(b_X I\) on the **whole** local space, writing \(B_X-b_X I=(1-P^X_0)(B_X-b_X I)(1-P^X_0)\). Its norm is bounded uniformly, and
\[
 1-P^X_0\ \le\ \tfrac23 \sum_{e\in X}K_e .
\]
This is the literal one-link first nonzero Casimir in the chosen units, not a statement about a physical Hamiltonian gap. Each link is used in only a fixed number of overlapping pairs, so as forms
\[
       -C K\le B_2-\Big(\sum_X b_X\Big)I\le C K,\qquad
       \|P_\lambda(B_2-\textstyle\sum b_X)P_\lambda\|\le C\lambda .              \tag{3}
\]
The scalar has no unequal-energy entry on the transported physical block. Between-cluster frequencies are outside \(I_g\). Consequently inside each true cluster the rest-source matrix for the selected entries can be obtained from a bounded Hermitian matrix with norm
\[
          C g^2(\lambda+g V^3)/\sqrt V .                                      \tag{4}
\]
This is a column and row norm statement after removing a scalar and the diagonal energy; it does not claim truncating entries arbitrarily has this same operator norm.

## 3. Count physical hot directions, rather than the full multiplicity

Let \(r_\lambda=\operatorname{rank}(P_\lambda W P_\lambda)\). By (1) and ordered min–max, all but at most \(r_\lambda\) true levels in the cluster lie within \(Cg^2 V^2\) of \(\lambda\), because their matching first-order eigenvalue is exactly zero. If \(gV^2\) is sufficiently small, each pair in \(I_g\) must touch one of the other \(r_\lambda\) levels. This remains true for arbitrarily small nonzero first-order eigenvalues, since counting all nonzero ranks only enlarges the set. Use (4) as either a row or column bound depending on which endpoint is outside; use \(e^{-B(E_i+E_j)/2}\le e^{-B\lambda+3BgV}\) independently of the endpoint. Then for \(gV^3\le1\), for any set of clusters \(J\),
\[
 M_{B,g}(J)\le
 \frac{C g^4 e^{3BgV}}{V Z'_B}\sum_{\lambda\in J}
       e^{-B\lambda}(1+\lambda)^2 r_\lambda .                                 \tag{5}
\]
This controls every selected pair without changing the actual spectral support or keeping only the precise \(r_\lambda\)-dimensional states in the thermal partition.

A spin-network basis labels each link by highest weight \(j\), with multiplicity the product of its vertex intertwiner dimensions. A matrix element of \(W_p\) changes every link of its face by \(j\mapsto j\pm1\) (for \(j=0\) only \(+1\)), and no other link; this follows from the exact fundamental Clebsch–Gordan rule, not a heuristic resonance. Call a labeling active if some such move preserves total kinetic energy. Inactive columns of \(P_\lambda W P_\lambda\) are identically zero; hence \(r_\lambda\) is at most the summed intertwiner multiplicity of active labelings. For configurations with only fundamental elementary-square components, a face that touches none, just one distinct square on one edge, or exactly the coincident square, cannot be active. The first two cases have positive kinetic shift; for the coincident square the sum is \(-6+4r\) with \(r\in\{0,1,2,3,4\}\) raises, never zero. Distinct elementary faces share at most one edge. It follows that any active configuration with only fundamental squares contains two distinct squares within a fixed-distance common face stencil. This ranks more than just a general chemical potential for every excitation.

Use the [exact Gauss heat polymer representation](2026-12-03-gauge-projected-temporal-wilson-heat-trace.md): connected occupied-support polymers have minimum degree two, are vertex-disjoint and have nonnegative factorized activities after the vertex constraints. The ordered kinetic weights are \(e^{-Bj(j+2)/2}\) instead of the finite-step Bessel ratios, with the same bounds. A single fundamental four-cycle has weight \(e^{-6B}\) and a fundamental six-cycle has \(e^{-9B}\), both multiplicity one per support. For \(L\ge8\) all supports with fewer than eight edges lift locally. There are no five-edge minimum-degree supports; a six-edge one is a simple cycle (the alternative \(K_{2,3}\) contradicts the two-common-neighbor cubic bound). Gauss requires equal labels on the degree-two cycle. Seven-edge supports cannot be uniformly fundamental, by parity on the bipartite graph. Each other support therefore totals \(O(Ve^{-12B})\) **collectively**: \(O(Ve^{-16B})\) for higher four-cycles, \(O(Ve^{-24B})\) for higher six-cycles, \(O(Ve^{-13B})\) for seven edges using at least one raised label, and \(O(Ve^{-12B})\) for all larger connected sets. For the last estimate, attach two dimension factors per occupied link, sum its activity \(\sum_{j\ge1}(j+1)^2 e^{-Bj(j+2)/2}=O(e^{-3B/2})\), and use the bounded-degree doubled-walk enumeration. All these bounds are for the unconstrained sum over marked components; ignoring **mutual** vertex exclusion is legitimate only in their upper bound.

In particular the only \(\lambda<12\) are \(0,6,9\). For \(\lambda\ge12\), every active configuration has (i) an other-than-fundamental-square-or-six-cycle component, or (ii) one fundamental six-cycle and at least one other component, or (iii) two close fundamental squares. The count of allowed marked close square pairs is \(O(V)\). Bound the spectator partition by \(\exp(C V e^{-6B})\), and multiply the marked component costs, allowing overcount. To include \((1+\lambda)^2\), use \((1+\lambda)^2e^{-B\lambda}\le e^{-(B-2)\lambda}\) for this **bare counting upper only**; \(B-2\) is not the period of the observable. Its fixed shifts merely enlarge the constants. We get
\[
 \sum_{\lambda\ge12} e^{-B\lambda}(1+\lambda)^2 r_\lambda
 \le C e^{C V e^{-6B}}\big(Ve^{-12B}+V^2e^{-15B}\big).                         \tag{6}
\]
This includes arbitrarily many simultaneous hot polymers and arbitrarily high link irreps. It is not a new polymer expansion for the interacting Gibbs law: (5) compares the actual cluster weights at the **same** \(B\), via an explicit bounded perturbation price. Regulator-global smallness remains an essential hypothesis.

## 4. Resolved thermal scale and the limits of that resolution

The \(0\)-cluster has no pair. In the \(6\)-cluster \(P_6 W P_6=0\); its true whole width is \(O(g^2V^2)\) and there are no lines in \(I_g\). In the \(9\)-cluster the five possible slopes are \(0,\pm1/2,\pm\sqrt3/2\). Only the opposite extremal pair spans \(I_g/g\) at leading order, and translation invariance makes their internal momenta equal. The [cross-slope source proof](2026-12-14-wilson-six-loop-opposite-slope-rest.md) therefore gives **all** \(K=9\) contributions to \(I_g\), uniformly at \(g=L^{-14}\). Substituting (6) into (5) gives the higher-shell bound
\[
 M_{B,g}(\lambda\ge12)
       \le C g^4 \frac{\exp(3BgV+C V e^{-6B})}{Z'_B}
                     (e^{-12B}+V e^{-15B}).                                  \tag{7}
\]
At \(B=\frac12\log L+b\), this is \(O_b(g^4 e^{-9B})\), and the genuine extremal-pair lower has the same order. For \(B=\alpha\log L+b\) with \(\alpha>1/2\), the ratio of (7) to the six-loop term is \(O(e^{-3B}+V e^{-6B})=o(1)\) and \(Z_B'\to1\) by bounded perturbation and the full heat count. Thus in that regime the leading coefficient is \(\kappa_*\) from the actual signed pair, not a replacement of the whole phase space by a lifted toy matrix.

For this **regulated thermal** band, the inverse-\(5/2\) test in \(s=\omega^2\) at external rest has order \(g^{-1}e^{-9B}\), with leading coefficient \(3^{-5/2}\kappa_*\) when \(\alpha>1/2\). The whole spatially averaged timelike test in \(I_g\) has precisely a further \(V^{-1}\) factor, since every nonzero grid momentum has \(|q|\ge2\pi/L\gg g\) and is spacelike in this frequency band. Hence the zero/rest and momentum-averaged tests respectively have nonzero finite limits on \(\alpha=14/9\) and \(11/9\) at \(g=L^{-14}\), vanish above their own threshold and diverge below it within \(\alpha\ge1/2\). Fixed shifts \(b\) multiply the critical coefficients by \(e^{-9b}\). These powers are a quantified **order-of-limits control for one moving window**. They give neither arbitrary \(\omega/g\to0\), nor a fixed-physical-scale estimate, nor the prescribed positive vacuum \(\sigma\) moment. In particular one cannot infer that cooling at a fixed rate in a different continuum path defeats the actual neutral signal.

The test uses actual compact magnetic interaction. A free Maxwell dispersion can remove some timelike transitions, but that mechanism does not account for these neutral levels. Hidden states and logarithmically soft gauge-invariant spectral weight are not ruled out by the paid window. Exact zero energies are excluded without subtracting positive lines; the genuine same-symmetry six-loop lower and all source normalization factors remain. The next bottleneck is the low-frequency limit *below* \(g\) and ultimately source-weighted physical-scale control without the global strong-electric perturbation. This is not a mass-gap claim.

[Finite checks](verify-wilson-all-shell-rest-cooling-2026-12-14.mjs): 19 inactive-face fusion choices, one permitted two-occupied-edge fusion move, 198 degenerate-block commutator identities, 464 occupied-support label checks, exact separation of the five slope differences and 25 cooling-factor checks. The analytic proof supplies the infinite-label rank and Gibbs bounds. No independent external referee or priority assertion.

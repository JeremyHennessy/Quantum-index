# Original-period Wilson stress suppression is not stable under unequal couplings

December 12, 2026 UTC · Track A D1/C · base f7d192814b0f7a0296cfdee54394b769377b6da4 · branch-only mathematical research.

**Result.** Two exact finite-spatial Wilson controls separate an actual vacuum gap from suppression of nearly degenerate excited-state stress transitions. On the same mirror-symmetric three-square geometry as the previous fourth-order result, changing one positive electric coefficient by a relative \(u^2/252\) produces a balanced line of order \(\omega^2\), not \(\omega^4\), in the complete electric-minus-magnetic mark. In this family the fourth-order weight is stable only for coefficient errors \(O(u^4)\) within \(o(u^2)\) detunings. On a connected two-square geometry a second, all-positive family has a **nonzero limit of the line's normalized weight as its positive frequency tends to zero**, while its vacuum gap stays uniformly positive. The period is unchanged and no thermal energies are removed. Both are controls on proposed finite-regulator comparison arguments, not upper bounds or counterexamples for the homogeneous four-dimensional continuum theory.

## 1. Exact Wilson models and physical mark

On the open strip of two or three adjoining spatial squares let \(K=-\frac12\sum_e\Delta_e\) with the probability Haar metric on each unit quaternion. Work on the actual Gauss-invariant Hilbert space throughout. Put \(V_i=\chi_1(X_i)/2\), with \(\chi_1\) the fundamental character of the marked plaquette; after the usual tree gauge the \(X_i\) are independent bare probability Haar, not independent in the interacting Gibbs law. Let \(D=-\Delta_{e_*}/2\) for one horizontal edge belonging only to the indicated square. For \(\kappa>0\),
\[
 \kappa H=K+dD+\sum_i u_i(1-V_i),\qquad
 \kappa S=K+dD-\sum_i u_i(1-V_i).
\]
Here \(S\) is the complete spatially uniform electric-minus-magnetic mark on the declared open graph, with each actual action coefficient included. Scalar terms are not used to change any nonzero Bohr entry. Precisely for orthogonal energy eigenvectors with distinct energies,
\[
 \kappa S_{ab}=2\sum_i u_i(V_i)_{ab}. \tag{1}
\]
This is conservation of \(H\), not an approximation by a magnetic component. The coefficients are microscopic Hamiltonian units on the fixed graph, not a claim that this open anisotropic mark equals the full calibrated continuum four-dimensional trace.

These operators arise in the time-refined compact Wilson path with respective temporal couplings \(\kappa/\tau\) and \(\kappa/[(1+d)\tau]\), magnetic face couplings \(\tau u_i/\kappa\), original period \(B=N\tau>0\) and the full Gauss projection. The fixed-graph [native signed one-step comparison](2026-12-12-wilson-electric-guard-light-front.md#3-identify-the-original-signed-one-step-source) applies with the changed positive \(\kappa_e\) on that edge: the fixed-label expansion and exponential tail price use the corresponding \(\kappa_e\) edge by edge, and the endpoint and half-period arguments are unchanged on a finite graph. Time refinement is taken first at each fixed set of positive couplings, then the indicated parameter limit; no uniform convergence in the detuning or joint spatial-time limit is assumed. At each fixed positive split the transition is isolated within the low cluster and can also be detected on sufficiently fine time meshes. The two positive weights below use the symmetric midpoint convention \(e^{-B(E_a+E_b)/2}|S_{ab}|^2/\operatorname{Tr}_{\rm phys}e^{-BH}\). Using the oriented convention \(e^{-BE_a}/Z\) has the same asymptotics as the two energies approach one another.

The constant is the only \(K=0\) state. Gauss invariance forces any nonempty occupied spin network to have a cycle, since a single occupied incident edge cannot make a singlet. On these graphs the shortest cycle has length four and the smallest nonzero edge Casimir contribution is \(3/2\). Energy six is therefore exactly the span \(P\) of the single fundamental plaquette characters \(A_i=2V_i\), spanning all squares and no other states. Every other \(K\) eigenvalue is separated from six. In the full Peter–Weyl basis \(D\) is diagonal, commutes with \(K\) and the Gauss projection, and \(0\le D\le K\) as forms. For \(|d|<1\), \(K+dD\) has the common self-adjoint domain of \(K\), compact resolvent, and is analytic there; on a fixed resolvent contour the bounded \(D(z-K)^{-1}\) gives the usual joint Neumann construction in \(d,u_i\). Thus the exact Riesz cluster and canonical graph isometry near \(P\) are analytic, not obtained by discarding high states. For \(d\ge0\), removing the common scalar and using \(\|V_i\|\le1\), the full physical vacuum gap is at least \((6-2\sum_i u_i)/\kappa\), independently of the near-crossing. The original heat trace is finite. Its continuity under the parameter limits below follows from the min-max bounds per eigenvalue and the summable domination by a fixed positive multiple of the \(K\) heat exponential.

## 2. Independent leading coefficients

Write \(R=Q(6-K)^{-1}Q,\ Q=1-P\). The self factor \(V_i A_i=(1+\chi_2(X_i))/2\) has squared weights \(1/4\) at energies \(0,16\) (highest weights 0 and 2). Adjacent factor \(V_i A_j=A_iA_j/2\) has squared weights \(1/16,3/16\) in the exact energy \(9,13\) sectors. To see this, average the common shared-link Haar variable before anything is changed: if \(a,b\) are the other partial holonomies, the product \(4\Re(aq)\Re(q^{-1}b)\) has average \(\Re(ab)\), exactly half the outer-rectangle character. The orthogonal remainder has the adjoint on that shared edge because the square of the fundamental contains only the trivial and adjoint. All other six edges have the fundamental. The distinct nonadjacent factor has weight \(1/4\) at energy 12. These yield
\[
 m_{\rm self}=\tfrac14(1/6-1/10)=1/60,\qquad
 m_{\rm adj}=\tfrac1{16}(-1/3-3/7)=-1/21,\qquad
 m_{\rm far}=-1/24 .
\]
The distinct adjacent off-diagonal coefficient is \(k_0=1/24-1/21=-1/168\): only the shared vacuum term of the two self products and the common adjacent product contribute. Parity under independent central sign flips of the plaquette ratios excludes the other overlaps, and for disjoint squares their analogous two terms cancel. One can realize the sign flips by multiplying the requisite remaining vertical links by the group center, which commutes with every raw link Casimir. In particular these parities are not imposed cuts on the interacting physical Hilbert space. The [independent exact fixture](verify-wilson-signed-hot-detuning.mjs) integrates the Haar basis directly and tests the shared-link projection and adjoint eigenvalue by differentiation of the original quaternion factors.

## 3. Vanishing relative electric detuning destroys the quartic weight

On three adjoining faces let \(u_i=u\) and choose \(D\) on the top horizontal edge of the middle square (fixed by left-right mirror). Put \(d=\eta u^2\), with \(\eta\) bounded. The conserved shifted dimensionless Hamiltonian is \(h=K+\eta u^2D-uV\), \(V=\sum_i V_i\). Its graph over \(P\) has first coefficient \(-uRVP\), uniformly for bounded \(\eta\), by the exact analytic cluster equation. The central sign flip of all three plaquettes sends \(u\) to \(-u\) and is \(-I\) on \(P\). In canonical graph coordinates the reduced \(h\) is even and the reduced \(V\) is odd. Expansion gives \(6P+u^2(M+\eta PDP)+O(u^4)\) for \(h\), and \(-2uM+O(u^3)\) for \(V\), with \(M=PVRVP\). These signs also follow by differentiating the original \(V\) directly on the two graph legs; there is no assumed equality with an effective derivative in a rotating basis.

On the even subspace use \(A_s=(A_1+A_3)/\sqrt2,A_c=A_2\). Here \(PDP=\mathrm{diag}(0,\lambda)\), \(\lambda=3/2\), and \(M\) has diagonals \(-61/840,-66/840\), off-diagonal \(k=\sqrt2\,k_0\). Let \(g(\eta)=[(-1/168+\lambda\eta)^2+4k^2]^{1/2}>0\). In the exact eigenvectors as \(u\downarrow0\), the positive frequency is \(u^2[g(\eta)+O(u^2)]/\kappa\). The absolute leading off-diagonal of \(PDP\) in the eigenbasis of \(M+\eta PDP\) is \(\lambda|k|/g(\eta)\). The \(M\) cross element is the negative of \(\eta\) times it, up to the same chosen phases. So by (1), for any fixed \(\eta\ne0\),
\[
 |S_{-+}|=\frac{4|\eta|\lambda|k|}{\kappa g(\eta)}u^2+O(u^4/\kappa).
\]
At \(\eta=1/252\) the two diagonals coincide. Then \(g=\sqrt2/84\), \(|S_{-+}|=u^2/(84\kappa)+O(u^4/\kappa)\), and \(|S_{-+}|/\omega\to1/\sqrt2\). The weight divided by \(\omega^2\) tends to \(e^{-6B/\kappa}/[2\,\operatorname{Tr}_{\rm phys}e^{-BK/\kappa}]>0\). The earlier mirror-even result at [exact zero detuning](2026-12-12-wilson-hamiltonian-signed-hot-line.md) is not altered.

More quantitatively, for \(d=o(u^2)\) take a continuous real phase for the two even eigenvectors near \(\eta=0\). On choosing one overall sign the exact joint expansion gives
\[
 \kappa S_{-+}=2\sqrt2\,d+O(d^2/u^2+u^4).
\]
Indeed the derivative of the signed \(u^2\) coefficient at zero has magnitude \(4\lambda |k|/g(0)=2\sqrt2\), and the higher order terms are bounded uniformly in a fixed small closed \(\eta\)-interval. Since \(\omega\asymp u^2/\kappa\) and the normalized thermal factor has a positive finite limit, \(O(\omega^4)\) line weight within this detuning class is equivalent to \(|d|=O(u^4)\). Necessity follows along any subsequence with \(|d|/u^4\to\infty\), where both indicated remainders are \(o(|d|)\); sufficiency follows directly. Thus thermodynamic or clock agreement to \(o(u^2)\) does not automatically preserve the signed cancellation to even the fourth-order level.

## 4. An actual two-face family with no uniform positive-frequency gain

On two adjacent faces set \(u_1=u\), \(u_2=v\), and choose \(D\) on a horizontal edge only of face 2. Initially set \(v=0\) only as a limiting reference. The parity flipping \(X_2\) separates the original energy-six cluster into simple even and odd eigenstates \(\phi_e,\phi_o\) continuing \(A_1,A_2\). The shifted eigenvalue difference \(\varepsilon_e-\varepsilon_o\) at fixed \(d\) is
\[
 -\lambda d+ (m_{\rm self}-m_{\rm adj})u^2+O(u^4+|d|u^2),\qquad
 m_{\rm self}-m_{\rm adj}=9/140.
\]
At \(u=0\) these are exact eigenvectors at energies \(6\) and \(6+\lambda d\); central \(X_1\) parity makes the difference even in \(u\). By analyticity and the nonzero derivative \(-\lambda\), there is a unique local lock \(d_*(u)=3u^2/70+O(u^4)>0\) with exact degeneracy. Fix any sufficiently small \(u>0\) and now use **positive** \(v\downarrow0\) at this fixed \(d_*(u)\). Every native temporal and magnetic face has positive coupling at every member being tested.

The odd \(V_2\) has zero diagonal entries in the locked pair. In their phases at \(u=0\), its genuine cross coefficient
\[
 m(u)=\langle\phi_e,V_2\phi_o\rangle
 =-u\,[\langle RV_1A_1,V_2A_2\rangle+\langle V_2 A_1,RV_1A_2\rangle]+O(u^3)
 =u/168+O(u^3)>0 .
\]
The two terms are \(1/24,-1/21\); the absence of an even power follows by flipping \(X_1\), and \(d_*=O(u^2)\) is even. The first-order splitting of the actual analytic cluster under \(-vV_2\) thus has simple eigenvalues \(\mp m(u)\). For \(v>0\) the two eigenvectors tend to the normalized sum and difference of \(\phi_e,\phi_o\) and \(\omega=2m(u)v/\kappa+O_u(v^2/\kappa)>0\).

In contrast, \(V_1\) is parity even and its two diagonal entries are not equal. Differentiate the two separate parity eigenvalues with respect to \(u\) **holding \(d\) fixed before setting \(d=d_*(u)\)**. Hellmann–Feynman gives
\[
 \langle\phi_e,V_1\phi_e\rangle-\langle\phi_o,V_1\phi_o\rangle
   =-2(9/140)u+O(u^3).
\]
Differentiating *along* the lock would instead give a zero difference plus its nonzero \(D\) correction; doing so without that term is wrong. Consequently (1) gives
\[
 \lim_{v\downarrow0}\kappa S_{-+}=-9u^2/70+O(u^4)\ne0
\]
up to swapping the sign of an eigenvector. The common locked energy \(E_*\) is finite and positive relative to the vacuum. At each **fixed** original period \(B>0\), the normalized line weight tends to \(e^{-BE_*}|S_{-+}(0^+)|^2/Z(B;u,0,d_*)>0\). This is a genuine nonzero-frequency finite-transfer line before the limit. Removing the exact zero-frequency plateau removes none of it. Taking \(B\to\infty\) first in a fixed volume would remove the thermal factor; that is not the declared original-period comparison or a bound uniform in growing volume.

## 5. Adversarial checks and the viable next mechanism

- The three-face result does not assume a strong detuning or alter the chosen mark independently of the action. The local clock change tends to zero; using only order-of-coupling agreement or a conserved-energy subtraction would incorrectly transfer the quartic bound. At \(d=0\) the new quadratic coefficient vanishes and the verified symmetric quartic amplitude remains. The two-face example uses a genuinely anisotropic family with one magnetic coefficient tending to zero, *not* a counterexample in the uniform isotropic coupling class. The two results should not be conflated.
- Neither uses a gauge-nonsinglet, wrong period, raw unsigned plaquette replacement, separately filtered source components, empirical spectral truncation, or a shrinking vacuum gap. The gap gives no general positivity damping at a hot difference. A bounded vacuum-subtracted **local** heat error could still suffice in the required physical limit; this computation does not assume such an error nor substitute the extensive full heat trace for it.
- Massless transverse Maxwell and logarithmically improved gapless spectra remain compatible with the exact conservation identity. A uniform signed coefficient or a hidden low-energy scalar line cannot be inferred from the identity alone. Contact subtraction, bare perimeter attenuation, microscopic absolute errors and deletion of retained exterior means cannot remove the displayed positive thermal line. This calculation has no fixed-physical spatial separation, coherent non-Abelian typical-field bound, rare-event debit, or control of the actual \(a^{-4}b_{a,p}\) calibration. Nor does it identify the Hamiltonian energy or absolute weight for the complete four-dimensional lattice-to-continuum limit.
- The correct next constraint on a physical comparison is source- and frequency-resolved: preserve the exact homogeneous local normalization and control the contributions with both legs already in excited states, using bounds linked to the actual isotropic dynamics or a relative precision at the target scale. The original signed low-frequency source upper, \( \int_{(0,1]}s^{-5/2}\sigma(ds)<\infty \), null exclusion, and dense common threshold remain unpaid. Do not extend the open strips just to find more low lines.

**Literature scope.** The [positive interacting transfer of Lüscher](https://bib-pubdb1.desy.de/record/396349), the fixed-volume [Kogut–Susskind Hamiltonian](https://doi.org/10.1103/PhysRevD.11.395), and perturbative glueball-transfer methods such as [Münster](https://www-library.desy.de/preparch/desy/postpr/1985/desy85-007.pdf) are established inputs and context, not original to this note. [Meyer's finite-temperature bulk analysis](https://doi.org/10.1007/JHEP04%282010%29099) is independent evidence that finite-temperature and vacuum spectral statements differ; it does not supply these exact small-strip coupling/mark coefficients. No worldwide priority or external referee assessment is claimed.

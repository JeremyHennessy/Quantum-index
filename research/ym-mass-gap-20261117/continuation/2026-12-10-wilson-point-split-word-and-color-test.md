# The ordered Wilson point-split word and an exact color cancellation test

December 10 UTC · Track A C/D1. The [two-marker point-split limit](2026-12-09-wilson-signed-time-pulses-and-point-split.md) extends to fixed finite words: the first-order equal-time error is an explicit sum of link-gradient products, weighted by the **actual distance in lattice time between each pair of slots**. For bilinear elementary spatial plaquette words, including the squared native curvature-slot norm, independent color supports give an exact cancellation test and a genuine nonzero physical transition if it fails. This tests a specified part of the source class, not the complete selected scalar, and does not give an infrared upper bound.

## 1. First variation of a genuine ordered compact Wilson word

Keep the actual positive Wilson transfer \(T_\varepsilon\) with temporal Wilson parameter \(1/\varepsilon\), genuine spatial Wilson coefficients \(\varepsilon g_p\), fixed spatial link graph, and the same gauge projection. The temporal Hamiltonian is \(H=D-V\), \(D=-\tfrac12\sum_e\Delta_e\), \(V=\sum_p g_p W_p\) with \(W_p=\Re\operatorname{tr}(U_p)/2\). Fix a finite list of smooth real bounded gauge-invariant spatial multipliers \(F_1,\ldots,F_\ell\), and integer time positions \(t_1\le\cdots\le t_\ell\) in lattice-step units, independent of \(\varepsilon\). Put \(m_j=t_{j+1}-t_j\), \(m=\sum_jm_j\), \(A=\prod_i F_i\), and let
\[
 Q_\varepsilon=F_1 T_\varepsilon^{m_1} F_2\cdots T_\varepsilon^{m_{\ell-1}}F_\ell.
\]
Compare the actual reflected word to the two endpoint placements of its equal-time product:
\[
 P_\varepsilon=T_\varepsilon^{n}
  \Big[\tfrac12(Q_\varepsilon+Q_\varepsilon^*)
          -\tfrac12(AT_\varepsilon^{m}+T_\varepsilon^{m}A)\Big]T_\varepsilon^{n}.
\]
Choose compatible integer times so \((2n+m)\varepsilon\to b>0\), with unchanged physical period for the companion mark. If \(m=0\) the difference is zero identically. For positive \(b\) the first derivative of the whole word in the true temporal limit is
\[
 \varepsilon^{-1}P_\varepsilon\ \longrightarrow\
 e^{-bH/2} C e^{-bH/2},\qquad
 C=-\tfrac12\!\sum_{i<j}(t_j-t_i)
              \Big(\prod_{k\ne i,j}F_k\Big)\!
              \sum_e \nabla_e F_i\cdot\nabla_e F_j .                    \tag{1}
\]
The norm limit is for the fixed spatial graph and the specified bounded number of time steps inside the word. It is compatible with any fixed positive original unused heat gaps when forming the two-mark trace.

Proof: on the graph domain \(\operatorname{Dom}D\), \((1-T_\varepsilon^{m_j})/\varepsilon\to m_jH\) strongly with a uniform graph norm bound; the guarded norm and graph-domain convergence are those proved in the [actual one-step analysis](2026-12-09-wilson-signed-time-pulses-and-point-split.md#2-point-splitting-a-product-is-not-a-signed-time-shift). The fixed powers \(T_\varepsilon^{m_j}\) also approach identity strongly on \(L^2\) and on \(\operatorname{Dom}D\) with its graph norm: the one-step convolution is diagonal and graph-contractive, and the two multipliers tend to identity in graph operator norm. To see why internal insertions do not require unguarded differentiability in operator norm, replace each internal \(T_\varepsilon^{m_j}\) in turn by \(I\). The factors to the right of the associated derivative are a bounded finite product of multipliers and fixed transfer powers composed with the right guard. They converge **in graph operator norm** to the corresponding product composed with \(e^{-bH/2}\): that limit is compact into \(\operatorname{Dom}D\), and a uniformly bounded strongly converging family on the graph space converges in norm upon composition with a compact operator there. The left factors converge strongly on the Hilbert space and are uniformly bounded; multiply after the derivative's compact limit to use the same argument. Thus each differentiated word term has its declared norm limit. The adjoint follows in norm; no unbounded inverse transfer or spectral band cut is used.

Writing \(X_j=\prod_{i\le j}F_i\), \(Y_j=\prod_{i>j}F_i\), the derivative is \(\frac12\sum_j m_j[X_j,[Y_j,H]]=-\frac12\sum_jm_j\sum_e\nabla_e X_j\cdot\nabla_e Y_j\). Multiplicative magnetic potentials commute with every factor and cancel exactly. Expanding the two spatial product rules counts a pair of slots once for each gap between them, of total weight \(t_j-t_i\). The gradient is on the actual gauge link tensor space; the electric metric and Gauss restriction are unchanged. Reflection averaging is needed for the cancellation of all first-order differential terms. This is not a statement about arbitrary Wilson loops with temporal connectors or a time reordering of their noncommuting matrix entries.

## 2. The physical operator that is discarded by flattening two plaquettes

For a positive-orientation elementary spatial plaquette \(p\), let \(F_p=W_p\). \(\Gamma_{pq}=\sum_e\nabla_e F_p\cdot\nabla_e F_q\) vanishes for disjoint link supports. Use a cubic periodic spatial slice with side lengths at least five in lattice units, so distinct elementary faces share at most one link and distinct length-three detours of a fixed link do not alias. For \(p=q\), each of its four links contributes \(1-F_p^2\). In the fundamental SU(2) character notation,
\[
 \Gamma_{pp}=4(1-F_p^2)=3-\chi_2(U_p).
\]
For distinct plaquettes sharing exactly \(e\), start both paths at \(e\) and orient them with \(e\) first and forward (cyclicity or inverse does not change the scalar trace). Their holonomies are \(U_e A\), \(U_e B\) where \(A,B\) depend on the two complementary three-edge routes. The round SU(2) link gradient is the negative imaginary quaternion vector in each such orientation, so
\[
 \Gamma_{pq}=\Re(AB^{-1})-F_p F_q.
\]
The first term is the actual six-link joined loop. This is the standard SU(2) trace-joining algebra (compare the [SU(2) finite-\(N\) loop equations of Kazakov–Zheng](https://doi.org/10.1007/JHEP03(2025)099)), not a priority claim. The new usage is to test the finite-time physical correction in its exact **spin labels**, rather than average its sign or infer its dynamics from loop equations.

Haar projection on the shared link alone gives \(S_{pq}=\Re(AB^{-1})/4\) from the scalar product of the two real quaternion-linear forms. The remaining \(T_{pq}=F_pF_q-S_{pq}\) is entirely highest weight 2 on that link, because \(V_1\otimes V_1=V_0\oplus V_2\); it is weight 1 on each of the six other links. Hence \(\Gamma_{pq}=3S_{pq}-T_{pq}\) with actual physical gauge-invariant functions in distinct Peter–Weyl grades. Under product Haar, condition on the common link and integrate the other two independent paths: \(\|F_pF_q\|^2=1/16\). The six-link trace has squared norm \(1/4\) since one of its links is independent Haar; consequently \(\|S_{pq}\|^2=1/64\) and \(\|T_{pq}\|^2=3/64\). The gauge-singlet nature of these functions does not merge their shared-link color grades.

The \(T_{pq}\) for distinct unordered adjacent pairs have disjoint complete edge-grade signatures. Indeed the sole highest-weight-2 edge identifies the common link. Removing it, its two complementary length-three paths have distinct interior vertices as they use different transverse directions/sides; from their six-edge set one can reconstruct both paths and hence the unordered pair. Each \(\chi_2(U_p)\) is the separate four-edge all-weight-2 grade, with norm one and a unique face. Singlet pieces \(S_{pq}\) lie entirely in other grades (six weight-1 links), even if some of these pieces overlap with one another. All these distinctions are in physical gauge-invariant subspaces of the original Haar Hilbert space, not a thermal orthogonality assumption.

Consequently for a finite sum of the balanced **bilinear** words in §1, collect each real time-separation-weighted coefficient \(a_p\) of \(\Gamma_{pp}\) and \(d_{pq}\) of \(\Gamma_{pq}\) with unordered adjacent \(p,q\). Disjoint pairs cost zero. For the multiplier \(C=-\tfrac12(\sum_p a_p\Gamma_{pp}+\sum_{\{p,q\}}d_{pq}\Gamma_{pq})\) the sharp-grade lower certificate is
\[
 \inf_{c\in\mathbb R}\|C-c\|^2_{\rm Haar}
 \ \ge\ \tfrac14\sum_p |a_p|^2+\tfrac{3}{256}\sum_{\{p,q\}} |d_{pq}|^2 .   \tag{2}
\]
No sum involving the distinct grade pieces can cancel those projected components. Within this class the first-order correction is constant **if and only if every collected coefficient in (2) vanishes**. For coefficients obeying rotations and reflections on a finite symmetric spatial lattice, the same assertion holds; the symmetry alone does not force those orbit coefficients to be zero. For longer words the undifferentiated factors in (1) can mix grades, so (2) is not asserted for arbitrary polynomials or after adding any unknown electric contribution.

For any finite fixed spatial volume and finite real magnetic couplings the compact heat semigroup of \(D-V\) has strictly positive kernel by bounded-potential comparison with link Brownian motion. Its strictly positive vacuum is unique, and therefore gauge invariant. If \(C\) is a nonconstant continuous gauge scalar, \(C\Omega\) cannot be proportional to the vacuum \(\Omega\). Thus some strictly positive-energy excitation has a nonzero vacuum transition for \(C\), and the two fixed heat guards multiply, rather than kill, that entry. That transition contributes strictly positive weight to the positive-frequency response at every fixed original positive period. For instance the equal-coefficient cubic spatial sum over adjacent pairs in a finite cubic torus has this effect even though the balanced word vanishes identically when all times are made equal. Equation (2) is a *Haar* lower bound, not a uniform thermal or physical lower bound; a vacuum conversion constant could deteriorate with graph, coupling or scale. No claim is made about where in physical frequency the detected weight resides, its near-degeneracy, or a mass gap.

## 3. Quartic words built from the actual spatial curvature-slot norm

The fundamental SU(2) curvature in the [pinned slot convention](2026-12-09-native-choice-slot-credit-bohr.md#2-a-genuinely-eligible-slot-perturbation-at-the-section-level) is the imaginary part of the plaquette quaternion, transported by conjugation. In the invariant quaternion norm its square is therefore \(R_p=1-F_p^2\). A word with two such factors is quartic in these curvature slots; transport does not affect the individual norms. These are actual eligible spatial-slot building blocks, not an identification of their coefficients or a claimed decomposition of temporal plaquettes.

For equal faces,
\[
 \sum_e|\nabla_e R_p|^2=16F_p^2(1-F_p^2)=2+\chi_2(U_p)-\chi_4(U_p).
\]
The identity follows from \(4F_p^2=1+\chi_2(U_p)\) and \(V_2\otimes V_2=V_0\oplus V_2\oplus V_4\). The highest-weight-4 four-edge grade \(-\chi_4(U_p)\) again has norm one and identifies the face. For adjacent distinct faces,
\[
 \sum_e\nabla_e R_p\cdot\nabla_e R_q=4F_pF_q(\Re(AB^{-1})-F_pF_q).
\]
The joined-loop term is independent of the shared link before multiplication by \(F_pF_q\); hence it has shared-link grade at most 2. Thus the grade-4 part on that link is exactly \(-1/4\) times the grade-4 projection of \(\chi_2(U_eA)\chi_2(U_eB)\); that term is weight 2 on every other edge of the six-edge detour. Its squared Haar norm before the \(-1/4\) factor is \(5/9\): at fixed \(U_e\) apply Schur orthogonality in the independent Haar variables \(A,B\) for the product representation \(V_2\otimes V_2\) of the **two** independent groups. The trace matrix \((D_2(U_e)\otimes D_2(U_e))P_4\) has Hilbert–Schmidt squared norm \(5\), and the denominator of the Schur average is \(3\cdot3=9\). This also explains why replacing the common-link trace with a product of two independent phases loses the actual high grade.

These high-grade signatures separate exactly as before. After (1) the collected same/adjacent coefficients \(a_p,d_{pq}\) for this quartic class obey the quantitative lower certificate \(\inf_c\|C-c\|^2_{\rm Haar}\ge \tfrac14\sum_p |a_p|^2+\tfrac{5}{576}\sum_{\{p,q\}}|d_{pq}|^2\). The common-link grade-4 piece has squared norm \(5/144\) for the unhalved gradient product, independently reproduced by projecting a degree-four polynomial on the round quaternion sphere. Thus the constant-only cancellation test and the finite-volume positive physical vacuum transition also hold in this **quartic spatial-norm class**. A spatial cubic-scalar sum of these actual slot norms can retain the correction. It is not a claim about the complete signed permutations mixing time with space, or about a cancellation against transport and electric terms in the literal source.

## 4. What can be said about the selected normalized source

The [pinned selected-section audit](2026-12-09-native-choice-slot-credit-bohr.md) and the actual [section selection](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Next/FOUNDATIONS/Primary.lean#L96-L107) at lines 98–107 leave no explicit coefficient decomposition of \(\mathrm{localSection}\), and the [terminal cylinder](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Push/STRESS_FLUX/Cylinder.lean#L5-L25) uses the full selected density after the prescribed transfer, not a sum of the products just studied. The exact [initial, cylinder and Based identities](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Insertion.lean#L77-L111) specify a terminal inverse, physical dilation, encoding and push, not a temporal word expansion; these lines were reread at the pinned revision this cycle. Neither an equality with such a decomposition nor a bound for its remainder follows from the definition. Equations (1)–(2) give an exact correction and a concrete obstruction to cancellation for declared magnetic ordered words. To apply either to the literal scalar one still needs source identification or a uniformly controlled approximation, including the contribution of temporal connectors and the actual electric part. In particular a proof by equal-time reformulation or cubic symmetry alone can miss genuinely neutral weight even at fixed graph.

The simultaneous spatial/temporal logarithmic limit, long-period source dependence, exterior means, coherent contributions and the normalized inverse-5/2 moment remain open. The harmonic Maxwell-clock, log-soft and true gapped thermal resonances remain negative controls; neither local Haar support nor finite-volume vacuum visibility is a mass-gap inference.

[Exact and temporal verification](verify-wilson-point-split-word-and-color-test.py) passed 4,500 exact quaternion derivative/fusion/Haar checks, 14,958 distinct periodic grade geometries, 180 exact word-gradient identities, the independently integrated harmonic norm 5/144, and 48 actual temporally refined compact Wilson Galerkin computations for three- and four-marker words. No change to the formal source, frozen manuscript, scientific-priority claim, or production.

# Uniform unequal-carrier all-cut frame and an actual Wilson deletion bound

December 11, 2026 UTC · Track B, with Track A low-band scope · base de609a9a105158741083bd533ac8b3392e7eb3f5. Additive only; frozen manuscript unchanged.

**Result.** The fifteen pair and ten complementary triple tests admit a uniformly stable hard-union projection on **arbitrary unequal six-carrier labels** in a growing low-cutoff window. Their exact union rank is given by pair inclusion/exclusion with matching triples, plus the ten true triple ranks. The frame estimate, not just the dimension count, transfers this simultaneous noncommuting deletion to the real interacting Wilson low band and Gibbs period on the qualified placements. It does not delete all charges at all stars, or settle the propagation of the sector that survives.

## 1. Define the window and exact ranks

On \(H={\rm Inv}(\bigotimes_{i=1}^6 V_{n_i})\), \(n_i\) are arbitrary integer highest weights; incoming duals are equivalent but not identified with extra carriers. Fix inclusive integer cutoff \(K\ge0\) and \(n_*=\min_i n_i>2K\). Use all 15 pair projectors \(P_e\), and one projector \(T_t\) per complementary \(3+3\) split. On the invariant space either side of a split is the same projector by intertwining opposite couplings into spin zero. Singletons are zero in this window. Let
\[
 b=\frac{(K+2)^2}{4(n_*+1-K)},\quad \gamma=100b<1,\quad
 S=\sum_eP_e+\sum_tT_t,\qquad R=\mathbf1_{(0,\infty)}(S).
\]
Then the exact rank is
\[
 {\rm rank}\,R
 =\sum_e{\rm rank}\,P_e
  -\sum_{\{e,f\}:e\cap f=\emptyset}{\rm rank}(P_eP_f)
  +\sum_{m\ {\rm perfect\ matching}}{\rm rank}\!\left(\prod_{e\in m}P_e\right)
  +\sum_t {\rm rank}\,T_t .
\]
Here the subtraction uses unordered disjoint pairs and the positive triple term uses perfect matchings, not complementary \(3+3\) splits. If \(m_I(j)\) is the usual Clebsch–Gordan multiplicity on the subset \(I\), the rank of a single cut \(I\) is \(\sum_{j\le K}m_I(j)m_{I^c}(j)\), with forbidden parity terms zero. For a disjoint pair intersection use the unique perfect matching \(e,f,g\). Sum \(m_e(i)m_f(j)m_g(k)\) over \(i,j\le K\), unrestricted \(k\), and the usual nonnegative triangle plus even \(i+j+k\) criterion; restrict \(k\le K\) for the matching triple. This gives explicit finite formulas without equal-label dimension assumptions. Empty invariant blocks and tests contribute zero.

## 2. Uniform overlap and the frame, including exact intersections

The [equal-carrier all-cut proof](FULL-CUT-GROWING-LOW-COLOR-RANK-2026-12-10.md) and [pair decomposition](FIXED-CUTOFF-PAIR-RANK-2026-12-03.md) supply the geometry, but the traces in this step must be uniform when the labels differ. A two-carrier product is multiplicity free, with a **single** parity of total highest weight; the sum of dimensions in either allowed parity below \(K\) is \(\le (K+2)^2/4\). By Schur's lemma the partial trace over a shared leg of a pair projector is its rank divided by the remaining carrier dimension, hence is \(\le bI\). For a triple projector traced over any shared leg of label \(n_a\), decompose the other two carriers into multiplicity-free \(V_\ell\)'s. On \(V_\ell\) the eigenvalue of this partial trace is the sum of dimensions of the allowed \(j\le K\) in \(V_{n_a}\otimes V_\ell\), divided by \(\ell+1\). It is zero unless \(\ell\ge n_a-K\), and otherwise at most \(b\). Parity is again a single parity for each triple. By the shared-leg row/column factorization the overlap of any two projectors sharing one leg is at most \(b\), independently of other labels and all multiplicities. For two triple splits choose one of the complementary orientations on \(H\) so they share exactly one leg. A pair internal to either triple half has zero overlap with the triple test: a pair label \(\le K\) fused with the remaining carrier \(n_i\) must exceed \(K\).

For each perfect matching \(m\), let \(W_m\) be the subspace in which at least two of its three commuting pair tests hold. Let \(C_e\) be the remainder of \(\operatorname{Ran}P_e\) orthogonal to the span of its intersections with disjoint pair tests. Their supports are exactly as in the prior pair geometry, with no use of equality of dimensions. Distinct matching constituents contain at least one cross-sharing pair, so the at-most-four orthogonal constituents in each yield a bound \(4b\) between \(W_m,W_{m'}\). Orthogonality holds between \(C_e\) and \(W_m\) if \(m\) contains \(e\); otherwise at least one of either matching's two tested pairs shares a leg with \(e\), and the bound is \(2b\). Disjoint \(C_e,C_f\) are orthogonal by exact commuting intersection removal; other pairs cost \(b\). The triple overlaps with \(W_m,C_e,T_{t'}\) are at most \(2b,b,b\), respectively. Thus the block Gram rows of the synthesis map for \(\{W_m,C_e,\operatorname{Ran}T_t\}\) cost at most \(100b,42b,54b\), respectively, by counting the same incidences as in the equal-label proofs. The Gram is \(\ge (1-\gamma)I\). Its span is exactly \(\operatorname{Ran}R\). The matching-plus-remainder dimension calculation counts each disjoint pair subtraction once (it is subtracted twice from pair remainders and added once via a matching) and each perfect-matching triple once (three times in the pair remainders minus twice in the matching). The actual complementary triples add independently to that same union. This proves the stated exact rank.

For use in the interacting law, turn the synthesis Gram estimate into the actual frame
\[
 (1-\gamma)R\ \le\ \sum_m \Pi_{W_m}+\sum_e\Pi_{C_e}+\sum_t T_t\ \le\ \tfrac32 S.
\]
The first comparison follows by polar decomposition of the synthesis map on its full range. For the second, at each matching, \(\Pi_{W_m}\le\frac12\sum_{e\in m}P_e\Pi_{W_m}\), since the local count is two or three on that subspace. The factors commute inside that matching. For each \(e\), \(P_e\Pi_{W_m}\) projects into the span of disjoint intersections removed in \(C_e\), so \(P_e\Pi_{W_m}\le P_e-\Pi_{C_e}\). There are exactly three matchings containing a given \(e\). Summing and restoring \(C_e\) gives \(\frac32\sum_e P_e-\frac12\sum_e\Pi_{C_e}\), before adding the triple projectors. Hence
\[
 R\le \frac{3}{2(1-\gamma)}S.
\]
A useful uniform choice is \(n_*+1-K\ge50(K+2)^2\); this ensures \(\gamma\le1/2\) and constant at most 3. This is a hard **span** bound despite the 25 noncommuting original tests. The generic near-parallel subspace counterexample is excluded by the proved Gram lower bound after the exact intersections are removed, not by assuming the original test ranges are independent.

## 3. Put the hard union on the actual interacting Hilbert space

In the physical spin-network direct sum, fixing all single-link labels leaves the tensor product of vertex intertwiner spaces. This follows directly from the two endpoint Peter–Weyl factors and independent vertex gauge averaging; see [Burbano–Bauer Appendix B.4.1 and C.3.1](https://arxiv.org/html/2409.13812v2#A3.SS3.SSS1). Thus the summed local test operator and the label restriction commute, without requiring them to commute with the complete Wilson transfer. At star \(i\), let \(\mathcal R_i\) be the hard union projector **restricted to all blocks** whose six actual link labels satisfy that uniform window, zero on the other blocks. It deletes the span of the 25 tests within those blocks. Other stars' label projectors and intertwiners commute even across shared-link endpoints, because the fixed labels are common scalars and endpoint factors are separate. Let \(\mathcal P_{i,c}\) be the original partial-color projector for choice c with its given cutoff but no label restriction. The inequality is \(\mathcal R_i\le3\sum_c\mathcal P_{i,c}\). For \(m\) designated stars take \(\mathcal R=\prod_i\mathcal R_i\), not a union over the stars, so one has
\[
 \mathcal R\le 3^m\sum_{c_1,\ldots,c_m}\prod_i\mathcal P_{i,c_i}.
\]
It excludes simultaneous membership in the bad union at *every* selected star. For a single star this really is one exact hard union in the qualified label blocks. It is not permission to remove all bad states at any of many stars with the product price.

Choose separated stars with enough guards that each choice of one test per star has an exposed crossing plaquette and satisfies the [qualified isotropic midpoint theorem](RANK-SENSITIVE-WILSON-MIDPOINT-2026-12-11.md#2-insert-a-continuously-weighted-haar-estimate-not-a-threshold). Locally the six incident rays have the connected face adjacency graph with edges between rays on different axes, so a proper subset has a crossing face. This does not by itself verify the required simultaneous placement; retain the exact separation, guards and compatible original-period hypotheses. Then on the genuine compact Wilson midpoint \(A\), \(\Pi_v=\mathbf1_{[e^{-v},1]}(A)\), and \(Z_N=\operatorname{Tr}A^N\), positivity of the test products and the old upper bounds give
\[
 \|\mathcal R\Pi_v\|^2
 \le e^v\prod_i[75C_{\rm op}^2 d(K_i)\beta^{-3/2}],\qquad
 \operatorname{Tr}(\mathcal R A^N)/Z_N
 \le\prod_i[75C_B^2 d(K_i)\beta^{-3/2}],
 \quad d(K)=\sum_{j\le K}(j+1)^2.
\]
Each bound may be capped at 1 globally. No probability of an equal-label event and no unproved smallness of its complement were used. Cases outside the window are not deleted by this construction. For example a cutoff \(K=O(\beta^\delta)\) with \(\delta<1/4\) permits a sufficient **lower label floor** \(O(K^2)\) below the label scale \(\sqrt\beta\); that observation is not a claim about the actual distribution of those labels.

For \(Q=I-\mathcal R\) and \(\epsilon=\|\mathcal R\Pi_v\|<1\), every ordered original eigenvalue \(\lambda_j\ge e^{-v}\) has compressed counterpart between \((1-\epsilon^2)\lambda_j\) and \(\lambda_j\). Indeed \(Q\) is injective on the span of the first \(j\) eigenvectors; for unit \(\psi\) there, the squared projection of \(Q\psi\) onto that span is at least \(\|Q\psi\|^4\) by pairing with \(\psi\). The Rayleigh quotient on its image is at least \(\lambda_j\|Q\psi\|^2\), and min–max gives both bounds. Vacuum-relative energies therefore move by at most \(-a^{-1}\log(1-\epsilon^2)\); achieving \(o(a)\) for \(\epsilon^2\) on qualifying placements preserves these physical energies to \(o(1)\). The original-period comparison and signed-source cost remain separate: the [previous smooth-frequency comparison](EQUIVARIANT-WILSON-FREQUENCY-DELETION-2026-12-11.md) requires its own small \(Np\), guards, norm, window and momentum assumptions. For example, translation-averaging this new local projector does not make the average a projector; the earlier positive threshold method and its extra debit are still needed for exact momentum. No claim of loss of the surviving neutral source follows even when all these costs are paid.

## Scope and priority

This generalizes the project's equal-label exact all-cut window to arbitrary unequal carriers and uses the new frame, not a mere count, to control a hard projection on the genuine Wilson states. The standard partial-coupling construction is shared prior art; [Draper–Gupta §§3.2–3.3](https://arxiv.org/html/2610.23681v1#S3.SS2) establish representation/projector measurement, not a simultaneous all-cut union comparison for noncommuting ranges in this volume/period norm. [Feingold–Varga Theorem 2](https://msp.org/pjm/1962/12-4/pjm-v12-n4-p08-p.pdf#page=5) provides standard block dominance; no novelty is claimed for the generic linear algebra. The composed inequality is a nontrivial extension with worldwide priority and separate proof review open. It does not extend to linear quarter cutoffs, pay all small carrier labels, or control low-energy dynamics of the retained sector. It is compatible with hidden light states and the Maxwell and log-soft controls; removing some representation directions has not created a physical gap. Readiness stays B.

[Exact fixture](verify-unequal-all-cut-frame.mjs) checks all 32,768 local occupancy masks against the allocation incidence, 89,600 small unequal-label single-cut rank counts against independent weight enumeration, and 4,615 window-threshold cases, as well as complementary splits and the matching incidence. It checks algebraic subcalculations, not continuum numerics or an independent theorem referee.

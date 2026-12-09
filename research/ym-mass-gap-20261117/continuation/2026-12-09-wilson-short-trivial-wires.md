# Short gauge-trivial wires do not account for the Wilson counting noise

December 9 UTC · Track A C/D1. In the [positive ambient one- and opposite-seam Wilson wire law](2026-12-09-positive-ambient-wilson-wires.md), test the proposal that the order-\(\sqrt\beta\) auxiliary noise is carried by immediate backtracks or other short wires with identically trivial holonomy. The actual exterior factor cancels **exactly** when such loops are deleted, and their insertion counts have a uniform, explicit charge. But stripping all such wires through logarithmic length leaves the leading noise unchanged. This closes a specific de-noising route rather than bounding the desired connected physical pair.

## 1. Exact insertion of an identity circuit with the actual exterior retained

Use the original finite Wilson torus and either of the positive wire laws in the cited note, at isotropic \(\beta\). Work with one of the marked steps; its single-seam marginal is the same in both cases. The wire configuration has \(m_e\) labeled strands on bond \(e\) and a pairing of all \(2k_x=\sum_{e\ni x}m_e\) incident legs at vertex \(x\). Its Taylor factor is \(\prod_e\beta^{m_e}/m_e!\), its sphere factors are \(c_{k_x}=\prod_{t=0}^{k_x-1}(4+2t)^{-1}\), and each closed circuit has factor 4. These are classical random-wire conventions [Benassi–Ueltschi, §§2, 6](https://link.springer.com/content/pdf/10.1007/s00220-019-03474-9.pdf). The *additional* ambient factor is the genuine same-period physical transfer quadratic form (or its opposite-seam square).

Call an oriented closed geometric walk \(\gamma\) free-trivial if its ordered edge word reduces to empty by cancellation of a step against its immediate inverse. Its Wilson loop factor \(O_\gamma\) is exactly one for every spatial link field, on both adjacent slices, regardless of winding in other circuits. No small-field approximation is made. Let \(N_\gamma\) count rooted oriented strand circuits realizing one fixed ordered geometric walk \(\gamma\). For a prescribed **ordered** list of such walks \(\gamma_1,\ldots,\gamma_r\), count ordered realizations on distinct strand circuits; they can share geometric bonds and vertices. Write \(q_e\) for the total number of steps on bond \(e\), \(j_x\) for the total number of paired visits at \(x\), and \(s=\sum q_e=\sum j_x\). Then
\[
 E\,N_{\gamma_1,\dots,\gamma_r}^{\rm distinct}
 = 4^r \beta^s
   E\prod_x\prod_{h=0}^{j_x-1}(4+2(k_x+h))^{-1}.               \tag{1}
\]
On the right, \(k_x\) belongs to the **unmodified entire reference wire law**, not the law with independently chosen exterior. For the proof, delete the marked strand circuits and relabel the remaining strands on each bond increasingly. To reverse the map on a given residual wire configuration, inject the \(q_e\) specified ordered step slots on each bond into its final \(m_e+q_e\) labels, and fill unused labels increasingly with the old strands. There are \((m_e+q_e)!/m_e!\) choices, exactly canceling the ratio of Taylor factorials. Pairing at every new visit is prescribed by the walk. The only other changes are \(4^r\), the inserted coupling powers and \(c_{k_x+j_x}/c_{k_x}\). Because every marked loop factor is identically one, the exact ambient exterior expression is unchanged for each such insertion, including when it vanishes. Both sides use the same original partition. A rooted walk can count one unrooted circuit more than once; the formula deliberately counts rooted realizations, not unmarked circuits. For a specified immediate backtrack on edge \(e=(x,y)\) there are two roots of the same fixed initial orientation for each corresponding unrooted two-strand loop. Thus its unsigned multiplicity \(D_e\) satisfies
\[
 E D_e=2\beta^2 E\big[(4+2k_x)^{-1}(4+2k_y)^{-1}\big].
\]
An analogous formula with rising vertex offsets gives every factorial moment of \(D_e\). This derivation does not give a positive insertion comparison for nontrivial Wilson holonomy; the exact exterior factor then changes.

## 2. From actual plaquette moments to a uniform short-loop budget

Take the compatible tori of the [unshifted marked Wilson bound](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times), with \(\log(2+\beta)/L\) bounded. There are constants \(s_0>0,C\) so \(\mathbb E_\mathrm{Wilson} e^{s_0Q_e}\le C\) uniformly for one actual plaquette \(Q_e=\beta(1-\Re P_e)\); reduce \(s_0\le1/4\). The exact one-bond transform gives \(\mathbb E(1-s_0)^{m_e}=e^{-\beta s_0}\mathbb E_\mathrm{Wilson}e^{s_0Q_e}\). By Markov, using \(-\log(1-s_0)\le4s_0/3\),
\[
 \Pr(m_e<\beta/2)\le C e^{-\beta s_0/3},\qquad
 \Pr(k_x<\beta/4)\le C e^{-\beta s_0/3}.
\]
The second inequality uses any one incident bond. For a fixed list in (1) of total length \(s\), the probability that some visited vertex has \(k_x<\beta/4\) is at most \(Cs e^{-c\beta}\) by the union bound, no independence. On the complement every denominator in (1) is at least \(\beta/2\); on the exceptional set it is at least 4. Consequently
\[
 E\,N_{\gamma_1,\ldots,\gamma_r}^{\rm distinct}
   \le4^r\big(2^s+Cs\,\beta^s e^{-c\beta}\big).                \tag{2}
\]
Uniformity in volume is explicit, and it pays exceptional count configurations in the original ambient law. In particular immediate double-strand backtracks have bounded moments of every fixed order despite raw count variance of order \(\beta\).

Fix one orientation of the observed edge \(e\); write \(R_e(J)\) for the number of its strands belonging to free-trivial circuits of length at most \(J\). Each participating strand has one rooted traversal starting on this edge in that orientation. There are at most \(6^{\ell-1}\) candidate length-\(\ell\) walks starting that way. To square the number, split ordered roots into two different strand circuits, handled by (2) with \(r=2\), and roots on the same circuit, contributing at most \(J R_e(J)\). Summing the fixed walks and the two-walk lists gives uniformly at large \(\beta\) and all \(J\ge2\),
\[
 E R_e(J)^2
     \le C(1+J)^3\big(12^{2J}+(6\beta)^{2J}e^{-c\beta}\big).     \tag{3}
\]
Terms with length below \(J\) are included by geometric sums (the constant can cover \(\beta\ge1\)). This count is local to each chosen edge; it is not a claim that all trivial circuits in the entire volume are rare.

In particular for \(J\le\eta\log\beta\) with \(\eta<1/(2\log12)\), (3) is \(o(\beta)\). Since \(R_e(J)\) is precisely the deletion of all such strands incident to the bond, the centered skeleton count differs from the centered full count by \(o(\sqrt\beta)\) in \(L^2\). Exact normal ordering of the full count gives \(\operatorname{Var}(m_e)=\beta+O(1)\), because the actual scaled plaquette price \(Q_e\) has bounded mean and variance. Therefore the stripped count still has variance \(\beta+o(\beta)\); the fixed finite collection of standardized counts also retains the independent Gaussian limit established in the positive wire note. There is no assertion that the actual order-one connected covariance stays the same after stripping: (3) by itself is too weak for that inference.

## Consequence and negative controls

Every such wire has identically trivial **actual** coupling to the exterior, so the result rules out removing just local holonomy-null circuits as a way to clean up the two-marker estimator. The surviving leading counting noise involves longer circuits or circuits with nontrivial words; the statement does not attribute physical force or energy to their lengths. The previous shared-price Poisson control stays sharp for the logical issue: independent leading count noise does not rule out order-one connected price covariance. Free-trivial deletion excludes neither Maxwell nor logarithmically improved soft spectra, yields no angular or center-sector gap, and makes no statement about a hidden low-energy state. No inverse moment, fixed-physical decay, or complete native stress comparison follows. Pivot to a **signed** insertion that keeps nontrivial circuits and performs the contact subtraction algebraically in the paired amplitude, rather than enlarging the short-deletion radius without a physical estimate.

[Verifier](verify-wilson-short-trivial-wires.mjs) separately checks 45 exact labelled insertion identities through 32342 enumerated pairing configurations (39 nonzero identities) and 250 denominator/Chernoff constants; it includes exact weighted rank-one coefficients including same-bond roots, prescribed four-step retraces and distinct loops on shared bonds. Fixtures check the combinatorial identity; they are not simulations of the Wilson continuum law.

# The same hard Wilson cut: two unequal gaps are paid; three need not be positive by operator algebra

December 11, 2026 UTC · Track B, Paper I dependency and limits · exact base c52eeb4f3bf7286de04b99f4e36fc5eb669165fc. Research only; frozen manuscript unchanged.

**Result.** For the same hard partial-color projector on two temporal seams of an original even-period compact Wilson transfer, placing the seams opposite one another **minimizes** the joint unweighted cut mass. Consequently the established reflected Wilson lower bound holds for every two-seam spacing with this same projector, without any enlargement of the period. For the same cut at any number of equally spaced seams, a separate elementary spectral compression argument converts the soft Wilson lower to the fixed hard history. But arbitrary unequal spacing of the *same* projector is not enough at three seams: there is a negative cyclic amplitude in a strict positive, gapped comparator on a genuine cubic Gauss-singlet space, with exponentially small one-seam mass. This is not a counterexample to the actual Wilson action. It specifies an additional question for a true three-seam Wilson theorem.

## 1. Exact two-cut theorem on the original clock

Fix the finite periodic regulator, the actual native positive kinetic-midpoint transfer \(A\), and the finite original normalizer \(Z_N=\operatorname{Tr}A^N\) as in the [Paper I packet](PAPER-I-SHARP-WILSON-SEAMS-2026-12-11.md). Let \(P\) be the **same** orthogonal product of the allowed partial-color projectors at both times, viewed through time translation in one spatial Hilbert space. Different projectors, even if unitarily equivalent in isolation, are not included. For integer \(1\le g\le N-1\) define
\[
 H_N(g)=Z_N^{-1}\operatorname{Tr}(P A^g P A^{N-g}).
\]
Use the spectral basis of the positive compact \(A\). For \(0<g<N\), including \(g\) real,
\[
 H_N(g)=Z_N^{-1}\sum_{ij}|P_{ij}|^2
 (\lambda_i\lambda_j)^{N/2}
 \cosh[(g-N/2)(\log\lambda_i-\log\lambda_j)].                 \tag{1}
\]
Terms involving a zero eigenvalue vanish. The expansion in the interior is legitimate even if a fractional \(A^g\) alone is not trace class: Schatten Hölder with exponents \(N/g,N/(N-g)\) makes the product trace class and bounds its trace by \(Z_N\); the eigenbasis expression is a sum of nonnegative terms, as is also seen from the Hilbert–Schmidt norm of \(A^{g/2}P A^{(N-g)/2}\). Pairing \(i,j\) gives (1). Thus the minimum is at \(g=N/2\), and the inequality is strict away from the midpoint when \(P\) connects two distinct strictly positive transfer eigenvalues. For the injective Wilson transfer the exceptional constant case is precisely commutation with \(A\). This does not compare different signed insertions; their coefficients are not necessarily one absolute square.

For even \(N\), use the [genuine same-period reflected Wilson lower](COMPACT-GROUP-REFLECTED-WILSON-DELETION-FLOOR-2026-12-11.md) with \(F=1\) at \(g=N/2\). If \(P\) has \(m\) specified marks with \(w_i=\min(1,D(R_i)\beta^{-d/2})\), the consequence is
\[
 H_N(g)\ge c^{2m}\prod_i w_i^2
\]
for every allowed \(g\). The scope and constants of the authentic Wilson lower are inherited, not derived from (1). The separately established [arbitrary-spacing SU(2) upper](ARBITRARY-SEAM-COLOR-MASKS-2026-12-11.md) gives the matching powers where its actual midpoint pivot and period hypotheses hold. No claim for odd-period fractional Wilson seams is made; (1) alone only gives a fractional midpoint inequality and no estimate there. There is no positive signed-source lower, spectral gap, or further continuum conclusion.

## 2. Fixed hard histories with equal spacing, including odd numbers of hits

Let \(k\ge1\), \(N=kg\) with integer \(g\ge1\), and use the same \(P\) at every seam. Let \(S\) be the actual central positive minorant on this list from the compact-group lower input; \(0\le S\le P\). By cyclicity the unnormalized hard word is exactly \(\operatorname{Tr}[(A^{g/2}P A^{g/2})^k]\), and the smoothed analog replaces \(P\) by \(S\) in the **same** \(A^{g/2}\) sandwich. These sandwiches are ordered as operators, so their ordered eigenvalues and summed positive \(k\)-th powers are ordered by min–max. This uses no Loewner monotonicity of the \(k\)-th power. On the smoothed word, the actual Wilson full-step reconstruction and independent inversion/Jensen cap argument give one \(cw_i\) per hit on the unchanged integer period, as in the proof of the [smoothed unequal-period lower](ARBITRARY-SEAM-COLOR-MASKS-2026-12-11.md). The argument for a fixed faithful compact-group Wilson character uses the [quadratic contraction in the general-group cap proof](COMPACT-GROUP-REFLECTED-WILSON-DELETION-FLOOR-2026-12-11.md), at every seam; it uses no positive general-group probability half-root. Thus for a native period allowed by that path construction,
\[
    \frac{\operatorname{Tr}[(P A^g)^k]}{Z_N}\ge c^{km}\prod_i w_i^k .
\]
This obtains a fixed hard history, not a different selected subset at each seam. It includes an odd number of hits (when their common step and the original period are themselves allowed). It is already covered by the older reflected formulation for identical opposite cuts in the common even repeated-reflection cases, not a second priority claim for that overlap. It allows no displacement of one cut within a word in general.

## 3. Adversarial extension test with one exact cut, not three changing ones

Let \(L\) be any even integer \(\ge24\), \(N=4L\), and let \(R_i\) denote the rank-one projectors in \(\mathbb R^2\) onto
\[
 x_1=(1,0),\qquad x_2=(3/5,4/5),\qquad x_3=(3/5,-4/5).
\]
Their cyclic trace in any ordering is \(-63/625\). Use weights \(w_1=2^{-5L/2},w_2=2^{-L/2},w_3=1/4\), \(D=\operatorname{diag}(1,1/2,1/4,q,q)\) and \(q=2^{-4L}\). The isometry \(J^*:\mathbb R^2\to\mathbb R^5\) can be chosen so the first three columns of \(J\) are \(\sqrt{w_i}x_i\) and the other two are the columns of \((I-\sum_i w_i R_i)^{1/2}\). The latter exists since \(\sum_i w_i<1\). Set \(P=J^*J\), a **single** rank-two orthogonal projection, and use this \(P\) everywhere. Its compressed actual powers are
\[
 C_t=J D^t J^* = \sum_i w_i\lambda_i^t R_i
       +q^t(I-\sum_i w_i R_i),\qquad(\lambda_1,\lambda_2,\lambda_3)=(1,1/2,1/4).
\]
At \(t=1,L,3L-1\) divide respectively by \(w_3/4,w_2\,2^{-L},w_1\). The three matrices converge to \(R_3,R_2,R_1\), with operator deviations each \(<1/100\) for \(L\ge24\). For example at the first time the nonleading middle coefficient is \(8\,2^{-L/2}\); at the second time the nonleading coefficients are \(2^{-L}\) and \(2^{-2-L/2}\); at the longest time the middle contribution is \(2^{1-L}\) and the third is smaller still. The listed \(q\) remainder is smaller than the error budget at each time. The normalized triple trace differs from \(-63/625\) by at most \(2((1+1/100)^3-1)<63/625-1/25\), using the two-dimensional trace norm bound and telescoping. Hence
\[
 \operatorname{Tr}(P D P D^L P D^{3L-1})
   =\operatorname{Tr}(C_1 C_L C_{3L-1})
   <-\tfrac1{25}\,2^{-(4L+4)}.
\]
All three arcs are positive integers, distinct and at the same original period \(N\). Trace cyclicity and transpose give the same negative sign for all six orders. Dividing by \(\operatorname{Tr}D^N>0\) changes no sign. Meanwhile \(\operatorname{Tr}(P D^N)/\operatorname{Tr} D^N\le2w_1\) by the explicit compression formula and \(\operatorname{Tr}D^N\ge1\). Thus very rare **one-cut** mass does not prevent negative repeated amplitudes.

The comparator has a uniform positive dimensionless spectral gap above its simple normalized vacuum (ratio \(1/2\)). It can also be made strictly positive entrywise in the spectral coordinate position basis used for \(D\): put \(D'=D+2^{-32L}{\bf1}{\bf1}^{\mathsf T}\), and divide by \(\|D'\|\). The perturbation is positive semidefinite; \(D'\) has positive eigenvalues and strictly positive matrix entries. Before scalar normalization the trace difference is at most \(25N\,2^{-32L}(1+5\,2^{-32L})^{N-1}\) by telescoping powers, the dimension-five trace bound and the unit norm of \(P\); it is far below the strict negative margin. Weyl's elementary eigenvalue bound keeps the vacuum-relative second eigenvalue below \(1/2+5\,2^{-32L}\). The corresponding one-cut mass remains exponentially small by the same power and normalization bounds. This construction does not require a gapless Maxwell limit or a sign-indefinite transfer.

The projector geometry embeds exactly into \(\operatorname{Inv}(V_1^{\otimes6})\). Three-fold tensoring gives \(V_1^{\otimes3}=2V_1\oplus V_3\), so the six-fold singlet space has dimension \(2^2+1=5\). Projecting the chosen pair onto its zero color leaves the four-spin singlet sector of rank two, from \(V_1^{\otimes2}=V_0\oplus V_2\). Put three spatial square returns through one vertex, pairing the axes \((+e_1,+e_2),(-e_1,+e_3),(-e_2,-e_3)\) on a nonaliasing torus, each in the spin-half representation; other vertices are bivalent and the fixed-path matrix elements embed the intertwiners isometrically up to a common factor by Haar orthogonality. Identify the rank-two \(P\) by an orthogonal change of basis in this physical block. The result has the **same genuine proper-subset color projection** at each hit but an engineered transfer, not the actual compact isotropic lattice action. Entrywise positivity refers to the five-state comparator basis, not a claim about its gauge-coordinate Wilson density. It rules out an operator-only proof, not a Wilson-specific lower theorem.

## 4. Dependencies, primary literature, and verdict

| Claim in Paper I or its companion | Actual input and closest checked precedent | Narrow verdict |
|---|---|---|
| Fixed-cut positivity/minimum for two spacings | (1) is direct spectral pairing, in the positive periodic spectral-kernel framework (cf. [Klein–Landau, §2](https://msp.org/pjm/1981/94-2/pjm-v94-n2-p12-s.pdf)). The numerical small-color Wilson cost comes from the genuine full-step cap estimate, not from abstract convexity. [Draper–Gupta, §§3.2–3.3 (43)–(54), §5.1](https://arxiv.org/html/2610.23681v1#S3.SS2) give actual anisotropic site-seam projectors and relative populations; their averaging of separate measurements does not give this same-original-period quantitative joint cut bound. | Spectral step is routine. Scoped placement extension of the earlier interacting estimate, not a new priority claim. |
| Equal spacing lower and arbitrary spacing upper | Min–max or Schatten Hölder is standard; the quantitative inputs are respectively the native full-step cap and the paid midpoint pivots. [Biskup–Chayes–Starr, Theorem 2.4 (2.23)](https://arxiv.org/pdf/math-ph/0509017#page=9) gives a reflected dissemination **upper** under its own reflection hypotheses, not a fixed-hard Wilson lower at arbitrary spacing. | Credit the operator tools; the nontrivial candidate remains the original Wilson rare-input theorem, not the application of min–max to equal powers. |
| Fixed hard arbitrary three-gap lower | [Griffiths, §III](https://arxiv.org/abs/quant-ph/9606004) explains why ordinary probabilities require compatible quantum histories. Neither that general warning nor the [prior differing-mask counterexample](ARBITRARY-SEAM-COLOR-MASKS-2026-12-11.md#4-exact-adversarial-check-reflection-alone-does-not-pay-a-fixed-hard-path) addresses necessity of **unequal gaps with the same** Gauss cut. The explicit construction here settles that narrower abstract logical question. | False as an operator-only inference even with a positive gap and small marginals; still open for a fixed arbitrary native Wilson word. No claim of priority for the algebraic warning. |

The [exact arithmetic fixture](verify-fixed-cut-unequal-wilson-spacing.mjs) checked 13 negative same-cut examples, all five additional cyclic/reversal variants for each, 1,859 two-gap comparisons, 65 equal-gap words and 13 rare-marginal bounds. The proof does not rely on these finite fixtures. Existing signed normalized stress obstructions, Maxwell/log-soft and hidden-state controls continue to apply. No change to the frozen paper, readiness B, the unpaid inverse-5/2 moment or the physical mass-gap claim. The next decisive Track A question remains a bound for the actual normalized physical source, not another operator-only positivity proxy.

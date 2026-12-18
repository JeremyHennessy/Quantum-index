# Paper I: aggregate incompatible soft cuts at one Wilson midpoint without a hard union

December 18, 2026 UTC · Track B · additive bridge from the [dense single-cut corollary](PAPER-I-DENSE-SOFT-COUNT-PRIORITY-2026-12-18.md) and the frozen Wilson Theorem 2. The governing cutoff, action, Gauss projection, period and signed support assumptions are unchanged. This is a direct consequence with a useful new scope, not a claim of independent originality.

## 1. Multiple genuinely noncommuting cuts at each star

Let \(P_{x,j}\) be any allowed proper-subset soft projections at vertex \(x\), all within the same maximal admissible \(J\) of [Theorem 2](MANUSCRIPT.md#2-compact-wilson-soft-proper-subset-deletion). The cuts at one vertex need not commute. Define the positive effect
\[
 B_x=\sum_j \alpha_{x,j}P_{x,j},\qquad
 \alpha_{x,j}\ge0,\quad \sum_j\alpha_{x,j}=1.
\]
It satisfies \(0\le B_x\le I\). This includes the uniform average over all proper cuts with complement duplicates removed, or an explicitly declared unequal mix. It does not label all cuts jointly on one vertex. At different vertices **all** of the input cut operators commute, by the opposite-end left/right rotation argument already proved in the dense single-cut note. Therefore the \(B_x\) commute across vertices and preserve the physical Gauss subspace.

Let \(D\) be any finite spatial set, \(A\) the original normalized midpoint, \(Z_N={\rm Tr}A^N\), \(p=N/\ell\ge2\) at the original admissible period and \(\Pi_u\) the complete physical low band. Put \(r=e^{-2c/63}\) from the previous separated packing bound. For a subset \(S\ne\varnothing\) define \(B_S=\prod_{x\in S}B_x\). Expanding chooses exactly one cut at each vertex, and the coefficients are nonnegative and sum to one. Every summand is a genuine commuting intervertex projection, with the same geometric packing constants. Consequently direct positivity and the triangle inequality give
\[
 \begin{aligned}
 \|A^\ell B_S A^\ell\|_{S_{p/2}}&\le 4r^{|S|} Z_N^{2/p},\\
 \|\Pi_u B_S\Pi_u\|&\le(1+e^{u/2})^2r^{|S|}.
 \end{aligned}
\]
These are bounds on the square-root effect insertion, not an assumption about independence or joint measurement within a vertex.

## 2. Native threshold masking with exact stated loss

For arbitrary spatial weights \(w_x\ge0\), let \(K=\sum_{x\in D}w_x B_x\), and let \(Q_k=\mathbf1_{[k,\infty)}(K)\) at \(k>0\). Scalar convexity on \([0,1]\) gives \(e^{tw_x B_x}\le I+(e^{tw_x}-1)B_x\) for \(t\ge0\). Across different stars every factor commutes, so multiply these positive comparisons, expand, and then sandwich by the true heat or band:
\[
 \begin{aligned}
 \frac{\|Q_k A^\ell\|_{S_p}^2}{Z_N^{2/p}}
 &\le 4e^{-tk}\prod_x[1+r(e^{tw_x}-1)],\\
 \|Q_k\Pi_u\|^2
 &\le (1+e^{u/2})^2e^{-tk}\prod_x[1+r(e^{tw_x}-1)].
 \end{aligned}
\]
The proof uses \(Q_k\le e^{-tk} e^{tK}\) on the same midpoint, not exponential operator monotonicity between noncommuting sums. The exact empty-subset term is one; the stated constants majorize it. The upper bounds can always be capped at one. In particular with unit spatial weights the optimized exponential is the previous binary relative entropy rate for \(k/|D|>r\), now for the threshold of a genuine positive average over **all incompatible local cuts**.

One can instead ask for a literal count of stars with local effects above a positive threshold. For \(0<a\le1\) put \(Q_x(a)=\mathbf1_{[a,1]}(B_x)\). It is a physical projection, and \(Q_x(a)\le B_x/a\). A product across distinct vertices is bounded by \(a^{-|S|}B_S\), again because the factors on different vertices commute. Thus the same original blank and low-band conclusions for the spectral count \(K_a=\sum_x w_x Q_x(a)\) hold after substituting \(r/a\) for \(r\); a useful dilute bound requires \(a>r\). In the signed original-period product insert the complement of either global threshold in the allotted true blank. Apply the frozen signed-window Hölder allocations without modifying the sources, period, positivity hypotheses or clearance at a cut. The error paid is the displayed square root of the relevant normalized blank bound. As before, when the band error is sufficiently small the same Ritz argument preserves the covered low levels; no gap is inferred.

## 3. Why the threshold cannot simply be dropped

The hard local union is the range projection \(R_x=\mathbf1_{(0,1]}(B_x)\). In finite dimension it removes every component outside the simultaneous kernel of the cuts with positive weights, regardless of how small its \(B_x\)-eigenvalue is. The exact [adjacent-pair benchmark](PAPER-II-LITERAL-QUARTER-ADJACENT-FRAME-2026-12-15.md) already proves that at the literal quarter cutoff two actual overlapping pair ranges in a six-carrier Gauss singlet have exponentially small **positive** eigenvalue of their sum. With equal weights its eigenvector has \(R_x=1\) and \(\langle B_x\rangle\) exponentially small. This is not only a rank defect or a null vector. The [complete eleven-cut result](PAPER-II-FULL-ELEVEN-CUT-LOWER-EDGE-2026-12-16.md) makes the same counterargument for that actual full eleven-cut family. Thus neither retaining more tests from that family nor checking each individually permits a constant-coefficient bound \(R_x\le C B_x\) uniform in label. No claim about the smallest positive eigenvalue of the sum of **all** proper cuts is made by this comparison; adding cuts outside the eleven can change it. No claim that these witness states have low interacting Wilson energy is made either.

The two-plane projection algebra is established mathematics ([Halmos, Theorem 2](https://www.ams.org/tran/1969-144-00/S0002-9947-1969-0251519-5/S0002-9947-1969-0251519-5.pdf#page=4)); [Draper–Gupta, §3.3, Eqs. (53c)–(54)](https://arxiv.org/html/2610.23681v1#S3) supply individual doubled-site singlet-seam expectations rather than the original kinetic-midpoint thresholded blank estimate. The convex weighted-count step is routine given the project's separated Wilson input; the prior actual positive-edge theorem supplies the specific obstruction. **Classification: a new scoped application of established operator tools, not a separate standalone original theorem.** It clarifies a correct way to combine cuts at one star and an incorrect hard-union inference. The substantive priority and physical questions remain the original compact interacting estimate, signed-source support allocation and actual low-energy transmission.

[Verification fixture](verify-paper-i-incompatible-cut-effects-2026-12-18.mjs): 16,357 finite numerical checks on a genuinely noncommuting two-cut local effect, positive threshold, product dilation and entropy tail. Not the operator proof or external review. Frozen manuscript and readiness B unchanged.

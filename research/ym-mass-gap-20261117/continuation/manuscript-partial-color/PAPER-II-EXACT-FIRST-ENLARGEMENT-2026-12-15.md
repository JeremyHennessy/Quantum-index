# Exact characteristic-zero defect and symmetry at the first enlarged cutoff

December 15, 2026 UTC · Track B2 · Base a6f7c268bbbf8c0b3b677ff8604bc9bc28048414. This is an additive scope audit for the eleven-cut manuscript. The literal-quarter theorem and frozen original manuscript are unchanged. No external referee or priority claim.

**Result.** At cutoff \(K=4\) in the admissible degree tuple \((X,Y,a,b,c,d)=(8,8,10,8,8,10)\), the degree-one relation defect is exactly **22**, not just within \([20,22]\). For the \(X\leftrightarrow Y,\ b\leftrightarrow c\) symmetries its dimensions in sector order \((++,-+,+-,--)\) are \((1,5,6,10)\). The ambient common kernel at this enlarged cutoff has dimension two, one in \(++\) and one in \(-+\). The earlier alternative placement \((8,8,8,8,10,10)\) has exact first defect **28** and surviving dimension one. The proof uses characteristic-zero elimination, not a second modular estimate.

## 1. Exact rank of the range union

Retain the [same original eleven cuts and intersection complex](PAPER-II-FULL-ENLARGED-CUT-HOMOLOGY-2026-12-15.md). Work in the actual invariant space; pair ranges are literal bracket powers times residual invariant spaces. Use sorted two-row bracket words of each residual degree, with independently checked weight-zero minus weight-two multiplicity. Their independence is the distinct leading monomial argument; ordinary bracket generation is classical, as in [Howard–Millson–Snowden–Vakil, §1.2](https://arxiv.org/pdf/0909.3230#page=2). The four-variable section \(X=(1,0),Y=(0,1)\), other vectors \((1,t_i)\), is injective on each fixed grade over characteristic zero by simultaneous change of basis and homogeneity, as proved in the preceding report.

Build each power column with signed **integer** expansion of all brackets on this section. Fix the monomial order by increasing base-32 index of the four exponent digits (each below 32). Fraction-free elimination uses no reduction modulo a prime: for current pivot coefficient \(a\) and stored pivot coefficient \(b\), replace the current column \(v\) by
\[
 (b/g)v-(a/g)u,\qquad g=\gcd(a,b),
\]
where \(u\) is the previously admitted column. Then divide the nonzero residual by the gcd of its coefficients. Multiplication by a nonzero integer and removal of the earlier-column multiple preserve the tested membership in the rational span of earlier columns, and the pivot coordinate strictly advances. Admission of a nonzero residual raises the certified rank by one; a zero residual proves membership. The direct integer matrix gives:

| Labels | Ambient dimension | Column count | Exact union rank over \(\mathbb Q\) |
|---|---:|---:|---:|
| \(8,8,10,8,8,10\) | 433 | 731 | 431 |
| \(8,8,8,8,10,10\) | 433 | 743 | 432 |

The earlier exact ranks of \(d_2\) in these two tuples were 278 and 283 respectively: their modular lower bounds attain the characteristic-zero upper bound \(\dim C_2-\dim C_3\) because \(d_3\) is injective already modulo a prime; \(C_4=0\). Consequently \(\dim H_1=\dim C_1-\mathrm{rank}_{\mathbb Q}d_1-\mathrm{rank}_{\mathbb Q}d_2\) is 22 and 28 respectively. The common-kernel dimensions follow by orthogonal complement of the actual tested range union. No Hilbert inner-product choice changes the rank.

## 2. Exact symmetry of the defect in the original label family

The two involutions \(\sigma=(X\,Y)\), \(\tau=(b\,c)\) commute and act on actual subspaces. In the four-variable chart \(\tau\) just permutes the \(b,c\) variables. For \(\sigma\), after swapping \(X,Y\), restore the original coordinate frame by the determinant-one map taking \((0,1)\) to \((1,0)\) and \((1,0)\) to \((0,-1)\). The substitutions on the other vectors are \((1,t_i)\mapsto t_i(1,-1/t_i)\). Thus on a monomial with exponent vector \(k\), \(\sigma\) has coefficient \((-1)^{d_Y+\sum_i k_i}\) and replaces \(k_i\) by \(d_i-k_i\). Use the integers \(1+a\sigma+b\tau+ab\sigma\tau\) to span the isotypic images without denominators. Compute their range ranks by the same characteristic-zero elimination. The ambient sector dimensions are \(125,106,106,96\); the exact range ranks are \(124,105,106,96\).

For the higher groups, enumerate **all** fixed subsets under each symmetry, not only matchings. For a fixed subset, the trace sign is the sign of the permutation of the edge ordering times \((-1)^{r_e}\) for each reversed bracket of exponent \(r_e\). Its remaining trace is the residual weighted trace over slot cycles, with weight zero minus weight two as in the [manuscript's character argument](PAPER-II-ELEVEN-CUT-MANUSCRIPT-2026-12-14.md). The fixed-subset character gives sector dimensions for \((C_1,C_2,C_3)\) of \((195,80,10),(179,79,10),(185,83,10),(172,76,10)\) respectively. All maps are equivariant; \(d_3\) is injective and \(d_2\) has kernel equal to its image since the dimension bound above is attained. This holds in every sector by equivariance. Subtract the exact range rank from each sector's \(c_1-c_2+c_3\) to get \((1,5,6,10)\). These are relation defects, not masses or physical state counts at a specified energy.

The [certificate](verify-paper-ii-exact-first-enlargement-2026-12-15.mjs) uses integer bracket columns, independent residual weight counts and separate equivariant trace arithmetic; the two full rational runs admitted 431 and 432 pivots after 55,896 and 65,130 eliminations. The symmetry-restricted rank was calculated separately by applying the two involutions before elimination. The statement about distributive lattices and exactness is a classical framework (see [Maszczyk, §2.1 and Theorem 1](https://arxiv.org/pdf/0811.3997#page=3)); the new finite calculation sharpens the degree-specific failure boundary of the paper. The manuscript's larger originality assessment remains readiness B. The present audit gives a finite proof certificate, not a general formula beyond the literal-quarter regime.

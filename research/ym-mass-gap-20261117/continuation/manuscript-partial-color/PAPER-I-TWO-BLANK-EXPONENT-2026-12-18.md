# Paper I priority audit: optimal two-blank exponent for one signed midpoint defect

December 18, 2026 UTC · Track B1, with an original-source limitation for Track A. One **correct-slot** measured or proved Wilson midpoint occupation pays an unchanged bounded signed word on the original period with a sharp placement-dependent exponent. The upper bound uses classical trace Jensen and Schatten Hölder. The contribution here is an explicit scoped comparison and a fixed-mark obstruction to strengthening it using occupation alone; no standalone novelty claim.

## Statement and exact source placement

Let \(A\ge0\) be the original physical kinetic-midpoint transfer, \(0<Z=\operatorname{Tr}A^N<\infty\), and \(D\) an orthogonal reject projection or any positive effect \(0\le D\le I\) in the original physical slot. Put \(\mu=\operatorname{Tr}(DA^N)/Z\). In a bounded marked word of original total length \(N\), suppose the insertion of \(I-D\) replaces \(I\) at a single seam with adjacent unmarked lengths \(a,b\ge0\) and total \(a+b\le N\). Let \(\mathcal B\) be the product of the other mark norms. At unchanged normalization \(Z\), the difference is bounded by
\[
 \mathcal B\,\mu^{\theta(a,b)},\qquad
 \theta(a,b)=\min(a/N,1/2)+\min(b/N,1/2).
\]
For zero exponent the input bound is simply \(\mathcal B\), including the \(\mu=0\) convention. All marked operators, periods and actions remain unchanged. For equal half-period blanks this is linear in \(\mu\); for an unbalanced example \(a=N/4,b=3N/4\) it is \(\mu^{3/4}\), not linear.

## Proof and attribution

Factor the actual insertion \(A^a D A^b=(A^a D^{1/2})(D^{1/2}A^b)\). If \(0<a\le N/2\), put \(p=N/a\), so \(p/2\ge1\). Contractive trace Jensen with \(f(x)=x^{p/2}\) gives
\[
 \|D^{1/2}A^a\|_{S_p}^{p}
 =\operatorname{Tr}(D^{1/2} A^{2a}D^{1/2})^{p/2}
 \le\operatorname{Tr} (DA^N).
\]
This also follows directly in the eigenbasis of \(D^{1/2}A^{2a}D^{1/2}\), using scalar Jensen on the vector \(D^{1/2}v\) with missing mass assigned to \(0\), and summing nonnegative terms. Thus compact infinite-dimensional transfers with the stated trace assumption are covered directly. For \(a>N/2\), split off \(D^{1/2}A^{N/2}\) in \(S_2\) and pay the residual \(A^{a-N/2}\) by ordinary original-period Schatten Hölder. The result for either side is \(\|D^{1/2}A^a\|_{S_{N/a}}\le Z^{a/N}\mu^{\min(a/N,1/2)}\), with the operator-norm bound at length zero. Use adjoints on the other side and allocate each remaining unchanged power \(A^r\) its exponent \(N/r\); the product of all \(Z\) factors is exactly \(Z\). No unmarked gap is imported and there is no pointwise positivity assumption on the signed marks.

- [Brown–Kosaki, Jensen's inequality in semi-finite von Neumann algebras](https://jot.theta.ro/jot/archive/1990-023-001/1990-023-001-001.pdf) is the primary trace-contraction antecedent; [Hansen–Pedersen, Theorem 2.4, Corollary 2.5 and Remark 2.6, Eq. (8)](https://arxiv.org/pdf/math/0204049#page=4) give the exact finite matrix inequality when \(f\) is convex and \(f(0)\le0\), without operator convexity. These already imply the abstract norm ingredient and charging of the two halves is Schatten Hölder. Credit those tools. In contrast, the [previous repeated hard-cut result](PAPER-I-ONE-SEAM-BALANCED-2026-12-14.md) compares two different normalized transfers and their entire balanced words; the present result retains the unmodified transfer everywhere except one seam, does not re-normalize by an edited partition, and applies to a positive effect as well as a projector. The earlier square-root obstruction to repeated deletion is not contradicted by linear cost at equal half-period blanks here.
- [Draper–Gupta §§3.1–3.3, Eqs. (47c)–(48), (53c)–(54)](https://arxiv.org/html/2610.23681v1#S3) measure a site or split-site projector between magnetic halves. That can provide occupation for the literal matching slot, not automatically for the unrotated kinetic-midpoint reject projection. The [prior exact slot comparison](PAPER-I-ONE-SEAM-BALANCED-2026-12-14.md#3-exact-comparison-with-closest-prior-art) gives distinct occupations \(389/553\) and \(464/553\) even for a projector commuting with the kinetic factor. The new exponent applies only after the correct input is paid; no literature measurement supplies the genuine Wilson rarity bound by itself. Conversely the inequality predicts no representation distributions. The possible nontrivial manuscript contribution remains the quantitative compact Wilson input and its specified source geometry, not the operator comparison.

## Sharpness even with fixed positive marks

Fix \(N,a,b\), let \(r=N-a-b\), and take the unit-clock transfer \(A=\operatorname{diag}(1,q^{-2})\), \(q\to\infty\). Let \(v=(q^{-N},1)/\sqrt{1+q^{-2N}}\), \(D=|v\rangle\langle v|\). Choose both marks equal to the **same fixed** rank-one projector \(M=|+\rangle\langle+|\), \(+=(1,1)/\sqrt2\). Then
\[
 \mu=\frac{2q^{-2N}}{(1+q^{-2N})^2},\qquad
 \frac{\operatorname{Tr}(A^aD A^b M A^r M)}{Z}
 =\frac{(q^{-N}+q^{-2a})(q^{-N}+q^{-2b})(1+q^{-2r})}{4(1+q^{-2N})^2}.
\]
Each parenthesis near the cut selects the smaller of its two powers. The marked error is therefore \(\Theta(\mu^{\theta(a,b)})\), uniformly up to absolute positive constants in this family. This rules out any better universal exponent from \(\mu\) alone, even with bounded nonnegative fixed marks. It also rules out granting charge for free to the unmarked complement beyond a half-period on one side. For a nonpositive ordered sweep \(I-K\) the positive square-root factorization used here is not available; use the [separate proved ordered sweep error](PAPER-I-ORDERED-CUT-SWEEP-2026-12-18.md), not this formula without independent estimates for both factors.

This is not a lower bound on the actual Wilson stress source. Multiplying by a passive hidden-sector transfer leaves all normalized expressions invariant if it is invisible to \(D\) and the marks. The statement pays no absolute low-band weight, exterior covariance, continuum source normalization or stress inverse moment. Readiness B and the frozen manuscript remain unchanged.

[Exact rational replay](verify-paper-i-two-blank-exponent-2026-12-18.mjs): 43,800 checks across every gap allocation for \(2\le N\le26\), using exact marked expression and occupation ratios. The analytic proof fixes the bound beyond the fixture.

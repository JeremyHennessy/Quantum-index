# Exact high-band envelope and the excluded endpoint-1 test

December 9, 2026 UTC · Track B internal challenge of the [seventeen-cut argument](SEVENTEEN-CUT-DUAL-JET-2026-12-09.md). This is a statement about the **enlarged ternary cap spaces**, not a rank computation of the unresolved actual cut sum.

Use the same \(d=n+r,\ \rho=d-p+1,\ L_0\), with \(D=d-L_0\) and \(W_r=C^{L_0}S_D\). Let \(E\) be the sum of the three enlarged crossing spaces \(Q_0+Q_4+Q_5\) and the five enlarged pair-power spaces of the prior proof. In the differential pairing the first three annihilators are the principal powers \(a^\rho,\ c^\rho,\ (a+b+c)^\rho\). Their roots are distinct prime linear forms, so **the intersection of their degree-\(d\) annihilators is exactly**, not merely contained in, the degree-\(d\) multiples of their product \(H_r\). No comaximality is claimed. Since \(H_r\) already vanishes to order \(\rho\) at all five dual pair points, those spaces impose no further equations on this annihilator. This proves equality for \(E^\perp\) in the enlarged problem.

When restricted to \(W_r\), dehomogenize at \(c=1\) and invert \((1+a+b)^\rho\) through the required order. The hypothesis \(L_0\ge 2\rho\) gives all coefficient tests with \(A\)-degree at least \(\rho\), and the factor \(a^\rho\) rules out every other coefficient test. Hence
\[
 \dim\bigl(W_r/(W_r\cap E)\bigr)=\binom{D-\rho+2}{2}=\binom{p-L_0+1}{2}.
\]

Now also enlarge by \(Q_1=\ker\partial_B^\rho\), which contains either new \(1\)-endpoint crossing image after the same transvectant. Its annihilator inserts precisely a factor \(b^\rho\). It vanishes at the target dual point, unlike the factors from endpoints 4 and 5. The same unit inversion works, now for coefficient tests with **both** \(A\)- and \(B\)-degree at least \(\rho\); the interpolation margin stays \(L_0-2\rho\). This yields exactly
\[
 \dim\bigl(W_r/(W_r\cap(E+Q_1))\bigr)=\binom{D-2\rho+2}{2}.
\]
Here an inadmissible top smaller than 2 signifies zero. Thus \(A^\rho C^{d-\rho}\), for example, loses its witness even though its \(A\)-degree violates the original cap. This is an explicit obstruction to mechanically adding the final cap and claiming the same high-band proof.

For \(M=2p-n-L_0\), the number of such tests lost across the retained band is
\[
 (R_0+1)\binom{p-L_0+1}{2}-\binom{M+1}{3}+\binom{M-R_0}{3}.
\]
Indeed each surviving cap count is \(\binom{M-r}{2}\), and the finite sum telescopes. The loss is positive of order \(q^3\): \(R_0+1\asymp q,\ \rho\asymp q,\ D-2\rho\asymp q>0\) uniformly on the original progression, making each loss order \(q^2\). This is not a statement of cubic overlap of the **actual** unresolved \(13\) pair cut, nor a contradiction with a different actual quotient. For the actual \(12\) range, the earlier genuine \(F\subset\mathcal P_{02}+\mathcal P_{12}\) obstruction stays separate.

[Exact independent arithmetic](verify-high-band-endpoint-cap-budget.mjs) checked 432 small caps against 82,215 explicit coefficient positions, and 100 growing cutoffs with 2,080,700 direct per-layer terms against the closed telescoping formula. It tests the count, not a substitute for the characteristic-zero proof. The classical fat-point correspondence is as cited in the preceding theorem. No new physical conclusion, external review, novelty determination or readiness change.

# Manuscript audit: relative deletion bounds are classical, and sharpen the Wilson energy certificate

December 4, 2026 UTC. Additive Track B. This is a precise prior-art and implication check on the energy conclusion of [frozen Theorem 2](MANUSCRIPT.md#2-deletion-for-the-actual-compact-wilson-transfer). Preserve the frozen manuscript. The operator-theoretic relative bound is established prior art; the only potential originality here remains the Wilson-specific input that establishes a small proper-subset angle and the separately paid same-period signed-source bound.

## Exact prior source

[Knyazev–Argentati, arXiv:math/0701784v6 PDF pp. 7–8, Theorem 2.4 Eq. (2.8) and Eq. (2.11)](https://arxiv.org/pdf/math/0701784#page=7) treats an invariant subspace of the **largest** eigenvalues versus a trial space of at least its dimension. Theorem 2.4 gives a multiplicative-angle weak majorization of the logarithmic Ritz loss, with subtraction of the minimum of A compressed to the sum of the subspaces; the paper explicitly obtains the simple unshifted relative bound (2.11) for A>0. The paper's **Theorem 2.5** is instead for the smallest eigenvalues using an A-based angle; do not use it for the Wilson top band. No Wilson proper-color midpoint, action rarity or signed insertion appears in these finite-dimensional assumptions. This direct attribution is stronger than listing a general similar Rayleigh–Ritz technique.

## Apply it without losing the original Wilson clock

Retain the notation of Theorem 2: \(A=RR^\ast/\Lambda\) is the original positive compact normalized Wilson midpoint operator, P is the allowed deleted projection, \(Q=1-P\), and \(\Pi_u\) is its original nonempty band \(\lambda\ge e^{-u}\). Put \(\epsilon=\|P\Pi_u\|<1\). Write \(\lambda_i,\mu_i\) in descending order starting at i=1 for A and its compression QAQ on ran Q. Every ordered original level in the band has a positive compressed partner and
\[
 1-\epsilon^2\le\mu_i/\lambda_i\le1.
\]
Proof independently of the citation: \(B=A^{1/2}QA^{1/2}\) has the same positive eigenvalues as QAQ, since they are the Gram pair of \(QA^{1/2}\). Also \(0\le B\le A\). If \(V_i\) spans i top eigenvectors within the band, \(A^{1/2}V_i\subset V_i\); on \(V_i\) the quadratic form for B is at least \((1-\epsilon^2)\) times the form for A. Apply minmax to this i-dimensional test space. Multiplicities cause no problem, and no positive spectral gap is assumed.

Let \(d_i=\log(\lambda_i/\mu_i)\) and compare the physically normalized energies \(E_i=-a^{-1}\log(\lambda_i/\lambda_1)\), \(E_i'=-a^{-1}\log(\mu_i/\mu_1)\). Then
\[
 E_i'-E_i=(d_i-d_1)/a,\qquad
 |E_i'-E_i|\le -a^{-1}\log(1-\epsilon^2).
\]
The previous frozen sufficient condition \(2\epsilon^2\le e^{-u}/2\) is unnecessary for this eigenvalue comparison and its factor \(4e^u+4\) is avoided. This does **not** remove the u dependence of the independently derived Wilson overlap estimate for ε. The improved energy cost is sharp for the abstract input: for \(A=\operatorname{diag}(1,\lambda,0)\), retain the first basis vector, rotate the second towards the null direction, and discard the orthogonal direction in that plane. The excited loss attains the bound. Rotating the vacuum instead and taking λ below its compressed value attains the opposite sign. Compact Wilson may have no exact null in the relevant sector; adding an arbitrarily small positive lower value approaches these sharp abstract examples.

## What the principal-angle theorem also gives

Let X be the finite original top band, and \(Y_0=QX\). Then \(\dim Y_0=\dim X\), and \(P_{Y_0}x=Qx\) for x∈X (the difference is perpendicular to ran Q). Thus principal angles for X and \(Y_0\) are the genuine deletion angles, with \(\cos^2\theta_i\) the eigenvalues of \(\Pi_u Q\Pi_u\) on X. Restrict the compressed ambient operator to \(X+Y_0\), preserving X as a top invariant band, then append a single orthogonal zero direction **in the trial space**. This makes the common minimum in Eq. (2.8) zero even in a degenerate top spectrum, with no effect on the positive top Ritz values or the angles. Minmax puts those Ritz values below the top values of QAQ. Nonnegative coordinatewise bounds then imply
\[
 (d_i)_i \ \prec_w\ (-\log\cos^2\theta_i)_i .
\]
This is a direct consequence of the cited theorem, not an original matrix result. Similarly applying the argument to the top j subspace bounds the log loss of the product of the first j eigenvalues by \(-\log\det(\Pi_j Q\Pi_j|_{V_j})\). One direct determinant check is to compress \(B\) to \(V_j\): the determinant factors as the product of the original \(\lambda_i\)'s times that overlap determinant; minmax bounds its top product by the top product of B.

Do **not** carry the same majorizer over to absolute, vacuum-relative shifts. In a band of r≥3, rotate only the vacuum into an auxiliary null direction, and take all other band eigenvalues strictly below the compressed vacuum, leaving them unchanged. The raw losses are (L,0,…,0) and only one principal angle is nonzero, where \(L=-\log(1-\epsilon^2)\). The absolute dimensionless vacuum-relative losses are (0,L,…,L), so sums of the largest losses can exceed the stated raw majorizer. Each individual shift still respects the proved bound.

## Decision and verification

Classify the abstract relative minmax, multiplicative loss and overlap determinant machinery as **previously established or direct consequence**, not prospective originality. The additive Wilson corollary improves the finite-regulator error certificate on exactly the previous eligible pages, while the input proper-color angle bound and original-period signed-source estimate remain independent originality candidates. Small eigenvalue loss alone says nothing about the chosen observable's matrix elements, signed windows, continuum existence, or the mass gap. Readiness remains B, originality unresolved.

Independent internal referee verified the compact Gram comparison, finite principal-angle reduction, physical normalization, and failure of vacuum-relative absolute majorization. [Deterministic matrix fixture](verify-relative-wilson-deletion.mjs) checks 1,728 relative, weak-majorization and prefix conditions across 144 positive compression matrices, including 36 with repeated original eigenvalues. These are numerical controls for the analytic statements, not new Wilson measurements.

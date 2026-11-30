# Integrate the mixed probe's corner orbit exactly under the actual coarse kernel

**2026-11-30. Finite Wilson-history identity at fixed retained level. The interacting signed posterior moment, not the corner integral, is the remaining difficulty.**

The [odd mixed-loop probe](2026-11-30-pinned-trace-odd-mixed-loop-test.md) has a nondegenerate residual variance. Its actual mixed numerator with the normalized trace can be reduced to a bounded explicit function without differentiating the minimizing/fallback frame choices or requiring the entire coarse lattice to be inverted.

## Two output links and one exact integral

Condition on the actual fine history and all tags at the last step, abbreviated X. For the two outgoing patch links at the time-zero corner use G and E, and denote their respective predictor quaternions in this outgoing orientation by \(q_1,q_2\). As in the [fixed-corner parametrization](2026-11-30-mixed-return-loop-orbit-minorization.md), set \(C=G^{-1}E\) and collect C and all other patch links in Z, with W the full exterior. Incoming-link inversions are harmless here: central isotropic noise becomes the same centered density with the inverted predictor. The [pinned product noise kernel](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L44-L72) has one factor \(\exp(c\,G\cdot q_1)\) for G and one \(\exp(c\,E\cdot q_2)\) for E, up to their constants, where \(c=\beta_{m+1}\,\mathrm{penalty}>0\) at this cutoff. The Haar change \((G,E)\mapsto(G,C)\) introduces no Jacobian. Right multiplication by C is orthogonal in real quaternion coordinates, so the entire G dependence conditional on X,Z,W is
\[
 \exp(c\,G\cdot S),\qquad S=q_1+q_2 C^{-1}.
\]
Thus \(0\le |S|\le2\). All other block factors are fixed. This inference conditions on tags and does not factor the posterior law of X given observed outputs.

Let \(R_+(W),R_-(W)\) be the two exterior returns and \(v=R_+^{-1}-R_-^{-1}\). The odd test B is \(G\cdot v\). The [fundamental SU(2) Haar multiplier](2026-11-30-pinned-su2-coarse-noise-inversion.md) gives its exact conditional mean
\[
 M(X,Z,W)=
 \begin{cases}
 \dfrac{I_2(c|S|)}{I_1(c|S|)}\,\dfrac{S\cdot v}{|S|},& |S|>0,\\
 0,&S=0.
 \end{cases}
\]
The \(S=0\) value is continuous. The Bessel ratio is nonnegative and at most \(\min(1,t/4)\) at \(t=c|S|\). The linear-in-t bound follows term by term from the positive series: the \(j\)-th \(I_2(t)\) term is \(t/[2(j+2)]\) times the \(j\)-th \(I_1(t)\) term. Hence \(|M|\le \min(1,c/2)|v|\), and the two-predictor contraction vanishes when their transported quaternion sum vanishes. This is independent of fine-cutoff normalization of the insertion and uniform at fixed m. It does not assert the actual posterior is concentrated at any chosen S.

## The exact remaining signed moment

If \(\mathcal H\) is W plus standalone internal invariants, then \(\mathcal H\subseteq\sigma(Z,W)\). Let D be the actual normalized fine trace difference (measurable in X). Its residual against the original odd coarse probe satisfies
\[
 E[(D-E[D\mid\mathcal H])(B-E[B\mid\mathcal H])]
 =E[(D-E[D\mid\mathcal H])\,M(X,Z,W)].
\]
The first projection term on B drops by orthogonality, and the exact corner integral applies because the rest of the integrand is fixed under conditioning on X,Z,W. The same statement holds with the canonical raw section difference in place of D, with the exact projective cancellation described in [the separated calibration](2026-11-30-pinned-scalar-terminal-projective-test.md). The expression on the right is a genuine posterior signed covariance after conditioning. One cannot replace \(M\) there by its absolute value and expect the same overlap, or take the bounds on \(\lambda_1\) as an estimate on the physically normalized D. Also, a source footprint disjoint from the local predictors conditional on frozen tags does not make it independent of their posterior.

This removes the corner integration and gives a local explicit multiplier for testing any exact realization or signed comparison of the source. It does not give the numerator's sign, the nonzero overlap needed by this probe, or any physical decay rate. A Haar-angle direct quadrature with 16,384 points at each of 15 argument choices (including \(t=0\) and \(t=8\)) checked the Bessel ratio against the independent positive series to max absolute error \(4.3\times10^{-15}\); this checks normalization only.

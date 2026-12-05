# Two separated bounded marks: original-period conditioned deletion

December 5, 2026 UTC. Research only. Base 1366a7639516740eed1b016e34bda7fc280f4256. This follows the [unmarked cut disk and two-mark obstruction](manuscript-partial-color/ORIGINAL-PERIOD-PROJECTION-DISK-2026-12-05.md). The projection geometry is the sequential argument already attributed there to [O'Donnell–Venkateswaran](https://arxiv.org/abs/2103.07827). We now keep both source times fixed and give a sufficient condition; we do not assert it for the full stress source.

## Product of arc simplices

Let A be positive, bounded and injective, with Z=Tr A^N finite and nonzero. Take bounded M,L with original arcs r,b>0, r+b=N. Insert positive retention contractions at any ordered cuts, without changing those source times. For t in {r,b}, put p_t=2N/t and
\[
D_t(H;J)^2=\sum_{j\in J}\sup_{\theta\in\mathbb R}
\left(Z^{-1/p_t}\|Q_j^{1/2}A^{i\theta}HA^{t/2}\|_{p_t}\right)^2,\quad Q_j=1-P_j .
\]
For \(B(H;t,u;J,K)=D_u(H;J)+D_t(H^*;K)+\|H\|D_t(I;J)D_u(I;K)\), the defect in the two-source trace, both traces divided by original Z, is bounded by the maximum over product vertices of
\[
\|L\|B(M;r,b;J_1,J_2)+\|M\|B(L;b,r;J_3,J_4).
\]
Here the consecutive cut groups J_i at the vertex occur as \(A^r C_1 M C_2 A^b C_3 L C_4\). Each product vertex puts the full time of each arc in a single segment in that arc. Empty groups cost zero. This estimate preserves the specified source times, unlike allowing the entire period to vary as a single simplex between the marks.

**Proof.** On any vector, the sequential disturbance bound in the preceding report gives \((I-C)^*(I-C)\le\sum Q_j\) for the product C of contractions, including its reversed-order version. With p≥2 and U in S_p, sandwich with U and use positive operator monotonicity of the Schatten norm and the triangle inequality in S_(p/2). This gives \(\|(I-C)U\|_p^2\le\sum\|Q_j^{1/2}U\|_p^2\). At a complex vertex independently move imaginary powers inside each arc; they sum to zero on that arc, so M and L do not move. This unitarily conjugates its cuts. Factor into \(X=A^{r/2} C_1 M C_2 A^{b/2}\) and \(Y=A^{b/2} C_3 L C_4 A^{r/2}\). Subtracting \(X_0\), expand into the two single differences and their product. Hölder with \(1/p_r+1/p_b=1/2\) gives \(\|X-X_0\|_2/\sqrt Z\le B(M;r,b;J_1,J_2)\); the right difference uses its adjoint and M*. The same holds for Y; each unedited or edited X,Y has normalized Hilbert-Schmidt norm at most its source operator norm. Now use three-lines successively on the two time simplices for the trace difference; the imaginary offsets remain zero-sum arc by arc and Hölder bounds the analytic defect globally by \(2\|M\|\|L\|\).

For general A use finite spectral corners as in the preceding report. For compressed Q, the Schatten norm involving its square root is equivalently given by \(\|U^*Q U\|_{p/2}^{1/2}\) for U with range in the corner. The omitted source tails \(\|(I-E)HA^{t/2}\|_{p_t}\) vanish uniformly in the modular angles, because \(A^{i\theta}\) commutes with E; input spectral truncation also converges. This proves the corner comparison with full-space D and the true normalization. The A^t factors converge in their finite Schatten classes; zero powers are handled by strong and adjoint-strong convergence next to such a factor. For H=I the modular cost is static. Araki–Lieb–Thirring for exponent N/t≥1 and \(Q^{N/t}\le Q\) bound each squared normalized cost by \((\operatorname{Tr}(A^N Q)/Z)^{t/N}\).

## A domain-safe source-band simplification

A single exact Bohr component for log A has angle-independent norm in D. There is also a bound for an entire interval, including closely spaced or degenerate levels, without counting its frequencies. Suppose all matrix elements of H in the A eigenbasis have \(\omega=\log\lambda_i-\log\lambda_j\) in \([\omega_0-\Delta,\omega_0+\Delta]\), with \(\Delta>0\). Fix a smooth real cutoff \(\chi\) equal to one on [-1,1] and supported on [-2,2]. Define \(f(\omega)=e^{-t\omega/2}\chi((\omega-\omega_0)/\Delta)\). Fourier functional calculus for the bounded source, i.e. the weak operator integral of \(A^{is}HA^{-is}\) against the inverse-transform kernel with the appropriate Fourier sign, gives a bounded operator T with entries \(T_{ij}=f(\omega)H_{ij}\), and \(\|T\|\le\|\check f\|_1\|H\|\). Checking on eigenvectors proves the bounded identity \(H A^{t/2}=A^{t/2}T\), without using an unbounded inverse of A on vectors. Commuting the imaginary power through \(A^{t/2}\) gives
\[
D_t(H;J)\le \|\check f\|_1\,\|H\| D_t(I;J).
\]
The scaled inverse Fourier L1 norm obeys
\[
\|\check f\|_1\le C_\chi e^{-t\omega_0/2}e^{t\Delta}(1+(t\Delta)^2).
\]
Indeed for \(g(x)=e^{-t\Delta x/2}\chi(x)\), bound the transform at |s|≤1 by \(\|g\|_1\) and for |s|>1 by \(\|g''\|_1/s^2\); translation and dilation of the frequency interval do not change the L1 norm other than the stated center factor. The bound covers a shrinking band as long as the dimensionless width tΔ stays bounded, for the cut error of *that bounded source component*. Applying the bound to M* uses the reflected interval. It neither pays the operator norm of the native source under physical normalization nor controls omitted frequencies or the genuine low-frequency weight itself. Even the unmarked bound pays small fractional powers if t/N is small.

**Control and scope.** In the previous exact two-state swap example, the full swap takes the Gibbs-dominant vector directly into the deleted direction. The source-conditioned cost stays of order one despite small marginal Gibbs weight; the source band estimate is not a uniform bound independent of large relative energies. The criterion may be used for the actual finite-period Wilson transfer only after the full marks have been identified as the stated operators or decomposed with justified envelopes. It proves neither source tightness nor D1, ambient neutral decay, or a physical gap. No novelty or manuscript readiness change is claimed.

**Checks:** Internal analytic review and 19,704 finite vertex splits plus 1,600 interior configurations in the background calculation. The fixture counts are not a substitute for the proof. The interval multiplier argument is algebraic and uses no numerical interpolation.

The [additive fixture](verify-two-source-band-dressing.mjs) checks 2,448 exact dyadic matrix-entry dressing identities; it does not verify the continuum or Wilson cost.

# Paper II: quantitative interpolation at the positive eleven-cut lower edge

December 16 UTC · Track B · base c0a10fe22e124332d662e3ed7ba70b4b5018555e. Finite SU(2) representation geometry only, not a physical spectral estimate.

Let \(q=\lfloor n/8\rfloor\), use the literal eleven cuts and \((n,n,n+2\delta,n,n,n+2\varepsilon)\) with both raises in \([0,q]\), and set
\[
 I=\Phi(1/8),\quad \Phi(x)=(1-x)\log(1-x)+(1+x)\log(1+x).
\]
In **each** of the two \(b\leftrightarrow c\) odd and \(X\leftrightarrow Y\) definite sectors:
* For each fixed \(0<\gamma<I\), at least \(c_\gamma n^3\) strictly positive eigenvalues are \(\le e^{-\gamma n}\) for sufficiently large \(n\).
* For fixed \(0<\alpha<1/2\), at least \(c_\alpha n^{3-4\alpha}\) strictly positive eigenvalues are \(\le \exp[-n I+C_\alpha n^{1-\alpha}]\).

Constants are uniform in the two allowed raises. These strengthen the former unspecified exponent at positive fraction. They do not provide a matching lower bound or \(c n^3\) eigenvalues at the precise \(C f_{q+1}\) threshold. The established \(c n\) at that stronger threshold is preserved.

## Keep the full pair large-deviation exponent under a tilt

Let \(J\) denote the *pair-spin label operator* (its eigenvalues are \(0,1,\ldots,n\) for the two degree-\(n\) carriers; it is not one angular-momentum component). Let \(u\) be the normalized antipodal product, \(Q=1_{J>q}\), \(L\) the one-carrier rotation generator, \(\|L\|\le n/2\). The Clebsch–Gordan rank-one selection rule implies \(P_i L P_j=0\) for \(|i-j|>1\). Each of the three block shifts \(L_s=\sum_j P_{j+s}LP_j\) has norm at most \(\|L\|\) by orthogonality of input and output blocks. Thus for each \(t>0\),
\[
 \|e^{tJ}Le^{-tJ}\|\le (1+e^t+e^{-t})n/2,\qquad
 \|Q e^{i\theta L}u\|^2\le e^{-2t(q+1)+C_t n|\theta|}\sum_{j=0}^n e^{2tj}p_j .
\]
This is operator-norm conjugation of the entire bounded exponential, not a first-order rotation approximation. The strict cutoff uses \(q+1\), not \(q\). Here \(p_j=f_j-f_{j+1}\), \(f_j=(n!)^2/((n-j)!(n+j)!)\), \(f_{n+1}=0\). The log-factorial comparison with the integral of log gives \(f_j\le (n+1)^C e^{-n\Phi(j/n)}\) uniformly over \(0\le j\le n\), including \(0!=1\) with \(0\log0=0\). Take \(2t=\Phi'(1/8)=\log(9/7)\). The convex tangent bound holds over the whole spin band, not just near its maximum. Summing at most \(n+1\) terms gives
\[
 \|Q e^{i\theta L}u\|^2
 \le (n+1)^{C'}\exp[-n I+C_t n|\theta|].
\]
In particular there is no need to reserve a fixed fraction of \(q\) before tilting. The use of \(J\), rather than its Casimir square or an axial magnetic label, is essential to the band-one estimate.

## Insert into the actual full-frame quotient

Apply the weighted estimate separately to \(Xb\) and \(Xc\) of the [closed six-shape construction](PAPER-II-POSITIVE-FRACTION-LOWER-EDGE-2026-12-16.md). No independent probabilistic law for these two rejections is assumed. Keep the two axial shape intervals fixed. In each of the four transverse coordinates take intervals of width proportional to a cap parameter \(h\); arrange \(b_x\) positive and \(c_x\) negative with separation at least \(c h\). The rotate-from-antipodal angles are bounded by \(C h\). All triangles, closure and repair margins are in the same fixed compact box, even as \(h\) shrinks. The Gram of the normalized Haar-averaged states has a Gaussian off-diagonal bound in all six recovered coordinates, with constants independent of \(h\). Use a grid of fixed large spacing \(L/\sqrt n\), so the count is at least \(c n^3h^4\) whenever \(h\sqrt n\to\infty\). Cross-box normalized overlaps after swapping \(b,c\) have row sums at most \(C n^3 e^{-c n h^2}\). These tend to zero for fixed \(h\) or \(h=n^{-\alpha}\), \(0<\alpha<1/2\). The repaired symmetry combinations have a coefficient-norm lower bound independent of \(h\).

To see that independence survives the **actual** null quotient, use the literal powered complex's exactness at \(C_1\) (not rank alone, not generic distributivity). Enumerating all edges disjoint from \(Xb\) gives exactly \(Ya,Yc,Yd,ac\). Thus the \(Xb\) coordinate of every synthesis null vector is in the sum of those four intersections. The commuting axial masks dominate that entire repair sum and have the fixed margin on both shape boxes. The normalized projection loss there is exponentially small independently of \(h\), including after summation over the grid. For the signed two-edge vector \(w=(P_{Xb}\Psi,-P_{Xc}\Psi)\) with \(\Psi\) even under \(b\leftrightarrow c\), its \(X\leftrightarrow Y\) translate contributes nothing to the \(Xb\) coordinate. The \(Xb\) component outside the repair sum gives a lower bound \(c\|d\|_2\) on the norm after kernel removal in either character; the images of \(w\pm\sigma w\) under synthesis are bounded by two copies of the rejected norms. The per-vector squared rejection costs only a polynomial when divided by the Haar saddle norm squared and when summing grid vectors with Cauchy–Schwarz. Hence min–max on the true synthesis kernel complement supplies at least \(c n^3h^4\) strictly positive eigenvalues of \(\sum_e P_e\) below
\[
 (n+1)^{C''}\exp[-n I+C'n h].
\]
For any \(\gamma<I\) first choose a fixed \(h>0\) small enough and then take \(n\) large. With \(h=n^{-\alpha}\), the logarithmic polynomial loss is absorbed by the indicated \(O(n^{1-\alpha})\). Neither argument legitimately sets \(h=0\): four shape coordinates then collapse, and the stronger linear-multiplicity endpoint is recovered by the separate rejected-Gram proof.

## Verification and comparison

[Independent integer fixture](verify-paper-ii-near-sharp-multiplicity-rate-2026-12-16.mjs) reconstructs the two-spin projectors in the total axial weight-zero space from the exact pair Casimir. It checks all out-of-band blocks of a one-carrier axial generator vanish, adjacent blocks do not, and all exact antipodal weights agree by rational cross multiplication for \(1\le n\le13\). The general selection rule follows analytically from equivariance, not finite arithmetic. The remaining size and tangent checks use floating point, 3,019 assertions in all. The normalization and repair dependency was checked against §§1–2 of the literal eleven-cut manuscript; this is not a new independent reconstruction of its powered rank proof.

[Livine–Speziale, §§3.1–3.2, equations (15), (24)–(26)](https://arxiv.org/pdf/0705.0674) supplies the Haar-average coherent-vector construction and saddle, not the tilted spin-label exponential bound or the strictly positive eleven-cut eigenvalue count. [Casazza–Kutyniok, §3](https://arxiv.org/pdf/math/0311384) supplies the synthesis/frame calculus, not the cutoff-specific null repair. Exponential moment weighting and coherent packing are not claimed as novel techniques. The exact all-cut consequence is an internally checked nontrivial extension with priority unresolved. Readiness B; frozen manuscript unchanged.

## Physical-track scope check

The angular weight in this note is in a two-carrier representation label and cannot be applied to true Wilson energy differences without a new source-preserving comparison. For a signed Gibbs transition \((E,E+\omega)\) the ratio to the forward weight is \(1-e^{-B\omega}\), which depends on the difference only, not on the common energy \(E\); this factor alone cannot distinguish nearly equal fast states from a genuinely slow low-energy pair. The branch's gapped-thermal soft-floor comparator already demonstrates this obstruction. No physical bound beyond the previous Wilson strong-electric band is asserted here. The next Track A test should bound the original thermal source with a common-energy-selective local estimate charged in physical units, rather than weighting an auxiliary spin label or replacing the unchanged signal with its first moment.

# Paper II: a positive-dimensional fraction of the eleven-cut spectrum is exponentially small

December 16 UTC · Track B · base 2f4bdae46253d33eceb1648dc81c9ade07176f78. Additive internal result; the frozen paper and readiness B are unchanged.

**Theorem.** Under the exact same literal-quarter assumptions and labels as the [two-shape multiplicity result](PAPER-II-MULTIPLICITY-LOWER-EDGE-2026-12-16.md), the full eleven-cut projection sum has at least \(c n^3\) strictly positive eigenvalues below \(C e^{-c' n}\) in **each** of the \((X\leftrightarrow Y=\pm1,\ b\leftrightarrow c=-1)\) isotypes, uniformly over \(0\le\delta,\varepsilon\le q=\lfloor n/8\rfloor\). All constants are positive and independent of the labels after taking \(n\) sufficiently large. This count is of the same order as the ambient singlet dimension: coupling the first and last triples gives \(O(n)\) choices of common intermediate highest weight, each with multiplicity \(O(n)\) on either triple, so the dimension is \(O(n^3)\). The previous sharper specific endpoint \(C f_{q+1}\) with its \(cn\) multiplicity remains a separate theorem. No claim is made that \(c n^3\) eigenvalues attain that sharper rate. Positive scalar reweighting of the actual cuts retains the combined (ungraded) bound after division by the largest weight.

## 1. Exponential rejection on an open angular cap

For the retained edge \(Xb\), the two carriers each have highest weight \(n\). With \(X\) up and \(b\) down, the squared probability above pair spin \(j_0\) is \(f_{j_0+1}\), the exact finite-label formula in the preceding note. Set \(j_0=\lfloor q/2\rfloor\), use \(f_j=\prod_{k=0}^{j-1}(n-k)/(n+k+1)\le e^{-j^2/(2n)}\) for \(j\le n\), and tilt \(b\) by an angle \(|\vartheta|\le1/256\). The Hermitian generator \(L_b\) of this one-carrier rotation has norm \(n/2\). Under simultaneous pair rotations its three components transform in the ordinary spin-1 representation. By SU(2) tensor equivariance, its application to a spin \(j\) vector can land only in the spins of \(j\otimes1\), so it changes pair spin by at most one. This step is a direct Clebsch–Gordan argument, not an asymptotic formula.

For the initially retained \(j\le j_0\) block, the exact power series for \(e^{i\vartheta L_b}\) therefore reaches \(j>q\) only after \(m=q-j_0+1\) factors. For large \(n\), \(m\ge n/17\), and with \(x=|\vartheta|n/2\) one has \(\sum_{\ell\ge m}x^\ell/\ell!\le2(ex/m)^m\) by the factorial bound and the geometric ratio on the tail. For the initial \(j>j_0\) contribution just use unitarity. Hence the tilted pair's rejection **norm** is at most
\[
 f_{j_0+1}^{1/2}+2(ex/m)^m\le C e^{-c n}.
\]
Exactly the same estimate holds on \(Xc\), independently of how \(c\) tilts. It is a true amplitude estimate for fixed nonzero angles and does not use a small norm difference of large-spin coherent vectors.

## 2. Six independent closed shape coordinates

Write \(A=1+2\delta/n,\ D=1+2\varepsilon/n\), both in \([1,5/4]\). Keep \(X\) north and anchor the transverse direction of \(Y\) on the first axis, with \(Y_z=t\). Give \(b,c\) their own two transverse coordinates, each near the south pole with the negative root for their axial direction. Set the *weighted* axial component of \(a\) to \(s\) and let its transverse length be \(\ell_a=\sqrt{A^2-s^2}\). With \(B=v_X+v_Y+v_b+v_c\), closure is achieved by making the weighted vector for \(d\) equal to \(-B-A v_a\). To get its length exactly \(D\), the azimuth \(\alpha\) of \(a\) must satisfy
\[
 B_\perp\cdot(\cos\alpha,\sin\alpha)
 ={D^2-|B|^2-A^2-2 B_zs\over 2\ell_a}.
\]
When \(b,c\) are exactly down and \(t=s=1/3\), this is the uniformly nondegenerate triangle of the two-shape proof: \(|B_\perp|\) is bounded below and the normalized right-hand side stays strictly inside \((-1,1)\) uniformly in \(A,D\). Compactness and continuity thus give a fixed six-coordinate box for \(t,s,b_x,b_y,c_x,c_y\) with a unique smooth choice on the same branch and exact closure. Choose the box smaller so the two pair angles of §1 qualify, the \(X,Y\) angle stays uniformly nondegenerate, and the four repair partners at \(Xb\) keep a fixed positive axial margin above \(q\). This last property follows from their strictly positive uniform margins at the center after shrinking the box, and also on the swapped \(b,c\) box. Take \(b_x\) in a small strictly positive subinterval and \(c_x\) in a small strictly negative one, with a fixed separation; both are still inside the cap. The shape boxes of the original and swapped families are now disjoint. All six parameters can be recovered as components in the \(X,Y\)-anchored orthonormal frame.

The normalized averaged coherent vectors \(\psi_\theta=\Pi u_\theta/\|\Pi u_\theta\|\) on these boxes satisfy the same uniform saddle bound \(\|\Pi u_\theta\|\ge c n^{-3/4}\). To check applicability: the exact weighted closure cancels the linear phase at the identity, two nonparallel rays give a uniformly positive quadratic real part, the local imaginary remainder is \(O(nr^3)\) at group distance \(r\), and both central lifts add because the total degree is even. Outside those two \(O(n^{-1/2})\) neighborhoods the normalized coherent overlaps have Gaussian distance tails, with arbitrarily small relative integral after enlarging their fixed rescaled radius. This is the standard compact coherent-state stationary calculation used in [Livine–Speziale, §§3.1–3.2](https://arxiv.org/abs/0705.0674), with the above uniform quantities; no new saddle formula is claimed.

The same untouched two-ray Haar-volume bound as before supplies \(O(n^{-3/2})\) for the off-diagonal integral. The shape exponent works now in dimension six: if a relative rotation has squared mismatch \(\sum_i|v_i(\theta)-Rv_i(\theta')|^2\), the \(X,Y\) mismatches control the difference of their anchored frames, since \(v_X\) and the normalized transverse component of \(v_Y\) are uniformly nonparallel. The other mismatches then control the recovered six coordinates in those frames. Thus by splitting the coherent exponent between shape and group-volume costs,
\[
  |\langle\psi_\theta,\psi_{\theta'}\rangle|
  \le C e^{-cn|\theta-\theta'|^2}.
\]
In particular cross-box overlaps with the swapped family are uniformly \(O(e^{-c n})\). The compact Haar argument of the prior note applies to the whole normalized Gram; for rejection now simply pay \(n^{3/4}\) in the per-vector amplitude and the polynomial number of vectors, preserving an exponential bound. The discarded polynomial factor means this argument does not reproduce \(C f_{q+1}\).

## 3. A genuinely positive lower edge, not a count of null relations

Choose a grid of separation \(L/\sqrt n\) in the original box with fixed \(L\) large. There are \(M\ge c_L n^3\) points, separated enough that the sum of off-diagonal Gaussian Gram bounds in six dimensions is below \(1/4\). The swapped Gram has the same property and the \(O(M e^{-c n})\) cross-box row sums vanish. Thus for arbitrary coefficients \(d\) the \(b,c\)-even vector
\[
 \Phi=\sum_i d_i(\psi_{\theta_i}+\tau\psi_{\theta_i}),\qquad\tau=(b\,c),
\]
has norm at least \(c\|d\|_2\). Both \(1-P_{Xb}\) and \(1-P_{Xc}\) applied to \(\Phi\) have norm at most \(C e^{-c n}\|d\|_2\), by §1, Haar commuting with the pair projector, and Cauchy–Schwarz over \(M\) points. At \(Xb\), use the **existing exact literal-quarter relation theorem** from the preceding proof, \((\ker D_{\rm syn})_{Xb}\subset K_{Xb}\), where \(K_{Xb}\) is the sum of intersections with the four disjoint partner ranges. There is no invocation of general subspace distributivity. Their commuting common-axis mask and the retained axial margin give an exponential per-vector bound before Haar projection by the same elementary spinor Hoeffding estimate, both before and after the swap. After absorbing polynomial factors, \(\|P_{K_{Xb}}\Phi\|\le C e^{-cn}\|d\|_2\).

Put \(w=(P_{Xb}\Phi,-P_{Xc}\Phi)\) in the two named synthesis coordinates, zero elsewhere. Because \(\tau\Phi=\Phi\), \(w\) is exactly \(b,c\)-odd. Let \(\sigma=(X\,Y)\) and consider \(w\pm\sigma w\). The swapped vector has no \(Xb\) coordinate. Removing the actual kernel projection still leaves norm at least
\[
 \|(1-P_{K_{Xb}})P_{Xb}\Phi\|\ge c\|d\|_2 .
\]
The synthesis images are bounded by \(C e^{-c n}\|d\|_2\): \(\|D_{\rm syn}w\|\) is at most the sum of both rejection norms. Thus the kernel-complement test space in each character has dimension \(M\); min–max transfers each small strictly positive eigenvalue via \(D_{\rm syn}^*D_{\rm syn}\leftrightarrow D_{\rm syn}D_{\rm syn}^*\). Positive normalized scalar weights preserve the common kernel and only lower the quadratic form, yielding the corresponding ungraded statement.

## 4. Priority and limits

Livine–Speziale provides the standard coherent averaging and saddle; [Casazza–Kutyniok, §3](https://arxiv.org/abs/math/0311384) supplies the standard frame synthesis framework. Neither comparison supplies this open tilted cap, its role in a six-dimensional packing, or the elimination of **actual** eleven-cut null-coordinate relations. The banded angular momentum estimate uses elementary Clebsch–Gordan selection and an exponential propagator tail; that device is not claimed as novel. Classification: substantive scoped extension of earlier project work, priority still unresolved. The threshold and constants apply only to the literal-quarter cut family and allowed raises already specified. A positive volume fraction of the *finite representation frame* at an unspecified exponential rate says nothing about physical transfer energies, the scalar Wilson spectral moment, or the continuum mass gap.

[Fixture](verify-paper-ii-positive-fraction-lower-edge-2026-12-16.mjs) checks explicit compact subboxes, exact-form closure residuals, separable \(b,c\) coordinates, axial margins, and the rejection-tail scales (7,239 assertions; geometric and logarithmic tests use floating-point arithmetic). The uniform cap, volume and min–max arguments above are analytic. Independently review the inherited literal-quarter relation and compare with quantized projection-range examples before inclusion in the candidate manuscript. No external review, release, or priority claim.

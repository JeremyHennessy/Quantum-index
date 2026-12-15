# Genuine angular feedback prevents an \(L^2\) free correction of the retained Wilson pressure

December 15, 2026 UTC · Track A C/D1 · base e1fa9893b090fbee9deeaf1287722b74d2c33d92. Full compact SU(2) Gauss phase space, original period and the fixed-graph ordered hot limit of the existing Wilson program. Here \(L_0\) is precisely the free part of that actual hot generator, not a proposed substitute for its interacting physical frequencies.

**Result.** The first complementary angular force of the literal retained pressure is \(2z^2 V W_2\). That force has a nonzero, genuine single-plaquette Fourier amplitude *on* the free resonance hypersurface at a regular periodic Gauss point. On the same finite torus \(\|(i\eta-A_0)^{-1}VW_2\|_2^2\ge c_L/\eta\) for small \(\eta>0\), where \(A_0=-i L_0\) is the self-adjoint free clock and the norm uses the full free Gauss Gibbs law. Consequently there is no finite-\(L^2\) first corrector solving \(L_0 X=VW_2\), even though the force has zero angular mean. This falsifies eliminating the angular feedback by a global free cohomological inverse before examining the interacting infrared.

## 1. Identify the actual missing term

Use \(L_z=L_0+zV\), \(V=\{P,\cdot\}\), \(P=\sum_qF_q\), \(Q_z\) the true angle conditional expectation, and \(\mathcal W_z=z^2W_2+z^4W_4+\cdots\) as in the [nonzero retained drift](2026-12-15-wilson-hot-endpoint-spin-drift.md). The actual retained pressure \(B_z=\partial_z\mathcal W_z=2zW_2+O(z^3)\) is angle invariant, so \(L_0B_z=0\). As functions on a regular finite chart,
\[
 L_zB_z=2z^2VW_2+O(z^4),\quad
 Q_z L_zB_z=2z^5\{W_2,W_4\}+O(z^7),\quad
 (1-Q_z)L_zB_z=2z^2VW_2+O(z^4).
\]
Moreover \(Q_0 VW_2=\{\Pi P,W_2\}=0\), since the angle average \(\Pi\) projects each fundamental plaquette trace to zero and its actions are canonical. This decomposes the exact signed-relevant pressure derivative, not a free approximation to the original signed stress. The complementary force dominates the retained equal-time derivative in this expansion. The question addressed here is whether one can remove that term by a first **free** corrector.

## 2. Exact resonant amplitude on the physical Gauss phase space

For a fixed plaquette \(p\), write \(C_p=\{F_p,W_2\}\). The independent axial rotations are canonical and fix \(W_2\), so they commute with taking this bracket. Accordingly \(C_p\) has the same possible characters as \(F_p\), supported on the four edges of \(p\), with indices \(\pm1\) on each. Distinct nonaliasing faces have different supports. In particular a Fourier coefficient on these four edges in the total \(VW_2\) is exactly that of this one \(C_p\), without appealing to cancellations of terms from other faces.

In tail coordinates use the same outgoing endpoint moments and unit axes as the [endpoint theorem](2026-12-15-wilson-hot-endpoint-spin-drift.md#1-the-precise-endpoint-system), a use of standard cotangent gauge coordinates as in [Freidel–Speziale](https://arxiv.org/abs/1001.2748). The explicit orbit expression is \(W_2=\frac18\sum_q(1+\prod_{v\in q}d_{q,v})\), where \(d_{q,v}\) is the dot of the two outward incident axes of \(q\). Let \(G_{x,e}=\partial_{n_{x,e}}W_2\) in this polynomial. Holding \(U_e\) fixed, its derivative with respect to the actual stored \(p_e\) is
\[
  \nabla_{p_e}W_2
 = I_e^{-1}(1-n_{x,e}n_{x,e}^{\mathsf T})
   [G_{x,e}-\mathrm{Ad}_{U_e}G_{y,e}].
\]
This follows by differentiating \(n_{x,e}=p_e/I_e,\ n_{y,e}=-\mathrm{Ad}_{U_e^{-1}}n_{x,e}\). The bracket \(C_p\) is the pairing of this expression with the left link gradients of \(F_p\), summing its four links, up to the one common magnetic sign convention. Evaluate each gradient exactly by differentiating the corresponding quaternion occurrence in the plaquette trace: \(q\mapsto Xq\) when forward and \(q^{-1}\mapsto-q^{-1}X\) when reverse.

For an actual \(8^3\) torus use identity links and rational collinear-*along-each-line* currents, with different direction vectors across lines, as in the [fixture](verify-wilson-hot-retained-feedback-resonance-2026-12-15.mjs). On each coordinate line both the length and direction are constant, so incoming and outgoing components cancel exactly. On the four distinct coordinate lines of the chosen target plaquette give the lengths \((1,4,2,3)\), and elsewhere take length one. The target character \(n=(1,1,-1,-1)\) thus has \(2\sum_e n_e I_e=0\). The Fourier coefficient of \(C_p\) is exactly extractable by a four-point angular rule in each of its four arguments, because the only character exponents are \(\pm1\). Applying this rule over the rationals modulo the prime 65521 (real and imaginary parts treated separately) gives:
\[
\begin{array}{c|rr}
 {\rm setting} &\Re c_{p,n}&\Im c_{p,n}\\\hline
 {\rm noncoplanar\ lines,\ seed\ 2}&34159&4390\\
 {\rm noncoplanar\ lines,\ seed\ 3}&28250&65051\\
 {\rm globally\ collinear\ control}&0&0.
\end{array}
\]
A second exact grid shifted by a rational unit quaternion gives the same two coefficients: the common shift phase cancels for the selected signed character. All input, quaternion and differential entries have rational values with denominators invertible at 65521, so the nonzero modular values certify true nonvanishing at those exact real Gauss configurations. No real-time numerical solution or rounding lower bound is used.

The gauge stabilizer of each noncoplanar witness is discrete modulo the center: at identity links it must be a common rotation preserving all line normals, including two nonparallel ones. Thus the full reduced phase space is regular there. Variation of the length on one target line, keeping its direction fixed, remains in exact Gauss closure and changes \(\lambda_n\) with nonzero derivative. The amplitude nonvanishing and transverse resonance hence persist on a regular Gauss chart with a positive-density open transversal. The regular reduced Gibbs symplectic density itself is positive here; the argument does not require using a position-only determinant chart at the identity links.

## 3. The free inverse is genuinely singular (and that is all this proves)

Under the full free Gauss Gibbs law the axial action is unitary and product Haar integration is the true conditional angular projection. In the selected character use the invariant local frequency coordinate \(u=\lambda_n\); the positive smooth density in a compact transversal neighborhood and the continuous nonzero coefficient imply
\[
 \int_{|u|<d}|c_{p,n}|^2\,d\pi_0\ge c d,\qquad
 \int_{|u|<d}\frac{|c_{p,n}|^2}{u^2+\eta^2}\,d\pi_0\ge c'/\eta .
\]
For the second inequality integrate, for example, \(|u|\le\eta\) with \(\eta<d\). Parseval for the exact axial character and the diagonal free generator prove the resolvent lower. If \(L_0 X=VW_2\) held in \(L^2\) (including weakly in the generator sense), its \(n\)-character would be \(c_{p,n}/(iu)\) almost everywhere off the resonance. The integral of its square diverges on the same regular chart. The zero angular mean does not remove near-zero frequencies on nonzero characters. This is a failure of a **specific** global corrector in the actual free regulator used to perturb Wilson, not a general theorem against cutoffs or genuinely interacting averaging.

The prior angularly retained order-\(z^5\) current remains valid, but its smaller order does not justify ignoring the resonant complementary order-\(z^2\) force. Nor does the present finding prove that the corresponding interacting resolvent has the same divergence, that cancellations cannot occur in the full physical source, or that the Yang–Mills theory is gapless. A meaningful next step must retain overlapping resonant channels in the physical generator or find a source cancellation beyond this inverse. No fixed-\(z\) physical infrared upper, volume limit, continuum inverse moment or mass gap is established.

[Verification fixture](verify-wilson-hot-retained-feedback-resonance-2026-12-15.mjs): two independent nonzero rational Gauss fields, a globally collinear control, exact periodic Gauss and resonance checks, and original versus shifted 256-point character extraction. These checks certify the explicit coefficient calculations, not an external review or a numerical spectral computation.

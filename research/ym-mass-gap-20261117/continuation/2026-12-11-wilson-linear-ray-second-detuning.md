# The exact matched Wilson ray still has a linear soft transition

December 11, 2026 UTC · Track A C/D1 · base 284cdd149c6dc88257fb6d3ca08d1802c19b06f5.

**Result.** The genuine compact Wilson *linear* co-varied magnetic and temporal action derivative, previously shown to cancel the leading transition, has a strictly nonzero next transition coefficient on at least one of two spatial orientations. The witness can be taken at **exact zero spatial momentum**. Its amplitude is comparable to the positive physical frequency, so the squared first inverse-frequency cost is nonzero and any stronger inverse cost diverges on this test family. Unlike the prior endpoint mismatch experiment, this uses one exact, analytically specified matched ray, not a choice between two curves with different endpoint derivatives. This is a finite-spatial anisotropic obstruction, not a result about the literal isotropic conserved stress.

## 1. Same physical clock and genuine exact ray

Use an **even** fixed nonaliasing cubic spatial torus of side 8 (or any even side at least 8). Work on the full physical SU(2) Gauss-invariant space. With the [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349), let
\[
 T(u)=e^{u V/2}K(u)e^{u V/2},\qquad V=\sum_{\text{spatial plaquettes}}\operatorname{Re}\operatorname{Tr}U_p/2,\qquad
 \beta_x(u)=\beta+\beta^2u
\]
on x-directed temporal links, with coupling \(\beta\) on the other links. \(K(u)\) uses the normalized genuine one-link Bessel factors, gauge projected, not a limiting heat-kernel replacement. Keep every actual spatial plaquette with coefficient \(u>0\). Set \(a=\beta^{-1},\,s=\beta^{-20}\), evaluate the original-period scalar source \(J=T'(s)/\|T(s)\|\), and take \(Na\to B>0\). This \(J\) is the literal derivative in physical \(u/a\) divided by the common lattice step; differentiating the vacuum normalization adds a scalar multiple of the transfer with no unequal-frequency entries. The deliberately smaller \(s\) than in the [prior ray upper bound](2026-12-10-wilson-matched-ray-bohr-payment.md) allows a plain uniform complex-contour remainder estimate; both effects being compared occur at the same actual page and period.

At \(u=0\) put \(k=r_1(\beta)^8\), \(r_j= I_{j+1}/I_1\), and P the complete physical kinetic cluster of exactly eight fundamental links. The fixed-label Bessel expansion and monotonicity in j are as in the [Hamiltonian-clock separation](2026-12-10-wilson-hamiltonian-clock-detuning.md#1-specify-the-actual-sequence-and-isolate-its-real-cluster). The spectral separation at \(k\) is \(\gtrsim\beta^{-3}\): labels at least 5 are below by order \(\beta^{-1}\), while other candidate tuples are finite on the fixed lattice. With total Casimir 24, every alternative to eight fundamentals has larger \(\sum j^2(j+2)^2\) in the third coefficient. This includes all Gauss intertwiners and possible length-eight windings—none are assigned their interacting energies by an electric label.

## 2. Second-order effective Wilson coefficient and its actual derivative

Let \(F(u)\) be the compression of \(T(u)\) to fixed P after analytic Kato transport of the **whole** isolated cluster. The analytic estimates here can be kept on a disk \(|u|\le c\beta^{-4}\) with small c. Indeed the normalized one-link convolution changes in operator norm by \(O(\beta |u|)\) there: write its complex tilt relative to the old central probability weight using \(\exp[-\beta^2 u(1-\operatorname{Re}U)]\); the denominator stays bounded away from zero and \(E_\beta[1-\operatorname{Re}U]=O(\beta^{-1})\) by the scalar Haar Laplace estimate. The gauges are projections, and the finite product and spatial exponential preserve the bound. Thus the Riesz contour and the canonical analytic intertwiner \(U(u)\) are uniformly bounded on the disk. One may use the usual projection formula
\[
 U(u)=\big[I-(P(u)-P)^2\big]^{-1/2}
           [P(u)P+(I-P(u))(I-P)] ,
\]
which is unitary at real u. The holomorphic norm estimates and Cauchy formula give \(F(u)=k[I+uS_{1,\beta}+u^2 S_{2,\beta}]+O(u^3\beta^{12})\), with differentiated remainder \(O(u^2\beta^{12})\) near s. We do not assume differentiable individual eigenvectors inside the cluster. Write \(K_0=K(0)\), \(D_\beta=PK'(0)P/k\), \(V_P=PVP\). Exact expansion gives
\[
 \begin{split}
 S_{1,\beta}&=D_\beta+V_P,\\
 S_{2,\beta}&=\frac{P K''(0)P}{2k}+
 \tfrac12\{D_\beta,V_P\}+\tfrac12 V_P^2+
 \tfrac12 P V(1-P)(k+K_0)(k-K_0)^{-1}(1-P)V P .          \tag{1}
 \end{split}
\]
The inverse is only on the isolated kinetic complement. To check (1), the cross-space first derivative is \(Q\{V,K_0\}P/2\), now using \(Q=I-P\) in this finite-regulator cluster calculation. \(K'(0)\) does not mix P with its complement. For a complementary kinetic eigenvalue \(\lambda\), the direct magnetic second coefficient and the eliminated block contribute
\[
 \frac{k+\lambda}{4}+\frac{(k+\lambda)^2}{4(k-\lambda)}
      =\frac{k(k+\lambda)}{2(k-\lambda)}.
\]
The in-cluster second coefficient has the direct \(kV_P^2/2\). Thus the virtual term retains its true sign above and below the kinetic cluster.

On P, \(D_\beta\to D=\frac32\,\#\{\text{x-direction fundamental edges}\}\). The differentiated [fixed-label Bessel asymptotic](https://dlmf.nist.gov/10.40) gives \(\beta^4\partial_\beta^2\log r_1=-3\beta+O(1)\); the square of the first derivative contributes only O(1) for the finite tuples in P. Hence \(P K''P/(2k\beta)\to -D\). A plaquette multiplication changes four labels \(j\to j\pm1\); if t of the four are fundamental and u of those are raised to two, the Casimir difference is \(12-6t+8u\). It is zero only for \(t=2,u=0\), which stays in P. Thus every actually coupled complementary sector in (1) differs already at the first physical Casimir coefficient, and only finitely many sectors occur. The last term divided by \(\beta\) tends in norm to
\[
 {\cal R}=P V(1-P)({\cal E}-12)^{-1}(1-P)V P ,
\]
with the displayed inverse used **only** on the finite directly coupled labels, where \({\cal E}=\frac12\sum j(j+2)\ne12\). This is a kinetic-denominator expansion for a coefficient, not a claim that physical interacting energies equal \({\cal E}\). Therefore \(S_{2,\beta}/\beta\to -D+{\cal R}\) and \(S_{1,\beta}\to S_1=D+V_P\).

The physical mark restricted to the moving P cluster differs from \(F'(s)\) by the commutator generated by the within-P block of \(U(s)^*U'(s)\). This block vanishes at zero for the displayed canonical intertwiner and is \(O(s\beta^8)\) by analyticity. Since \(F(s)=kI+O(s)\) at the specified scale, that term is \(O(s^2\beta^8)=o(\beta s)\). For two whole **distinct** slope groups, the current offblock of \((F(s)-kI)/(ks)\) is exactly zero. Subtract it from the current mark in the canonical coordinates. Because \(s^2\beta^{12}=o(\beta s)\), the moving offblock \(J\) divided by \(\beta s\) converges to the corresponding matrix block of \(-D+{\cal R}\) between full slope projections of \(S_1\). Every degeneracy internal to either such group is included. This step prevents a spurious leading answer from comparing the mark in the obsolete, rather than moving, state basis.

## 3. Opposite orientations force a nonzero coefficient at exact zero momentum

Use symmetric translation sums of the unit Gauss singlets \(A_i\) (two disjoint fundamental unit characters on the end plaquettes of a three-face xy strip oriented along i) and \(B_i\) (one fundamental unit character around its entire outer boundary). Take \(i=x,y\). All supports remain eight fundamentals and the translations inside each orbit are mutually orthogonal by link-center parity. The only one-plaquette toggle of either support that stays in P is the center face; its matrix element to the other support is \(b=1/8\) by the [exact SU(2) Haar strip integral](2026-12-10-wilson-magnetic-derivative-low-band.md#the-physical-two-strip-block-and-actual-directional-derivative). For the even torus this local toggle is unchanged, and contractible face toggling cannot change winding parity. Thus each pair of translation sums reduces \(S_1\) in **zero spatial momentum**, with matrices
\[
 S_{1,x}=\begin{pmatrix}6&b\\ b&9\end{pmatrix},\qquad
 S_{1,y}=\begin{pmatrix}6&b\\ b&3\end{pmatrix}.
\]
The x counts are four on either end-loop product, six on the x-long perimeter and two on the y-long perimeter. Each pair has slope separation \(g_*=\sqrt{9+4b^2}=\sqrt{145}/4\). Both limiting slope vectors may be projected into their whole moving slope groups, preserving momentum exactly.

Here the **even** torus matters. Multiply each forward i-link at x by the center sign \((-1)^{\sum_{j<i}x_j}\). It is periodic and gives sign \(-1\) to every spatial elementary plaquette. This is a legitimate unitary of the physical Haar space commuting with the isotropic kinetic convolution and P. It changes \(V\) to \(-V\) and preserves \({\cal R}\), which is quadratic in V. The end-loop products, including all their translates, are even; the three-face perimeter characters are odd. Therefore the off-diagonal element of \({\cal R}\) in **each full translation-summed witness pair** is exactly zero, without a presumed absence of unrelated virtual paths. The diagonal difference \(c=\langle A_i,{\cal R}A_i\rangle-\langle B_i,{\cal R}B_i\rangle\) is identical for the two orientations by the actual isotropic spatial symmetry of \({\cal R}\) at \(u=0\). The x-anisotropic first and second kinetic derivatives are not assumed isotropic.

It follows that the squared magnitudes of the coefficient of \(J/(\beta s)\) between the two slope vectors of each pair are
\[
 \frac{b^2}{g_*^2}(c+3)^2,\qquad \frac{b^2}{g_*^2}(c-3)^2 .
\]
At least one is at least \(9/580\), since \(b^2/g_*^2=1/580\) and \(\max(|c+3|,|c-3|)\ge3\). This is a lower bound without solving the individual signed virtual spectrum; it uses an exact parity constraint and opposite strip detunings in **one** matched transfer. In particular a claim that the exact ray itself cancels this second transition in every momentum-resolved channel is false.

## 4. Same-period positive weight and limitation

Both physical band energies tend to 12. All the tested cross-group frequencies are \((g_*+o(1))\beta s>0\). With the same time guards and original transfer mark convention as in the [ray comparison](2026-12-10-wilson-matched-ray-bohr-payment.md), the normalized weight for the selected block is comparable to \((\beta s)^2\). Indeed the full block Hilbert–Schmidt norm dominates the nonzero normalized projected pair above. The actual thermal factors converge to positive \(e^{-12B}/Z_E(B)\) on the finite bands, using the same Bessel product-tail dominance on the fixed even lattice; other thermal channels remain in \(Z_E(B)\). Thus the inverse-square weight has a strictly positive finite lower limit on this comparison block, and each higher positive inverse-frequency moment diverges there at order at least \((\beta s)^{2-p}\) for moment power \(p>2\). Exact static subtraction cannot change this strictly positive-frequency contribution. This does not assert a bound for all other pairs or establish a failure of the native inverse-5/2 **invariant-mass-squared** moment.

**Decision.** The exact matched linear ray pays **one** Bohr power of amplitude on this concrete zero-momentum neutral channel, but in general not more. This is stronger than testing two paths that agree at their endpoints. An additional native cancellation (or comparison giving genuinely small physical overlap) must use more than common first-order action labeling; ordinary correction of the prior source by a matched linear derivative is not enough. The example is at fixed spatial regulator and strongly anisotropic small magnetic coefficient; it does not identify the literal full continuum stress with that ray and does not prove any failure of confinement. In the actual isotropic model, next test which retained stress component is orthogonal to the even signed virtual return, rather than treating near-resonant regular magnetic weight as a far rotation. Maxwell, rare-field/source normalization, correlated exterior, sign and hidden-state controls remain open where applicable. No continuum result, mass gap, source substitution, manuscript edit, originality or external review claim.

**Verification.** [Exact small fixture](verify-wilson-linear-ray-second-detuning.mjs) checks 4,536 periodic plaquette center signs; 54,432 one-face toggle comparisons; 12 strip geometry and charge cases; all 15 elementary Casimir changes; and 241 exact two-orientation coefficient tests including an arbitrary unknown virtual diagonal difference. The whole compact transfer and physical period statements use the analytic proof above. No separate referee.
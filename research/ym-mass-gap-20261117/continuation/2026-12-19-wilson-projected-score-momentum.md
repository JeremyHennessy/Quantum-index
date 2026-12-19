# Spatial averaging of the projected bridge does not suppress the rest score

December 19 UTC · Track A C/D1. Exact original finite-volume Wilson identity and a finite-temperature Maxwell control for the two outcomes of spatial averaging: retain the homogeneous source, or introduce nonzero-momentum thermal transitions. This falsifies a spatial mechanism, not the Yang–Mills gap.

## 1. An exact result for the interacting Wilson endpoint score

Use the original \(2L\) Wilson period, both *full* gauge endpoints \(H\) at the opposite cuts, and the [collar-recovered projected eight-mark score](2026-12-19-wilson-projected-bridge-collar.md). Translate one fixed spatial source density, including its signed temporal stencil and all local projected collar substitutions, to positions \(x\) in the periodic spatial group of size \(V_s\). Write \(G_x=\mathbb E[F_{k,R,x}\mid H]\). Exactly the same calculation holds for the unmodified local marks without projected substitution. The original law is translation invariant, the endpoint sigma-field is stable under translations, and the collar map was defined by conditional expectation in that same law. Thus \(G_x=U_xG_0\) in \(L^2(H)\) for the unitary translation representation. This does not assume the two endpoint slices independent.

Let \(\widehat G(P)=V_s^{-1/2}\sum_x e^{-iP\cdot x}G_x\). The different momentum vectors lie in mutually orthogonal eigenspaces. For any real, possibly signed coefficients \(w_x\), write \(G(w)=\sum_xw_xG_x\) and \(\widehat w(P)=\sum_xw_xe^{iP\cdot x}\). Then
\[
 \|G(w)\|_2^2
 =\frac1{V_s}\sum_P|\widehat w(P)|^2\|\widehat G(P)\|_2^2
 \ \ge\ \frac{|\sum_x w_x|^2}{V_s}\|\widehat G(0)\|_2^2 .
\]
In particular the exactly homogeneous physical convention uses \(w_x=V_s^{-1/2}\), and **minimizes** this score among all coefficient choices with the same sum \(\sqrt{V_s}\). The result applies at each k and to the positive weighted dyadic sum. It does not rule out changing the actual interacting dynamics so the rest term is smaller. It rules out suppressing it by translating, averaging or tapering the same projected stencil while keeping the source's zero-momentum calibration. A localized source with smaller weight sum does not pay the lost homogeneous coherence; a score conditioned on smaller moving endpoint patches would not be the same score in this identity.

## 2. Exact moving free-Maxwell thermal check

Nonzero momentum can also add a thermal response absent at rest. Take the full Wick-ordered scalar \(O=:\!(E^2-B^2)\!:\) in free transverse Maxwell theory, with inverse temperature \(B>0\), and positive **forward** frequency \(\omega>0\). This is not the vanishing conformal Maxwell stress trace. The vacuum angular and phase-space conventions are those of the [previous complete signed momentum calculation](2026-12-19-maxwell-signed-spatial-packet-sharp.md). Write \(P=|\mathbf P|\) and \(n_B(E)=(e^{BE}-1)^{-1}\). A common positive Fourier/oscillator factor is suppressed, with vacuum rest density \(\pi\omega^4\) per unit frequency and total-momentum volume in this convention.

The two transverse polarization contractions give squared difference \(2(1-\widehat p\cdot\widehat q)^2\) in both the pair and scattering processes; the electric and magnetic phases are common within each process. In pair creation \(P=|\mathbf p+\mathbf q|\), \(\omega=a+b\), \(a=|\mathbf p|, b=|\mathbf q|\), and \(2ab(1-\widehat p\cdot\widehat q)=\omega^2-P^2\). For scattering \(P=|\mathbf p-\mathbf q|\), \(\omega=a-b>0\), and the same factor is \(P^2-\omega^2\). The triangle inequality separates the two channels. The change from polar angle to b has Jacobian \(2\pi ab/P\), so the exact densities for \(P>0\) away from the light cone are
\[
 \begin{split}
 S_{\rm pair}^+(\omega,P)
  &=\frac{\pi}{P}(\omega^2-P^2)^2
    \int_{(\omega-P)/2}^{(\omega+P)/2}
        (1+n_B(a))(1+n_B(\omega-a))\, da,\quad \omega>P,\\
 S_{\rm scatt}^+(\omega,P)
  &=\frac{2\pi}{P}(P^2-\omega^2)^2
    \int_{(P-\omega)/2}^{\infty}n_B(b)(1+n_B(b+\omega))\, db,\quad P>\omega .
 \end{split}
\]
The relative factor two is from the two mixed Wightman contractions, compared with the positive-positive pair contraction. Reverse-frequency terms instead give detailed balance; no commutator factor was put into this forward density. Compare the free scalar gauge rest Bose factor in [Laine–Vuorinen–Zhu](https://arxiv.org/abs/1108.1259) and finite-momentum thermal cut kinematics in [Laine](https://arxiv.org/abs/1304.0202). This is a scoped comparator calculation, not a claim of priority for the thermal cut.

Set \(l=|\omega-P|/2,\ u=(\omega+P)/2\). The two domains combine to
\[
 S^+(\omega,P)=
 \pi(\omega^2-P^2)^2(1+n_B(\omega))
 \left({\bf1}_{\{\omega>P\}}+
  \frac{2}{BP}\log\frac{1-e^{-Bu}}{1-e^{-Bl}}\right).
\]
Indeed the two Bose identities are \((1+n_B(a))(1+n_B(b))=(1+n_B(\omega))(1+n_B(a)+n_B(b))\) at \(a+b=\omega\), and \(n_B(b)(1+n_B(b+\omega))=(1+n_B(\omega))(n_B(b)-n_B(b+\omega))\). The log comes from integrating \(n_B\). The density vanishes continuously at the light cone because the squared invariant dominates its logarithm. At rest it extends to \(\pi\omega^4(1+n_B(\omega/2))^2\) and contains no scattered forward weight. In the vacuum limit the moving spacelike part is identically zero.

## 3. Exact size of the motion penalty

At fixed \(P>0,B>0\),
\[
 \lim_{\omega\downarrow0}S_{\rm scatt}^+(\omega,P)
   =\frac{2\pi}{B}P^3 n_B(P/2)>0.
\]
Differentiate the log difference at \(\omega=0\) and use \(1+n_B(\omega)\sim(B\omega)^{-1}\). Thus the moving forward shell \([\eta,2\eta]\) is of order \(\eta\) at fixed nonzero momentum, even though the rest shell scales as \(\eta^3/B^2\) for \(B\eta\ll1\) or \(\eta^5\) for \(B\eta\asymp1\). This is a real transition between states separated by \(\omega\) whose common energy need not be comparable to \(\omega\). For \(P=\kappa\eta\), fixed \(\kappa>2\), and \(B\eta\) in any compact subinterval of \((0,\infty)\), direct scaling of the displayed positive density gives a spacelike shell of order \(\eta^5\). Therefore even the period-resolved regime does not make this moving comparator improvement automatic.

For a signed unit-integral spatial taper supported in radius R with absolute integral at most K, put \(P_0=\min(B^{-1},(2KR)^{-1})\). If \(P_0\ge8\eta\), its forward scattered shell after integrating over momenta is at least
\[
 c\,\eta B^{-2} P_0^5 .
\]
Indeed \(|\widehat w|\ge1/2\) on \(P\le P_0\), and for \(P_0/2\le P\le P_0\) and \(\eta\le\omega\le2\eta\) the log is \(B\int_l^u n_B(b)\,db\asymp\omega/P\); \(1+n_B(\omega)\asymp1/(B\omega)\) and \(P^2-\omega^2\asymp P^2\). Thus \(S_{\rm scatt}^+\gtrsim B^{-2}P^2\), and integrate over the momentum annulus and frequency shell. The result in particular shows how a non-homogeneous localized packet can retain a much larger thermal low-frequency signal than the rest measurement. In the native type of bridge filter this positive weight is retained whenever its shell lies in the filter's resolved window; no claimed lower bound is made on frequencies below its period resolution.

## 4. Research decision

The literal interacting identity shows that averaging copies while preserving homogeneous normalization cannot improve the projected rest score. The moving finite-temperature control exposes the extra charge incurred if one instead changes the momentum content. Neither shows how large the actual Wilson score is. Pursue a representation of the **unchanged rest projected score** with a demonstrated interacting cancellation or an independent absolute bound; do not continue tuning tapers or infer rest suppression from locality or from dropping common thermal energies. This does not control the scalar inverse-5/2, hidden neutral modes, or a common gap.

[Verifier](verify-wilson-projected-score-momentum-2026-12-19.mjs): 6,438 checks, including exact integer orthogonality in cyclic translation models and independent Bose-product quadrature (largest relative discrepancy below \(2.8\cdot10^{-10}\)). It checks the control, not an interacting simulation or external review.

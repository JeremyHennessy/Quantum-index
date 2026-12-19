# The conserved-energy subtraction is not uniform at the light-cone edge
December 19 UTC · Track A A1/D1 · exact continuum Maxwell comparator for the moving extension of the Wilson rest mark

In the actual [continuous-time lattice Wilson comparison](2026-12-17-wilson-momentum-energy-subtraction.md), the complete signed source \(S_\theta\) and a purely magnetic proxy \(M_\theta\) differ by the conserved-energy density mode \(E_\theta\). They are exactly equivalent at rest, and the first moment of the difference is \(O(|\theta|^2)\) in the stated lattice normalization. This batch determines what that replacement would do in the precise two-photon negative control on an off-rest band. It gives both where the comparison is small and where it fails by arbitrarily large relative factors.

## 1. The full spectral cross term is zero in the Maxwell vacuum

Use the [previous continuum calculation](2026-12-19-maxwell-signed-spatial-packet-sharp.md), canonical two transverse polarizations as in [Tong §6.2.1](https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S6.html), and the **same** constants for the two operators
\[
 S=:\!(E^2-B^2)\!:,\qquad U=:\!(E^2+B^2)\!: .
\]
This \(S\) is the signed \(F^2\)-type comparator, **not** the actual trace of the traceless free Maxwell stress tensor. \(U\) is twice the conventional energy density. For a pair \(p,q\), use their relative cosine \(c_{pq}\), a common normal and the respective rotated normal as the two polarization frames. The electric and magnetic polarization matrices are \({\rm diag}(1,c_{pq})\) and \({\rm diag}(c_{pq},1)\) with a common creator phase. Their difference is traceless, and their sum is a scalar matrix. Therefore the full \(S,U\) Hilbert–Schmidt cross term is exactly zero **pair by pair**, for every total momentum and positive pair energy (collinear directions follow by continuity of the summed bilinear form). This is not statistical independence of electric and magnetic operators. The diagonal polarization sums are \(2(1-c_{pq})^2\) and \(2(1+c_{pq})^2\). In particular the magnetic proxy \(M=2:B^2:=U-S\) has spectral density \(F_M=F_U+F_S\) in this vacuum for any common positive band.

## 2. Exact dispersion and the two different comparison regimes

Set \(a=|p|\), \(b=|q|\), \(s=a+b\), \(d=a-b\), \(P=|p+q|\). For sharp energy shell \([\eta,2\eta]\), use the same unnormalized momentum densities as the earlier note, suppressing a single common constant. The exact identities \(2ab(1-c_{pq})=s^2-P^2\) and \(2ab(1+c_{pq})=P^2-d^2\) give, via \(dp=\pi ab\,ds\,dd/P\) for fixed total \(P>0\) and \(-P\le d\le P\),
\[
 \begin{split}
 F_S(P)&=\pi\int_{\max(\eta,P)}^{2\eta}(s^2-P^2)^2\,ds,\\
 F_U(P)&=\frac{\pi}{2P}\int_{\max(\eta,P)}^{2\eta}ds\int_{-P}^{P}(P^2-d^2)^2\,dd
       =\frac{8\pi}{15}P^4(2\eta-\max(\eta,P)).
 \end{split}
\]
Both vanish above \(2\eta\); for \(P=0\) the continuous extensions give nonzero \(F_S(0)=(31\pi/5)\eta^5\) and \(F_U(0)=0\), as required by energy conservation. The calculation also supplies the energy-resolved densities before integration in \(s\); distinct profiles persist for a positive shell weight.

- **Strict subcone.** For \(P\le\eta/2\), \(F_S\) is between \((9/16)(31\pi/5)\eta^5\) and \((31\pi/5)\eta^5\). Hence \(F_U/F_S\) is between positive universal constants times \((P/\eta)^4\). At \(P\ll\eta\) the proxy adds only quartic **relative squared weight**. This control depends on the ratio, not solely on \(P\to0\).
- **Light-cone edge.** For \(\eta\le P<2\eta\), write \(\delta=2\eta-P\). Then
\[
 F_S(P)=\pi\left(\tfrac43 P^2\delta^3+P\delta^4+\tfrac15\delta^5\right),
 \qquad F_U(P)=\tfrac{8\pi}{15}P^4\delta .
\]
Here \(\delta\le P\). Thus \(F_U/F_S\) is comparable to \(P^2/\delta^2\), unbounded as the edge is approached. The spectral energy mode becomes dominant despite being exactly absent at rest, even on paths with \(P,\eta\to0\). Conservation has not supplied a relative estimate near the light cone.

This gives a quantitative acceptance test for attempts to infer the full signed infrared shell through nonzero-momentum magnetic data: preserve the actual signed source, or pay a proved relative conservation error in a controlled subcone. The actual Wilson \(O(|\theta|^2)\) first-moment estimate previously proved is not that relative error and does not imply Maxwell's subcone cancellation. This is a physically normalized free comparison at fixed oscillator convention, not an interacting Ward identity, not a continuum Wilson calibration, and not evidence of a gap. It leaves logarithmically soft spectra, correlated exterior means and hidden states unexcluded. After two free momentum controls, a further phase-space reformulation alone will not help; pursue a genuinely interacting normalized source estimate.

[Verifier](verify-maxwell-moving-energy-contamination-2026-12-19.mjs) independently uses integer-direction polarization tensors and exact quartic quadrature; it does not estimate Wilson correlations.

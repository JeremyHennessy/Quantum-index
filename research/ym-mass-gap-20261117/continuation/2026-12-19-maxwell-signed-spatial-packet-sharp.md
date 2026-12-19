# Compact spatial packets cannot pay the full signed soft shell by tapering alone
December 19 UTC · Track A A1/D1 · exact continuum free transverse Maxwell negative control

The earlier [diagonal-to-rest estimate](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md) found the cubic propagation-volume cost for a local operator; the [quadratic null-space test](2026-12-18-maxwell-quadratic-null-space.md) controlled the full electric/magnetic sign at rest. This batch tests another mechanism: can spatial weighting of the **unchanged signed source** remove the soft shell? The exact two-photon density **at every total momentum** gives a sharp negative answer for single packets with bounded absolute weight. The calculation is a falsifier for a spatial mechanism, not a lower bound on Yang–Mills.

## 1. Exact signed continuum response away from rest

Use the physical free Maxwell vacuum on \(\mathbb R^3\) with \(c=1\) and the two transverse modes, as in [Tong §6.2.1](https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S6.html). The local observable is the Wick-ordered \(O=:\!(E^2-B^2)\!:\), with **both** terms and their relative sign intact. Fix outgoing momenta \(p,q\), energies \(a=|p|,b=|q|\), relative cosine \(c_{pq}=\widehat p\cdot\widehat q\), total momentum magnitude \(P=|p+q|\), total energy \(s=a+b\). In real transverse polarization bases choose one shared unit normal to their plane and the respective quarter-turn vectors as the second polarizations. The electric scalar product of polarization vectors gives diagonal entries \((1,c_{pq})\); the magnetic rotated-vector product gives \((c_{pq},1)\). Identical creator phases are common to both terms. The difference is diagonal with entries \((1-c_{pq},c_{pq}-1)\), up to an overall sign. Hence the full squared polarization sum is \(2(1-c_{pq})^2\); it is **not** a sum of independent electric and magnetic probabilities. Collinear values follow by continuity of the summed weight.

Suppress a fixed positive oscillator, Wick and Fourier constant. With a sharp energy window \([\eta,2\eta]\) the spectral density per unit total momentum volume is
\[
 F_\eta(P)=\int_{\mathbb R^3} ab\,2(1-c_{pq})^2\,
              {\bf1}_{\eta\le a+b\le 2\eta}\,dp,
 \qquad q=P_{\rm vec}-p.
\]
For \(P>0\), take spherical coordinates around \(P_{\rm vec}\) and change from polar cosine to \(b\). The Jacobian is \(dp=(2\pi ab/P)\,da\,db\). Further change to \((s,a-b)\), with Jacobian \(1/2\) and \(|a-b|\le P\le s\). Since \(s^2-P^2=2ab(1-c_{pq})\), all \(a b\) cancel inside the integral. The exact result, extended continuously to \(P=0\), is
\[
 F_\eta(P)=\pi\int_{\max(\eta,P)}^{2\eta}(s^2-P^2)^2\,ds
          \quad(0\le P\le2\eta),\qquad
 F_\eta(P)=0\quad(P>2\eta).
\]
At \(P=0\) direct radial integration gives the same \((31\pi/5)\eta^5\). For \(P\le\eta\), the decrease from rest is exactly \(\pi[(14/3)\eta^3P^2-\eta P^4]\). On \(0\le P\le\eta/2\) the density is bounded below by a fixed multiple of \(\eta^5\); everywhere it is bounded above by \((31\pi/5)\eta^5\).

## 2. Sharp obstruction for bounded signed tapers

Take any real integrable spatial taper \(w\) supported on a ball of radius \(R>0\), centered anywhere, with \(\int w=1\) and \(\|w\|_1\le K\) for fixed \(K\ge1\). This permits negative weights and translated packets; the unit integral keeps the exact zero-total-momentum calibration. After shifting the center, \(|\widehat w(P_{\rm vec})-1|\le KR|P_{\rm vec}|\), so \(|\widehat w|\ge1/2\) for \(|P_{\rm vec}|\le1/(2KR)\). The actual squared shell norm of the smeared signed source is, with the same fixed constants as above, \(\int |\widehat w(P_{\rm vec})|^2 F_\eta(|P_{\rm vec}|)\,dP_{\rm vec}\). **The modulus square keeps all spatial cross terms.** Integrating over the smaller of the two guaranteed balls gives
\[
 \left\|\mathbf1_{[\eta,2\eta]}(H)\,O(w)\Omega\right\|^2
 \ \ge\ c_K\,\eta^5\,\min\{\eta^3,R^{-3}\}.
\]
For this statement \(O(w)\Omega\) denotes the finite-energy-smeared vector; no equal-time ultraviolet norm is required before applying the projection. The formula also applies to compactly supported smooth approximations. A uniform ball taper shows sharpness: use \(|\widehat w|\le1\) and the momentum support to get \(C\eta^8\), and use the same pointwise density bound and Plancherel to get \(C\eta^5 \|w\|_2^2=C'\eta^5/R^3\). A fixed smooth rescaled taper has the same bound if desired. A finite linear combination of packets is covered if the **combined** taper preserves the integral, support and absolute-weight bound.

With the block normalization used for homogeneous sums, multiply the unit-integral squared norm by the support-volume scale \(R^3\). At \(R\asymp\eta^{-1}\) the resulting shell is then precisely of order \(\eta^5\), not \(o(\eta^5)\). Equivalently no such bounded soft-wavelength packet taper generates a summable improvement in the inverse-fifth dyadic sum in this comparator by reshuffling the signed source. Taking \(R\ll\eta^{-1}\) gives a smaller normalized block norm but leaves the corresponding homogeneous cross terms unpaid. Taking \(R\gg\eta^{-1}\) reduces the unit-integral packet but not the volume-normalized inverse-moment cost.

## Decision

This rules out relying on bounded signed spatial smoothing and localization alone. It does not rule out a real interacting improvement of the fixed-momentum Wilson spectral density or genuine signed cancellation between different dynamical terms of the original Wilson observable. It does not advance the inverse-fifth budget, prove any physical gap, exclude hidden states, or justify exchanging the original thermal period, continuum and volume limits. Logarithmically improved gapless spectra remain a separate control; retaining cross terms does not itself force quantitative suppression. The next useful step is to price the interacting low-momentum spectrum or an explicit non-Abelian cancellation, rather than move costs between block sizes. [Verification](verify-maxwell-signed-spatial-packet-sharp-2026-12-19.mjs) checks exact angular identities for rational directions and the radial formula against independent closed quartic quadrature.

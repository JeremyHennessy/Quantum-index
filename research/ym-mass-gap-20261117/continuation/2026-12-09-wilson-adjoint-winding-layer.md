# Exact long-range signed adjoint winding response on a Wilson conditional layer

December 9 UTC · Track A C/D1. The [absolute link screen](2026-12-09-wilson-relative-loop-absolute-screen.md) failed for a fixed pivot and an oriented reference. Here the **original isotropic compact Wilson law** has a different exact conditional geometry at fixed positive physical transverse separation. Center-even gauge-invariant winding traces have order-one connected conditional covariance, with either sign or exactly zero depending on a smooth retained exterior, **while the law of all active links is identical**. This is a macroscopic obstruction to uniform conditional or pointwise sign arguments for this family, not a statement about ambient decay of the native local stress trace.

## 1. Condition an actual temporal layer, not a replacement action

Use a periodic isotropic \(N^4\) lattice with even \(N\ge4\), the original time period \(L=Na\), and Wilson weight \(\exp(\beta\sum_p\operatorname{Re} U_p)\) with probability Haar. Keep active exactly the time links \(U_x\) from \((x,0)\) to \((x,1)\), \(x\in(\mathbb Z/N)^3\). Condition on all other links, with all spatial links at times 0 and 1 equal to identity. This conditional density is the continuous positive regular version defined by normalized integration on the active links. Each plaquette involving active links uses the two time links at its neighboring spatial vertices and the two fixed spatial links on the two sides; no plaquette connects time links from different time layers. Thus the **exact** joint conditional law is
\[
   d\pi(U)\propto\exp\!\left(\beta\sum_{\langle x,y\rangle}U_x\cdot U_y\right)
                  \prod_x d\mathrm{Haar}(U_x)
\]
in unit quaternions. The dot product comes from \(\operatorname{Re}(U_xU_y^{-1})\), and each spatial edge appears once. All original untouched plaquette weights cancel in this conditional normalization, not in the original exterior marginal. The conditional law is exactly the nearest-neighbor \(O(4)\) rotor law, invariant under one simultaneous orthogonal transform, which does not imply such symmetry of the whole Wilson marginal.

Now prescribe the true frozen closing transport from time 1 back to 0 at \(x\) to be \(H_x^{-1}\). These transports do not enter a single active plaquette. Use the ordinary \(SU(2)\) adjoint trace \(\chi_2(U_xH_x^{-1})=4(U_x\cdot H_x)^2-1\) as a real gauge-invariant winding mark \(F_x\). This is the unnormalized character (value 3 at identity), not a stress-trace renormalization. It is center-even. Its conditional mean is zero and its conditional variance one, since the individual \(U_x\) are uniform on \(S^3\) under the common symmetry.

## 2. A quantitative signed conditional covariance

Write \(P(t)=(4t^2-1)/3\). For any fixed \(u,v\in S^3\) with \(u\cdot v=t\), apply the same uniform orthogonal orientation to both marks (equivalently to their two references with inner product \(c=H_x\cdot H_y\)). The first rotated reference \(A\) is Haar on \(S^3\), and the second is \(cA+\sqrt{1-c^2}\,B\), with \(B\) uniform in the unit sphere of \(A^\perp\). Conditional on \(A\) the second square equals in expectation
\[
 c^2(v\cdot A)^2+(1-c^2)(1-(v\cdot A)^2)/3.
\]
Together with \(E[(u\cdot A)^2(v\cdot A)^2]=(1+2t^2)/24\), the exact result is
\[
  \operatorname{Cov}_{\pi}(F_x,F_y)
    = P(H_x\cdot H_y)\,D_2(x-y),\qquad
  D_2(x-y)=E_\pi P(U_x\cdot U_y).
\]
The quantities are unchanged by common frame choices for the flat spatial fields on the two layers. This formula is elementary fourth-moment spherical averaging, not an assumed ferromagnetic sign for the Wilson-source covariance.

Pay the whole physical separation uniformly in the lattice size. The finite-period infrared bound of [Fröhlich–Simon–Spencer, Theorem 2.3 and Eq. (2.3), p. 81](https://math.caltech.edu/SimonPapers/65.pdf#page=3) applies to the displayed rotor law (product unit-sphere measure, nearest-neighbor coupling \(\beta\), periodic box). In the convention \(\Delta(k)=4\sum_{i=1}^3\sin^2(\pi k_i/N)\) it gives \(\widehat C(k)\le4/(\beta\Delta(k))\) for \(k\ne0\), where \(C(d)=E_\pi[U_x\cdot U_y]\) and the Fourier transform is the unnormalized sum. Apply the theorem to each coordinate and sum; positivity of \(\widehat C\) follows since it is the expectation of the squared Fourier spin vector divided by volume. Subtracting the value at zero separation cancels the spatially constant Fourier term exactly:
\[
  1-C(d)=N^{-3}\sum_{k\ne0}(1-\cos(2\pi k\cdot d/N))\,\widehat C(k)
         \le 13/(2\beta).
\]
For the last bound choose integer representatives of smallest magnitude, \(\Delta(k)\ge16\|k\|_\infty^2/N^2\), and count at most \(26r^2\) points on the max-norm shell \(r\). Hence \(N^{-3}\sum_{k\ne0}\Delta(k)^{-1}\le13/16\) without passing to infinite volume. Since \(1-P(t)=(4/3)(1-t^2)\le(8/3)(1-t)\) for \(-1\le t\le1\),
\[
       1-52/(3\beta)\le D_2(d)\le1 .
\]
This is a size-uniform bound for the conditional **center-even** channel, including at fixed nonzero physical separation and \(\beta\) growing logarithmically with \(1/a\). It does not invoke spontaneous-symmetry selection, momentum-ground-state identification, a heat-trace bound, or Gaussian replacement of Wilson fields.

## 3. Both signs can be realized by uniformly smooth retained data

For even \(N\), choose \(x=0\) and \(y=(N/2,0,0)\) so physical separation is \(L/2\). Set the remaining spatial links to identity too. Let \(\varphi(x/N)=(1-\cos(2\pi x_1/N))/2\); prescribe every frozen time link at \(x\) to be \(\exp[-i\alpha\varphi(x/N)/(N-1)]\). Their product is exactly \(H_x^{-1}\) with \(H_x=\exp[i\alpha\varphi(x/N)]\). Spatial frozen-only plaquettes have zero price, and every time-spatial frozen-only plaquette has price \(O(N^{-4})\), uniformly, because the increment of the link angle is \(O(N^{-2})\). Thus the choices \(\alpha=0,\pi/3,\pi/2\) give identical active laws and, respectively, covariance
\[
      D_2(d),\qquad 0,\qquad -D_2(d)/3.
\]
The last two follow from \(H_0\cdot H_y=\cos\alpha\); \([0,1]\) coefficient signs are not interchangeable. These are literal compact exterior link assignments, not gauge artifacts or a fictitious disconnected pivot mixture. For each finite regulator the strict positive/negative cases (for β>52/3) persist on open sets of positive true Wilson probability by continuity. No uniform lower probability for those sets is asserted. Quantitatively, if the conditional exponent changes by at most \(\delta\) uniformly over all active links (e.g. \(\beta\) times the sum of changes of the two active-adjacent spatial bond matrices), the exact new conditional Radon–Nikodym derivative is between \(e^{-2\delta}\) and \(e^{2\delta}\). For fixed closing references the covariance changes by at most \(9(e^{2\delta}-1)+9(e^{2\delta}-1)^2\), since the old means are zero and \(|F|\le3\). Changes \(\epsilon_x,\epsilon_y\) in the reference chords cost at most \(48(\epsilon_x+\epsilon_y)\) in the perturbed covariance by the mark's chord Lipschitz constant eight. These compare normalized conditionals only; the exterior remains unpaid.

## 4. Boundary and decision

The common conditional collective rotor survives gauge fixing **and center-even projection** at physical separation. Smooth exterior transports that do not change its dynamics can still reverse the sign of the two-mark response. Therefore a proof for the native trace cannot use a worst-case conditional mixing estimate for arbitrary gauge-singlet winding tests, or infer a uniform sign from the active kernel alone. The actual native scalar stress trace is contractible and local at its construction scale; neither the winding marks nor this conditional law replace it. The full Wilson measure still weights exterior configurations by the untouched action and the conditional partition factor. The covariance of their means and averaging of the signed conditional terms can cancel; no claim about typical exteriors, \(\sigma\), a mass threshold, or center symmetry breaking in full Yang–Mills follows. This control is compatible with Maxwell and hidden neutral transmission; it is not a proof against mass generation.

Next: use the distinction between conditional angular dynamics and the exterior's own distribution on contractible native packets. Do not repeat absolute link screening or infer an ambient spectral bound from this conditional witness.

[Internal fixture](verify-wilson-adjoint-winding-layer.mjs): 900 fourth-moment and 900 mixed-reference checks using the 24-cell quadrature, nine periodic incidence cases including seam representatives, nine finite Fourier-grid sums and 624 smooth frozen-price checks. The IR bound is cited independently, not inferred from numerical spectra. Separate mathematical referee pending.

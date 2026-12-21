# The two retained Maxwell bridge channels each carry the soft signal

December 21 UTC · Track A C/D1 · exact comparator for the [dense Wilson bridge reduction](2026-12-21-wilson-dense-bridge-source-error.md). This tests whether reflection pairing of the retained bridge endpoints cancels the borderline response once internal fluctuations are integrated out. It does not: the two quadratic endpoint channels carry **equal, constructive off-diagonal amplitudes at every original frequency**. Their only exact relative cancellation is in the conserved thermal plateau. The identity holds at arbitrary bridge duration and includes the complete signed oscillator mark before splitting it.

## 1. Complete signed mark conditioned on both endpoints

For one real transverse mode of frequency \(\omega>0\), let \(H=(p^2+\omega^2q^2)/2=\omega(\mathcal N+1/2)\), \(O=p^2-\omega^2q^2=-\omega(a^2+(a^\dagger)^2)\), \(S=e^{-2\tau H}\), and \(s=\omega\tau>0\). In the coordinate kernel of \(e^{-\tau H}Oe^{-\tau H}\) divide by \(S(x,y)\); this is the original signed insertion on the bridge of length \(2\tau\), not a replacement of the action. Set \(u=(x+y)/2,\ d=(y-x)/2\). Then the exact endpoint score is
\[
  \frac{(e^{-\tau H}Oe^{-\tau H})(x,y)}{S(x,y)}
  =\frac{\omega}{\sinh(2s)}
    -\omega^2\operatorname{sech}^2(s)\,u^2
    -\omega^2\operatorname{csch}^2(s)\,d^2 .
\]
For verification start with the oscillator kernel from [Mehler's formula, NIST DLMF 18.18.28](https://dlmf.nist.gov/18.18.E28). Its logarithmic derivative at the intermediate coordinate \(z\), on the right half, is \(-\omega(\coth(s)z-\operatorname{csch}(s)y)\). The insertion \(p^2\) acts by the negative second derivative, giving \(\omega\coth(s)-\omega^2(\coth(s)z-\operatorname{csch}(s)y)^2\); subtract \(\omega^2 z^2\). Average the equivalent left and right derivative forms by self-adjointness. Under the unmodified bridge, \(z\) is Gaussian with mean \(u/\cosh(s)\) and variance \(\tanh(s)/(2\omega)\). The constant is \(\omega(\coth s-\tanh s)/2\); the coefficients of \(u^2,d^2\) are those displayed. This calculation is at nonzero temporal clearance and does not use an unrenormalized square of the time derivative at a point.

## 2. Bridge-duration-independent native spectral split

At original thermal circumference \(B>0\) let \(\bar n=(e^{B\omega}-1)^{-1}\). Center each quadratic score by its actual stationary mean in this original thermal trace, and call the two marked bridge kernels \(B_u,B_d\) after multiplication by \(S(x,y)\). Their sum is the exact full bridge mark since the original \(O\) has zero thermal expectation. Remove the half-bridge factors **entrywise** on the Hermite eigenbasis, so that \((O_u)_{nm}=e^{\tau(E_n+E_m)}(B_u)_{nm}\) and similarly for \(d\). On the finite Hermite core the result is exactly
\[
 O_u=\tfrac12 O-\omega(\mathcal N-\bar n),\qquad
 O_d=\tfrac12 O+\omega(\mathcal N-\bar n).
\]
To see the nontrivial part, the kernel \(u^2 S(x,y)\) equals \((q^2S+2qSq+Sq^2)/4\); for \(d^2S\) replace \(+2qSq\) by \(-2qSq\). The only nonzero off-diagonal entries are \(m=n\pm2\). After dividing by the half-bridge weights, the bracket on those entries becomes \(2\cosh(2s)\pm2\), equal to \(4\cosh^2s\) or \(4\sinh^2s\). In both channels it cancels the precise score coefficient, leaving the off-diagonal \(O/2\). On the diagonal, \(qSq/S_{nn}=[n e^{2s}+(n+1)e^{-2s}]/(2\omega)\). The slopes in \(n\) after applying the coefficients are exactly \(-\omega\) and \(+\omega\), and thermal centering gives the displayed constants. No bounded inverse heat operator is invoked.

Consequently each of the four ordered covariance terms of the two marked bridges contributes **one quarter** of the full positive-frequency spectral mass, using the original Gibbs weights and also with the original detailed-balance multiplier, at any positive frequency window. This covers every populated common energy \(n\), not only the vacuum. The diagonal variance has opposite signs in the mixed terms and cancels exactly in the complete source. More generally an original-frequency linear combination \(c_u O_u+c_d O_d\) has positive-frequency weight equal to \((c_u+c_d)^2/4\) times the original, and diagonal variance \((c_u-c_d)^2\omega^2\operatorname{Var}_B(\mathcal N)\). Subtracting to cancel the soft line leaves only a conserved operator and changes the observable. Dropping one endpoint quadratic after integration changes all positive-frequency masses by a factor of four, not by a factor vanishing as \(\omega\to0\). Weighting by a shell-dependent duration does not change these identities.

## 3. Independent same-period time-domain check

Take two disjoint bridges with center separation \(2\tau\le t\le B-2\tau\); the oscillator covariance is \(Q(F+R)\), where \(F=e^{-\omega t}, R=e^{-\omega(B-t)}, Q=[2\omega(1-e^{-B\omega})]^{-1}\). The endpoint averages and differences give absolute cross covariances \(\cosh^2s\,Q(F+R)\), \(\sinh^2s\,Q(F+R)\), and \(\cosh s\sinh s\,Q|F-R|\) for the mixed terms. This follows by adding/subtracting the four endpoint differences \(t,t,t-2\tau,t+2\tau\) in the stationary two-point function. For centered Gaussian squares the covariance is twice the squared cross covariance. The claimed signs in operator form therefore correspond exactly to
\[
 C_{uu}=C_{dd}=2\omega^4 Q^2(F+R)^2,\qquad
 C_{ud}=C_{du}=2\omega^4 Q^2(F-R)^2 .
\]
The \(2FR\) terms are constant on the thermal circle, with opposite signs in the two types of terms; the sum is \(8\omega^4 Q^2(F^2+R^2)\). In the vacuum limit \(R\to0\) every one of the four contributions is equal and positive. This independent calculation also shows why looking only at one of the two positive autocovariances gives a spurious uncanceled thermal plateau, whereas subtracting the positive-frequency pieces would wrongly erase the physical line.

## 4. The critical homogeneous continuum check

In a box, sum over the usual real transverse Maxwell normal coordinates, omit the zero mode, and use a common volume factor \(V^{-1/2}\) for the homogeneous spatial integral of the complete signed scalar. The fixed normalizations and real-mode multiplicities affect only the positive constant. In the vacuum each mode contributes \(2\omega^2\) at \(E=2\omega\); the three-dimensional phase-space density is proportional to \(\omega^2d\omega\). Taking the vacuum and spatial continuum/infinite-volume density in the free comparator as in the [signed Maxwell tail](2026-12-21-maxwell-integrated-spatial-tail.md), the physical zero-momentum weight is a positive multiple of \(E^4dE\) at zero. Every dyadic \(E^{-5}\) shell contributes the same nonzero constant, independently of bridge duration. Each separated endpoint-quadratic channel alone still has a fixed positive share. The same channel identities hold for a gapped independent oscillator dispersion under the corresponding mark, in which case the line starts away from zero. Thus the split itself neither creates nor obstructs a gap.

This rules out gaining an extra physical power merely by endpoint conditioning, reflected quadratic pairing, increasing bridge depth, or treating plateau cancellation as cancellation of the physical amplitudes. The tested observable is the genuine free **rest** scalar; the spatial Fourier-mode decomposition of the two scores is not an asserted local interacting decomposition. A Wilson-specific signed coupling in the actual retained neutral sector could behave differently; no Wilson upper bound or mass-gap consequence is obtained. Seek a mechanism that changes the physical, not just the conserved zero-frequency, part of the retained bridge response.

The [exact fixture](verify-maxwell-bridge-two-channel-obstruction-2026-12-21.mjs) performs 63,339 rational checks of Mehler coefficient reductions, finite-basis amplitude and diagonal slopes, and stationary plateau cancellation. It is independent checking of the displayed identities, not external peer review.

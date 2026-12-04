# A local spin filter for the native magnetic stress label, and why it is not source preserving

December 4, 2026 UTC · Track A / C–D1 · reviewed base `54f44d36e58c48ba4809296b9fe83f1ac7215ad9`. This checks a concrete alternative mechanism after the [native magnetic stress-label bridge](2026-12-04-native-magnetic-stress-bridge-ordered-commutator.md). It bounds the physical response of a qualified filtered source and shows exactly what filtering necessarily sacrifices. It is not a bound on the undifferenced original stress trace.

## 1. Which local corrections can suppress the scalar channel?

Keep the same conserved continuum tensor, positive spectral measures, physical Fourier conventions and possible null shell as the [undifferenced criterion](2026-12-04-full-stress-undifferenced-spin-criterion.md). Write \(U=T^{00}\), \(\Theta=\eta_{ab}T^{ab}\), \(q=|\mathbf k|^2\), \(s=E^2-q\). The standard conserved-tensor spin decomposition (see [Karateev, §3](https://arxiv.org/abs/2012.08538)) implies that the massive spin-zero spectral matrix of \(U,\Theta\) has rank one: its amplitude ratio \(U/\Theta=-q/(3s)\) on a visible shell. The sign uses the Minkowski trace; in the convention \(P^{ab}=p^ap^b/s-\eta^{ab}\), \(\eta_{ab}P^{ab}=-3\), \(P^{00}=q/s\). All identities below refer to the positive-energy nonzero-shell spectral forms, not contact terms.

Test a parity-even time/spatially rotationally invariant constant-coefficient local combination \(P(s,q)U+Q(s,q)\Theta\), with polynomials \(P,Q\). Universal scalar blindness (all allowed \(s>0,q>0\), not a filter tuned to a prescribed discrete spectrum) is equivalent to the polynomial identity \(3sQ=qP\). Since \(s\) and \(q\) are relatively prime, every such combination is a polynomial multiple of
\[
 H=sU+\tfrac13q\Theta .
\]
Thus no universal polynomial scalar-blind filter retains an unsuppressed \(U\) coefficient at mass threshold. Retaining \(U\) with coefficient one would require the singular rational correction \(q/(3s)\); this polynomial result gives no authorization to use that operator or assume its domain. A target with a **known** gapped support or a prescribed finite set of masses is not covered by the universality claim.

The native magnetic label has \(B=c\Theta+dU+\text{unit}\) with \(d\ne0\) for the specified fixed lifts and inherited hypotheses. Therefore one can obtain \(H\), modulo the unit, from \(s B/d+(q/3-sc/d)\Theta\). Differential polynomials of \(s,q\) can be transferred to fixed smooth spacetime tests. In particular the actual native prescription can sample these known smooth derivative *test functions* and the fixed magnetic/trace tokens, in finite linear combinations with exact coefficient matching. This defines a reproducible native probe. For disjoint supports, the prescribed fixed-token separated convergence premise applies term by term. It does **not** mean that the polynomial identity in the continuum invariant \(s\) holds for the lattice transfer eigenvalues, or that convergence of a finite-period inverse response follows.

## 2. An actual compensated physical estimate and its price

The massive spin-two stress matrix has zero \(\Theta\) component and \(U\)-diagonal weight \((2/3)q^2/s^2\) against \(\rho_2\) in the branch convention. The two powers of \(s\) in the squared \(H\) amplitude give exactly \((2/3)q^2\rho_2\). The massless null shell contributes nothing since \(\Theta=0\) and \(s=0\) there. Thus, for any fixed Schwartz spatial test \(f\) (it need **not** have zero spatial mean), the physical low-frequency response satisfies
\[
 \int_{0<E\le\epsilon}E^{-7}\nu_{H,f}(dE)
 \le C\|\hat f\|_\infty^2\epsilon^3
       \int_{(0,\epsilon^2]}s^{-2}\rho_2(ds),\qquad 0<\epsilon\le1 .
\]
Indeed the shell factor is \(1/(2E)\); \(q^2=r^4\) and radial volume \(r^2dr\) leave \(\int_0^\epsilon r^6/(s+r^2)^4\,dr\le C s^{-1/2}\) by scaling. On the allowed invariant range \(s^{-1/2}\le\epsilon^3s^{-2}\). This uses the inherited finite inverse-second spin-two Ward budget only. A fixed positive physical time delay controls the remaining high-energy polynomial terms by temperedness. The cubic soft-tail bound is about the specified *filtered continuum source*.

The operator cannot be inverted on the original source with a bounded multiplier at \(s=0\): it annihilates the scalar and null channels, and the surviving \(U\) amplitude is multiplied by \(s\). The previous gapless controls are compatible with this estimate. Therefore this mechanism supplies a useful polarization test but necessarily discards the information needed for the original neutral monopole bound. Proceed using an undifferenced source on the original Wilson construction rather than trying to invert this filter.

Independent internal review checked the massive sign, polynomial necessity, exact null cancellation, conserved-tensor coefficients, and the infrared integral. [Fixture](verify-native-magnetic-polynomial-spin-filter.mjs) executed 48,160 exact integer projector and token-coefficient assertions. No finite-period Wilson spectral bound, independent peer review, novelty, or mass-gap claim.

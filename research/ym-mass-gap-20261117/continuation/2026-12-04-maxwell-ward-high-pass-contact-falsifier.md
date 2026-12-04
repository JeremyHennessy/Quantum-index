# Maxwell check: the allowed high-pass ambiguity has an exact noncontact mixed channel

December 4, 2026 UTC. Track A, C/D1. The [fixed-source audit](2026-12-03-pinned-native-section-contracts-do-not-force-divergence.md) shows that the exposed smooth section contracts permit a transported same-plane difference square, without changing the weight-four reference symbol. Its positive periodic sum rules out an exact deterministic lattice divergence, but not a Schwinger–Dyson contact identity. Here the free Maxwell comparator rules out a general **Ward/contact argument based on that symbol and signed averaging alone**. This is not a result about the actual full Wilson source or a redefinition of it.

## Comparator and sharp result

Use Euclidean free Maxwell in four dimensions, with F=dA and Feynman-gauge potential covariance δ_{\mu\nu}G, \(G(x)=c|x|^{-2}\), \(c=1/(4\pi^2)\). Only gauge-invariant field strengths enter. Define separately Wick-ordered operators
\[
 E=\sum_{\mu<\nu}:F_{\mu\nu}^2:,\qquad
 D_6=\sum_{\mu<\nu}\left(:(\partial_\mu F_{\mu\nu})^2:
                            +:(\partial_\nu F_{\mu\nu})^2:\right).
\]
For one colour, at every distinct pair of points,
\[
 \langle D_6(x)E(0)\rangle=\frac{144}{\pi^4 |x|^{10}} .
\]
There is no assumption that D_6 itself is invariant under all rotations, only under signed permutations. Its mixed pairing with E happens to be isotropic. This expression uses the standard field-strength covariance derived by differentiating the free potential (compare [El-Showk, Nakayama and Rychkov, §2](https://arxiv.org/pdf/1101.5385#page=4)).

The cited lattice ambiguity is a sum of squared differences of transported same-plane slots displaced along one constituent axis. In the free smooth abelian expansion, the difference begins with a^3 ∂_{\mu}F_{\mu\nu} up to orientation sign and a fixed nonzero slot convention (here a is the lattice spacing). The signed-plane average of its square is thus a positive multiple of a^6 D_6 before Wick subtraction. There are twelve equally weighted oriented-axis-within-unordered-plane choices after forgetting signs, if the norm of each slot is fixed identically. This identifies a smooth-symbol comparator only; no exchange of continuum limits for the genuine compact ensemble or actual tangent pushforward is asserted.

## Exact tensor computation

With \(C_{ij,ab}=\langle F_{ij}(x)F_{ab}(0)\rangle\), differentiation gives
\[
 C_{ij,ab}=-\delta_{jb}G_{ia}+\delta_{ja}G_{ib}
                   +\delta_{ib}G_{ja}-\delta_{ia}G_{jb}.
\]
Off contact Wick's theorem gives \(2\sum_{i<j,d\in\{i,j\},a<b}(\partial_d C_{ij,ab})^2\). For \(n=x/|x|\) the third derivatives divided by \(c|x|^{-5}\) are
\[
 8(\delta_{di}n_a+\delta_{da}n_i+\delta_{ia}n_d)-48n_dn_in_a
\]
for indices (d,i,a). At n=e_0 the restricted sum of squares without the Wick factor is \(3\cdot16^2+6\cdot8^2=1152\). For another direction, this polynomial is even in each n coordinate and symmetric in their squares; on the sphere it has degree at most three in these squares, and is therefore a linear combination of \(1,\sum n_i^4,\sum n_i^6\). At directions with k equal nonzero components for k=1,2,3 the scaled derivative entries are exact integers divided by \(k^{3/2}\). Substitution gives square-sum numerators \(1152,9216,31104\) respectively, each equal to \(1152k^3\) (enumeration given in the fixture). The polynomial in 1/k has degree at most two, so the three evaluations imply the constant. The Wick factor and c² now give the displayed result. An independent angular moment sum also gives coefficient 2304 before c².

By contrast, \(\langle(\sum_i\partial_i F_{ij})(x)F_{ab}(0)\rangle=(-\delta_{jb}\partial_a+\delta_{ja}\partial_b)\Delta G\), which is contact-only. The cross terms of the square of that sum are precisely what the sum of component squares lacks. At zero spatial momentum the noncontact mixed pairing is
\[
 \int_{\mathbb R^3}\langle D_6(t,\mathbf x)E(0)\rangle\,d^3x
  =\frac{45}{4\pi^2|t|^7}
  =\frac{1}{64\pi^2}\int_0^\infty \omega^6 e^{-|t|\omega}\,d\omega,\qquad t\ne0 .
\]
The normalizations follow from the radial integral \(5\pi^2/(64|t|^7)\) and \(\Gamma(7)=720\). This mixed channel persists with arbitrarily small frequency even though its long-time decay is integrable. The result also survives either positive separated smearing or an additional full rotational average in this comparator.

## Research decision and verification

A proof that every allowed local ambiguity is a contact term based solely on its smooth matching, signed-symmetry averaging and the free Ward divergence would also apply to this comparator and is false. A noncontact mixed response does not exclude an exact derivative of a noncontact field, does not imply any absolute lower bound at nonzero lattice spacing, and does not estimate the genuine Wilson cross term. This calculation uses the action-density comparator E, **not** the free Maxwell stress trace (which vanishes classically) or the pinned interacting trace. In particular it does not price the physical-source amplification and does not turn the integrable mixed channel into a positive threshold. The next decisive route needs actual interacting information beyond these contracts, such as an identity for the specific matched terminal map or an estimate relative to the actual separated anchor.

Independent internal referee derived the on-axis constant and the Ward/contact distinction. [Exact tensor fixture](verify-maxwell-ward-high-pass-contact.mjs) checks all 72 restricted contractions, 24 divergence contractions, three independent direction classes and the full angular moment. No priority, continuum Wilson, or mass-gap claim.

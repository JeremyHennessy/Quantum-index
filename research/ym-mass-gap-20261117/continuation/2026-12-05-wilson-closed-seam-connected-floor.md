# A connected two-pulse Wilson response retains a polynomial circulation term

December 5, 2026 UTC · Track A C/D1 · base 974af193f989965665b44af7fb8caaaac81eebe0.

Positive energy estimates do not identify the signed response. This batch uses a signed four-corner log-likelihood difference, canceling the separate one-side terms in the [actual compact closed-seam kernel](2026-12-05-wilson-closed-seam-two-pulse.md). For prescribed localized unbalanced inputs a connected term of order \(m^{-2}\) survives across a fixed fraction of the m-edge cycle, in the true compact kernel. Balancing each input separately removes this specific term while holding the exterior chord fixed. This extends the closed-cycle result to temporal **side increments** distinct from the earlier no-increment chord comparison; it is not a study of ambient correlation.

## Connected ratio at the actual period

Use the same coupled simple-cycle seam, both pulses at full strength, same side histories and original period. Fix side initial chord profiles \(a,b\) and compare the four configurations of the scaled transported temporal side increments \(\ell,\rho\) versus zero, with the initial chords held unchanged. Let \(K\) be the conditional compact seam weight at the original period, or its Gaussian limiting counterpart. Define
\[
 \mathcal D_K=\log\frac{K(a,b;\ell,\rho)\,K(a,b;0,0)}
                         {K(a,b;\ell,0)\,K(a,b;0,\rho)} .
\]
This removes any profile-independent normalization and any terms factoring into independent left and right increments. It is a signed response of prescribed histories; it does not integrate under the actual normalized side law or identify a native stress source. All four weights are positive. The compact relative comparison applies to each corner, so
\[
 \mathcal D_{\rm compact}=\mathcal D_G+O(\beta^{-1/4}+\eta)
\]
for the same \(m\le\beta^{1/32}\), profile caps, and small original-period relative error \(\eta\) as in the cycle estimate. Compact character integration in shared-link systems is classical; see [Oeckl and Pfeiffer](https://arxiv.org/abs/hep-th/0008095). The response below uses the previously justified relative approximation before subtraction.

## Local profiles distinguish the circulation of the increments

Write \(P\) for the constant-edge projection and \(Q=I-P\). The affine cycle penalty in the Gaussian exponent becomes \( \|Pd\|^2\) when the two time-zero chord logs are both zero, where \(d=\ell-\mathrm{Ad}_H\rho\). The edge precision in this case is
\[
 M=QGQ+P=G+\tfrac12 P,\qquad G=(2I+AA^\ast)^{-1}=(4I-\mathrm{Adj})^{-1}.
\]
Both self-quadratic factors are independent of the common Haar frame. Take a fixed nonzero left increment u supported on just edge e and right increment v on just edge f. Then \(\mathcal D_G=\log(\sinh h/h)\), \(h=M_{ef}|u||v|\), by the uniform sphere distribution of the adjoint action on the fixed color axis. These are allowable prescribed profiles (with flat initial edges and one changed time-one side edge per side). The absolute cycle distance satisfies \(G_{ef}\ge0\) and \(G_{ef}\le \tfrac12 2^{-\operatorname{dist}(e,f)}\) by counting at most \(2^j\) walks of length j in the Neumann series. At \(\operatorname{dist}(e,f)\ge m/4\), the constant term gives
\[
 \mathcal D_G\sim \frac{|u|^2 |v|^2}{24 m^2}.
\]
Here \(m\to\infty\). Since \(m^2\beta^{-1/4}\to0\) uniformly when \(m\le\beta^{1/32}\), the same asymptotic holds for the actual compact four-corner log ratio if additionally \(\eta=o(m^{-2})\). This is a polynomial connected floor in the **edge count** of the tested microscopic circular interface, not a lower bound on the physical normalized trace. It persists after subtracting the one-side likelihood changes. The argument compares finite changes at fixed nonzero u,v; it does not differentiate an approximation with an additive remainder.

## Balanced response with the actual chord kept

Now let a,b be arbitrary qualifying capped chord logs, and require \(\sum_e\ell_e=\sum_e\rho_e=0\) in the respective rooted side coordinates. Then \(Pd=0\) while the chord term remains \(e^{-\|c(H)\|^2}\) with \(c(H)=P e_m(a-\mathrm{Ad}_H b)\). All four corners share this term. After canceling the self quadratic terms, the same four-corner Gaussian ratio is exactly
\[
 \exp(\mathcal D_G)=
  \mathbb E_{\omega_{a,b}}\exp\big(\langle \ell,G\,\mathrm{Ad}_H\rho\rangle\big),
\qquad
 d\omega_{a,b}\propto e^{-\|c(H)\|^2}\,dH .
\]
The probability measure here need not be Haar. If the edge supports are separated by distance d in the cycle, then
\[
 |\mathcal D_G|\le \tfrac12\,2^{-d}
 \left(\sum_e|\ell_e|\right)\left(\sum_f|\rho_f|\right).
\]
Indeed the displayed upper bounds the magnitude of the exponent at every H, giving both upper and lower bounds on its logarithmic average. The compact estimate has the stated additive error; it is not an exponential theorem for the compact kernel beyond that error. The two profiles in this balanced test have had their temporal cycle components removed on purpose. Nothing shows that the complete physical signed stress trace has that property, or that fluctuating side histories and exterior means cancel. In particular this test cannot be used to discard the polynomial term for general sources. A Gaussian gapless comparator can display exactly this contrast.

Separate internal review checked the four-corner normalization, original-period error and positivity of the cycle component. [Fixture](verify-wilson-closed-seam-connected-floor.mjs) checks 16,506 resolvent identities, 4,159 nonlocal floor cases and 8,253 balanced cancellations. Numerical checks are not the analytic proof or peer review. The next decisive investigation is an actual interacting estimate for signed source overlap with this collective component, not a balance assumption or another absolute disk budget.

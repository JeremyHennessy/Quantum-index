# The first two seam responses on the interacting side reduce to one exterior scalar

December 5, 2026 UTC. Track A / C. Base a778a959a3f0eb4695fe84c0712ef5559fd8a733. This examines the actual first two low-index responses of the [two-pulse bulk response bound](2026-12-05-wilson-two-pulse-bulk-response-truncation.md); it changes neither the side Wilson measure nor the period. Unlike the earlier [spatial trajectory orbit cancellation](2026-12-04-full-wilson-staple-orbit-score.md), this integrates a single temporal link at one slot and identifies the actual damped features, not just the linear face action.

**Result.** On the unmodified nonaliasing side, choose the temporal link of one marked temporal plaquette and rotate the retained target of that plaquette to \(1\). Let \(S\) be the sum of the \(d\) incident unit staple targets in that frame, \(1\le d\le6\), \(h=|S|\), and \(\ell=\beta(h-\operatorname{Re}S)\). For the seam features \(e^{-sX}\), \(Xe^{-sX}\) at \(s=1/4\), \(X=\beta(1-\operatorname{Re}U)\) in the rotated link coordinate, their actual conditional means given all other links are within \(C_p/\beta\) in \(L^p\) of, respectively,
\[
 G_s(\ell)=\left(\frac d{d+s}\right)^{3/2}e^{-s\ell/(d+s)},\qquad
 G_s(\ell)\left(\frac{3}{2(d+s)}+\frac{d\ell}{(d+s)^2}\right).
\]
The second feature is divided by \(\sqrt{24}\) to obtain the previous convention. The bounds are volume-uniform for fixed finite \(p\ge1\) on the qualifying side laws. They are about the first two features only.

## Exact bath and qualified error

Fix the entire exterior. The one-link conditional Wilson law is the Haar tilt \(e^{\beta U\cdot S}\). The chart placing the marked target at \(1\) is Haar preserving. Its partition is \(a_0(\beta h)\), where \(a_0(z)=2I_1(z)/z\), including the value at zero. Put \(q=|S+s1|\), \(m=a_0'/a_0\). For \(q>0\) exact conditional averaging gives
\[
 M=\mathbb E[e^{-sX}\mid{\cal E}]=e^{-s\beta}a_0(\beta q)/a_0(\beta h),\qquad
 \mathbb E[Xe^{-sX}\mid{\cal E}]=M\,\beta(1-(\operatorname{Re}S+s)m(\beta q)/q).
\]
Use the continuous convention at zero. Every incident plaquette of a temporal link is temporal. With \(X_j=\beta(1-U\cdot A_j)\) and \(A_1=1\), the established [single temporal face bound](2026-12-05-wilson-two-time-electric-adjoint-insertion.md#uniform-ceiling-and-what-it-does-not-buy) controls all fixed moments of all \(X_j\) without any joint independence. The retained variables satisfy
\[
 0\le\delta=\beta(d-h)\le \sum_j X_j,\qquad
 0\le \ell\le \beta(d-\operatorname{Re}S)\le 2\sum_j(X_j+X_1).
\]
The last inequality is the chord triangle inequality through the actual link \(U\); it supplies the original-law moment bound of \(\ell\), not a statement that the exterior is flat. The exterior event \(h<d/2\) has probability \(O(\beta^{-J})\) for any fixed \(J\) by the moments of \(\delta\).

On \(h\ge d/2\) we have \(q\ge1/4\), and \(q^2=(h+s)^2-2s\ell/\beta\). Therefore \(\beta(q-h-s)=-2s\ell/(q+h+s)=-s\ell/(h+s)+O(\ell^2/\beta)\); both exact and approximate exponents are nonpositive. Also
\[
 \beta(1-(\operatorname{Re}S+s)/q)=h\ell/(h+s)^2+O(\ell^2/\beta).
\]
The [fixed-order Bessel expansion](https://dlmf.nist.gov/10.40), using \(I_0,I_1\) and \(m(z)=I_0(z)/I_1(z)-2/z\), gives \(a_0(z)=\sqrt{2/\pi}\,e^z z^{-3/2}(1+O(1/z))\) and \(m(z)=1-3/(2z)+O(z^{-2})\). The arguments tend to infinity uniformly on the good event. Replacing \(h\) by \(d\) costs terms bounded by polynomials in \(\ell,\delta\) times \(\beta^{-1}\), since the denominators are separated from zero. All these polynomials have uniform fixed moments. On the complement the original damped features and both displayed approximants are bounded; the lower-tail probability pays the requested \(L^p\) error. This proves the volume-uniform rate without a Gaussian replacement of the joint side law.

## Remote pairing and the actual unresolved term

If a signed bulk probe \(F\) does not use the selected link, it pairs exactly against the conditional feature. Consequently each centered low-index response is the actual retained covariance with the corresponding function of \(\ell\), up to \(C\|F-\mathbb EF\|_2/\beta\). With two distinct selected temporal links, no side plaquette containing both, and each marked face avoiding the other selected link, the two one-link Gibbs baths factor conditioned on the common exterior. Thus the connected covariance of two damped single-face probes is the covariance of the two retained functions plus \(O(1/\beta)\), with no independence of the exterior fields. This last step follows directly by conditional covariance and the \(L^2\) error.

The limiting feature is not determined by the scalar strength \(h\) tending to \(d\). For \(d>1\) fix the marked target at \(1\) and all other incident targets at \(e^{iu/\sqrt\beta}\) in one fixed quaternion direction. Distinct parallel temporal neighbors realize these targets on nonaliasing geometry by fixing the transverse sides and choosing each far temporal link in its target chart. Then \(h\to d\) but \(\ell\to(d-1)^2u^2/(2d)\), whereas all targets equal to \(1\) give zero. This is a pointwise coherent-curvature control, not a lower bound on its probability or correlations. A common Gaussian displacement could also keep such angular responses correlated. No physical-separation upper bound, no mesh-power physical-source estimate, and no exclusion of Maxwell, log-soft spectra, hidden states, or the complete neutral sector follows. The remaining task is connected covariance of the actual exterior scalars, not one-link concentration. Do not add further local moment certificates in place of that task.

Separate internal referee verified the single-link field, exact unbounded-action insertion with damping, uniform expansion and pairing. [Fixture](verify-wilson-damped-boundary-staple-response.mjs): 240 local finite-field radial quadratures checking both damped responses (480 evaluations). Across β=64,256,1024,4096, max discrepancies for the first response were 0.01049, 0.002596, 0.000648, 0.000162 (rounded upwards), and for the second 0.05356, 0.01336, 0.003336, 0.000834. Numerical diagnostics are not proof or an interacting-law simulation.

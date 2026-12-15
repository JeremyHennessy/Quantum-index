# Volume-uniform absolute Wilson rest bound above the hot magnetic scale

December 15, 2026 UTC · Track A C/D1 · base b305cdcc153837f705eaf4d65747343aa1c7fa91. Same full compact SU(2) Wilson Gibbs law on \(4\mid L,\ L\ge8\) cubic tori, original period with the ordered time then hot-electric limits, same flat signed stress and true hot interacting generator as in the [radial reduction](2026-12-15-wilson-hot-radial-posterior-reduction.md). This result concerns a native hot band, not a physical continuum-rescaled band.

**Claim.** Fix \(c>0\), sufficiently small \(0<z\le z_*\), and \(z\le\eta\le \ell\le1\) with \(\ell(\eta/z)^{2/9}\le c\). For every genuine spectral set \(I\subset \{\eta\le |u|\le\ell\}\),
\[
  N^{-1/2}\|E_I S_{\rm rest}\|_2\le C_c z(z/\eta)^{1/9}.
\]
There is **no spatial-volume restriction**. For \(\eta\asymp \ell\asymp \sqrt z\) this is an absolute \(O(z^{19/18})\) amplitude bound for the complete signed source, not a bound only on a correction or an expression leaving a source unestimated. For \(\eta/z\to\infty\) in this range the normalized magnetic amplitude goes to zero with \(z\). The estimate has no small-\(z\) gain over the prefactor \(z\) at \(\eta=z\) and does not extend uniformly to smaller frequencies.

## 1. A conditional-variance payment for the hard source

Use \(\Pi_U,\Pi_r\) for the two conditional orthogonal projections in the single joint Wilson position and auxiliary radial law. The exact retained mark \(M=DQ_z(A_T-zVY_T)\) is a function of \(U\). Set \(G=\Pi_r M\), \(R=\Pi_U G\), \(s^2(U)=\operatorname{Var}(G\mid U)\). Since \(\Pi_U(M-G)=M-R\), the orthogonal pieces of \(M-G\) are \(M-R\) and \(R-G\). In particular
\[
 \|s\|_2^2=\|G-R\|_2^2=\|M-G\|_2^2-\|M-R\|_2^2.
\]
The [radial reduction, section 4](2026-12-15-wilson-hot-radial-posterior-reduction.md) proves the stronger **pre-averaging** innovation bound \(\|M-G\|_2\le C\sqrt N zT^4\). Conditioning on the whole auxiliary vector instead of its radii does not alter \(G\) by gauge invariance, as proved there. The displayed identity uses that stronger intermediate estimate, not just the final \(\|M-R\|\) bound. No decay of correlations of the exterior means has been assumed.

Use the [sharp-band auxiliary split](2026-12-15-wilson-hot-sharp-auxiliary-score.md) \(\mathcal L_zR=F_{\rm soft}+F_{\rm hard}\) inside the true generator domain. The complementary deterministic inverse-diagonal bound in the [local pin theorem](2026-12-15-wilson-hot-auxiliary-ultrasoft.md) gives \(|g_{\rm hard}(U)|\le Cs(U)\) by Euclidean duality in the original joint score. Since \(F_{\rm hard}=2p\cdot g_{\rm hard}(U)\) and the true conditional covariance is \(\mathsf P_U/2\le1/2\), its normalized \(L^2\) norm is at most \(C zT^4\). The normalized soft force costs \(C zT^2L^{-1/2}\le C zT^4\). Consequently the **whole** retained radial response obeys
\[
   N^{-1/2}\|\mathcal L_zR\|_2\le C zT^4,
   \qquad N^{-1/2}\|E_IR\|_2\le C zT^4/\eta.
\]
This is the actual derivative of the full signed paired-resolvent mark in the interacting clock, not the derivative of the distinct pressure \(Q_zP\) or of a modified source. The band inequality follows from the spectral theorem, not from comparing auxiliary and physical eigenvalues.

## 2. Recombine the complete original signed source and keep the lower frequency cut

On \(I\) the exact equality \(E_IS_{\rm rest}=2zE_IP\) uses \(E_I1=E_IH=0\). The [configuration remainder theorem](2026-12-15-wilson-hot-rest-configuration-remainder.md), section 3 **before** optimizing its time parameter, gives
\[
  N^{-1/2}\|E_I(P-M)\|_2
  \le C[T^{-1/2}+\ell\sqrt T+zT^{3/2}+\ell zT^2+zT+zT^3].
\]
Add the paid radial difference \(CzT^4\) and the retained absolute term \(CzT^4/\eta\). Take \(T=(\eta/z)^{2/9}\), allowed since \(\eta\ge z\). The first and last costs coincide: \(zT^{9/2}=\eta\). The factors \(\ell T\le c\) and \(zT^{9/2}\le1\) control the remaining lower powers term by term after dividing by \(T^{-1/2}\). This proves the claim for all stated masks, not just a window centered at a single regular transition. The estimate applies prior to infinite spatial volume and therefore is valid uniformly on any convergent sequence in the declared hot ordering; it does not assert independently that such a limit exists.

## 3. Interpretation and falsification

The [earlier complete rest bound](2026-12-15-wilson-hot-full-rest-source-window.md) carries a coupling-dependent spatial-size requirement and reaches smaller frequencies on that restricted path. The [independent retained-pressure theorem](2026-12-15-wilson-hot-retained-pressure-uniform.md) gives a stronger budget for its individual pressure component, but explicitly does not bound the complete source. The new estimate removes the size requirement for the **complete** original flat source on the stated intermediate bands. Neither of the two earlier results is being replaced.

The \(\eta^{-1}\) comes from a genuine physical inverse and cannot be dropped. For a comparator one can put all spectral weight of an auxiliary observable below \(z/2\), even with arbitrarily small first positive moments; none of the admitted masks sees it, although its inverse-5/2 moment can diverge. Thus the weighted dyadic sum, fixed-\(z\) interval below the magnetic scale, nonzero spatial momentum, physical normalization on the continuum ray and the common dense-family threshold remain open. Maxwell, log-soft gapless models, hidden states, coherent curvature and neutral transmission are not excluded. No scientific-priority or external review claim.

Next: isolate and suppress actual *submagnetic* neutral transitions, or find a stronger source cancellation before applying any inverse. Optimizing the auxiliary threshold cannot extend this bound into that region.

[Reproduction fixture](verify-wilson-hot-intermediate-rest-band-2026-12-15.mjs): 514 checks of independent finite conditional projections, exact time/coupling exponents and small-\(z\) admissible band cases. The interacting input is the exact Wilson score plus the established conditional innovations; no fixture replaces those proofs.

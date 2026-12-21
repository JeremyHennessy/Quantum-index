# Boundary magnetic action budgets the original Wilson purification's cut-clock coherence

December 21 UTC · Track A C/D1 · genuine finite-spatial-regulator continuous-time SU(2) Wilson law, original Gauss Gibbs state and period. The cut-block thermal purification is not cut-stationary. Its failure of cut stationarity nevertheless has a square-summed boundary-action upper bound, not a square of a boundary operator norm or an enclosing-volume debit. The bound leaves the matched and source-weighted near-matched neutral contributions unestimated.

## 1. A cut-frequency tail in the exact original state

Keep \(H=aK+\kappa\sum_p w_p\), \(a=(2\kappa)^{-1}\), with \(K=-\sum_{e,\alpha}D_{e,\alpha}^2\) in any fixed orthonormal invariant derivative normalization, and \(w_p=1-\operatorname{tr}(U_p)/2\). At a cut with ordinary bounded lattice plaquette incidence write \(H_R=H-V\), \(V=\kappa\sum_{p\in\partial_R}w_p\), removing only plaquettes straddling the cut. Both generators preserve the physical Gauss sector, and \(V\) is a genuine magnetic multiplication, with no change to internal block or exterior interactions. Let \(A=\rho_B^{1/2}\), the normalized original Gibbs square root extended by zero outside the original physical sector. In the full link Hilbert space, both evolutions preserve that sector. Trace calculations may use a physical \(H\) basis; square-root purification uses the complete tensor coordinates. The heat kernel is trace class on a finite compact lattice, and \([H_R,A]=-[V,A]\) extends Hilbert–Schmidt; the latter identity holds on a common core and bounded removal leaves the domain of \(H\) invariant.

In the \(H\) basis, at positive \(\omega=E_j-E_i\), the exact scalar ratio \((\sqrt{p_i}-\sqrt{p_j})^2/(p_i-p_j)=\tanh(B\omega/4)\le B\omega/4\). Using the usual Wigner–Yanase square-root commutator (see [Luo's primary paper](https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.91.180403)) and the double commutator gives the following explicit bound with all common energies intact:
\[
 \|[H_R,A]\|_{\rm HS}^2=\|[V,A]\|_{\rm HS}^2
 \le \tfrac B4 \operatorname{Tr}\rho_B[V,[H,V]]
 = \tfrac{Ba}{2}\sum_{e,\alpha}\langle(D_{e,\alpha}V)^2\rangle_B .
\]
The last equality is a pointwise Leibniz identity on the smooth core: the magnetic terms commute with \(V\), and the two derivatives leave \(2(DV)^2\) as bounded multiplication. The identity extends in the Gibbs expectation by the smooth finite-volume elliptic domain. No sign or independence assumption on plaquette correlations was used.

For each cut link, the number of incident crossing plaquettes is bounded by the finite lattice degree. The sum of squared first derivatives of a normalized plaquette trace in a given link is \(c[1-(\operatorname{tr}U_p/2)^2]\) in SU(2), since left and right quaternion translations are isometries, including for reversed links. This is at most \(2c w_p\). One finite-degree Cauchy–Schwarz estimate at that link, then summation (each crossing face only has four links) gives
\[
 \|[H_R,A]\|_{\rm HS}^2 \le D_\partial^2,\qquad
 D_\partial^2=C Ba\kappa^2\sum_{p\in\partial_R}\langle w_p\rangle_B.
\]
Using \(0\le w_p\le2\), the crude fallback is \(O(Ba\kappa^2|\partial_R|)\), not \(O(\kappa^2|\partial_R|^2)\). The expectation form keeps the original thermal boundary action available for any independently established stronger estimate. The constants are independent of surrounding volume. Small periodic degeneracies in which a link repeats within a plaquette can instead use a fixed repetition factor; ordinary nondegenerate blocks suffice here.

## 2. What the bound controls, and what it does not

On the cut doubled link space use the self-adjoint difference operator \(\mathcal L_R=H_R\otimes I-I\otimes\overline{H_R}\), not the physical transfer excitation energy. The Hilbert–Schmidt vectorization gives \(\|\mathcal L_R|A\rangle\rangle\|^2=\|[H_R,A]\|_{\rm HS}^2\). Therefore for the *actual* canonical vector and every \(\Omega>0\),
\[
 \|1_{\{|\mathcal L_R|\ge\Omega\}}|A\rangle\rangle\|^2
 \le \min(1,D_\partial^2/\Omega^2).
\]
Equivalently it controls finite-time cut-clock drift in vector norm by \(\min(2,|t|D_\partial)\). The two-copy reduction on the interior block then has trace distance from its cut-clock shifted version at most \(\min(2,2|t|D_\partial)\): partial trace contracts the trace norm, the exterior cut unitaries disappear under that trace, and pure-state density differences are at most twice the vector difference. For any bounded inside mark \(L\) this yields a difference of at most \(2|t|D_\partial\|L\|^2\) in the two-leg product readout. This last estimate cannot simply be applied with \(\|L\|\) bounded to the full filtered stress, whose electric part is unbounded; the [positive full-stress two-leg debit](2026-12-21-wilson-positive-two-leg-block-stress.md) is the existing justified source-dependent control for dynamics. The purification bound here pays one specific **state** contribution independently, including the true exterior rather than replacing it by a product.

This is a tail in an *auxiliary energy mismatch*, not a bound on either individual physical energy or on transitions of small positive physical frequency. It allows all exact matches and all near matches. For \(R\asymp \ell^{-1}\) in three spatial dimensions, \(|\partial_R|=O(\ell^{-2})\); the raw bound does not give a small physical-time readout error on the logarithmic running path. Even a per-face thermal action gain \(O(\kappa^{-1})\), if established separately, would still leave the area factor. A conditioned, localized or otherwise source-weighted boundary debit is required before using this as a continuum comparison.

## 3. Falsification

The general square-summed dependence cannot be replaced by a uniform bound using only independent bounded incidence and the thermal commutator identity. For \(N\) independent identical two-state pieces at \(B=1\), let \(H_j=\operatorname{diag}(0,\log 4)\), \(V_j=X\), so \(A_j=\operatorname{diag}(2,1)/\sqrt5\). Then \(\|[V_j,A_j]\|_{\rm HS}^2=2/5\), and for the product \(A\), the distinct commutator vectors are orthogonal (each commutator is Hilbert–Schmidt orthogonal to \(A_j\)). Thus the square norm is exactly \(2N/5\), even though the original product vacuum is uniformly gapped. This is a generic comparison, not a Wilson lower bound. At the other extreme \(V=0\) gives zero cut-clock debit even for a gapless original law: vanishing mismatch is not a physical mass-gap diagnostic, and the gapless Maxwell and logarithmically soft controls are not excluded. No claim about scalar or dense physical gaps follows.

[Replay](verify-wilson-purified-cut-boundary-debit-2026-12-21.mjs) contains 5,741 exact integer product/incidence/quaternion checks and 10,000 separately labeled scalar smoke checks. The remaining decisive problem is the full signed stress on matched and near-matched modes of the actual purification, with sufficient source weighting to survive physical refinement. Do not obtain apparent improvement by optimizing the raw boundary-area exponent again.

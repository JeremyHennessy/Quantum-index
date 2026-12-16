# Joint Wilson high-label events survive exterior coupling, with a packing correction

December 16 UTC · Track A B/C/D1 · actual compact SU(2) at fixed spatial regulator in the ordered Hamiltonian limit. This extends the single-link positive-arc estimate to dense exceptional electric labels; it is not yet a bound on low-energy neutral transitions.

Use \(H=K-\sum_p g_pw_p\), \(K_\ell(n)=n(n+2)/2\), \(w_p=\chi_1(U_p)/2\) and the original thermal period \(B>0\), with the exact Gauss projection. The marked set \(F\) is face-separated: no Wilson face contains two marked edges. Assume an edge occurs only once in any individual face. Write \(Q_{\ell,N}\) for the local projection to highest weight at least \(N\), and \(\rho\) for the full normalized physical Gibbs trace. For each \(\ell\in F\), let \(1\le m_\ell\le N_\ell\), \(R_\ell=2(N_\ell-m_\ell+1)\), and \(x_\ell=B\sum_{p\ni\ell}|g_p|\). Define
\[
 d_\ell=\sum_{n\ge m_\ell}(n+1)^2e^{-Bn(n+2)/2},\qquad
 q_\ell=\min\{1,e^{x_\ell}(d_\ell+x_\ell^{R_\ell}/R_\ell!)\}.
\]
Then
\[
 \rho\!\left(\prod_{\ell\in F}Q_{\ell,N_\ell}\right)\le\prod_{\ell\in F}q_\ell. \tag{1}
\]
This is a domination of specified joint upper events; it does not assert independence, a comparison on lower events, or vanishing covariance. No assumption is made that the interacting exterior or its Gauss constraints separate between marked links.

## 1. Exact joint proof

Delete only faces incident to at least one marked link to obtain \(H_0=\sum_{\ell\in F}K_\ell+H_{\rm ext}\) before Gauss projection. Write \(W_\ell=\sum_{p\ni\ell}g_pw_p\), disjoint in face index because \(F\) is face-separated. Each \(W_\ell\) shifts only its own marked label by \(\pm1\), although it acts nontrivially on the exterior. The independent marked-link center flips commute with \(H_0\) and with the Gauss projector. A simultaneous eigenbasis of \(H_0\) and these flips gives zero diagonal for each \(W_\ell\). Scalar Jensen for the spectral measures of \(H\) in this basis gives \(Z\ge Z_0\).

For any subcollection \(L\subset F\), the physical \(H_0\) partition restricted by \(\prod_{\ell\in L}Q_{\ell,m_\ell}\) is at most \(Z_0\prod_{\ell\in L}d_\ell\). To see this, insert the exact Haar projector and take a twisted configuration-space trace. At fixed vertex gauge transformations, the exterior twisted trace is nonnegative by positivity of the heat kernel of compact diffusion with bounded real potential. The *unrestricted* twisted heat traces on the other marked links are also nonnegative for the same kernel reason; this does not require individual characters to have fixed sign. For each restricted link the character sum in absolute value is at most \(d_\ell\), by \(|\chi_n|\le n+1\) on each endpoint. Replace the restricted factors by their trivial-link factors \(1\); the resulting nonnegative integral is the physical partition with these links in the trivial sector and so is at most \(Z_0\). Endpoint transformations can be correlated, even shared.

Expand the actual normalized trace in a positive-time Dyson simplex for \(W=\sum W_\ell\). For a word with \(r_\ell\) occurrences of each \(W_\ell\), the trace with \(\prod Q_{\ell,N_\ell}\) is a closed path in every marked label. If \(r_\ell<R_\ell\), all path labels for that \(\ell\) stay at least \(m_\ell\). Consequently the heat factors may be restricted simultaneously to all such marks. This is an exact selection identity under the trace; do not sum absolute values over the individual paths. Generalized Schatten Hölder ([Simon](https://doi.org/10.1090/surv/120)) bounds the resulting absolute trace by
\[
 Z_0\prod_{\ell:r_\ell<R_\ell}d_\ell
 \prod_\ell \|W_\ell\|^{r_\ell},
\]
because heat lengths sum to \(B\). The simplex volume \(B^{\sum r_\ell}/(\sum r_\ell)!\), times the number of orders, becomes \(\prod_\ell B^{r_\ell}/r_\ell!\). The unrestricted expansion has finite integrated trace majorant \(Z_0 e^{\sum x_\ell}\), so regrouping is justified. Sum each count independently, using \(\sum_{r\ge R}x^r/r!\le e^x x^R/R!\), then divide by \(Z\ge Z_0\). Finally apply the raw product bound to the subset with uncapped factors \(<1\), since the full intersection is a subset of that event. This supplies the pointwise cap inside (1).

## 2. Dense controls, arbitrary edge sets and two positive arcs

On the usual cubic spatial lattice each edge conflicts with at most twelve others (four incident faces, three other edges apiece). Greedy coloring uses at most \(c=13\) classes, each face-separated. This also holds for ordinary sufficiently large tori and open subboxes. For a finite edge region \(E\), let \(S=\sum_{\ell\in E}Q_{\ell,N}\), all cutoffs equal, and take \(q\) to dominate the \(q_\ell\). These commuting projections define a classical joint occupation law by the Gibbs trace; they need not commute with \(H\). Expansion of the product in each color and (1) give \(\rho(e^{u S_j})\le(1+q(e^u-1))^{|E_j|}\) for \(u\ge0\). Classical Hölder over colors, then optimizing \(u\), yield for \(q<\alpha<1\)
\[
 \rho(1_{\{S\ge\alpha |E|\}})\le
 \exp[-|E|\,D(\alpha\|q)/c],
\]
where \(D\) is the binary relative entropy. This is an actual dense-region estimate, not a union bound requiring every ancestor to be small. For a prescribed joint high-label set one may instead select the largest independent color class, paying at most the factor \(c\) in the exponent (or use a maximum-weight independent set with unequal cutoffs).

If an operator \(M\) shifts each marked label by at most \(d\) and is bounded, then \(Q_F M=Q_F M Q'_F\) with \(Q_F=\prod Q_{\ell,N_\ell}\), \(Q'_F=\prod Q_{\ell,N_\ell-d}\). For \(N_\ell>d\), apply the [already proved two-arc projection inequality](2026-12-16-wilson-positive-arc-local-tail.md) and (1) to both endpoints. The resulting thermal squared norm is at most \(\|M\|^2\prod_\ell q_\ell(N_\ell-d)\), uniformly for the original split \(0\le t\le B\), by the projection inclusion \(Q_F\le Q'_F\), so both endpoint probabilities admit the latter bound. No loss proportional to the total number of spectators occurs. This quantifies a class of marked high-label contributions; it gives no absolute bound on the normalized signed low-label response.

## 3. Necessary negative controls

The face-separation hypothesis is essential to the **product** exponent. On the exact compact one-face square, every edge of the Gauss character vector \(\chi_n(U_p)\) has the same label \(n\). A four-edge joint event has probability equal to its single-edge event. The [positive one-face Dyson lower bound](2026-12-16-wilson-local-imaginary-heat-obstruction.md) applied at \(B/2\), then squared inside the full trace, gives a lower \(\exp[-4N\log N-O(N)]\) for the event at fixed positive \(B,g\). Applying the separated asymptotic independently to all four edges would claim \(\exp[-(8-o(1))N\log N]\), a contradiction. Coherent simultaneous motion across a common face cannot be independently charged.

This is ultraviolet suppression even in an extensive volume where the global vacuum probability is tiny. It is compatible with a gapless low-momentum sector, including Maxwell-type and logarithmically improved comparator scenarios, and with surviving Gauss-neutral information or hidden spectral weight below the representation cutoff. A bound on labels does not imply a bound on physical transition frequencies, nor on relative error for a perimeter-attenuated or physically rescaled source. Constants depend explicitly on \(B\) and the incident magnetic couplings. No fixed-physical weak-continuum limit, inverse-5/2 stress moment, or dense threshold is paid. Next: isolate a specifically interacting estimate on low-label coherent neutral transmission, not an additional refinement of this high-label tail.

[Independent verifier](verify-wilson-joint-positive-arc-tail-2026-12-16.mjs) checks count-order cancellation, closed-walk minimal lengths with the reflecting zero wall, and the density bound in independent reference distributions. The full interacting inequality is analytic.

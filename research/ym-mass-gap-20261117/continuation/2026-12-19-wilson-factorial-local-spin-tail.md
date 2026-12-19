# Factorial local spin tail on the complete vacuum-relative Wilson band

December 19 UTC · Track A C/D1 · ordered Wilson Hamiltonian at fixed spatial regulator · benchmark only

The [local Wilson transfer comparison](2026-12-19-wilson-local-kinetic-defect.md) removes an exterior vacuum penalty for a fixed patch. Its Hamiltonian counterpart gives an explicit factorial tail for the **complete** low physical band on that patch, with no volume or band-rank factor and without a gap between eigenvalues in the retained band. It controls the cost of discarding very high local spin in kinetic and bounded local insertions. It does not control the surviving neutral sector.

## 1. Exact local energy offset and one-shell magnetic jump

In the usual unit-quaternion convention, use \(H=a\sum_e(-\Delta_e)+\kappa\sum_p(1-\Re U_p)\) on a finite cubic spatial torus with distinct links per plaquette. Work first upstairs on product Haar and then on the physical invariant subspace. Take \(a,\kappa>0\) and any nonempty fixed set \(S\) of links. With \(J=\kappa\#\{p:p\cap S\ne\varnothing\}\) counting each plaquette only once, the removed potential \(V_S\) satisfies \(0\le V_S\le2J\), \(\|V_S-J\|\le J\). The remaining Hamiltonian is \(H_0=A_S+H_{\bar S}\), where \(A_S=a\sum_{e\in S}(-\Delta_e)\) and \(H_{\bar S}\) acts on the exterior only. If \(E_{\bar S}=\inf H_{\bar S}\) and \(E_0=\inf H\), then
\[
0\le E_0-E_{\bar S}\le J.
\]
The lower bound follows by positivity; the upper bound uses the product of the exterior ground state and a constant in every patch link. For every removed plaquette, integration over any one of its active Haar links sends the fundamental trace to zero exactly. The upstairs Rayleigh test is legitimate for estimating the physical vacuum: the compact elliptic heat kernel with bounded potential is positivity improving, its unique ground state is invariant under all local gauge actions, and the physical bottom therefore equals the upstairs bottom. No tensor factorization of the physical Gauss space is asserted.

Let \(Q_n\) be the projector that the **maximum** highest-weight label among the specified links is at least \(n\), \(n\ge1\); \(Q_0=I\). It commutes with the unperturbed Hamiltonian and with gauge transformations. With label \(m=2j\), the one-link Casimir is \(m(m+2)\). On a touched link every matrix coefficient of a fundamental Wilson plaquette is in the fundamental type (or dual, equivalent here), and multiplication shifts the highest-weight label by \(+1\) or \(-1\); at label zero only \(+1\) is permitted. Untouched links are unchanged. This single-step result on each active link implies \(Q_n V_S(I-Q_{n-1})=0\), even if a plaquette touches all four links of \(S\). The maximum-label convention is essential: a sum of labels could jump four units.

## 2. Genuine physical band, with no eigenstate counting

Let \(\Pi_B={\bf1}_{[E_0,E_0+B]}(H)\) on the physical subspace, \(B\ge0\), and let \(K_n=Q_n H Q_n\) as a self-adjoint operator on the \(Q_n\)-range (restrict \(H_0\), then add the bounded compressed potential). Define \(d_n=a n(n+2)-J-B\). Since \(V_S\ge0\), \(K_n\ge E_{\bar S}+a n(n+2)\ge E_0+B+d_n\). For \(X_n=Q_n\Pi_B\) as an operator from the physical band, the exact eigen-equation in block form is
\[
 K_n X_n-X_n H_{\Pi_B}
   =-Q_n(V_S-J)(Q_{n-1}-Q_n)\Pi_B .
\]
The shifted Sylvester equation has inverse given by the positive-time semigroup sandwich \(\int_0^\infty e^{-t(K_n-E_0-B)}Y e^{t(H_{\Pi_B}-E_0-B)}dt\) when \(d_n>0\). Its operator norm is at most \(1/d_n\). Differentiating that sandwich verifies the solution and the boundary at infinity vanishes; all band vectors are in the domain, and \(Q_n\) preserves the \(H_0\) domain. Thus
\[
\|Q_n\Pi_B\|\le (J/d_n)\|Q_{n-1}\Pi_B\|\qquad(d_n>0).
\]
This uses the actual low **vacuum-relative** band, includes degenerate eigenvalues, and incurs no band dimension factor. If \(n_0\ge1\) is chosen so that \(a n_0(n_0+2)\ge2(J+B)\) and \(a n_0(n_0+2)>0\), then for \(n\ge n_0\) an explicit bound is
\[
t_n=\min\!\left(1,\ (2J/a)^{n-n_0+1}
      \frac{(n_0-1)!(n_0+1)!}{n!(n+2)!}\right).
\]
Take \(t_m=1\) for \(m<n_0\). The successive ratio can be iterated directly from the previous shell. The estimate is uniform in exterior volume, exterior spectral multiplicity, and the vacuum depth relative to the exterior extensive norm. For \(J=0\), the exact off-diagonal vanishes as it should. At \(a=1/(2\kappa)\), the guarantee begins at label of order \(\kappa\) for a fixed nonempty patch, not the typical thermal scale and not a fixed physical-distance estimate.

In particular the omitted part of a local kinetic form satisfies
\[
 \|A_S^{1/2}Q_n\Pi_B\|^2\le
 a|S|\left[n(n+2)t_n^2+\sum_{m\ge n}(2m+3)t_{m+1}^2\right].
\]
Indeed \(A_S\le a|S|\,m(m+2)\) in the joint spectral calculus at maximum label \(m\), and positive tail summation applies to each unit band vector. For a bounded local mark \(O\), replacing both sides by \(P_n=I-Q_n\) costs at most \(\|O\|(t_n(B_1)+t_n(B_2))\) in the operator norm between respective physical bands; expand the difference as \(Q_n O+P_n O Q_n\). For the local kinetic form itself, use the displayed squared tail against the larger band, since \(A_S\) and \(Q_n\) commute. Neither substitution changes the band energies; no new spectrum is asserted for a modified transfer.

## 3. What this does not buy

[Tong, Albert, McClean, Preskill and Su, Section H, Theorem 12](https://preskill.caltech.edu/pubs/preskill-2022-provably-accurate.pdf#page=40) treats local-number tails for isolated nondegenerate eigenstates in a general bounded-jump framework, with a spectral isolation parameter and a finite first local-number moment. Local quantum-number increments and truncation are established techniques. The direct argument here uses the Wilson-specific exact exterior offset, positivity and the growing Casimir scale for a whole vacuum-relative band. This is a technical comparison, not a priority claim; a broader theorem-level search remains open.

The estimate puts arbitrarily small **local high-spin** error outside a sufficiently high patch cutoff while retaining genuinely light physical states. It does not suppress the retained block’s source projection or common high thermal energies at a fixed positive period. The [strictly local neutral counterexample](2026-12-19-local-neutral-heatbath-rest-obstruction.md) already lives in a finite local Hilbert space and still gives full coherent infrared weight. Maxwell likewise has soft scalar weight for reasons unrelated to tails of local representation labels. Thus no inverse-fifth conclusion follows, and applying this bound separately to every patch still does not pay the centered rest sum. Keep the complete spatial scalar and temporal mark together, and target an actual connected magnetic estimate inside the retained band rather than optimizing the cutoff.

[Finite verification](verify-wilson-factorial-local-spin-tail-2026-12-19.mjs) independently checks 129 Laurent-character fusions and 9,072 numerical eigenpair and full-band recursion comparisons in bounded-jump matrix fixtures with exterior offsets through \(10^4\). Those are supplemental checks, not the proof, not a Wilson simulation and not external review.

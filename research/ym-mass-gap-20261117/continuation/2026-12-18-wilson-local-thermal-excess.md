# Local Wilson thermal excess without a volume heat debit

December 18, 2026 UTC · Track A, A3/D1 · finite periodic spatial SU(2), ordered continuous-time Wilson Hamiltonian, fixed lattice units. Internal derivation and independent arithmetic fixtures, not external review.

**Result.** For any specified finite family of compatible active patches from the [actual low-band estimate](2026-12-18-wilson-collective-excess-low-band.md), the original Gauss-invariant Wilson Gibbs law exponentially penalizes simultaneous fixed positive conditional magnetic excess, with constants **independent of the exterior volume**. A single predetermined patch qualifies. This controls its contribution to every forward Bohr shell without discarding any common thermal energies. No frequency power for the unchanged source follows.

## 1. Setting and weighted trace

Retain the previous notation: \(H=H_{\rm out}+K_R+\kappa\sum_{i=1}^m D_i\), \(K_R=-(2\kappa)^{-1}\Delta_R\), active union \(R\), independent active plaquette stencils in the sense that no plaquette touches two active sets, each size \(\le k\). The exterior stencils may overlap. The \(D_i\) are the actual excesses above the conditional minima, not excesses in a replaced Gibbs state. All operators below initially act on the physical invariant Hilbert space, except where an exterior or an active tensor space is indicated. Let \(H_* = H_{\rm out}+K_R\); its heat is a comparison, not the Gibbs state of interest.

Let \(\tau>0\), \(J=\sum_i(D_i-\tau/8)_+\), \(T=\mathcal B/2\), \(b=\min(T,1)\), and \(\phi(t)=\epsilon\kappa\min(t,1)J\), \(0\le t\le T\). The previous patch-overlap estimate gives \(|\nabla J|^2\le C_{k,\tau}\sum_i D_i\) including exterior derivatives. With \(\epsilon>0\) sufficiently small, \(\partial_t\phi+(2\kappa)^{-1}|\nabla\phi|^2\le\kappa\sum_iD_i\). For \(U(t)=e^{\phi(t)}e^{-tH}\), the real form identity yields
\[
 \Re\langle U(t)v,\dot U(t)v\rangle
 \le -\langle U(t)v,H_* U(t)v\rangle.
\]
In contrast with the earlier scalar exterior-bottom bound, **retain every kinetic coordinate and the full comparison operator** on the right. Bounded Lipschitz multiplication preserves the form domain; apply at positive time and across the one time kink by integration. Multipliers and semigroups are gauge invariant.

To obtain the trace comparison without assuming that exponential is operator-monotone, fix an orthonormal \(q\)-tuple of inputs and form the Gram matrix of their images under \(U(t)\). The images are independent by injectivity for finite \(t\). Half the logarithmic derivative of its Gram determinant is the sum of the real form derivatives in an instantaneous orthonormal basis of their span (change basis at the time of differentiation, not in the evolving equation). Thus it is at most minus the sum of the first \(q\) eigenvalues of \(H_*\), by the variational principle for rank-\(q\) projections. Integrate from positive time and send that starting time to zero by strong continuity. Taking the supremum over input tuples gives
\[
 \sum_{i=1}^q \log s_i(U(T))\le -T\sum_{i=1}^q E_i(H_*) .
\]
For decreasing finite lists \(x_i=2\log s_i\), \(y_i=-2TE_i\), partial-sum domination gives \(\sum_i(x_i-u)_+\le\sum_i(y_i-u)_+\) at each \(u\), since each sum is the maximum of the top-\(q\) sum minus \(qu\), including \(q=0\). Integrate against \(e^u\,du\); each integral equals the sum of exponentials. Increase the list length to infinity. This proves the actual trace bound
\[
 \operatorname{Tr}_{G}(e^{-\mathcal B H}e^{2\epsilon\kappa bJ})
 =\|U(T)\|_{\mathrm{HS},G}^2
 \le \operatorname{Tr}_{G} e^{-\mathcal B H_*}.
\]
Cyclicity here is justified by bounded multiplication at fixed finite lattice and trace-class heat.

## 2. Cancellation of the exterior partition function on the physical space

One cannot assume the Gauss projector factors across the active cut. Write it as the Haar average of the **same** gauge transformation \(g\) on the two factors. The exterior twisted trace \(\operatorname{Tr}(U_{\rm out}(g)e^{-\mathcal B H_{\rm out}})\) is nonnegative for each \(g\): it is the integrated exterior heat kernel evaluated between a point and its gauge transform. The bounded real exterior potential on the compact product has a nonnegative heat kernel by the positive path integral (see Simon's [Functional Integration and Quantum Physics](https://shop.elsevier.com/books/functional-integration-and-quantum-physics/simon/978-0-12-644250-2)). The active kinetic twisted trace is bounded in absolute value by the untwisted \(Z_R=\operatorname{Tr}e^{-\mathcal B K_R}\). It follows by pointwise comparison and then integrating \(g\) that
\[
 \operatorname{Tr}_{G}e^{-\mathcal B H_*}
 \le Z_R\operatorname{Tr}_{G,{\rm out}}e^{-\mathcal B H_{\rm out}}.
\]
In the other direction, use the earlier conditional normalized lift (product of the local \(e^{-\gamma W_i/2}\) divided by their fibre norms). It is an isometric gauge-equivariant map of the exterior physical form domain to the full one. The earlier derivative cancellations apply to **every** exterior form vector, not just the ground state: each mixed term with a derivative of the exterior function vanishes by differentiated normalization, and the cross terms among different fibre factors vanish by the same identity. Its form cost is \(m\delta_k(\kappa)\) with \(\delta_k=C_k\kappa^{1/3}\log^{2/3}(2+\kappa)\), independent of the exterior vector and volume. Apply min–max on each lifted exterior physical spectral subspace:
\[
 Z_G(H)\ge e^{-\mathcal B m\delta_k} Z_{G,{\rm out}}(H_{\rm out}).
\]
Combining these two comparisons cancels the full exterior partition function, including boundary gauge correlations. Never divide by the unconstrained exterior heat trace. The free \(SU(2)\) link heat estimate gives \(\log Z_R\le km\log[C(1+(\kappa/\mathcal B)^{3/2})]\).

## 3. Actual rare-field debit and its limitations

For \(Q_S=1_{\{D_i\ge\tau\ \forall i\in S\}}\), where \(S\) is the specified family of \(m\) patches, \(J\ge 7\tau m/8\). In the actual normalized interacting physical law,
\[
 {\rm Tr}(\rho_{\mathcal B}Q_S) \le
 \min\{1,\exp[-(7/4)\epsilon\tau\kappa b m+
 \mathcal Bm\delta_k+km\log(C(1+(\kappa/\mathcal B)^{3/2}))]\}.
\]
For fixed \(\mathcal B>0\) and large \(\kappa\), this is \(\exp(-c_{\mathcal B,k,\tau}\kappa m)\) uniformly in exterior volume. The displayed competing terms, not a uniform-in-period claim, apply to varying period. For any bounded gauge-invariant multiplication packet \(F\), any set \(I\) of frequencies satisfies
\[
 \nu_{FQ_S,\mathcal B}(I)\le {\rm Tr}(\rho_{\mathcal B}(FQ_S)^*(FQ_S))
 \le\|F\|^2 {\rm Tr}(\rho_{\mathcal B}Q_S).
\]
This uses sum over **all** physical final states and no common-energy deletion. Source normalization stays literal; for an extensive normalized sum its operator norm could grow, so a bound on a predetermined patch is not yet a uniform estimate for the full homogeneous source. No small-\(\omega\) factor for forward weight is proved. For a family with \(M_*\) possible patches, bounding a union over any \(m\) costs \(\binom{M_*}{m}\); there is no claim that the entire large lattice is uniformly free from any bad patch.

The mechanism does not suppress coherent near-minimizers, gapless neutral transmission, exterior-mean covariance, rare *relative* error for arbitrarily small source signal, or hidden low-energy weight. It remains compatible with Maxwell and logarithmic-soft examples (ordinary fields can pay their rare tail while the inverse moment diverges), and with extensive heat in a gapped control. No continuum, fixed physical normalization, inverse-fifth, or threshold claim. Next use the local deletion only if a positive source-weighted spatial aggregation can be proved without counting the entire exterior or discarding the untouched ordinary component.

[Finite checks](verify-wilson-local-thermal-excess-2026-12-18.mjs): 57,436 tests covering a noncommuting two-step matrix volume/Schatten comparison, exact thermal characters of two parallel \(SU(2)\) links with shared gauge projection (truncated spectral series), and an all-energy test with an off-diagonal spectral insertion. The determinant and gauge-cancellation arguments above, not the fixtures, give the infinite-dimensional finite-lattice claim.

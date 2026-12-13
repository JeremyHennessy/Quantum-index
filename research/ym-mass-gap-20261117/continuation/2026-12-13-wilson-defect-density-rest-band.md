# A defect-density debit for the actual compact Wilson rest band after reconnecting magnetic islands

December 13, 2026 UTC · Track A C/D1 · exact base 8bf2d82f8dd54e0264855339763e62847525224c. Ordered time-continuum; fixed spatial regulator, original Gauss projection and original Gibbs period. No continuum claim.

**Advance.** The magnetic island decomposition can now be reconnected with actual Wilson plaquette terms. The residual charge commutator does not pay for the bulk islands again: its connected norm is exponentially small in the electric/magnetic ratio and proportional to the square root of the fraction of reconnecting faces, times their relative coupling. The estimate is in the **reconnected** original Gibbs law, not a comparison with a factorized Gibbs law. The all-positive exact bound is proved here only without reconnection; at nonzero defect weight, division by a true Bohr difference remains the obstacle.

## 1. Exact statement

On the three-dimensional compact SU(2) spatial torus of the [magnetic island theorem](2026-12-13-wilson-gauss-magnetic-island-band.md), let \(N\) count spatial links. Partition some or all possible faces into original active island faces \(P_0\) and distinct reconnecting faces \(P_1\); \(V=\sum_{p\in P_0}(1-w_p)\), \(W=\sum_{p\in P_1}(1-w_p)\), \(f=|P_1|/N\). Each original component of \(P_0\) in the shared-link graph has \(n_Y\) faces; impose \(xn_Y\le\eta\), with no restriction on total \(N\), number of components, how many of them reconnect, or their shared vertices. We allow \(P_1\) including faces internal to one old component. Both terms are actual multiplication by compact plaquette traces; no inter-island Gauss constraint or kinetic link is removed. Put
\[
 h_0=k+xV,\quad h=k+x\widehat V,\quad
 \widehat V=V+\theta W,\quad H=\Delta h,\quad
 S=\Delta(k-x\widehat V),\quad 0\le\theta\le1,\qquad \kappa=(2\Delta)^{-1}.
\]
As before, \(x=g/\Delta\), \(B\ge48\kappa\), \(\kappa g\le10^{-7}\), and \(0<x\le x_0\) for absolute sufficiently small \(x_0,\eta\). Let \(U(\widehat V)=\tfrac12\mathcal E[(I-\mathcal E)\widehat V,\Gamma_0\widehat V]\) be the **full** dimensionless neutral virtual operator, including all mixed island/bridge terms, with \(\mathcal E,\Gamma_0\) the integer kinetic averaging and inverse. For \(J=[\epsilon,\Omega]\), \(0<\epsilon\le\Omega\le\Delta/2\), the true balanced band norm obeys
\[
 \left\| \frac{S-2\Delta x^2 U(\widehat V)}{\sqrt N}\right\|_{J,B,*}
 \le C\Delta e^{-cB/\kappa}
    \left(x^3+x^2\Omega/\Delta+
           \frac{\Delta}{\epsilon}\theta\sqrt f\,e^{-\gamma/x}\right),
 \quad
 \left\| \frac{U(\widehat V)}{\sqrt N}\right\|_{J,B,*}\le Ce^{-cB/\kappa}. \tag{1}
\]
Constants are independent of volume, separation, \(P_0,P_1,\theta\) and original period. If \(f\theta=0\) the last term is absent even for \(J=(0,\Omega]\). If \(f\theta>0\), the entire rest-band weight is quartic once \(\epsilon\ge \Delta\,\theta\sqrt f\,e^{-\gamma/(2x)}\), reducing \(x_0\) if needed. The original oriented squared spectral weight has the same \(e^{B\Omega/2}\) conversion as before. One may also use the previous uniform quadratic bound in the portion where (1) is more expensive.

## 2. Stitch only the defect part of a stopped normal form

Use the [exact stopped factorial identity](2026-12-13-wilson-connected-exponential-rest-band.md#2-local-factorial-normal-form-actual-charge-no-convergent-unitary-assumption) for either interaction \(F=V,\widehat V\). Write \(q_m(F)=k+\sum_{j=1}^m x^jQ_j(F)\); it satisfies
\[
 [k+xF,q_m(F)]=x^{m+1}[F,Q_m(F)]
\]
on \(D(k)\), as a bounded commutator. Its coefficients are homogeneous polynomials in \(F\) and leave supports connected. No convergence of the operator series was used. The exact old charge \(Q_*=\sum_Y Q_{*,Y}\), including the free-link kinetic pieces, is defined by independently rounding each old component, so \([h_0,Q_*]=0\) even on the true shared Gauss subspace. Since the island formal coefficients split as a sum over components, \(R=Q_*-q_m(V)=\sum_Y R_Y\) is a sum of local remainders with
\(\|R_Y\|\le C8^{-(m+1)}\) by the [exact phase clock](2026-12-13-wilson-exact-rounded-rest-band.md#2-exact-period-phase-with-a-holomorphic-bounded-remainder). The expansion of the rounded charge matches the prior formal coefficients, not a new theory for \(\widehat V\).

Set \(Q_{\rm st}=Q_*+q_m(\widehat V)-q_m(V)=q_m(\widehat V)+R\), all on \(D(k)\). Its defect commutator is the exact finite identity
\[
 [h,Q_{\rm st}]
 =x^{m+1}\big([\widehat V,Q_m(\widehat V)]-[V,Q_m(V)]\big)
    +x\theta[W,R].                                                     \tag{2}
\]
The dangerous unbounded commutator with an individual \(k\) is never estimated: \( [h_0,R]=-[h_0,q_m(V)]\) is a genuine bounded identity, and \([W,R]\) is bounded in finite volume. Domains are unchanged under the bounded magnetic perturbations; the exact bounded clock corrections preserve \(D(h_0)=D(k)\) and the individual formal coefficients have the previously established core extension. Thus (2) is valid between actual eigenvectors of the fully reconnected Hamiltonian. The phase of its entire perturbation need not be near identity. It is neither a frozen old island spectrum nor a first-order switching approximation.

## 3. Absolute defect bookkeeping in the entire reconnected Gibbs law

The coarse-block [actual thermal regeneration and Gauss seam majorant](2026-12-12-wilson-thermal-bridge-regeneration.md#2-include-the-gauss-seam-in-the-weak-interaction-graph) is uniform over these couplings: a plaquette factor of strength at most \(g\) pays no more than the original log-factor oscillation and incidence. Its connected midpoint estimate, with both heat legs, applies to bounded supported operators and to all original time/space correlations including exterior-conditioned means.

Expand the stopped commutator difference in (2) into colored multilinear terms, marking the original plaquette choice at every leaf of each bracket tree. Every unmarked term cancels literally. Marked means at least one face from \(P_1\), so its coefficient has a factor \(\theta^j\), \(j\ge1\). After removing one \(\theta\), all absolute term norms are majorized by the same no-cancellation factorial recurrence, now with coefficient 1 for all faces; expanding the terms of a sum is exactly the multiset convention of the stopped proof. This does not introduce a binomial loss depending on \(N\). For each surviving term root it at a link of one marked face. Each support is a connected union of at most \(m+1\) faces, contains that root, and the sum of the rooted term norms at any link is bounded by the full local factorial majorant. The possible root set \(A\) has at most \(4|P_1|\) links.

In the squared connected norm count the first root over \(A\) and the second over the **whole** torus to upper-bound the positive spatial summability kernel. Its row sum is \(O((1+m)^3)\) as in the [growing-support covariance estimate](2026-12-13-wilson-connected-exponential-rest-band.md#3-paying-growing-supports-in-the-original-connected-law). The explicit support preparation cost is exponential in degree, paid by increasing \(D\) before stopping. Thus, after dividing the source by \(\sqrt{N}\) and taking its norm, this part has cost
\[
  e^{-cB/\kappa}\theta \sqrt f\,(Dx)^{m+1}(m+1)! .                     \tag{3}
\]
The square root is from summing **centered ambient** covariances with a summable spatial row, not an estimate saying different regions are statistically independent after reconnection. Standard Dobrushin comparison is [Rebeschini–van Handel, Theorem 2.4](https://arxiv.org/pdf/1308.4117#page=8).

For the second term of (2), only old components sharing a link with the marked face survive, at most four per face. Each norm \(\|[W_p,R_Y]\|\le4\|R_Y\|\); each support is a connected union of at most \(n_Y+1\) faces. Assign it to one fixed link of the marked face. Per rooted link there are at most \(4\) incident marked faces times \(4\) touched components. The same original law bounds their centered covariance, with at most \(C_0^{\,n_*+1}\) after enlargement for support, counting, and the square root, \(n_*=\max_Y n_Y\); this again gives \(\sqrt f\) rather than 1. Absent islands simply contribute no such remainder. Choose \(m=\lfloor1/(4Dx)\rfloor\ge3\) and then choose \(\eta\le\min(1/(256\pi),\log8/[16D(1+\log C_0)])\). Both (3) and \(xC_0^{\,n_*+1}8^{-(m+1)}\) are bounded by \(C e^{-\gamma/x}\) for a fixed \(\gamma>0\). Consequently
\[
  \|[h,Q_{\rm st}]/\sqrt N\|_{J,B,*}
       \le C e^{-cB/\kappa}\theta\sqrt f\, e^{-\gamma/x}.               \tag{4}
\]
Also \(\|R/\sqrt N\|_{J,B,*}\le Ce^{-cB/\kappa}e^{-\gamma/x}\) by the same support estimate on all disjoint island supports, now with the first-root count at most \(N\). These two estimates use the same **reconnected** law. The absence of a density improvement in the direct \(R\) norm does not enter an inverse frequency.

## 4. Pay the complete signed stress, and translate the density result

For each actual spectral pair with \(\omega>0\), the matrix element of (2) is \((\omega/\Delta)(Q_{\rm st})_{ab}\). Bound the band of \(Q_{\rm st}\) using (4) and \(\Delta/\epsilon\), or set it exactly to zero at \(\theta f=0\). In the source identity of the stopped theorem with \(\widehat V\), write \(q_m(\widehat V)=Q_{\rm st}-R\). The two charged families use the full interacting \(\widehat V\) in the geometric recurrence, with \((\Omega/\Delta)\|\Gamma_0\|\le\pi/4\), and the neutral \(U(\widehat V)\) stays exactly intact. All higher stopped terms cost \(O(x^3)e^{-cB/\kappa}\). Restoring \(\Delta\) proves (1). No kinetic quantum number is confused with the true frequency, and no shifted physical period or one-leg common-energy cutoff is substituted.

This applies even to the **fully active** torus: partition the cyclic coordinate intervals into boxes of maximal side \(L=\lfloor(\eta/(3x))^{1/3}\rfloor\ge2\) (short dimensions have one interval); assign links by their positive coordinate base vertex. Keep only faces with all four link bases in one box in \(P_0\), put the others in \(P_1\), and take \(\theta=1\). Then every old component is within a box and has ≤\(3L^3\) faces. A crossing face must see an interval boundary in one of its two directions. For a split dimension of length \(n_i>L\), use \(\lceil n_i/L\rceil\) balanced intervals, giving at most \(2n_i/L\) boundaries. Counting crossed faces in each direction yields \(f\le C/L\). Thus the fully active Hamiltonian admits a quartic floor of order at most \(\Delta x^{1/6}e^{-\gamma/(2x)}\) at a common admissible rate. This is a density gain at the proved rate, not an improvement to the exponential rate and **not** an all-positive result on the fully active torus.

For fixed normalized \(x,B,\Delta\), any sequence of such regulators with \(\theta\sqrt f\to0\) has the quartic bound on every fixed strictly positive compactly contained band as its lower floor goes to zero. For a weak limit of the positive-frequency measures, test open subintervals with endpoints bounded away from zero and use the Portmanteau lower bound for open sets, then exhaust \((0,\Omega)\). A possible atom at the outer endpoint can be included by testing at a slightly larger \(\Omega'\le\Delta/2\) when \(\Omega<\Delta/2\); no zero atom is bounded by this argument. Near-zero pre-limit concentration and the inverse moment are still open.

**Checks and limits.** The [portable fixture](verify-wilson-defect-density-rest-band-2026-12-13.mjs) independently multiplies rational matrix clock coefficients in two repeated-grade models: 168 stopping/stitching identities, 54 nonzero reconnected residual checks and 42 zero-bridge coefficient checks; it separately verifies 36 torus bitmap face classifications and 216 normalized floor balances. These do not prove volume/continuum analyticity. Credit the [integer-grade prethermal framework](https://arxiv.org/pdf/1509.05386#page=9) and the previously tested compact Wilson thermal estimates. The actual sparse relative commutator with local exact tails is the new step. A linking face still breaks the old regional charge, and the [protected compact hot crossing](2026-12-13-wilson-protected-crossing-soft-rest.md) warns against assuming continuity uniformly over all strictly positive frequency differences. That model is not a sharpness claim for (1). Maxwell, logarithmically soft spectra, hidden states, coherent curvature and source-relative amplification remain adverse controls: a uniform total-band weight or \(\theta\sqrt f\) gain is not a small-frequency power. Neither \(s^{-5/2}\) integrability nor a dense threshold or physical-scale logarithmic-coupling construction follows.

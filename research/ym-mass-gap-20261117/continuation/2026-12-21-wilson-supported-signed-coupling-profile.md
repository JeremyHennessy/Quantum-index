# Original Wilson path: a support-priced signed coupling change

December 21 UTC · Track A3. In the actual compact Gauss-projected continuous-time Wilson law, a bounded signed, spatially and temporally nonuniform change of *plaquette coefficients* has a local support debit rather than a full-volume debit. This pays both directions of a likelihood comparison under genuine nonlinear reweighting and retains the complete original exterior and correlated fields. It controls the admissible source-change error in a path comparison, not the unchanged neutral infrared response or the effect of changing links on a putative blocking map.

## 1. Original law and spatially sparse or dense inputs

Use the tori \(L=4\cdot2^k,\ k\ge1\), physical period \(B\ge2t_*\), \(b=\sqrt{I\gamma}\ge2,\ t_*=\sqrt{I/\gamma}\), and original Wilson path measure \(\mu\) as in the [one-mark time-block theorem](2026-12-12-wilson-magnetic-time-block-tail.md). Take time continuum first at fixed spatial regulator and original period. The \(M=2^{\lfloor\log_2(B/t_*)\rfloor}\) time tiles have duration \(t_c=B/M\in[t_*,2t_*)\). For a prescribed real bounded Riemann-integrable coefficient profile \(w_p(t)\), set
\[
 X=\gamma\int_0^B\sum_p w_p(t)h_p(t)\,dt,\qquad
 Y=\gamma\int_0^B\sum_p |w_p(t)|h_p(t)\,dt .
\]
No signed cancellations are presumed: \(|X|\le Y\).

Tile space by side-four cubes with eight translates, shifting each coordinate by \(0\) or \(2\). Assign each plaquette uniquely to the shifted grid in which each anchor offset is \(1\) or \(2\). Each of its vertices is strictly interior because a planar step increases an offset by at most one. In each grid use the distinct spatial–temporal tiles \(\nu\). Let \(s_\nu\) be the supremum of \(|w|\) on the plaquettes assigned to the tile in its time interval, zero on an empty tile. Put \(S=\sum_{\text{eight grids},\nu}s_\nu\), \(A=\max_\nu s_\nu\). Then for \(u\ge0,\ 8uA\le1/2\), with \(K=1+\log b/L\),
\[
 \boxed{\log\mathbb E_\mu e^{uY}\le C K u S.}
\]
The cost is the sum of actual occupied-cell amplitudes at the natural temporal scale. An untouched spatial exterior has no contribution. A dense changed physical region can still have large \(S\).

## 2. Disseminate differing tiles without factoring the original law

At a finite time subdivision use the Wilson site-reflection factorization of the one-mark theorem, keeping the shared-plane links, all exterior variables and the original joint measure. First take piecewise continuous profiles and evaluate inside each time tile, not at the shared temporal endpoints. Generalized chessboard ([Biskup, Theorem 5.8](https://www.math.ucla.edu/~biskup/PDFs/papers/Biskup-Prague-notes.pdf#page=44)) bounds the expectation of the product of the different tile factors by the product, over tiles, of the corresponding fully disseminated expectations raised to \(1/Q\), where \(Q=M(L/4)^3\). This form, unlike repeating one chosen tile, permits different profiles in each tile. The argument over successive axes works with rectangular spacetime tiles by applying the one-axis result in turn; the site-plane model keeps a common positive measure and the marks lie in the interiors. Each reflected copy uses at most its own faces, with no overlap of the chosen spacetime plaquettes.

For one grid set \(u'=8u\). After disseminating one tile its exponent is bounded pointwise by \(u' s_\nu\,a\gamma\sum_{t,p}h_p(t)\), where \(a\) is the temporal step. If \(u's_\nu\le1/2\), scalar concavity of \(x^{2u's_\nu}\) bounds the expectation by \([Z_{B,a}(\gamma/2)/Z_{B,a}(\gamma)]^{2u's_\nu}\). The original Gibbs denominator is unchanged in the observable, and the relaxed pressure appears only on the upper side. Now apply ordinary Hölder across the eight grids, yielding the exact finite-time inequality
\[
 \log\mathbb E_{\mu_a}e^{uY_a}
 \le {2u S\over Q}\log[Z_{B,a}(\gamma/2)/Z_{B,a}(\gamma)] .
\]
All marked plaquettes and clock lengths are those of the original construction. At fixed box and B, bounded multiplication and the original time-transfer Feynman–Kac limit give the corresponding quotient for the actual Hamiltonian path. A bounded Riemann-integrable profile follows by step-function approximation in finitely many \(L^1\) time coordinates at fixed box; total exponent error is bounded by \(2\gamma\sum_p\|w_p-w_p^{\rm step}\|_{L^1}\). For the upper bound the approximations can be independently bounded by each tile's supremum. By the pressure estimate in the one-mark note, \(Q^{-1}\log[Z_{B}(\gamma/2)/Z_{B}(\gamma)]\le C K\). No pattern independence or positivity of a signed quantum source kernel is needed.

## 3. Actual two-way source comparison and normalized finite strength

Let \(d\nu=e^X\,d\mu/Z\), \(Z=\mathbb E_\mu e^X\). This is the same gauge path with the prescribed magnetic coefficient variation, not a new normalized product law. For real \(q>1\) with \(8qA\le1/2\),
\[
 \log\mathbb E_\mu(d\nu/d\mu)^q\le C'K q S,\qquad
 \log\mathbb E_\nu(d\mu/d\nu)^q\le C'K q S.
\]
Indeed \(|\log Z|\le C K S\) by the upper bound and \(Z\ge e^{-\mathbb E_\mu Y}\); the latter expectation is bounded by differentiating the one-sided exponential bound at zero. The reverse numerator is exactly \(Z^{q-1}\mathbb E_\mu e^{(1-q)X}\), not a separate RP assertion for the perturbed measure. Thus any nonnegative path probe \(F\) satisfies \(\mathbb E_\nu F\le e^{C'KS}\|F\|_{L^{q/(q-1)}(\mu)}\) and the reverse estimate with the measures exchanged. For a weighted rare-field observable use \(F=|F_0|\mathbf1_E\), retaining the true original weighting; in particular an event's rarity is degraded only by the explicit Hölder exponent and support debit. This controls a relative change of measure also on typical nonflat fields. It does **not** infer all rare events have small *relative* error, or control conditional laws at arbitrary fixed exteriors.

There is a local complex check as well. For a dimensionless complex strength \(z\), \(|\mathbb E_\mu e^{zX}-1|\le \mathbb E_\mu(e^{|z|Y}-1)\le e^{C K|z|S}-1\) in the admitted range. For \(F_0\in L^v(\mu)\), \(v>1\), choose \(w=v/(v-1)\) and radius \(r=c/(wKS)\) (if \(S=0\) no change), with absolute \(c\) small so \(8wr A\le1/2\). The denominator stays at distance at least \(1/2\) from zero, and the normalized complex marked expectation is bounded by \(C\|F_0\|_v\) on the disk. Cauchy's estimates hence give genuine normalized connected derivatives bounded by \(C n! r^{-n}\|F_0\|_v\). This is about bounded/support-weighted **path multiplication** at arbitrary undeformed real Wilson coupling, not a Taylor approximation to the Gibbs state in volume, nor a statement about real-time signed Heisenberg products.

## Decision

Compared with the earlier single plaquette block observation, this compares **two actual normalized interacting laws**, prices nonuniform occupied cells, and permits signed profiles and simultaneous source-weighted events without a global heat ratio penalty after the chessboard root. A small \(KS\) is still needed for a small perturbation bound. At fixed physical scale \(S\) may diverge under spatial or temporal refinement; no bound on the full coherent low-energy source follows. Massive and massless Gaussian controls both admit local exponential energy budgets in their regularized ranges, and log-soft or hidden neutral modes are not excluded by this comparison. In particular the proof leaves unpaid the needed mesh-uniform normalized difference of the two retained interacting responses, the inverse-5/2 moment and dense gap. The next decisive use is to exhibit a source-relevant replacement with a genuinely summable measured support debit, or test the interacting near-degenerate source directly; not to equate another likelihood bound with physical suppression.

[Replay](verify-wilson-supported-signed-coupling-profile-2026-12-21.mjs) checks 189,404 exact tiling and elementary forward/reverse likelihood identities. The RP, pressure and analytic bounds are separate derivations. Internal only.

# Time-ordered resonant relays have a uniform short-clock tail; return visits are not fresh constraints

December 15, 2026 UTC · Track A C/D1 · exact base 55c9377fe55c060486b4a25dced31e00b46ef404. Use the same ordered hot compact SU(2) Gibbs flow, original thermal period and fixed spatial regulator as the [separated product and simultaneous-cluster estimate](2026-12-15-wilson-hot-resonance-cluster-tail.md). Bounds are uniform in the size of the filled torus after the ordered hot limit. For the compact Hamiltonian convention see [Kogut–Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395). The events defined below test actual paths via their auxiliary **free detunings**; they are not projections onto physical eigenstates.

**Result.** On a deterministic time interval of half-length \(T\), the spatial **union** of every visited \(h\)-resonant face, without imposing simultaneous resonance or a time discretization, has an exponentially small rooted connected-size tail once \(h+C zT\) is sufficiently small. The tail also bounds any chronologically ordered relay through adjoining marked faces, with arbitrary recurrence, for the number of distinct faces or the distance reached. In particular it works on windows of length \(z^{-\gamma}\) with any fixed \(\gamma<1\), not merely the pendulum time \(z^{-1/2}\). Conversely, the actual one-face lower chart proves that any number of repeat visits to the same face over a short slow-time interval can occur with a **single** \(h\)-scale cost. A product of costs for temporally separated visits to the same site is false without independent additional dynamical information.

## 1. A one-time certificate for genuinely time-ordered paths

For face \(p\) let \(D_p(t)=\min_{\varepsilon}|2\sum_{e\in p}\varepsilon_e I_e(t)|,\ I_e=|p_e|\), along the complete interacting flow. The exact magnetic force is locally bounded by \(Cz\) with all interaction terms, including all neighboring faces. The kinetic flow preserves each norm. Integrating the length derivative along the true path gives \(|D_p(t)-D_p(t')|\le C_1 z|t-t'|\), also at zero lengths by Lipschitz continuity; none of the signs is fixed in advance. Hence for a fixed deterministic midpoint \(t_*\), pathwise,
\[
   \inf_{|t-t_*|\le T_p}D_p(t)\le h_p
   \quad\Longrightarrow\quad
   D_p(t_*)\le H_p=h_p+C_1zT_p.
\]
This allows each visiting time to be chosen from the trajectory (first/last hit, or subject to a chronological condition) without assuming stationarity at a **stopping time**. It uses stationarity only at the deterministic reference. A simultaneous-cluster estimate at threshold \(h\) alone would not imply this: the Lipschitz widening is an essential cost.

For an arbitrary separated subset \(Q\) as in the preceding cluster theorem, its proof with different positive widths gives
\[
   \pi_z(D_p(t_*)\le H_p,\ p\in Q)
      \le\prod_{p\in Q}\min(1,C_2H_p).
\]
To verify the heterogeneous version, first drop the factors for \(C_2H_p\ge1\). For the remaining orthogonal pairs of compact witness loops, the annulus area is \(O(H_p(1+R_p))\) per pair, and the Gaussian product, inverse sine and distinct radial endpoint estimates contribute the *same* \(C_2^{|Q|}\) at a common reference. No change of measure over time is involved. Intersect with the broader visited events by the pathwise certificate. For an arbitrary distinct set \(S\) with \(|S|=m\), choose any separated subset as before; with a common width \(H=h+C_1zT\) its visited probability is at most \(\min(1,C_2H)^{\lceil m/375\rceil}\). Revisiting a face does not increase this charge.

## 2. Connected trails, distance and source debit

Take the pathwise time-union vertex set \(B_{h,T}=\{p:\exists t\in[t_*-T,t_*+T],\,D_p(t)\le h\}\) in the graph with link-sharing adjacency. Its components need not at any time be simultaneously marked. Fix a deterministic face \(p_*\), with empty rooted component if it is not in \(B_{h,T}\). A connected set of \(m\) reachable from the root is encoded by a \(2(m-1)\) step tree walk on the graph of degree at most 12, as in the simultaneous count. The uniform bound is
\[
 \Pr\big(|C_{h,T}(p_*)|\ge m\big)
 \le \min\{1,\ 12^{2(m-1)}\min(1,C_2H)^{\lceil m/375\rceil}\}.
\]
Reaching graph distance \(r\) requires at least \(r+1\) distinct faces, even if a path returns many times. So the same estimate holds for the existence of a chronological sequence of visits with that range and the specified spatial adjacency. Allowing any fixed jump distance \(d\) merely replaces the animal-count constant by the maximum degree in the \(d\)-th graph power. No time-grid factor occurs. This does not give the sharper simultaneous-cluster probability when \(zT\) is large relative to \(h\), and is intentionally useful for different events.

With \(h=\sqrt z\), \(T=z^{-\gamma}\) and \(\gamma<1\), one has \(H=O(z^{\min(1/2,1-\gamma)})\). The event bound thus pays powers of \(z\) that grow linearly with the size of a prescribed rooted trail, even beyond a bounded slow interval. It also applies at the previously used \((\log(1/\sqrt z))^\alpha/\sqrt z\) durations with \(H=O(\sqrt z(1+(\log(1/\sqrt z))^\alpha))\). At fixed \(z>0\) it is not an all-time result; on \(T\gtrsim 1/z\) the widening can exhaust the small-ball window.

There is a clean **absolute**, local signed-source debit: for an initial-value local mark \(F\) with bounded thermal \(L^q\), \(q>2\), and a deterministic integrable filter \(k\) supported on the centered interval, put \(Y=\int k(t) F\circ\Phi_z^{t}\,dt\). Stationarity and Minkowski give \(\|Y\|_q\le\|k\|_1\|F\|_q\). For the rooted event \(E\) in the display,
\[
 \|Y\,\mathbf1_E\|_2^2
 \le \|k\|_1^2\|F\|_q^2\Pr(E)^{1-2/q}.
\]
No loss of sign is inferred for the complement. For a Schwartz filter one may charge its outside-window tail separately by its \(L^1\) norm against the thermal \(L^2\) source. This pays the stipulated large spatial relay if there is a justified decomposition by its presence. It does not identify the exact nonzero-momentum physical source with a sum of rooted relay events, nor supply volume-uniform \(L^q\) bounds for correlated global charges.

## 3. A true recurrence control and the required pivot

Use the [actual compact one-face chart and genuine Gauss flow](2026-12-15-wilson-hot-flat-resonance-localization.md) with strictly positive continuous Gibbs density and nonzero detuning gradient. At any sufficiently small \(h\) the layer \(|\lambda_p(t_*)|\le h/2\) in that fixed chart has probability at least \(c_Lh\), uniformly for \(z\) sufficiently small (at this fixed torus). The same full-force Lipschitz estimate ensures \(|\lambda_p(t)|\le h\) throughout \(|t-t_*|\le h/(2C_1z)\), with the trivial stationary interpretation for \(z=0\). In particular at \(h=\sqrt z\), any number of persistent or repeatedly sampled visits over a positive fixed fraction of one slow unit has at least this one-layer probability. A model charging \(m\) independent factors \(h^m\), even if the \(m\) visit instants are distinct fractions of that window, fails already for that fixed face. This lower does not assert exit and genuine return after the resonance is lost. It does demonstrate that a time-indexed expansion cannot charge visits multiplicatively merely because their times differ.

**Limits.** This eliminates one source of a putative spatially long resonant relay inside an explicitly defined time window but leaves intermediate nonresonant coupling, repeatedly active small blocks, wide windows, correlated ambient means and the physically normalized trace open. The countercontrols are independent of any gap claim: a massless Maxwell channel, a log-soft continuum, or a hidden neutral channel can transmit without a long chain of these specific detuning events. Gapped thermal comparators can also transmit through untested channels. No statement on the inverse moment, near-null physical threshold, or thermodynamic locality of a signed resummation follows. The next decisive test must control the **complement** of the resonance-defined trail event in the actual equations, by a signed/current estimate or a justified interacting block decomposition; repeating cluster counting or assigning independent temporal weights cannot close D1.

[Finite fixture](verify-wilson-hot-time-union-relays-2026-12-15.mjs): 8,387 heterogeneous, time-union and recurrence controls. The geometric and pathwise implications with the actual law, not their finite illustration, justify the probabilistic statements. No external referee or priority claim.

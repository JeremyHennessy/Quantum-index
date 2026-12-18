# Actual compact Wilson forced-twist contrast is exponentially small at strong coupling

December 18, 2026 UTC · Track A C/D1. This is an explicit setting in which the [real-source test](2026-12-18-wilson-connected-twist-finite-forcing.md) can be paid by an interaction-specific argument. Use the actual **native discrete-time isotropic** SU(2) Wilson path integral on the four-dimensional periodic lattice, all side lengths at least three, with sufficiently small Wilson coupling coefficient β. It establishes a wrapped-area bound uniform in the spatial volume for the plateau-subtracted, volume-normalized, native two-marker plaquette readout. The weak logarithmic trajectory, the ordered Hamiltonian clock and a pinned physical source normalization are not covered.

## 1. A twisted connected polymer must be macroscopic

Use the unnormalized product Haar partition \(Z_\sigma(\lambda)=\int\prod_p e^{\lambda_p \sigma_p u_p}\), where \(u_p=\frac12\Re\mathrm{tr}\,U_p\) and \(\sigma\) is the closed center-sign cochain of a **temporal** twist. For the twist in direction i use \(\sigma_{0i}=-1\) on the stack \((x_0,x_i)=(0,0)\), with both transverse spatial coordinates free; other signs are positive. Combine stacks for a nonzero twist set I. Only \(\lambda_p\) is changed by real probes, so the twisted marker is \(\sigma_p u_p\), not an insertion of an untwisted plaquette on a negative stack. Genuine spatial plaquette marks are literally unchanged by the stack sign. Including the constant piece of a Wilson defect just multiplies each partition by the same factor and leaves the logarithmic mixed derivatives unaffected.

Expand \(\prod_p[1+f^\sigma_p]\) with \(f^\sigma_p=e^{\lambda_p\sigma_p u_p}-1\). The connected components of a chosen plaquette set S under shared-link adjacency give an exact hard-core polymer gas. The activity \(w_\sigma(S)=\int\prod_{p\in S} f^\sigma_p\) is finite and holomorphic in the complex plaquette couplings on every finite torus. Expand each factor in powers of \(u_p\); Haar sign reversal on any single link kills all terms except those for which the plaquettes with odd power form a mod-2 cycle C of 2-cells. This reasoning retains the full interacting weight and makes no assumption that spin-network amplitudes have a sign. If a term changes sign under the twist, that cycle is odd on at least one of its stacks. More precisely for orientation \(0i\) sum the indicators of C over both transverse coordinates at each fixed pair \((x_0,x_i)\). The cycle-boundary equation on i-links, summed over transverse locations, shows that the resulting parity is constant in \(x_0\); the same on 0-links shows that it is constant in \(x_i\). Terms involving the other orientations cancel in these sums by periodicity. An odd stack therefore requires an odd number of \(0i\)-plaquettes for every one of the \(N L_i\) coordinate pairs, and hence at least \(N L_i\) distinct plaquettes. The flat wrapped 0i torus realizes equality for a single twist. Thus for \(A_I=N\min_{i\in I}L_i\),
\[
    w_\sigma(S)=w_0(S)\quad\text{whenever } |S|<A_I
\]
for all couplings, not just equal ones. The defect does not begin at the distance between a local probe and some arbitrarily positioned sign stack. It begins at a genuinely wrapping support.

## 2. Rooted absolute cluster sum gives a useful forced bound

In the uniform complex polydisc \(|\lambda_p|\le\lambda_*\), \(|w_\sigma(S)|\le q^{|S|}\), \(q=e^{\lambda_*}-1\). The maximum adjacency degree D is a fixed dimension constant; the number of connected s-sets containing a given plaquette is bounded by \((D+1)^{2s}\) by a deterministic depth-first spanning traversal. For some fixed \(\alpha>0\), choose \(\lambda_*\) small enough that
\[
 (D+1)\sum_{s\ge1}(D+1)^{2s}
        (q e^{1+\alpha})^s \le1 .
\]
Then the Kotecký–Preiss criterion with size function \(|S|\) applies even after weighting each activity bound by \(e^{\alpha|S|}\); an incompatible polymer touches some plaquette adjacent to or contained in S. In particular the absolute cluster sum of supports touching a specified plaquette (include the singleton at that root as the incompatibility witness) is bounded by a fixed constant in this stronger weight. This is [Kotecký–Preiss, theorem and bound (3)](https://www.math.ucla.edu/~biskup/290k.1.24w/PDFs/Kotecky-Preiss.pdf#page=2), not a new abstract cluster theorem.

In \(\log Z_\sigma-\log Z_0\), each unmatched cluster must contain a polymer of size at least \(A_I\), regardless of complex forces on plaquette coefficients. A derivative in the marked couplings \(\lambda_p,\lambda_q\) uses only clusters whose support contains both marks. Their connected support then has total size at least \(d(p,q)\), the plaquette-graph distance. Bound the difference of the two convergent cluster sums by their weighted absolute estimates, rooting at p, then use Cauchy's formula at β a fixed distance inside \(\lambda_*\) (use two independent force variables, also when p=q). Uniformly,
\[
  \left| \partial_p \partial_q
      (\log Z_\sigma-\log Z_0)\big|_{\lambda\equiv\beta} \right|
     \le C \exp[-\alpha\max(A_I,d(p,q))]
     \le C \exp[-\alpha A_I/2-\alpha d(p,q)/2].
\]
Likewise a prescribed finite inhomogeneous forcing on m plaquettes in the smaller polydisc changes the logarithm of the twist ratio by at most \(C m e^{-\alpha A_I}\): subtract the unforced evaluation, leaving only clusters meeting at least one changed mark, and sum the rooted bounds. This last statement supplies actual real-forcing stability within the indicated parameter window; no estimate on the size of \(Z_\sigma/Z_0\) is hypothesized. Classical strong-coupling convergence is prior; the wrapped support test identifies exactly what is used for the connected forced comparison.

## 3. Apply to the normalized same-period rest probe

Let \(M_t=V^{-1/2}\sum_{p\in\mathcal S(t)} b_p\,\sigma_p u_p\) denote a real native plaquette readout, where \(\mathcal S(t)\) is the translate of a fixed spatially homogeneous finite-thickness collection around time t, and \(b_p\) are bounded fixed translated coefficients. In the untwisted ensemble replace \(\sigma_p\) by one. This includes the spatial magnetic component and a literal site anisotropy plaquette mark with both orientations. No identification with an auxiliary kinetic midpoint or the interacting continuum stress is asserted. For any two placement times τ and s, the cluster bound and \(\max\ge(A_I+d)/2\) sum the two connected covariances before taking a physical limit:
\[
 |\,[\operatorname{Cov}_\sigma(M_\tau,M_0)-
         \operatorname{Cov}_0(M_\tau,M_0)]
      -[\operatorname{Cov}_\sigma(M_s,M_0)-
         \operatorname{Cov}_0(M_s,M_0)]\,|
 \le C_b e^{-\alpha A_I/2}.
\]
Indeed for each p the sum over the spatial anchors of q of \(\exp(-\alpha d/2)\) is bounded uniformly in all periods by comparison to graph balls of fixed polynomial growth. The number of p's is O(V) and exactly the \(V^{-1}\) pair normalization cancels it. Twisted one-point functions of the marked defect \(\sigma_p u_p\) are translation invariant: moving the stack under a translation changes \(\sigma\) by a center coboundary, whose link-sign change of variables maps the neutral signed plaquette, including its local sign, back to itself. Hence products of means are constant in placement time, and cancel in the same-time-reference difference. Multiplication by the original twist ratio \(Z_\sigma/Z_0\le1\) (the Wilson positive transfer with a commuting unitary insertion) now gives the identical bound for the plateau-subtracted original signed twist surface contribution. Neither the twisted nor untwisted connected self-correlation was replaced by an independent box. There is no claim that a tiny contrast means a tiny **absolute** neutral spectral weight, nor a limit at higher Wilson β. The continuum running path leaves the polydisc, and the compact Maxwell comparator has no contradiction: it attains zero contrast by a different mechanism while its absolute rest response remains gapless.

[Exact cubical fixture](verify-wilson-wrapping-cluster-forced-contrast-2026-12-18.mjs) verified cycle closure and the constant flux parity on every \((x_0,x_i)\) coordinate slice, including combined wraps and additions of elementary cube boundaries over three distinct rectangular periods: 14,184 assertions. This does not simulate Wilson values. The genuine restricted progress is a rigorous wrapped-area source stability bound on the original interacting lattice at strong coupling; reaching the weak physical scale needs a replacement for the small all-plaquette activity, not a tighter numerical convergence constant. The frozen manuscript is untouched.

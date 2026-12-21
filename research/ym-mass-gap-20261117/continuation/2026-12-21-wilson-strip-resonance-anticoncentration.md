# Actual Wilson occurrence bound for the coherent imbalanced strip resonance

December 21 UTC · Track A C/D1 · original finite spatial and temporal isotropic SU(2) torus with the unchanged periodic Wilson law. This estimates the **occurrence weight**, under that law, of the specified near-dark resonance. It does not compare the conditional spectrum with the physical spectrum.

## A. The same quotient and a movable edge in each selected slice

Use the [strip and native conditional scores](2026-12-21-wilson-bright-near-neutral-orbit.md). The fixed spatial strip \(S\) consists of the \(x\)-links in \(0\le y<k\), across all \(x,z\), with \(2\le k\le L-2\). Its spatial odd-plaquette cut \(C\) consists of exactly the two \(xy\) walls, \(m=2L^2\) faces. Let
\[
 F_t=\beta\sum_{p\in C}W_p(t),\qquad J_t=\beta\sum_{e\in S}W_{0e}(t).
\]
Their absolute values are invariant on the sign quotient (a flip at \(t\) negates \(F_t\), and the two neighboring flip signs multiply \(J_t\)); they are also invariant under ordinary gauge transformations. Thus the probability of their inequalities on the quotient equals the actual full Wilson probability of the same inequalities, not a reference fiber probability.

Take \(r\) distinct time slices with no two consecutive modulo \(N\). At each selected slice leave one prescribed spatial \(x\)-link \(e_t\) on the inside border \(y=0\) unconditioned, fixing every other link in the full, unfixed gauge configuration, including all temporal links. Each such edge is in **one and only one** odd spatial face. The \(xy\) face immediately outside the strip has exactly one strip edge; the neighboring \(xy\) face inside has two, and both \(xz\) plaquettes have two. The two separated strip walls do not touch a selected edge. No elementary spacetime plaquette contains two selected links, because their time slices are not consecutive. Thus for a fixed complement the original joint conditional density of the selected edges factorizes exactly. This is a property of local factors after fixing the complement, not a claim that the signed fields at separated times are independent in the Wilson law.

For each edge, identify SU(2) with unit quaternions \(u\in S^3\), using normalized Haar. Holding the complement fixed, every adjacent plaquette trace is \(\langle u,v\rangle\) for some unit quaternion \(v\) (inversion on a selected link only changes the resulting unit coefficient by an orthogonal map). The conditional density of \(u\) is \(e^{w\cdot u}/Z(w)\) and \(\|w\|\le6\beta\). Meanwhile \(F_t=\beta(\langle u,v_t\rangle+b_t)\) with \(\|v_t\|=1\) **exactly**, because one cut face touches the selected edge. All other terms in \(F_t\) are fixed. There is no unknown derivative of a sum of staples or degeneracy of a selected color direction.

## B. Joint probability at the exponential scale

For \(R=\|w\|\), a spherical cap of chord radius \((1+R)^{-1/2}\) about \(w/R\) has Haar probability at least \(c(1+R)^{-3/2}\). On the cap the Boltzmann exponent is at least \(R-1/2\). Thus the normalized density is everywhere at most \(C(1+R)^{3/2}\), including \(R=0\). The Haar projection \(\langle u,v_t\rangle\) has density \(2\sqrt{1-x^2}/\pi\) on \([-1,1]\), bounded uniformly even at the tangent endpoints. A slab centered anywhere with \(|F_t|\le\epsilon\) therefore has conditional probability at most
\[
 \min(1,C\sqrt{\beta}\,\epsilon)\qquad(\beta\ge1).
\]
The square root costs come from \(O(\beta^{3/2})\) relative density and a slab of width \(O(\epsilon/\beta)\). This bound is uniform in the fixed complement and all sign-gauge choices. Multiply within the genuine conditional product and average over the intact, possibly correlated complement.

In particular for any \(j\ge0\), \(\epsilon=Ae^{-2j}\) and \(r\) fixed separated slices, the event of all those imbalances and **any extra coherent-coupling requirement** has probability bounded by \(\min(1,C A\sqrt\beta\,e^{-2j})^r\). The coupling restriction can include \(|J_t|\ge j\) or a width-one common bin \(j\le |J_t|<j+1\); one simply drops it when taking the bound, and never conditions on its value when applying the edge estimate. This matters because \(J_t\) can use the same selected link. For an event with some \(r\) separated small-field slices rather than predetermined ones, the explicit union factor is at most \(\binom Nr\). Arbitrarily long time windows are not needed for the fixed-time test.

One can keep the wall-action cost in the **same** estimate. Use the [original unshifted native marked moment, Appendix A §1](manuscript-partial-color/MANUSCRIPT.md), with compatible box and \(N\) as in that result. Tilt the original law by \(e^{\delta\beta\sum_{t\ {\rm selected},p\in C}(1-W_p(t))}\), \(0<\delta\le\delta_0<1\). Every affected action coefficient is merely reduced to \((1-\delta)\beta\), so the same conditional density cap and factorization hold under the normalized tilt. On the joint event the exponent is at least \(\delta r(\beta m-\epsilon)\). The original-period ratio of partitions costs \(\exp[C\delta r m(1+\log(2+\beta)/N)]\). Consequently both factors are available without using independence of the tilted and original laws:
\[
 \Pr_W(\text{joint event})\le
 \min(1,C\sqrt\beta\,\epsilon)^r
 \min\{1,\exp[-\delta r(\beta m-\epsilon-Cm(1+\log(2+\beta)/N))]\}.
\]
This is a bulk positive estimate; it does not presume that either wall can be aligned or that their signed mean cancels. The extra factor is optional and the un-tilted estimate needs no chessboard compatibility.

## C. What this pays and what it does not

At fixed original \(a_t,B\) and fixed strip, the previous exactly time-constant bright family in a unit \(J\)-bin has inverse-fifth cost bounded by \(C(1+j)^2e^{4j}\) on \(s/q\) in a fixed compact interval. The **same nonnegative envelope**, supported on its actual small-imbalance event at \(r\) separated slices even without requiring a constant field, has expectation at most
\[
 C_r \beta^{r/2}(1+j)^2 e^{-2(r-2)j}.
\]
In particular three separated slices repay the \(e^{4j}\) factor with an extra \(e^{-2j}\). For any fixed \(c_*>0\), on \(j\ge c_*\beta\) the bound summed over integer bins is exponentially small at fixed \(r\ge3\), with constants at the stated original clock/period. If time spacing is varied, the prior cost also has explicit factor \(B a_t^4\) from \((B\omega)(J^2q^2)/\omega^5\); no reinterpretation of \(q\) as a lattice-independent frequency is made. Broad fast-changing or resonant pathways may not satisfy small imbalance at three separated times. The squared source of the complete physical theory is not dominated by this restricted envelope, and the family or adaptation entropy for all strips has not been paid.

This establishes a true Wilson occurrence bound for a known adverse sector, superseding the earlier one-time density-only obstruction **only for persistent prescribed strips**. It neither attacks unrestricted neutral propagation nor establishes the inverse moment, the continuum, or the physical gap. Maxwell and hidden low modes remain controls: they need not realize such a strip at all. Next stop refining this static family; either prove the original physical source spends its soft weight on sufficiently persistent events, or proceed to a different ambient mechanism.

[Internal replay](verify-wilson-strip-resonance-anticoncentration-2026-12-21.mjs): 3,392,230 exact periodic incidence and envelope-scale checks. Density, original-law factorization and comparison above are analytic; no stochastic simulation or external review is claimed.

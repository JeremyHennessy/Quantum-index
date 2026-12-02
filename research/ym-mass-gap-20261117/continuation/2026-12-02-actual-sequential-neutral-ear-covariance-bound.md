# Sequential conditional ears allow intersecting endpoint networks in the true stopped law

2026-12-02 UTC. This extends the [isolated neutral source corridor](2026-12-02-actual-neutral-chain-source-covariance-bound.md) to a larger conditional observation network without requiring the different revelations to be independent. It controls the increment due to adding a **specified** network, not decay of the full normalized trace.

Start from a true retained raw graph Y_0 and reveal disjoint new edge sets successively. Each step adds a path (an ear) in the graph contracted by the previously retained components. Require that its internal current components are distinct, exclude its endpoint components, and each has full residual SU(2) **at that step**, and that no other edges are simultaneously revealed there. The endpoints can be arbitrary previously constrained components, and later ears may revisit past endpoints or use an earlier interior as an endpoint. Do not assume earlier interiors remain gauge-full after later cycles form. A closed ear with the same retained component at both ends is allowed if the nontrivial interior is simple: fix its common endpoint root and use only its independent internal residual groups. The oriented total product is then a closed relative word in the specified root coordinates, and the Haar fiber action is the same as for an open path.

Conditional on all earlier fine variables and previously observed output Y_(i−1), the unobserved fresh penalties on the current ear are still independent in the actual positive native law. After averaging the interior residual gauges given Y_(i−1), the only new source-bearing statistic is its product P_i, with the exact Haar fibers from the previous result. Thus the uniform fixed-stop conditional likelihood estimate there applies **conditionally at each step**:
   
    ||k_i(P|Q,Y_(i−1))−1||∞ ≤ ε_i := C_m r_m^(length_i−2),

for length at least two, with r_m<1 uniform in compatible periods and all fine terminal depths, and with the known one-link density used for length one. For a short ear with ε_i≥1 the small-error inequality below is not applied. No independence of the successive actual P_i, root constraints or latent predictors is implied.

Let f_i=E[F|Y_i] and g_i=E[G|Y_i] for actual gauge-invariant earlier markers. For every eligible small-error ear the exact one-step Bayes bound gives

    |f_i−f_(i−1)| ≤ [ε_i/(1−ε_i)] E[|F−f_(i−1)||Y_(i−1)].

If the full support and backwards halo of the observed network fit in a bare half separated from both sources, replace F,G everywhere here by their actual projected sources F^B=E[F|B], G^B on the complete earlier bare separator. Each has physically normalized separated L² norm by the pinned cut argument; no coincident raw source norm is assumed. With the **actual** arbitrary dependent filtrations, martingale orthogonality cancels every distinct-step cross term. Hence, for a list consisting only of eligible small-error ears,

    |E[f_l g_l]−E[f_0 g_0]|
       ≤ ||F^B||₂ ||G^B||₂ Σ_(i=1)^l [ε_i/(1−ε_i)]².

The same proof can retain E Var(F^B|Y_(i−1)) in each term instead of the full norm. Integrated conditional mixed covariance changes by precisely the negative of this increment. This is an upper bound for the actual effect of the whole specified disclosure, including both normalized portions of total covariance. If all ears have length at least L and there are only polynomially many in L, the bound is exponential in L at the fixed stop. This includes some intersecting observation networks, not just disjoint corridors.

A dense Wilson graph can have short cycles or restricted interior components and need not admit any such long-ear order. Placing short ears into Y_0 may change stabilizers and invalidate a previously valid order; no such simplification is assumed. The bound does not control covariance already present in Y_0, the unrestricted stopped fields, or the selected forced exact-cover ratio. There is no scalar inverse moment or gap. Maxwell, neutral short cycles, hidden/light spectra, source-relative perimeter and coherent curvature controls remain relevant. Independently checked and [768 finite posterior tests](verify-sequential-neutral-ear-martingale.mjs), not formal or external review.

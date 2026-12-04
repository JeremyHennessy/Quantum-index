# Temporal alignment removes the unary bond cost, not locality of the exchange graph

December 4, 2026 UTC. Track A C/D1. Extend the [single-plane temporal alignment](2026-12-02-actual-raw-swap-affinity-collapse-and-seam-chart.md) to arbitrary temporal slabs. The exact calculation shows which connections move into spatial factors and slab seams after this change. It tests the absolute connectivity route in a specified partial gauge, not every quotient.

## Exact chart with the original wrap factors

Use the original finite periodic SU(2) Wilson measure. On each spatial site take the open temporal chain of N−1 links as a forest. Starting with frame identity at t=0, transport successively by the temporal links, fixing all open-chain links to one and leaving a wrap group coordinate W_x at each site. Conditional on the original forest data the remaining transformed Haar links and W coordinates are product Haar by left/right invariance. Gauge-invariant action and probes are the original ones in the new coordinates. In particular the original wrap plaquette on spatial link e=(x,y) has a word, up to inversion/conjugation, W_x A_e(0) W_y⁻¹ A_e(N−1)⁻¹. It is **not** discarded. The residual spatial gauge transformations g_x are time-constant: A_e(t)↦g_x A_e(t)g_y⁻¹, W_x↦g_x W_x g_x⁻¹.

Partition the open time interval into consecutive slabs with starts τ_j. For each spatial edge e define independent reference coordinates within each slab by its anchor Y_(j,e)=A_e(τ_j) and D_e(t)=A_e(t+1)A_e(t)⁻¹ for internal steps. The inverse is
```
A_e(t) = D_e(t−1) ··· D_e(τ_j) Y_(j,e).
```
This triangular change preserves product Haar on the underlying coordinates. Each intraslab temporal plaquette is unary, with cost 1−Re D_e(t). Its paired factor is invariant under swapping that one coordinate, so it never supplies a nontrivial bond in the [exact two-copy expansion](2026-12-04-wilson-raw-hyperbond-crossing-obstruction.md). The sum of actions has not become unary: spatial plaquettes use the full four prefix words, and a nonwrap seam combines the preceding prefix with the next anchor. Temporal gauge itself is standard, e.g. [Gattringer and Lang, §3.3, eq. (3.53)](https://link.springer.com/book/10.1007/978-3-642-01850-3).

## True-law long hyperbond in a slab and across its seam

In the two-copy product of this chart law, apply the same exact factor expansion with minimum over all exchanges on each original plaquette factor's **new coordinate support**. For a spatial plaquette of time t≥τ_j+1, swap only one V anchor on one of its constituent columns into the U factor, retaining all U increments. In the U hybrid trace that anchor is the only V coordinate: multiplication by a residual Haar gauge at one of its endpoints of V gives Haar for the hybrid loop. It does not change either original plaquette cost. This remains valid although the residual gauge also rotates other V increments and anchors, since none of those is used by this chosen hybrid. One must not use it to claim independent Haar tests at repeated times at the same spatial site.

With paired original cost d=h(U_p)+h(V_p), the vacancy probability in this expansion is therefore at most C E[(d+β⁻¹)^(3/2)] ≤ C_B β^(-3/2) on the original [marked-action compatible pages](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times). This repeats the single-hybrid cap integral with the new coordinate; the actual original spatial plaquette moments are unchanged by the chart. The occupied factor joins the chosen anchor with the latest increments, as well as earlier ones. These are genuine dependencies: setting all other coordinates to identity lets each indicated coordinate appear in the trace alone. A slab containing a fixed interval of physical time thus harbors a true-law occupied hyperedge of that range with probability tending to one. This says nothing about connectivity of two specific physical source supports or their signed covariance.

If one instead resets anchors more frequently, each nonwrap temporal seam at t=τ_(j+1)−1 has factor with word
```
Y_(j+1,e) [D_e(t−1) ··· D_e(τ_j) Y_(j,e)]⁻¹ .
```
Swapping only the later V anchor again gives a Haar hybrid by the same residual gauge and the same O(β^(-3/2)) upper bound on the seam vacancy. In particular the operation moves coupling to the seam rather than annihilating it. The marginal estimate does not by itself control paths of many temporally repeated seams; the residual transformations are shared across time.

## What survives after further fixing the initial spatial tree

The preceding probability estimate uses the unremoved independent residual site rotations and need not survive another gauge fixing. An algebraic long dependency does survive if the initial spatial tree links of a single long slab are set to identity. Choose a spatial plaquette at its late time, put its anchor and other columns at one, and put increments exp(iδ), exp(−iδ) in one column at arbitrarily separated internal steps. The original late plaquette is one. With the second copy identically one, swapping just the early increment makes the two hybrid costs both 1−cos δ. In these valid coordinates the occupied-factor conditional probability is at least 1−exp(−2β(1−cos δ)), nonzero at δ=c/√β. Equivalently the factor 1−cos(Σ δ_s) has a nonzero mixed derivative between distant increment times. This demonstrates intrinsic temporal memory of this **coordinate chart** beyond the residual gauge trick, not an ambient bound on such configurations or a universal gauge obstruction.

## Decision

Unary temporal factors do not suffice for a local positive cluster majorant on the original periodic action. Short anchors trade long coordinate dependencies for seam factors, and further gauge fixing does not erase the deterministic memory of long anchor words. This is not a lower bound on physical propagation, a proof about all decompositions, or the D1 inverse moment. A next test needs to exploit signed cancellation or another source-weighted representation, rather than continue merely moving raw positive hyperedges around.

Independent internal review checked wrap, gauge covariance, both true-law vacancy estimates, and genuine-support scope. [Exact fixture](verify-wilson-temporal-gauge-swap-locality.mjs) checks 13,500 recovery/equivariance cases, 1,500 wrap words, 1,500 hybrid Haar maps and 49 long dependencies. Finite group checks corroborate the algebra; the Wilson probability bounds are analytic.

# Exact quartic neutral Wilson seam response on the flat holonomy valley

Track A C/D1. At the original finite isotropic SU(2) time step, the genuine gauge-averaged transfer, **projected onto even center winding**, separates small, collectively different commuting holonomies at fourth order in their angles. This is a relative, integrated seam calculation with both diagonal kernels retained. It is not the classical minimum seam energy and does not identify a physical low-energy scalar spectral weight.

## 1. Exact original-step feature representation

On the spatial L³ torus (L≥4), set the flat links in direction i to exp(I α_i/L), with one fixed unit imaginary quaternion I. A directed graph walk l has winding w_l∈Z³, so its fundamental normalized holonomy trace is cos(w_l·α). The operator with one temporal link q_x at each site has the exact nearest-neighbor O(4) crossing action with link rotations q→U_e q V_e^-1, as in the [original compact seam comparison](2026-12-03-actual-relative-wilson-seam-kernel-holonomy-mismatch.md). The graph-wire expansion is a power series of this actual action, not the classical minimum or a Gaussian surrogate. Endpoint plaquette halves are constants on these flat configurations. With expectation in the positive untwisted wire law, the full kernel divided by its flat zero-angle diagonal is E(f_α f_γ), where f_α(ω)=∏_l cos(w_l·α). This follows from the real four-dimensional trace 4 Re(U_l) Re(V_l) of each transported contraction. Twisted wire terms can have either sign before taking the expectation.

A center-plane flip shifts one endpoint α_i by π as regards the holonomy of every loop; cos(w_l·(α+πe_i))=(-1)^(w_li)cos(w_l·α). It need not be the same literal constant-link configuration, only the same loop traces, which suffice here. Averaging the original kernel over the eight shifts at one endpoint implements the true orthogonal projector onto even spatial center winding because the transfer commutes with the shifts. In the wire expansion it selects the set E={Σ_l w_l=0 mod 2}; reversing an arbitrary loop does not change its parity or feature. The other endpoint projection is the same, by idempotence. Thus the relative even-winding seam affinity is exactly

    A_e(α,γ)=E_e(f_α f_γ)/sqrt[E_e f_α² E_e f_γ²],

where E_e is the untwisted wire expectation conditioned on E, not a new Wilson law or a projection onto independent positive links. The positive vacuum (constant after its Doob transform) belongs to the even symmetry sector; no absence of other sectors is claimed.

## 2. Fourth order and a strictly positive direction certificate

Write W=Σ_l w_l w_l^T, M=αα^T−γγ^T, and q_α=α^T W α. Then in L²(E_e),

    f_α=1−q_α/2+O(|α|^4),
    f_α/||f_α||₂=1−(q_α−E_e q_α)/2+O(|α|^4).

At fixed L,β all total occupation moments are finite: the untwisted integrated graph series is dominated term by term, even after any fixed polynomial moment weighting, by the corresponding exponential series with parameter β times the number of edges. The derivative of the product of cosines along real angles is bounded by the corresponding power of Σ_l|w_l|, which is at most total occupation times a fixed constant. This justifies the L² remainders without a small-occupation truncation. The squared distance of two unit vectors gives the exact leading loss

    1−A_e(α,γ) = (1/8) Var_e[tr(W M)] + O((|α|+|γ|)^6).

In particular along α=t a, γ=t b the leading term is t^4 Var_e(tr[W(aa^T−bb^T)])/8. It is strictly positive unless b=±a. The joint reversal is an actual Weyl conjugacy. Separate coordinate reversals cannot generally be ignored: a=(1,1,0), b=(1,−1,0) have the same three marginal winding traces at each t, but mixed windings detect them after the exact even center projection.

For a quantitative fixed-regulator lower bound, take six simple graph cycles with windings e_i or e_i+e_j (i<j), of lengths L or 2L respectively. The latter can be drawn by alternating i,j steps and do not revisit a vertex before closure. In each take exactly two copies of every edge and one choice of pairings giving two once-around strands, with every other edge empty. This record lies in E and has W=2ww^T. The empty record also lies in E, with W=0. Under the standard labelled graph expansion the weight of each double-cycle record is 16(β²/48)^ell: edge factors (β²/2)^ell, degree-four site factors 1/(4·6), and two loop dimensions 4. Taking just these seven disjoint records and writing Z_e for the unnormalized parity-even untwisted wire sum yields

    Var_e[tr(W M)]
      ≥ (4/Z_e²) Σ_w 16(β²/48)^ell(w) (w^T M w)^2
      ≥ [min_w 16(β²/48)^ell(w) / Z_e²] ||M||_F².

Indeed the empty-versus-chosen pairs contribute their probability product times (2w^T M w)² in the independent-copy variance. For the final inequality observe 2M_ij=(e_i+e_j)^T M(e_i+e_j)−M_ii−M_jj and apply three-term Cauchy, giving ||M||_F²≤4Σ_w(w^T M w)². The true Z_e≤exp(3β L³). This explicit lower bound certifies nondegeneracy at every finite L and β>0 but is not usable as a volume-uniform physical lower bound. No fake winding-loop independence is used.

## 3. What the result changes

The naked deterministic seam action can change quadratically with flat holonomy mismatch. The true relative even-winding transfer affinity has **no quadratic loss at the trivial holonomy**, but a nondegenerate quartic loss from the actual winding-tensor fluctuations. This is a precise obstruction to treating the bare action cost as a quadratic transfer mass, and shows that center-even transmission is not controlled by marginal fundamental holonomy angles. It also gives one concrete connected adjoint-sensitive response to bound (or discount against the physical source), beyond the center-only portal.

This is a fixed-regulator, fixed-endpoint kernel response. The quartic lower bound can be very small; neither its upper scaling on the running path nor overlap with the complete physically normalized signed stress source is established. The endpoints are exactly flat and measure-zero; no typicality or rare relative-error control is inferred. Neither the common coherent mode nor ambient covariance is bounded. Maxwell and hidden-state controls still apply to any claim about physical spectral mass; this calculation does not pay the weighted inverse moment.

[Exact fixture](verify-wilson-even-winding-flat-affinity-2026-12-20.mjs) checks (67509 assertions) the finite wire coefficient algebra, parity survival, complementary Weyl signs, the six-word operator inequality, and simple mixed-cycle geometry. It is not numerical Wilson spectral sampling or an external referee report.

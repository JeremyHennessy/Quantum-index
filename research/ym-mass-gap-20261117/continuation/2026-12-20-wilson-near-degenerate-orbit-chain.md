# Near-degenerate center lifts: a slow conditioned mode, but the homogeneous Wilson mark is dark

Track A C/D1. Original isotropic SU(2) Wilson path on a finite spatial torus, original time step h. This addresses the zero signed-gain case excluded from the [coherent slab result](2026-12-20-wilson-coherent-center-slab-escape.md) and [multiple-defect count](2026-12-20-wilson-multiple-defect-low-band-count.md). It is an exact conditional statement, not an eigenvalue estimate for the full physical transfer.

## 1. Conditional chain on the actual Wilson path

Fix a spatial link cochain S, with C=δS, and retain all temporal links and the orbit of the full spatial history under independently multiplying S by −1 at each time slice. All cochains here are fixed before observing the history. For nonempty S, the action of this finite sign group on SU(2) link histories is free and preserves product Haar. Choose measurable representatives, and denote the chosen sign at time t by z_t. Integrating over each finite orbit gives exactly the Gibbs law

    weight(z) proportional to exp(Σ_t H_t z_t + Σ_t J_t z_t z_(t+1)),
    H_t = β Σ_(p in C) Re tr(U_p(t))/2,
    J_t = β Σ_(ell in S) Re tr(U_temporal p(ell,t))/2,

where the traces on the right are at the representative. Unchanged plaquettes divide out. Each temporal plaquette containing ell uses one copy on each neighboring slice and is unchanged for a common switch; all other temporal plaquettes are fixed. This statement is for a periodic time trace, or a conditioned bridge with its endpoint signs fixed (vacuum factors cancel at fixed full endpoints). It does not condition solely on adjoint links: the chosen sigma field is the full quotient by this one deterministic time-slice cochain group.

On a time segment with fixed terminal condition the one-step conditional law of z_(t+1) given z_t has mean tanh(B+J_t z_t), with B including its field and the backward message. Total variation between rows is exactly

    |tanh(B+J_t) − tanh(B−J_t)|/2 ≤ tanh|J_t|,

since the numerator in the rational form is |sinh(2J_t)| and the denominator cosh(2B)+cosh(2J_t). A common deterministic boundary message cannot make it larger. Multiplication of two-state transition contractions bounds the effect of the initial sign on the terminal sign by the product of these factors (in total variation). The bound is sharp for zero field on a free segment with constant J. Thus absence of static gain supplies no strong uniform path contraction when many temporal plaquettes move together, even before integrating over the retained data.

## 2. A genuine retained-fiber example and the source check

Use the x-link strip S of width k (2≤k≤L−2) in y, with |S|=kL² and the two xy boundary walls C. At the representative put all temporal links and all non-x spatial links at I, and choose an identical spatial field at every time slice. Let x-links depend only on y in one diagonal SU(2) subgroup. Outside the strip let them be I. The x-links adjoining one wall can be chosen with half trace r and those adjoining the other wall with half trace −r, for any 0<r<1; k≥2 makes the choices independent. Interior x-links may be interpolated within the subgroup. Both wall traces then have the stated values (orientation does not change the real trace), all changing temporal faces are I, H_t=0 and J_t=J=βkL².

On n≥3 periodic slices put q=tanh J and d the separation. Summing over bonds a_t=z_t z_(t+1) subject to ∏ a_t=1 (two spin preimages), or diagonalizing the exact 2×2 matrix, gives

    E z_t = 0,
    E z_t z_(t+d) = (q^d+q^(n−d))/(1+q^n),
    Cov(a_t,a_u) = (1−q²)² q^(n−2)/(1+q^n)²   for distinct t,u,
    Cov(z_t,a_u) = 0.

The fixed-J infinite-time conditional eigenvalue q thus corresponds to a **conditional** rate −log q/h, asymptotic to 2e^(−2J)/h as J→∞. An individual changing spatial plaquette is bright on this conditional line: its centered covariance is r² times the sign covariance. But the **unweighted homogeneous spatial sum** is exactly dark on this orbit: the two signed wall contributions cancel at each slice and unchanged faces are constants. A homogeneous magnetic derivative with one common coefficient on these xy plaquettes therefore has zero overlap here, at any normalization. The changing temporal sum on the strip is |S| a_t. It is sign-even, so it has no overlap with this sign line either, and at fixed J its connected distinct-time conditional covariance vanishes in the infinite-time limit. The temporal correlation formula includes the genuine finite-period parity term; it must not be declared identically zero at finite period. These observations test the native unweighted Wilson-action markers on this fiber; they are not an identification of the complete renormalized physical trace.

All native plaquette weights vary continuously. On each fixed finite history window, open neighborhoods have positive Haar and Wilson weight, and their orbit conditional statistics converge to those computed here as the representatives approach the example (equivalently use invariant unions of neighborhoods). This does **not** lower-bound the weight of those neighborhoods uniformly in β, L or time, and does not commute with the infinite-time limit. In particular other spatial switches may charge the example substantially. No full gauge-invariant vacuum state, physical transition or ambient correlation lower bound is asserted.

## 3. Decision

The near-degeneracy mechanism has two distinct failures as a direct proof route. A uniform fast pointwise mixing estimate on this orbit is false even in the actual compact Wilson law; conversely a slow conditioned sign eigenvalue—even bright for a genuine local plaquette—does not certify an obstruction for the complete homogeneous Wilson source. Both the small spatial source coefficient in nonzero field and the ambient covariance of orbit means require estimates with the actual Wilson weight. No inference about physical gaplessness follows. The result neither beats the Maxwell inverse-fifth benchmark nor excludes hidden neutral states. Stop optimizing strictly positive center gains or conditional center rates alone; seek signed original-source dynamics of the retained adjoint sector, or a source-weighted bound that genuinely integrates the quotient.

[Exact replay](verify-wilson-near-degenerate-orbit-chain-2026-12-20.mjs): 8,592 checks by exhaustive integer-weight cycle enumeration, including spin, bond and canceling signed-source formulas. Analytical Haar reduction and lattice embedding are separately checked above; no Wilson simulation, external review or originality claim.

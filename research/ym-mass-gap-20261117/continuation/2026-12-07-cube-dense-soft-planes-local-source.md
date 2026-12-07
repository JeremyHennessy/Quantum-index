# A positive density of softened Wilson time planes can change a local signal at leading order

December 7 UTC · Track A C/D1. The [single-plane calculation](2026-12-07-cube-local-source-soft-plane-comparison.md) gave a vanishing effect on an unchanged local source. This result shows that taking that estimate one plane at a time does not control a dense sequence of changes: even with no per-plane sign ambiguity for a spatial curl, the accumulated effect can remain of leading order. It concerns the ordered filled-cube benchmark of the actual compact Wilson law, not the physical stress spectrum.

## Simultaneous upper estimate for the full local signed mark

Keep the free-end h-cube and the same two local signed scores separated by Θ(h) steps. Vary any collection of temporal plaquette couplings, all on steps between the marks and at least f h from either support and from the ends, with fixed f>0. Write the coupling ratios as κ_(e,j)∈[κ_*,1], fixed κ_*>0. For each varied step j let δ_j=max_e(1−κ_(e,j)), set δ_j=0 for an unchanged step, and write S=Σ_j δ_j. In particular S=O(h). Do not change the insertion or its normalization.

In the fixed-geometry compact weak limit use the joint resolvent of the previous note with B now stacking **all** varied temporal curl rows from all steps and D their individual deficits, repeated over color. The projection compression B C B^T≤I remains valid without disjointness beyond distinct plaquette rows, so the middle inverse, dressed by D^(1/2) on each external leg, can be bounded after weighting the two source-to-seam vectors separately. Each weighted squared vector norm is at most

    C Σ_j δ_j h³ h⁻⁸ = C S h⁻⁵.

The two-leg bound follows from the same differentiated free-end Green function and vanishing of the cross-step longitudinal covariance as before. The changed mark cross entry is bounded by C κ_*⁻¹ S h⁻⁵, with no independence or conditional factorization of the varied planes. Wick gives an absolute O_(κ_*)(S h⁻⁹) connected comparison, since S=O(h) and the original cross entries are O(h⁻⁴). Relative to the fixed h⁻⁸ source scale this is O_(κ_*)(S/h). A sublinear number of fixed-ratio changes therefore vanishes relatively, but a positive density is not paid by this upper bound.

## Matching lower estimate for a pure central curl

Now soften the whole spatial temporal-plaquette plane at each chosen step by a common ratio p_j=κ_j, so S=Σ_j(1−p_j). The transverse modes stay independent because every spatial link at a given step has the same ratio; integrating the temporal rooted gradients leaves the kinetic term p_j(x_(j+1)−x_j)^2/2 in each mode. Keep a single local central 12 curl at two distinct slices i<k, at the same spatial location on odd-width boxes, and square each curl. Assume also the total time length L is Θ(h). A scalar mode precision has spring coefficients p_j on the bonds, on-site mass d on interior sites and d/2 at both ends, with d the original curl eigenvalue.

Construct the left positive homogeneous solution u by u_0=1, F_0=d/2 and

    u_(j+1)=u_j+F_j/p_j,    F_(j+1)=F_j+d u_(j+1).

For the right solution v, use the reversed recurrence from v_L=1. This solves the left and right free endpoint equations separately. With W=p_j(u_(j+1)v_j−u_j v_(j+1)) independent of j, the Green function is u_min(a,b) v_max(a,b)/W. The formula follows by its zero homogeneous differences away from the marked site and its unit flux jump there; W>0. For any step j between the marks the exact derivative is

    ∂_(p_j) G(i,k)
      = −[G(i,j+1)−G(i,j)] [G(k,j+1)−G(k,j)] > 0.

The first bracket is negative (v decreasing), the second positive (u increasing); every mode transfers with the same sign. The derivative does not appeal to a sign of a noncommuting magnetic matrix. It is a property of this full-plane Gaussian reduction.

For the selected k_spatial=(1,1,0) transverse mode d is Θ(h⁻²). Along the entire interpolated set of conductances the pair (u_j,hF_j) grows by matrices with nonnegative entries and maximum row sum at most 1+C/h. Thus u_j is bounded above and below by constants, and F_j is Θ(h⁻¹) at the varied steps far from the ends. The same statements hold on the right. These estimates give W=Θ(h⁻¹) and the product of the two opposite slopes is bounded above and below in magnitude by constants. Integrating the derivatives in this low mode shows a decrease at least c S for its Green coefficient; all other modes decrease or stay put. The square of this mode's central curl evaluation is Θ(h⁻⁵) by the existing explicit Fourier profile. Thus the local linear cross covariance decreases by Ω(S h⁻⁵), with a matching upper bound by the simultaneous comparison. The strong cross covariance is Θ(h⁻⁴), and the softened one is nonnegative (sum of squared local evaluations times positive Green functions). By the difference-of-squares identity and Wick, the pure squared-curl connected covariance decreases by Θ(S h⁻⁹). This does not assert the same lower bound for the signed multi-component source.

Choose any S proportional to h, for example a central slab of Θ(h) time planes at a fixed ratio κ<1 between two unchanged separated marks. Then the pure positive local probe loses a fixed fraction of its original distant covariance in the ordered compact Wilson benchmark, despite each single plane's O(h⁻¹) relative response. This is also a gapless/Maxwell-compatible obstruction to arguing from individual plane changes alone. It does not prove that the complete interacting stress trace behaves the same way. The earlier joint compact chart bound transfers a leading-order difference when its error is o(h⁻⁸), in its very weak polynomial-coupling regime, not at physical logarithmic refinement.

**Verification:** 21,720 exact rational checks of the inhomogeneous precision equation, Wronskian conservation and the derivative signs; independent resolvent upper calculation. The large-h bounds follow from the analytical recurrence and explicit polarization. Pivot to a cancellation or a genuinely summable non-Gaussian normalized response for the actual signed physical source, rather than treating many changed planes as a vanishing perturbation.

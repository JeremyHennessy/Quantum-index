# The actual two-cut regression loss pays transition differences at order mesh, leaving a signed interacting remainder

2026-12-02 UTC. This tests whether the [square-root cut regression](2026-12-02-actual-cut-regression-square-root-gradient.md) retains the physically normalized signed trace. It pays one entire contribution at fixed physical displacements on the same torus. It does not pay the complete loss.

## Exact ratio and nonnegative loss in the actual periodic geometry

Take the real positive self-adjoint [one-slice Wilson kernel](2026-12-02-spatial-trace-transfer-commutator.md) K, divided by its largest eigenvalue, with probability Haar on the complete transverse slice. Write 2 ell for the periodic length in mesh units and Z=Tr K^(2 ell). Use the same normalized complete signed native insertion half-kernel N on the length ell source half, so h(x,y)=N(x,y)/K^ell(x,y) for the two original antipodal cuts B=(x,y). Its squared cut norm is exactly mathcal B(r)=||N||_HS²/Z. Both physical source buffers are positive; choose mesh small enough to move the near cut and its antipode one slice **inward** into the source half without intersecting either signed packet. Let u,v be these two new complete slice configurations S. They are the true Markov separator between the original cut and the rest of the strict left. The four-slice density relative to joint Haar is

    K(x,u) K(y,v) K^(ell-2)(u,v) K^ell(x,y) / Z.

P maps strict-left sources to cut conditional means; its adjoint computes the mean of a cut function given the strict-left field. For h above, the full strict-left conditional mean depends only on S, with

    P*h(u,v) = (K N K)(u,v) / K^(ell+2)(u,v).

Indeed the K^ell in the four-slice density cancels h's denominator, then integrate x,y; the S marginal has density K^(ell-2)K^(ell+2)/Z. Consequently the exact loss controlling square-root smoothing is

    D = <h,(I-PP*)h>
      = ||N||_HS²/Z - (1/Z) int |K N K|² K^(ell-2)/K^(ell+2).

It is nonnegative and ||h-(PP*)^(1/2)h||² <= D. No fictitious single spatial cut has been used on the torus.

The true smoothed inner projection is not a second balanced norm. For comparison, the inner insertion N^- has N=K N^- K. Define h^-=N^-/K^(ell-2), with the actual S marginal. Then P h^-=h and exactly

    ||h^-||² - ||h||² = D + ||h^- - P*h||².

This yields a sufficient alternative bound but uses the [unequal-slab norm](2026-12-02-balanced-planar-collar-norm-and-unequal-slab-control.md). It must not be estimated by dropping the kernel ratio or equating two periods.

## The entire transition-difference cost is small on the same actual regulator

Let x_i=exp(-a E_i) denote positive normalized transfer eigenvalues. Set w_ij=|N_ij|²/Z for ordered indices, t=min(E_i,E_j), d=|E_i-E_j|. Null modes do not contribute through the positive source buffers. Resolving the Hilbert–Schmidt difference against eigenvalues gives the exact split

    D = D_diff + J,
    D_diff = sum w_ij (1-exp(-2a d)),
    J = sum w_ij exp(-2a d) (1-exp(-4a t))
          + Z^-1 int (1-K^(ell-2)/K^(ell+2)) |K N K|².

This uses 1-exp[-2a(E_i+E_j)]=(1-exp(-2ad))+exp(-2ad)(1-exp(-4at)); no positivity is asserted for J. For fixed even physical r>r0>2s, with the prior anchor buffers and period at least 4r, the exact [unordered difference weights and anchor](2026-12-02-spatial-transfer-anchor-and-low-difference-test.md) apply to D_diff with the wrap included. In fact those weights compared at r0 have positive kernels k_r(d)/k_r0(d) <= (r/r0)^2 exp[-(r-r0)d]; the wrap at r is at most its direct term. Because (1-exp(-2ad)) exp[-(r-r0)d] <= 2a/[e(r-r0)],

    0 <= D_diff <= 4/e * (r/r0)^2 * a/(r-r0) * mathcal B(r0).

The original anchor is on the same period, transfer, source calibration and mesh. Its known fixed separated bound makes D_diff vanish in the ordered mesh tail at each fixed r. This covers every d, including near-degenerate transitions. It does not assign small absolute t to those pairs or assume a thermal vacuum approximation.

## Why the remaining two terms must stay together

Adjoin an independent neutral transfer spectator S0, with largest eigenvalue scaled to one; embed the source by empty spectator propagation for the whole half, i.e. N_total=N tensor S0^ell. The product Haar and transfer are exact in this comparator. The balanced ||h|| and the regression ||P*h|| are unchanged: K_total N_total K_total= (K N K) tensor S0^(ell+2), so in the integral for ||P*h||² the spectator yields exactly int S0^(ell-2) S0^(ell+2)=Tr S0^(2 ell), canceling the partition. In the difference costs the normalized w_ij sums are unchanged after summing spectator diagonal levels: the d label is unchanged and weights include its Boltzmann factor. Thus D_diff, D and the complete signed J are **exactly spectator invariant**, though the common-energy contribution and the signed relative kernel correction separately can change. This is a direct check against a spurious volume or absolute thermal-energy obstruction in the *complete* expression. It does not establish their cancellation for the interacting Wilson modes.

An open stationary positive Markov transfer M with a single cut illustrates what the missing input buys. In that comparator P* reduces to the first strictly interior slice and PP*=M². A source at j steps gives h=M^j f (or integrate the supported source slab to an insertion on its first slice). With earlier anchor h0=M^j0 f and k=j-j0>=0, the spectral inequality (1-x²)x^(2k)<=1/(k+1), x in [0,1], gives D<=||h0||²/(k+1). At a fixed positive physical buffer this is O(a) without assuming a mass gap. This on its own gives no such estimate for the selected periodically regulated interacting continuum limit.

## Consequence

This removes the transition-difference contribution as a barrier to fixed-distance smoothing retention. It also distinguishes a well-defined **signed actual remaining loss** from an artificial penalty on spectator entropy. To retain the complete signal it is still necessary to control the ordered mesh limit of J, or by another mechanism control D. Neither the existing Ward moment, a finite set of separated probes, unsigned endpoint bounds, nor the massless stationary comparison controls this interacting remainder. Coherent flux, physical perimeter and rare-event relative effects are not assumed small; the statement still admits Maxwell, logarithmically improved soft spectra, hidden weights, and surviving neutral modes. Even a solution of the fixed-r smoothing loss would not by itself give long-distance decay or the missing inverse moment. Independent internal check, plus [864 finite transfer checks](2026-12-02-verify-balanced-cut-regression-loss.mjs); no formal or novelty claim.

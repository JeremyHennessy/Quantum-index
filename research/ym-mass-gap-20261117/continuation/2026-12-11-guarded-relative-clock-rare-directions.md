# An original blank guard pays the exceptional relative-clock endpoint

December 11, 2026 UTC · Track A C/D1 · base 4a552372f80e788d32e600ae8d7ce5876bc32895.

**Result.** For the actual normalized site Wilson stress packet, a true unused right guard gives every term of the original-period relative-clock derivative a positive thermal time allocation. This removes the unweighted worst endpoint present in the earlier estimate. The resulting bound does not require a fourth moment of the two-endpoint conditional stress: the already available compact separated two- and four-source norms suffice. This prices actual rare slice variations and, after the exact polar map, rare proper-color directions across the whole original thermal spectrum. It does not price an ordinary or coherent magnetic change, establish a finite change of clock, or prove the missing trace moment.

## 1. Fix the literal source and the original period

Keep the actual compact positive Wilson site transfer T on its physical support, its original integer period N, and Z=Tr T^N. Choose a physical clock h in lattice steps (a h=1 in the annular application). Use exactly the chosen native normalized source and its literal site readout from [the marked-core correspondence](2026-12-11-native-temporal-gauge-marked-core.md). Factor its genuine d-step packet as

    P_src = T^l B T^r,       d=l+c+r,       z=T^(N/2−d) P_src / sqrt(Z),

where B is the genuine signed c-step core with its full stencil and internal nontrivial color terms retained. The right guard r>0 and left guard l≥0 are **existing blank steps of the assigned packet**, not newly acquired time or an edited stencil. Assume N≥4 max(d,h+r). Take c, l, r from the actual geometry, with fixed physical widths in an ordered limit in which such a guard is claimed. On the established centered time-supported packet this can be achieved at sufficiently fine mesh by enclosing the whole finite translated stencil, with positive internal and external clearance. If there is no unmarked right interval, this new bound does not apply as stated.

For B_+=B and B_−=B* let C_±=B_± B_±*. Define the original-period separated budgets

    S_2 = max_± [Tr(C_± T^(N−2c)) / Z]^(1/2),
    S_4 = max_± [Tr(C_±² T^(N−4c)) / Z]^(1/4),
    S = max(S_2,S_4).

These are nonnegative trace quantities from the **literal two or four separated packets**, not absolute raw field moments or a pointwise domination by unsigned stress. For 2≤q≤4 and a,b≥0 with a+b=N/q−c, we have

    ||T^a B T^b||_(S_q) / Z^(1/q) ≤ S.                                  (1)

For q=2 the two unilateral bounds are the defining squared budgets. For q=4, for a one-sided blank power g=N/4−c, expand the square of the HS matrix of T^g C T^g in a T-eigenbasis; AM–GM bounds (λ_i λ_j)^(2g) by (λ_i^(4g)+λ_j^(4g))/2. The result is Tr(C² T^(N−4c)), with the auxiliary heat exponent an actual nonnegative integer. Interpolating left/right placements at each even q by imaginary powers gives the same bound at any split. Interpolate 1/q between 1/2 and 1/4 by holding the fractional allocation a/(a+b) fixed and varying the **total blank power** analytically as N/p−c; use normalizing factor Z^(−1/p). Boundary imaginary powers are unitary on the positive support. If a+b=0 the case is already covered by an even endpoint or by the equality case N/4=c. Finite spectral compressions followed by ideal limits justify this usual three-lines step. The earlier [separated four-source estimate](2026-12-03-actual-complete-cut-source-weighted-rare-midpoint.md#2-a-long-signed-window-with-a-compact-four-source-budget) explains precisely when the actual physically normalized stress budgets are bounded along the ordered compatible sequence: fixed disjoint geometric source copies and the admitted separated-token convergence, not a general equal-time L^4 or a moving support fit. The independent spectator cancels from these ratios exactly.

## 2. All relative-clock rows now spend genuine blank time

For a bounded self-adjoint V on the site space use the algebraic tangent T_θ=e^(θV/2)T e^(θV/2) at θ=0. For multiplication V this is the true magnetic interpolation; for a projection after polar transport it is only a tangent between positive operators. In either case the [relative-clock derivative identity](2026-12-11-native-wilson-magnetic-clock-derivative.md) at θ=0 only needs bounded self-adjoint V. Its strong proof uses the positive transfer and product derivative, not a position kernel for θ≠0. With w=h(log λ_i−log λ_j), F_t entrywise f_t(w)=e^(tw)/(1+e^w), and prime denoting endpoint half weights, the derivative applied to the fixed original vector is

    Q′[V] z = 2 Σ_(j=0)^h′ F_(j/h) [V, F_(1−j/h) z].

Put t=1−j/h and g_t=h(1−t)=j. The left factor keeps the old allocation with exactly the same packet:

    sqrt(Z) V F_t z = (V T^(N/4)) F_t(T^(N/4−d) P_src).

The argument of F_t here has left/right powers totaling N/4−c around B, all nonnegative. The right factor has the new **exact** identity, including at j=0:

    sqrt(Z) (F_t z) V = F_1(T^(N/2−c−r−g_t) B) (T^(r+g_t) V).          (2)

This follows entrywise by f_t(w)e^(g_t w/h)=f_1(w); the old route gave g_t=0 at j=0 when the right heat already in the packet was not taken out. Here r is the same original unused right guard, not a borrowed piece of the marked core. Use p_t=N/(r+g_t) and q_t=N/(N/2−r−g_t). Then p_t≥4, 2≤q_t≤4 and 1/p_t+1/q_t=1/2. All powers in (2) are nonnegative by the geometry. The finite spectral sums never put an inverse heat on the actual hot states.

Let m_t=sup f_t≤1 and k_q=2^(1−2/q). Use the [previous triangular-filter ideal bounds](2026-12-11-native-wilson-original-period-magnetic-moments.md#2-filter-lemma-and-actual-physical-time-allocations) (classical [triangular projection](https://www.impan.pl/en/publishing-house/journals-and-series/studia-mathematica/all/34/1/97410/the-main-triangle-projection-in-matrix-spaces-and-its-applications)), Schatten Hölder and (1) to obtain

    ||[V,F_t z]||_2
      ≤ S [ 2 m_t ||V T^(N/4)||_(S4)/Z^(1/4)
                          + k_(q_t) ||T^(r+g_t) V||_(S_(p_t))/Z^(1/p_t) ]. (3)

Subtracting a scalar from the same V on both sides is permitted. Both terms pay the **same original period** and conditional exterior dependence. The old endpoint L^4 route remains true under its hypotheses but is not needed for (3). The formula estimates the derivative of the clock on a fixed original z, not the derivative of the source, partition, or geometry in an interpolated ensemble.

## 3. Rare terms now have a factor at the outermost row

For a genuine bounded gauge-invariant slice variation W supported on E with π=μ_N(E), 0<π<1 and ||W||∞≤D, the [actual same-period one-site ideal bound](manuscript-partial-color/ENDPOINT-LP-SIGNED-PERIOD-PRIORITY-2026-12-11.md) gives the two normalized terms of (3) respectively at most Dπ^(1/4) and Dπ^((r+j)/N) before their filter factors. With L=log(1/π) and the prime sum,

    ||Q′[W] z||_2 ≤ D S [4h π^(1/4)
                         +2√2 π^(r/N) (1/2+min(h,N/L))].                (4)

Indeed the right sum factors out π^(r/N); the remaining primed geometric sum is bounded by h and by 1/2+∫₀∞ e^(−Lx/N)dx. Thus even its j=0 term vanishes with rarity at fixed r/N>0; at fixed h/N>0 and positive r/h this supplies a true power of polynomial rarity. If the original period tends to infinity with the physical guard fixed, r/N can go to zero. Nor does D S or the number of rows have a free small absolute bound. Keep these costs in any comparison.

For a different genuine class, let D_mid be the separated rare proper-subset projector from the [rank-sensitive midpoint bound](manuscript-partial-color/RANK-SENSITIVE-WILSON-MIDPOINT-2026-12-11.md). Transport it to site as V=U* D_mid U with the exact Wilson polar isometry R=U T^(1/2). On these finite compact pages the site and midpoint gauge-invariant positive-support closures are unitarily identified (isolated null spaces can be omitted as prescribed; no bounded inverse is used). Thus for every actual g≥1/2 in the required range, ||T^g V||_(S_(N/g))/Z^(g/N) is paid by the same midpoint cost Δ=∏ C_B sqrt(d(J_i)) β^(−3/4), capped at one; scalar normalizations of T cancel. The rank proof's half-step estimate and final positive heat factor apply at real allocations. Its reflected adjoint gives the identical left cost. If r≥1/2, all terms in (3) then pay Δ, and

    ||Q′[U* D_mid U] z||_2 ≤ 2(2+√2) h S Δ.                            (5)

This uses the actual invariant projector at the genuine kinetic split; the **source** remains the original site body, and is not assumed to be a matching midpoint path observable. It is a bound on the linear response in this specific rare direction at the original transfer. Although h grows like 1/a, the specified rank-dependent mark budget can pay this polynomial factor on qualifying pages with bounded S. The projector is not an ordinary full spatial magnetic multiplier, and no estimate along a finite deformation by it is inferred.

## 4. What this removes, and what remains

Without the right blank, the displayed proof's j=0 right factor is literally the operator norm of V. A projector with arbitrarily small positive-time Gibbs weight still has operator norm one, so generic rarity cannot justify replacing that endpoint by a thermal moment. The new proof uses a physical part of the native blank block, not a fictitious period extension. It is compatible with the hidden-hot-state control and does not require the common hot tail to be small. The earlier massless Maxwell example admits bounded separated budgets while retaining order-one low frequency weight; (4) and (5) only price the specified rare directions, not the residual source. Log-soft spectral, coherent curvature, signed magnetic cancellation, rare relative amplification, large-volume spectator, perimeter and unseen-state controls remain in force.

**Decision.** The old isolated clock endpoint and the need to extract a raw conditional fourth moment for this price are removed under the specified true guard and separated-copy premises. The next decisive condition is control of the typical retained magnetic/collective variation, and the signed normalization/matching of the true source under a finite comparison. Neither follows from the derivative estimate or from small marked rare costs. Inverse-5/2 summability, null exclusion, the common dense gap and the continuum existence result remain open. Manuscript and approval state unchanged.

**Verification.** [Checks](verify-guarded-relative-clock-rare-directions.mjs): 5,400 exact rational guarded entries, 2,359 exact derivative entries for an arbitrary self-adjoint direction in finite positive spectra (independent quotient derivative), 720 positive two-copy trace-algebra checks, and 504 finite rare-sum comparisons. The compact Wilson claims rely on the stated analytic source correspondence and already verified actual midpoint bounds, not the finite fixture. No separate referee.

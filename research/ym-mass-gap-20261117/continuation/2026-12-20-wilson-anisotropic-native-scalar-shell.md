# Native finite-period scalar response inside the anisotropic Wilson interval

Track A A2/D1 · December 20 UTC. This pays an earlier missing **observable**, rather than tuning the elementary connection threshold. In the explicit anisotropic interval of [native block-bridge cooling](2026-12-20-wilson-block-bridge-finite-magnetic-cooling.md), bounded electric **path** marks can be kept together with the magnetic slot marks. The complete combined native midpoint scalar then has an exponentially small soft forward band at periods large enough to resolve that band. This retains arbitrary common thermal energies. The interval still excludes physical isotropic couplings: [the positive reset method is supercritical there](2026-12-20-wilson-isotropic-reset-flag-percolation.md).

## 1. Bounded one-step density scores and fine paths

Use β,s,h,m and the exact normalized physical transfer T of the block-bridge result. Take m≥2 without loss, since increasing the block length in that result only decreases the allowed interval. Let D=(u∂_β+v∂_s)T for real fixed u,v; for the common scalar scaling at this anisotropic point use u=−β, v=−s. Any overall physical multiplier is carried explicitly if used. Dividing the differentiated path density for one slot by the original slot density gives one **combined real score**, not separately squared electric/magnetic scores:
    Y_t = u Σ_e [cos θ_(e,t) − ∂_β log Z_link(β)]
            + (v/2) Σ_p [χ₁(U_(p,t))+χ₁(U_(p,t+1))].
The first term is the electric temporal plaquette at the indicated original step. In temporal gauge inside a block it is a function of the consecutive values on one fine link bridge; at its end include the gauge-rotated endpoint. The normalization subtraction in the link kernel has absolute value at most one; every local contribution is bounded by C(|u|+|v|). Magnetic characters may depend on four fine link bridges at a single original layer. Keeping the gauge projector at coarse seams instead of every original step does not change gauge-invariant plaquette marks, by exact integration of the interior temporal gauge transformations. No evaluation of an unbounded inverse of T is needed at this stage.

Extend the two-copy switching proof to two bounded such local marks. Add two deterministic support hyperedges: each uses the coarse boundary links and gauge variables for every fine bridge on which its mark depends. A mark at a block boundary uses the relevant endpoint variable, or may conservatively include the footprint of that link in its designated block. In the unsummed fine density, all used bridges in a swapped component are exchanged too, along with their original endpoints and marks. For unused bridges integrate their conditional normalized probabilities to one, as in the unmarked proof. Actual marked paths do not require extra smallness: forced footprints of bounded size are included at the two roots only. Components disjoint from the second marked footprint cancel as before, since the first bounded mark changes copy and the second does not. If the roots already meet, use the trivial bounded covariance estimate. Otherwise count distinct random hyperedges in the connecting chain; forced footprints increase the root factor by an absolute constant and remove at most a constant number of edges from the spatial/time distance. All conditional flag probabilities and clock normalizations are unchanged.

For steps 0 and d with integers d,N−d≥m, partition the two arcs so each marked native step is the first inside its own coarse block (the boundary positions themselves are 0 and d). There are at least min(d,N−d)/(2m−1) blocks between their start layers. Each traversed hyperedge advances at most one block, and it moves a bounded spatial distance. Applying the max of the two distance costs and splitting its exponent in halves gives the bound for each anchored local score covariance
    C (|u|+|v|)² exp[−c dist_sp(x,y)] exp[−c min(d,N−d)/(2m−1)].
Constants absorb the fixed extra endpoint footprint. Summing all spatial positions and the finitely many source orientations per site, with exactly one spatial volume normalization V⁻¹, gives
    |V⁻¹ Cov_N(Y_0,Y_d)| ≤ C (|u|+|v|)² exp[−c min(d,N−d)/(2m−1)].
No product assumption on the Wilson thermal state, no bound on its global partition function, and no assumption about individual spectral channel signs is used. The relative weights in the original signed scalar are unchanged.

## 2. Pay the actual finite-period forward shell

Let Z=Tr T^N, μ_N=E_N Y_t, and D_c=D−μ_N T. Inserting the two distinct native marked factors into the original trace is exact:
    V⁻¹ Cov_N(Y_0,Y_d)=Z⁻¹ V⁻¹ Tr(T^(N-d-1) D_c T^(d-1) D_c).
In the eigenbasis every term on the right is nonnegative, including high common energies and equal-energy terms. Centering changes only diagonal entries. For λ_a>λ_b set r=λ_b/λ_a=e^(−hω), w_a=λ_a^N/Z. Use the exact midpoint convention of [the same-period five-duration trace](2026-12-19-wilson-fixed-period-block-band.md):
    M_ab=(1+r) D_ab / (2 r λ_a √V).
The oriented pair contributes
    [4 r/(1+r)²] w_a |M_ab|² (r^d + r^(N-d)).
For 0<ω≤2/(dh) the first summand has prefactor 4r^(d+1)/(1+r)²≥e^(−4). Dropping nothing but nonnegative terms after this comparison yields, for N≥2d≥2m,
    ν^forward_(M,N)((0,2/(dh)])
        ≤ C (|u|+|v|)² exp[−c d/(2m−1)].
In particular for N≥7d this pays the genuine forward shell of the five-duration detector at exact period N, not a replacement by a cold exterior or a symmetric occupation assumption. A physical normalization Q_h simply squares in this estimate. At a fixed finite N this cannot be sent to d→∞. For any dyadic sequence with periods individually large enough, the corresponding resolved-shell upper bounds are summable after multiplying by the inverse fifth, at fixed couplings in this interval. Taking N→∞ at each fixed d on a finite torus yields the same soft bound for the native vacuum source; it is consistent with, and does not substitute for, the dense lattice threshold. Any additional stress-placement correction on a different physical construction requires its own exact comparison and source factors.

## 3. Scope and check

An extensive gapped system can have distinct high common energies and arbitrarily close positive differences at finite temperature; the argument has kept these in the same normalization. It does not assert a finite-temperature spectral floor. It also supplies no uniformity as s approaches β/2, or in the continuum path/physical stress normalization. In particular the parent certificate's near-Haar hypotheses fail on the isotropic path, where fine flags are densely connected. A source-relative and signed treatment in that dense interacting regime remains the decisive target; there is no new continuum mass-gap, Ward-budget, or novelty claim.

[Exact slot fixture](verify-wilson-anisotropic-native-scalar-shell-2026-12-20.mjs) checks 47,880 native forward/return, midpoint-scaling and centering identities with full thermal traces and real symmetric signed sources. Paired with the separately verified bridge-switch construction, it checks the algebra without simulating Wilson dynamics.

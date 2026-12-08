# An exterior Wilson frame can keep the first-wave critical scaling at logarithmic coupling

December 8 UTC · Track A C/D1. The [raw phase stiffness](2026-12-08-wilson-raw-phase-fiber-gauge-stiffness.md) rules out the unfixed laboratory axes. Construct an exterior-defined covariant deformation using a single connecting plane, and show that the cost of pinning the deformation on that plane is only O(1/log N) in the **physically scaled quadratic action** after changing the wave shape. This bridges geometry and the critical low-wave calibration, not typical exterior dynamics.

## Keep a connected unedited scaffold and fix the reference axes

Keep all links in directions 3 and 4 unedited. They connect each (x₁,x₂) column independently. Also keep all direction-1,2 links on the single transverse plane (x₃,x₄)=(0,0), which connects the columns. Choose a spanning tree of this exterior graph with root on that plane. Use the two exterior period holonomies along axes 1,2 at the root to produce an adjoint frame by normalizing their imaginary parts and orthogonalizing the second against the first; select the signs to agree with a known coherent reference V with π<κ<2π. This is defined off their central or collinear locus, which has exterior Haar measure zero: the two root loops use disjoint edge sets, so under product Haar have independent Haar holonomies; finite Wilson weights are absolutely continuous. This does not give a quantitative lower bound for their lengths or angle.

Transport the root frame along the unedited tree. Compensate at every site by the corresponding **deterministic** tree transport in V, so that the field of frames agrees with the constant laboratory frame when the exterior equals V. Explicitly, if P_x transports x to the root, the frame map is Ad(P_x^(-1)) R_root Ad(P_x^ref). Under an arbitrary site gauge the transformed frame map is Ad(g_x) times the original map: root rotations cancel and the reference is unchanged. Thus left shifts with these axes are genuinely equivariant and exterior-measurable. Using any fixed exterior, the phase-axis Haar disintegration is the same as before; conditional on that exterior it still uses uniform subgroup phases at each free link. Two independent anchor evaluations can be placed away from the plane and the log cutoff, say at transverse coordinates (N/2,0) and (N/4,0), for N divisible by four. No gauge-invariance of an arbitrary naked link phase readout is asserted.

## The pin is a point in transverse dimension two

Write y=(x₃,x₄) in the two-dimensional mesh torus, f_1(y)=cos(2πx₃/N), f_2(y)=sin(2πx₃/N). Every covariant move must vanish at y=0 to preserve the connecting plane. Take R=floor(N/8), r the centered lattice Euclidean radius, and
```
h_N(y)=max(0, log(R/max(1,r))/log R),
g_1=f_1−h_N,    g_2=f_2.
```
Both profiles vanish at y=0, but the point pin does not impose a hard cutoff near it. The uniform sup norm of h_N is one; annular counting and elementary log differences give E(h_N)=Σ_(y,ν=3,4)|∇_ν h_N|²≤C/log R. Indeed a shell of integer radius r contains O(r) points and its differences cost O((r log R)^(-2)) each. Also N^(-2)Σ_y |h_N(y)|≤C/log R by the annular sum of r log(R/r) and the O(1) central sites.

On the reference exterior, translate the coherent horizontal angles in the two edited directions by opposite a times g_z=u g_1+v g_2. All plaquette deficits are still the exact compact formulas of the first-wave calculation, now with transverse differences in both directions and with zero motion on the exterior plane. The quadratic action form is exactly
```
Q_N(g)= E(g)−4N² sin²(κ/N) ⟨g²⟩ ,
E(g)=Σ_(y,ν=3,4)|∇_ν g|²,   ⟨g²⟩=N^(-2)Σ_y g².
```
For f_z=u f_1+v f_2 it equals −d_N |z|²/2. Using the exact eigenfunction integration by parts on the cross term gives Q_N(g_z)=Q_N(f_z)+O(|z|²/log N): the h_N energy is O(1/log N), while the cross term is bounded by a fixed coefficient times ⟨|h_N|⟩, not the weaker square root of its energy. The pure quartic 12 term changes by O(|z|⁴/log N) because g_z is bounded and differs from f_z by its L¹-small bump. The compact Taylor corrections to it are O(a²|z|⁴) on bounded disks; the remaining gradient quartic error is also O(a²|z|⁴), using E(g_z)=O(|z|²) and a bounded sup norm for individual gradients. Thus the full reference-fiber finite-amplitude action is
```
ΔS = −d_N |z|²/2 + 3|z|⁴/4
      + O(|z|²/log N + |z|⁴/log N + a²|z|⁴).
```

## What survives, and what does not

At β=O(log N), √β d_N→τ>0 and y=β^(1/4)z, the two-amplitude quartic limit of the reference conditional law survives pinning and the exterior-defined covariant frame. The new quadratic exponent cost is O((√β/log N)|y|²)=o(1)|y|², and the quartic coefficient change is o(1). Dominated convergence follows as in the previous coherent calculation. A frame can therefore avoid unfixed laboratory-axis averaging **without** paying an order-one critical energy from its connecting plane. The near-central holonomies used to fix the frame are nonzero on these finite reference pages but become ill-conditioned near the central locus. No bound here says their frames, or the long tree transports in a rough exterior, are close to the reference. This is also not a valid use of the smooth native-source calibration at the puncture, where the derivatives of the profile are not uniformly smooth in physical coordinates. The ambient signed source covariance, rates of frame defects, and the physical inverse moment remain open. Similar point-capacity savings exist for massless quadratic models; the saving itself is not evidence for a gap. Classical finite-volume gauge context: [van Baal](https://arxiv.org/abs/hep-ph/0008206).

Next: test whether the actual exterior tree transports retain two-axis alignment on the elementary plaquettes that contribute to the signed source, or whether a shorter-path covariant alignment and an explicit source-weighted frame-tail estimate are necessary.

Verification: direct annular energy bound and exact discrete eigenfunction cross term; an independent fixture evaluates 349,184 lattice sites over five meshes and 20 quadratic-form examples. This is not a typical-field simulation.

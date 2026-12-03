# A sparse-density bound without a fixed search window

November 30, 2026. Let U be the isotropic SU(2) Wilson field as in [the adaptive-window note](ADAPTIVE-CENTER-TWIST-WINDOW-20261130.md), and allow a measurable center twist z(U) anywhere on the torus. The coupled outputs use a uniform, independent nested origin and the actual repeated cutoff average. The twist must be picked without inspecting that origin. This does not assert that z represents, or removes, the Wilson large fields.

Set V=L^4, v_j=V/16^j, ε_s=E s(z)/V and ε_m=E m(dz)/V. Let N_j count mixed output charts at step j+1, so the expected mixed fraction among its 4v_(j+1) links is p̄_j=E N_j/(4v_(j+1)). The exact random-origin count conditional on U implies
```
p̄_j ≤ min(1, C min(4^j ε_m, 2^j ε_s)) = p_j^*.
```
The constants absorb the bounded one-step incidence. Define δ_j=E D_j/v_j, with the distance sum D_j of the preceding notes. There are global constants K,H,C, independent of z, β, j and L, such that
```
δ_(j+1) ≤ 16 K δ_j + C H^j / sqrt(β)
          times p_j^* sqrt(log(e C 16^j / p_j^*)),
```
with the last factor zero at p_j^*=0. One also has the simpler recurrence δ_(j+1)≤16K δ_j+C p_j^*, since every actual one-step sign-covariance residual is bounded by the group diameter, regardless of the Wilson background.

**Derivation of the refined term.** For each output q, including its random translated fine coordinates, use the preceding note's deterministic bound M_j(q)≤C H^j R_q. Here R_q is the maximum original plaquette distance in a deterministic chart ancestry of size ≤C 16^j for each fixed origin. Hence its unconditional tail, also averaged over origins, is ≤min(1,C 16^j exp(−c β r²)), from the [fine plaquette bound](2026-11-30-partition-ratio-and-mask-saturation.md). The mixed event A_q may depend arbitrarily on the sample and the origin. If it has probability p, then
```
E[R_q 1_(A_q)] ≤ integral_0^∞ min(p,C 16^j exp(−c β r²)) dr
               ≤ C p sqrt(log(e C 16^j/p)/β).
```
Split the integral at sqrt(log(C 16^j/p)/(cβ)); no conditional independence is asserted. Average over all output positions and directions and use concavity of x sqrt(log(B/x)) on (0,1] for B≥e (its derivative is positive and second derivative negative). This replaces the individual p's by their mean p̄_j, then by p_j^*. Insert it in the deterministic recurrence from the prescribed-twist note and divide by v_(j+1) to obtain the display. The straight-sign contribution to the average coarse plaquette distance is itself ≤C min(1,4^k ε_m,2^k ε_s) by the same exact parity counting. The complete distance has the additional term δ_k, up to universal factors.

**Whole-torus example with real, naturally selected marks.** Fix an angular or chord-distance threshold r_0>0 independent of β. For each fine plaquette with δ(U_p,I)>r_0, pick one of its four links by a fixed measurable rule; flip the center sign on each distinct picked link once. Then s is at most the number of flagged plaquettes and m≤6s. The genuine Wilson fine-plaquette tail yields ε_s+ε_m≤C exp(−c β r_0²). Apply the simple recurrence: δ_k and the straight-sign term both vanish for k up to c'(r_0) β with c' sufficiently small and 2^k≤L/4. Equivalently, this compares the original field to one with a center flip placed at each selected rare microscopic defect site, in the sense of mean coarse plaquette distance per plaquette. It proves neither that these flips repair the original configurations nor that they preserve the Wilson law, and it does not control moderate defects at fixed multiples of β^−1/2. Those caveats are essential for any use in the continuum problem.

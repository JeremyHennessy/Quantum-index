# A rigorous gauge-tree certificate for open Wilson boundaries, and its explicit cost

**December 1.** Actual compact isotropic SU(2) Wilson physical transfer at a fixed connected spatial torus. This bounds approach to the simple finite-regulator ground state, not a lower bound on the actual convergence time, the physical gap, or a useful error estimate for the pilot.

## Integrate the gauge tree exactly before taking the extreme ratio

Write T=M K M as in the [open-time Wilson test](2026-12-01-wilson-open-time-pilot.md). On the physical quotient the kinetic kernel K(X,Y) is the vertex-Haar average of exp(βΣ Re[X_e(Y_e^g)⁻¹]), apart from a positive common normalization. Choose a spatial spanning tree. With V vertices and E spatial links, m=E−V+1 edges are outside the tree. Bound their product between exp(−βm) and exp(βm) pointwise. Integrate the remaining tree weight from leaves to root: each leaf gauge occurs in only one remaining factor, and translations and inversion preserve Haar, so its integral is the scalar z_β=∫exp(β Re g)dg irrespective of X,Y or the parent gauge. After V−1 such integrations the root integral is one. Therefore, up to the common normalization,

    z_β^(V−1)e^(−βm) ≤ K(X,Y) ≤ z_β^(V−1)e^(βm).

In the cubic spatial torus E=3V and m=2V+1. The gauge step improves the raw full-link estimate but does not control typical noncentral dynamics. Leaving the non-tree factors in the integral rather than bounding them is a different and as yet uncontrolled problem.

## Projective contraction to an actual boundary angle

The separable magnetic multipliers cancel in every four-point kernel cross ratio. The projective diameter bound is Δ≤4βm. Define Hilbert distance d_H as the oscillation of log(f/g) for two strictly positive functions, invariant under scaling. [Birkhoff's projective contraction theorem](https://www.ams.org/tran/1957-085-01/S0002-9947-1957-0087058-6/S0002-9947-1957-0087058-6.pdf#page=4) gives coefficient at most q=tanh(βm). The positive ground-state equation for Ω gives osc log(Ω/M)≤2βm by the same two-sided kernel bound. For the actual boundary v=M·1, and unit-normalized u_b proportional to T^b v, this implies d_H(u_b,Ω)≤2βm q^b. The positive compact physical transfer is the one in the standard [Wilson construction](https://bib-pubdb1.desy.de/record/396349).

For completeness, use probability Ω² times Haar (with Ω normalized). The ratio F=u_b/Ω lies between positive a and b̃, and E F²=1. Take expectations of (F−a)(b̃−F)≥0 and optimize the resulting bound over E F. This gives E F²/(E F)²≤(a+b̃)²/(4ab̃), or

    ε_b = ||(1−|Ω⟩⟨Ω|)u_b|| ≤ tanh(d_H(u_b,Ω)/2)
         ≤ tanh[βm (tanh βm)^b].

The first inequality is attained by a suitable two-point ratio. It can be inserted into the unequal-buffer error only when the resulting two ε bounds are small enough to give a useful denominator.

## Why this does not qualify the pilot

For L=4, V=64, β=2.5, m=129 and βm=322.5. The global contraction estimate differs from one by about 2e⁻⁶⁴⁵. Even the extremely weak target ε_b≤1/2 is certified only from roughly 4×10²⁸⁰ time steps by this particular bound (log₁₀ threshold 280.62, computed without rounding tanh to one). The open experiment's interior buffers are only single digits. This huge number is a diagnosis of the *certificate*, never a claim that the actual boundary relaxes so slowly. At logarithmic β and fixed physical width the worst-case volume dependence similarly overwhelms the physical step count.

[Fixtures](2026-12-01-gauge-tree-boundary-fixtures.mjs) checked five spatial tree sizes, nine exact-form scalar equality cases and the bound's stable threshold evaluation. Separate internal review confirmed the integration, projective normalization and overlap. **Decision:** do not spend longer simulations to satisfy this bound and do not substitute it for a useful anchor. A materially better route requires source-weighted information or a controlled positive approximate boundary state/certified excited-row estimate, not a worst-case kernel ratio. The mass gap remains open.

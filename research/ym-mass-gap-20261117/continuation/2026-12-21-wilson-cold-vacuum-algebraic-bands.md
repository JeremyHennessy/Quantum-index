# Vacuum and arbitrarily cold Wilson bounds on fixed algebraic low-frequency bands

December 21, 2026 UTC · Track A C/D1 · base d4e2228871e597839aceee9d51705fd562bc138e. Compact SU(2) Wilson **Hamiltonian** in electric units, unchanged Gauss subspace and signed rest source, fixed spatial regulator and uniform bounded-degree spatial graph growth of dimension d (e.g. cubic d=3). This is a cold-regime extension of the [joint algebraic-window estimate](2026-12-21-wilson-algebraic-band-cooling.md), not an estimate for the finite isotropic Wilson time step or the calibrated continuum source.

**Theorem.** Fix p≥1 and constants a,b,c>0, a<b if p=1. There exist constants C and g_*>0 such that for 0<g≤g_* and every B≥c/g, or for any stationary ground-state density of the same finite-volume Hamiltonian,

    ∫_[a g^p,b g] ω^(-5) μ_fwd(dω) ≤ C g (1+|log g|)^(2d+1).

The same bound holds for μ_diss, and is uniform in volume. The right side is not optimized. The range includes B=∞ without an order-of-volume obstruction on this window. Combined with the preceding results, the dissipative inverse-fifth contribution of the proportional window (p=1) tends to zero on **every** joint path B→∞,g→0, without a condition on Bg. For p>1, the previous sufficient log-cooling conditions remain valid across the former Bg barrier. Frequencies below a g^p, a fixed g→nonzero infrared limit, and the continuum/dense-family mass gap remain unpaid.

## 1. Mean electric occupation in the true cold ensemble

Use the finite-order averaged Hamiltonian H'=K+D+R, D=O_loc(g), R=O_loc(g^(L+1)). As in the [activated variance argument](2026-12-21-wilson-joint-thermal-window-cooling.md), each D_X can be made to commute with its local K_X by averaging each summand at fixed support. Its restriction to the local K-vacuum is scalar; subtract that scalar. The resulting D_X annihilates the local vacuum on both sides, with a uniform norm factor of at most two. If Q_X=1−P_X^0, then

    ±D_X ≤ ||D_X|| Q_X,
    Q_X ≤ ∑_(e∈X)(1−P_e^0) ≤ k_min^(-1) ∑_(e∈X)K_e.

Summing incidence gives ±D ≤ C_L g K as quadratic forms, with the dropped constant harmless. The bounded remainder satisfies ||R||≤C_L N g^(L+1). After centering D, the K-vacuum Ω is an admissible Gauss trial vector with H' expectation at most C_L N g^(L+1). So for the real true Gibbs state ρ in finite volume, the Gibbs variational principle and the entropy inequality at electric inverse temperature B/4 give

    Tr ρ H' − S(ρ)/B ≤ E_trial,
    S(ρ) ≤ (B/4) Tr ρ K + log Tr_phys exp[−(B/4)K].

Combine these with the lower form bound and use the unconstrained product heat trace **only as an upper bound on the last scalar**, not to replace the state. For small g and large B this yields

    Tr ρ K /N ≤ C_L [g^(L+1) + B^(-1) exp(−k_min B/4)] =: C_L k(g,B).

For ground-state densities omit the entropy term, giving k(g,∞)=g^(L+1). This argument works also when N exp(−k_min B/4) is large. It supplies a mean occupation density, not a global vacuum overlap. The simple Gibbs variational/relative entropy principle is standard; the needed input is the local electric-vacuum centering of the actual bounded D, not a general assertion of interacting thermal convergence.

## 2. A vacuum-vanishing retained commutator in the exact state

For the signed-source retained polynomial J=O_loc(g²) use its finite-range decomposition J_x (finitely many terms per anchor absorbed in the definition), with each term electric diagonal and scalar-subtracted. The construction remains that of the original signed operator, because changing a scalar changes no nonzero-frequency matrix entry. For times |t|≤C/η in the odd compact-time filter, choose a ball radius

    U=C_0 (1+g/η+|log g|),

rounded up and clipped to the graph. C_0 is chosen for a prescribed fixed error power A below. In the interaction picture of the on-edge K, compare the full evolution of J_x with evolution restricted to a ball and with the **D-only** evolution restricted to that same ball. The exact local spin-support chains from the [uncut bound](2026-12-15-wilson-uncut-submagnetic-rest-bound.md) apply to bounded interactions of size O(g) in this picture; the K rotations are on the original support and do not enlarge norms. For pair distances outside a fixed multiple of U use the direct exponential commutator estimate and sum the spatial tail, yielding O(g^4 g^A) per site. For nearby pairs replace the full evolution by the ball-restricted full evolution (local approximation error Cg² exp[−c(U−v g |t|)]); this is an exponential overlap-chain estimate, and the bounded-degree growth contributes only polynomial factors, absorbed by enlarging C_0. In that ball the local nonlinear R terms have total operator norm ≤C g^(L+1) U^d. Duhamel against the ball-restricted D evolution therefore costs at most C g² g^(L+1) |t| U^d in the norm of the first term. The conjugation by K does not alter J_x, and all restricted D-only terms commute with the restricted K. There is no change of Gibbs state in any of these dynamical comparisons.

The commutator of the resulting D-only J_x(t) with J_y is supported on the union Y of the relevant ball and the second support, and kills its exact local vacuum on both sides: each operand preserves or kills that vacuum, and the restricted evolution preserves it. Consequently the modulus of the expectation in the **true** state ρ is bounded by

    C g^4 Tr(ρ Q_Y) ≤ C g^4 ∑_(e∈Y) Tr[ρ(1−P_e^0)].

This still counts coherent/exterior electric occupancies. Sum over anchors and nearby partners. For each edge, at most C U^d first anchors have balls containing it; each has at most C U^d nearby second anchors. The contribution from its membership in the second support is also bounded by C U^(2d). Summing and dividing by N uses the mean occupation bound above, with no assumption of translation invariance, independent links, or small global trace discrepancy. All locality comparisons can be made on the full tensor product before restricting expectations to Gauss space.

The filter [constructed in the original finite-ball bound](2026-12-15-wilson-finite-ball-magnetic-shell.md) has support in scaled real time, uniformly bounded Fourier L^1 norm and majorizes a positive constant on [η,2η] while nonnegative at every positive frequency. Applying it in the exact H' Gibbs (or ground) state gives

    μ_diss,J([η,2η])
      ≤ C g^4 { U^(2d)[ k(g,B) + g^(L+1)/η ] + g^A }.

The absolute commutator estimate is used only with this positive odd filter; it is not a bound on connected real-time decay at arbitrary t. No infinite heat expansion in Bg was used.

## 3. Recover both signed legs; pay the forward convention at large B

Choose any fixed integer M with 2M≥d+6, and an integer L≥ceil((2d+7)p)+10. The finite-order construction and sequential off-electric equations in the [earlier algebraic theorem](2026-12-21-wilson-algebraic-band-cooling.md) extend from three to M solves: at each step the formal right side is off-diagonal, the bounded periodic inverse supplies the needed single K form commutator, and any discarded term is O_loc(g^(L+1)). This gives in the exact physical pair array the same retained J and Q, an off-electric term ω^M X with X=O_loc(g), and finitely many bounded O_loc(g^(L+1)) errors multiplied by ω^k for 0≤k<M. Only one commutator of Q is used, [H',Q]=[D,R]=O_loc(g^(L+2)), and only nonzero true frequencies are divided. All common energies and the full original signs are retained before the pair-array triangle inequality.

For any other bounded localized sum F=O_loc(g^f), the state-independent bounded overlap-chain estimate and the odd filter give μ_diss,F([η,2η])≤C g^(2f)(1+g/η)^d. Multiply by η^(-5) and convert to forward on the same actual shell: for finite B≥c/g, (1−exp(−Bω))^(-1)≤C_c(1+g/η) there, and for a ground state the positive transitions have forward weight equal to dissipative weight, also if the ground state is degenerate. Thus on each dyadic band the integrated forward cost is bounded by a fixed constant times

    η^(-5)(1+g/η) g^4 {U^(2d)[ k(g,B) + g^(L+1)/η] + g^A}
    + (1+g/η)^(d+1) [g^(2L+4)η^(-7) + g^(2L+2)η^(-5) + g²η^(2M−5)].

This is the actual S-weight: use the triangle inequality of amplitudes with all terms on the same set of physical pairs, then square. Below 2b g each ω^k in the bounded errors is harmless once g is small. By the choice of M, the last term is O(g^(2M−3)) for η≤bg. For the others use η≥(a/2)g^p, U≤C(1+g^(1−p))(1+|log g|), and B^(-1)exp(−k_min B/4)≤C_A g^A for every fixed A when B≥c/g. Select e.g. A≥ceil((2d+7)p)+10 by adjusting the radius. Substitution with the stated L makes every remaining power at least g to the first power, after a possible factor (1+|log g|)^(2d). Sum O(1+|log g|) dyadic covering bands. This proves the theorem. For p=1, divide all joint paths at any common c_*/g allowed by the [previous proportional result](2026-12-21-wilson-joint-thermal-window-cooling.md); the narrower continued bound covers Bg≤c_*, and this bound covers all the rest.

## 4. What is and is not eliminated

This reaches the actual ordered Hamiltonian vacuum in the specified weak-magnetic frequency windows at uniform spatial volume. It does not interchange the continuum or the infinite-time limits with these windows. The use of the bare electric energy is solely to estimate a bounded commutator's local overlap with the true state; it does not identify the physical gap, introduce an electric threshold as a physical frequency, or show Gibbs convergence in global trace norm. Increasing p only selects a different finite D/R construction. No limit p→∞ at fixed g, fixed-output physical normalization, isotropic transfer or bound on hidden superalgebraically soft excitation weights is obtained. The Maxwell/log-soft controls still bar concluding mass generation; an actual signed vacuum fixed-physical-scale estimate remains the next target. A positive spectral gap in the strongly electric Hamiltonian regime, if separately established, is not a continuum result and is not invoked here.

[Exact exponent and occupation controls](verify-wilson-cold-vacuum-algebraic-bands-2026-12-21.mjs) test the denominator split, radius loss and complete power choice. They do not replace the Gibbs/commutator analysis.

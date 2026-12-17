# Translation averaging does not remove the hidden neutral debit from a filtered energy chord

December 17 UTC · Track A A1/D1 · reviewed base `6962b2d2ba574f7fd809a5241b8066a4915e92aa`. Exact connected finite-range quantum lattice **countermodel**, not an interacting Wilson upper bound. Tests the symmetry-based extension of the [band-pass chord](2026-12-17-wilson-filtered-chord-low-block.md); the actual Wilson source and its true spectral weight are not changed.

## 1. A cubic-invariant local comparison with a dynamical hidden sector

Take a periodic cubic torus of side L≥3, N=L³. At each site use a three-level factor with states 0 (bright), 1 (dark) and 2 (dark plus one marker). Let q=1−|0⟩⟨0|, t=|2⟩⟨2|, and for each unordered nearest-neighbor edge e={x,y} set

    H_e = J(q_x−q_y)² + γ (|2,1⟩−|1,2⟩)(⟨2,1|−⟨1,2|),   J,γ>0.

Use J=1 and e.g. γ=1. The second summand is a genuine nearest-neighbor marker hopping operator (positive graph Laplacian in the one-marker sector). Define L_soft=Σ_e H_e + (ε/N)Σ_x q_x + w Σ_x t_x with w=3η/2. Here L_soft denotes the shifted Hamiltonian, separately from the side length L. All edges have identical coefficients; every spatial translation, cubic coordinate symmetry and reflection commutes with the model. Local interactions are bounded uniformly in N and in η≤1/6. The finite-volume crossing is selected by a small uniform field ε/N, a familiar finite-size competing-phase mechanism; see [Campostrini et al., finite-size scaling at first-order quantum transitions](https://arxiv.org/abs/1405.6823). No claim of novelty for that general mechanism.

All terms are nonnegative and Ω_soft=0^⊗N is the unique vacuum because ε>0. The all-dark state D=1^⊗N has energy ε. The normalized symmetric one-marker state U=N^−1/2 Σ_x |2 at x; 1 elsewhere⟩ has energy ε+w: each edge Laplacian annihilates this constant vector, but not arbitrary one-marker states. Both D and U lie in the very same trivial representation of the entire lattice symmetry group as Ω_soft.

Let A_x=|2⟩⟨1|+|1⟩⟨2| at site x. Then M_soft=N^−1/2Σ_x A_x obeys M_soft D=U and M_soft Ω_soft=0. Thus the thermodynamic source normalization leaves unit transition strength after exact projection onto zero momentum **and** the cubic scalar. All algebraic manipulations use the underlying tensor-product local operators before taking the invariant sector, where the Hamiltonian remains interacting.

Add an independent on-site hard qubit at every vertex, Hamiltonian L_hard=Σ_x |1⟩⟨1|_{h,x}, and local hard source flip B_x. Use the true local readout A_x+B_x and its original normalized sum M. The full vacuum is Ω=Ω_soft⊗|0…0⟩_h. Its positive-frequency source is exactly δ_1 with m₁=m₃=1; it is genuinely gapped **as a vacuum source**. Its original inverse fifth on (0,1] is finite (one if the endpoint is included). More strongly, the invariant space Ω_soft⊗H_hard is preserved by every real- or Euclidean-time local mark, and their restrictions equal those of the independent strictly gapped hard system. Hence **all ordered vacuum mark correlations**, including every spatially textured probe and every time derivative when defined, agree with that gapped system. Disjoint equal-time vacuum correlations factor exactly. A bound on arbitrary neutral low states does not follow from these vacuum statements.

## 2. Exact lower bound after the proposed symmetry restriction

Choose real, even band-pass f from the [previous batch](2026-12-17-wilson-filtered-chord-low-block.md) and use the exact full Hamiltonian to form K=f(ad_L/η)M. Since η<1/3, the hard flips (energy differences ±1, independently of soft states) are filtered out **on the entire Hilbert space**. The soft target frequency w lies strictly in the plateau; consequently KΩ=0 and K(D⊗Ω_h)=U⊗Ω_h. The low spectral projector P=1_[0,η/4](L), also after exact cubic and translation projection, contains D⊗Ω_h for 0<ε≤η/4. In fact the other soft sectors have a domain boundary of cost ≥1 or a marker of cost ≥w, and the hard sector costs at least one. Thus P is exactly two-dimensional throughout this parameter range.

For S=P K R L_R⁻¹ R K P with the same adjacent band R as in the previous derivation,

    ⟨D⊗Ω_h,S D⊗Ω_h⟩ = 1/(ε+w),     SΩ=0.

If S≤sP+bL_P and s≤1/(6η), then b≥1/(3η ε), because ε+w≤2η. This is not a failure of the pointwise relative bound when b is allowed to diverge or λ is chosen after seeing ε. It rules out bounding its precision uniformly using symmetry, connected local interactions, complete vacuum source correlations, or vacuum clustering alone. In particular the proposed s=O(η^(4+δ)) with b(η) finite independent of hidden spacing cannot follow from those inputs.

The same obstruction enters the actual **finite-step** chord. Let C_f be the L¹ time-kernel bound, increased to at least one, and choose 0<λ≤η/(8C_f√N). This enforces the small-step hypothesis since the hard contribution to K is zero and ||M_soft||≤√N. Put d=λ²/(8η) and ε=d/2. The compression of L±λK+d to the two invariant trial vectors D⊗Ω_h and U⊗Ω_h has determinant

    (ε+d)(ε+w+d)−λ² < 0.

Indeed ε+d=3λ²/(16η) and ε+w+d<2η. Thus each perturbed lowest energy, **even after restriction to the full spatial scalar sector**, is below −d. The symmetric positive chord certificate costs more than η/4, despite **zero** original vacuum weight in [η,2η]. No excited-state ansatz is substituted for the true ground energy: the exact two-vector Rayleigh test suffices to bound the latter above. This bound persists for arbitrary lattice volumes with allowed choices of the low splitting and step, and has no sign ambiguity in the two signs.

For a box mask B and the same 1/√|B| normalization, the exact spatially averaged transition into U has squared strength |B|/N. That loss vanishes at fixed macroscopic volume fraction, and cannot help for the actual entire zero-momentum readout. Projecting small boxes before summing would discard source overlap and is not an upper bound on the unprojected physical response.

## 3. Decision and limits

This strengthens the finite three-level test to an explicit finite-range, symmetry-respecting model with a dispersive sector and strictly gapped vacuum readout. It does **not** prove this dark phase exists in Wilson theory, nor refute an estimate proved with genuine Wilson-only structure. It does rule out using exact momentum, cubic symmetry and even the entire ordinary vacuum correlation hierarchy as substitutes for the missing excited-block estimate. Maxwell and logarithmically soft controls test the opposite ambiguity, in which the vacuum source itself can have low positive frequencies. No assumptions on Wilson coherent curvature, rarity, neutral transmission or physical normalization are removed. The dark comparison states are not a Gauss-singlet construction in Wilson theory.

Together with the actual raw-chord floor, this is a second substantive failure of broadly applicable energy-chord certificates at the requested precision. Keep the earlier spatial plateau and band-pass decomposition as identities, but **pivot to directly vacuum-anchored signed dynamics**, not another unconstrained variational ground-energy bound. The next decisive investigation is an original Wilson source-current or local Ward-independent estimate on the vacuum low shell, including neutral retained terms and source calibration. A background test must not assume an absolute bound on the very low weight it is meant to prove. Track B and manuscript readiness unchanged.

[Reproducible integer fixture](verify-translation-invariant-dark-chord-2026-12-17.mjs): 42224 exact assertions passed for local Hamiltonian eigenvectors, exhaustive small-ring vacuum uniqueness, translation projection and both-sign Rayleigh determinant. Internal proof and arithmetic check only.

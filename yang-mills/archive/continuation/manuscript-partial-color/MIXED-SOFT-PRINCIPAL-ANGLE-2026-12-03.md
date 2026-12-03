# Disjoint soft ranges can be exponentially close in the neutral sector

December 3, 2026. On the exact six-carrier SU(2) Gauss-singlet space, a crossing pair and a triple soft range at quarter cutoff have zero intersection but no label-uniform positive angle. This is a finite-dimensional obstruction to inferring contraction of successive restrictions from their exact overlap dimensions. It retains genuine neutral states but does not involve magnetic dynamics.

## Statement and proof

Let P be the orthogonal projector onto highest weights ≤K of pair (1,4), and Q onto highest weights ≤L of triple (1,2,3), each restricted to Inv(V_n^⊗6). For n≥1 and K,L≥4, put m=min(K,L). There is a unit singlet ψ such that
```
||(1−P)ψ||² + ||(1−Q)ψ||² ≤ C n^(3/2) exp(−c m²/n).
```
One can also impose all three antipodal pairs at once with the corresponding sum and minimum cutoff; there are only three, and the proof is the same for each. If n−floor(K/2)>L then ran P ∩ ran Q=0 by the [exact mixed intersection calculation](MIXED-SOFT-INTERSECTION-2026-12-03.md). Nevertheless at K=L=floor(n/4) the principal cosine ||PQ|| is at least 1−C exp(−c' n). More generally the proved loss tends to zero for m≫sqrt(n log n).

Choose three unit Bloch vectors u₁,u₂,u₃ in a plane separated by 120 degrees, with sum zero. Let u₄,u₅,u₆ be their respective antipodes and choose normalized spin-half spinors v_i with those Bloch vectors. The antipodal representatives can be chosen Jv_i, where J is the SU(2)-equivariant antiunitary on spin-half. Write Φ for the tensor of the six coherent vectors v_i^⊗n in the symmetric powers V_n. Let E be Haar orthogonal projection onto invariants. Then
```
||E Φ||² = ∫_SU(2) ∏_(i=1)^3 |⟨v_i,g v_i⟩|^(2n) dg ≥ c n^(−3/2).
```
Pairing v_i with Jv_i makes the integrand nonnegative everywhere, so a cap lower bound cannot be cancelled by the exterior of the cap. In a ball of angular radius c₀/sqrt(n) about the identity, for g=exp(iθ a·σ) each spin-half overlap squared is cos²θ+(a·u_i)²sin²θ≥cos²θ. The three factors each to power n then give an absolute lower bound on that ball, whose normalized Haar volume is bounded below by c n^(-3/2). Define ψ=EΦ/||EΦ||.

For a declared closed subset A of s carriers (s=2 or 3), measure its total single-axis angular momentum J_ω along a fixed unit ω. For spin q/2, q>k (highest-weight cutoff k≥4), at least a fixed fraction of the magnetic levels satisfy |m_ω|≥k/4. Rotationally average the corresponding spectral projector. This average is scalar on each irrep, identity on each multiplicity, and at least a fixed positive constant on q>k. In Φ the measurement is a sum of sn independent spin-half outcomes, each in [−1/2,1/2], since each carrier is an actual product of n identical spinors in the symmetric subspace. Its summed mean is (n/2)ω·Σ_(i∈A)u_i=0. Hoeffding then bounds the expectation of the averaged projector by C exp(−c k²/n), uniformly in ω (e.g. tail at k/4 costs exp(−k²/(8sn))). E commutes with every subset Casimir, so projecting to invariants cannot increase the squared unnormalized high-spin component. Division by the cap lower proves the displayed claimed loss.

For small squared losses, normalize Pψ and Qψ. Each differs from ψ by a vector of squared norm at most twice the corresponding squared loss. Their inner product has real part at least one minus a constant times the summed squared losses. The supremum over unit vectors in the projected spaces is ||PQ||, giving the principal-cosine claim. For the quarter cutoffs the exact zero intersection and exponentially large cosine hold simultaneously. This is not settled by pairwise rank or intersection calculations: for example polynomially many alternations of P and Q need not reduce this approximate common state by any fixed factor as n grows. No conclusion is required here at finite fixed cutoff or for a continuum number of Wilson transfer steps.

## Comparison and limitations

[Livine–Speziale, arXiv:0705.0674, §3 and §3.1, Eqs. (13)–(15)](https://arxiv.org/pdf/0705.0674#page=7) develop the coherent intertwiners, the Haar norm integral and closure localization, including the saddle description. We do not claim those ingredients are new. Here an antipodal arrangement gives a direct positive polynomial lower bound on that norm, and a rotational-component tail bounds both noncommuting cut projections on the same normalized singlet. Confronting it with the exact zero intersection gives a concrete warning for the partial-color deletion argument. Priority of this combination is not established.

The squared-loss/principal-angle estimate was independently checked internally. [Finite fixtures](verify-mixed-soft-principal-angle.mjs) check 43,956 integer-weight level-count cases and 1,485 cap/cutoff geometry cases. Those checks are not a substitute for the proof. This is kinematic and does not demonstrate large equilibrium weight, a transfer matrix eigenstate, interaction persistence, a stress-trace overlap, or a mass gap. Manuscript readiness remains B.

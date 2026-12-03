# A rational Hamiltonian limit of the first odd gap coefficient

Research only. Keep the fixed finite frustrated torus of [the physical gap asymmetry](2026-11-29-odd-torus-first-physical-gap-asymmetry.md), with minimum odd sheet area S and d=S−2. Use t for the temporal Wilson coupling, g=t v and G_t(v)=−log z_t(v) for the normalized transfer gap. First take the coefficient at g=0 for each finite t. Its t→∞ limit for the rescaled gap t G_t(g/t) exists and is strictly negative. The torus stays fixed throughout.

Let u be the constant unit face array and let L be the symmetric matrix with zero diagonal defined as follows for distinct p,s:
     
    L_(p,s) = 4^(1−S) Σ_(P containing p,s) Σ_π ∏_(k=1)^(d−1) [(3/2)(|∂A_k|−4)]^(−1).
     
Here P ranges over flat odd coordinate planes of minimal area S; π orders the d faces of P except p,s; A_k={p,π(1),…,π(k)}; ∂ is mod-2 perimeter counted in edges. The sums are empty (zero) if no such plane exists. The leading odd coefficient of tG_t(g/t) tends to −⟨u,L u⟩. This is an explicit rational number for a fixed torus.

## Which time-resolvent terms survive

In the free-parameter Schur calculation for the normalized transfer, the leading odd matrix coefficient C_t is at degree d in v, and no normalization correction of odd degree can affect it ([vacuum term](2026-11-29-odd-sheet-vacuum-coefficient.md), [Schur kernel](2026-11-29-odd-sheet-feshbach-entry.md)). Equivalently, rescaling U by the even part of its scalar vacuum factor mixes only lower odd coefficients that vanish. The chain of d face insertions for each minimal sheet has at most d−1 internal complementary resolvents, because the endpoint and each intermediate transfer perturbation between resolvents contain at least one insertion. Each of these denominators is q−r^(|∂A|), r=I₂(t)/I₁(t), at a proper subset A that is neither a singleton nor its complement. The gauge-invariant spin assignment is forced to be fundamental on ∂A and zero elsewhere. By the [large-t Bessel expansion](https://dlmf.nist.gov/10.40),
     
    t(q−r^(|∂A|)) → (3/2)(|∂A|−4) > 0.
     
Every free multiplier and every derivative factor of the spatial exponentials that does not include a resolvent stays bounded in the fixed finite geometry. After division by t^(d−1), only the terms with exactly d−1 resolvents survive; every nonfree transfer factor is then a linear insertion. Its factor (λ_in+λ_out)/2 tends to one, leaving the corresponding W_p multiplication. The positive trace contraction left over is 4^(1−S), as in the sheet entry computation. The surviving ordered sequence therefore gives exactly the summand in L. Thus t^(1−d) C_t→L. The gap coefficient −⟨u,C_t u⟩/q, together with q→1 and the rescaling t times (g/t)^d, proves the limit.

The same rational expression comes from the Hamiltonian Schur kernel of the free electric Hamiltonian minus gV at energy 6: each of d insertions contributes a minus sign and each of d−1 complementary denominators contributes another, giving overall sign minus. At fixed finite torus the nonvacuum eigenvalue perturbation and vacuum subtraction use the same support rules. This is a coefficient-level temporal refinement check and does not establish a common analytic radius over growing tori or justify any spatial continuum inference.

A small square-sheet arithmetic fixture, separate from the admitted torus geometries, compared permutation enumeration with a subset recurrence and obtained exactly 908117/7558272 for its summed inverse-perimeter factors. The proof gives finite sums for the admitted geometries; the fixture only checks the recurrence and normalization.

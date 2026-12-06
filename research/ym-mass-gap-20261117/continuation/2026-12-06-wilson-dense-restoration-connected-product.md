# Dense magnetic restoration has a product cost in a separated connected Wilson response

December 6, 2026 UTC · Track A C/D1 · base `4cb46ea1d802fb9fe596e115d58611fb26ee6f7a`. The [two clear Gauss-projected gaps](2026-12-06-wilson-periodic-gauss-girth-quiet-gaps.md) gave an example in which restoring just one face changes a local marginal by total variation tending to one. This note gives a separate source-sensitive comparison: the one-sided distribution changes can be absorbed exactly, and the remaining **connected transmission** across a bounded pair of clear subgaps costs the product, not the sum, of their errors. A compact cycle calculation also determines the effect of one strong restored face on the leading interaction coefficient.

## 1. Actual middle slab with no perturbative constraint

Use the exact gauge-projected Wilson kinetic kernels K_L and K_R for two clear subgaps of the same periodic geometry, writing K_i=1+e_i with |e_i|≤ε_i<1. Between them restore any actual Wilson middle slab, with arbitrary finite nonnegative magnetic couplings, possibly the full spatial action on every slice of the middle slab. Let ν be its positive dense path law separately normalized by integrating both end configurations against Haar. The end pair (U,V) under ν is not assumed independent, gapped, approximately Haar or weakly coupled. The zero-width case permits an arbitrary positive gauge-invariant weight on one common slice U=V. For end configurations x,y of the neighboring slabs the effective crossing factor, up to the positive scalar normalizing ν, is
```text
T(x,y) = E_ν[K_L(x,U) K_R(V,y)]
       = f(x)g(y) + Cov_ν(e_L(x,U),e_R(V,y)),
f(x)=E_ν K_L(x,U),   g(y)=E_ν K_R(V,y).
```
This identity keeps the original action and denominator: the scalar is independent of x,y and cancels in the periodic expectation. There is no normalization by a conditional twisted trace. Both boundary multipliers are positive and depend on only one of the adjacent slabs; incorporate them exactly into those slab measures. By variance bounded by range squared over four and Cauchy–Schwarz,
```text
T(x,y)=f(x)g(y)(1+R(x,y)),
||R||∞ ≤ ε_L ε_R / [(1−ε_L)(1−ε_R)] .
```
A better source-local price, when available, is the product of the actual standard deviations under ν divided by f(x)g(y). This step charges the surviving covariance of the two boundary responses, rather than dropping it. It works even when ν is very different from the corresponding unmagnetized law.

On the original periodic time circle, put the signed real gauge-invariant F,G in separate source slabs with no guard/support edges in the two connectors. Put one restored middle slab and two clear subgaps on **each** connector arc; the subgap budgets and the slab geometry may differ on the two arcs. The factorized terms f,g from each arc dress the source slabs separately, defining `λ̃_F⊗λ̃_G`. The true relative density on the gauge-averaged source slab representation is the product of the two residual factors 1+R_1 and 1+R_2 divided by its expectation against this product. If their sup bounds δ_1+δ_2≤1/8, the discrepancy is at most C(δ_1+δ_2). Center F and G in the dressed product first. Taking the complete covariance, including both full-law mean shifts, then gives
```text
|Cov_original(F,G)| ≤ C(δ_1+δ_2)
  · E_λ̃_F|F−E_λ̃_F F| · E_λ̃_G|G−E_λ̃_G G| .
```
Either restoration setting may completely reorganize its **middle** slab; this bound holds in that setting with its own exact dressing. Subtracting the two covariances costs the sum of these bounds, and gives uniform small difference for bounded sources without comparing the two middle laws. For a physically rescaled source one must pay its actual dressed centered norms. A single clear subgap on an arc with an uncontrolled opposite side does not give a product gain; the two periodic routes must both be controlled. At fixed physical box and period, the earlier girth budgets can make each ε_i a prescribed power of the mesh using clear subgaps of O(β log(1/a)) steps. Magnetic action may be fully restored within the rest of the period, not within these subgaps.

## 2. Exact one-cycle magnetic effect, including the leading coefficient

For a spatial graph that is just a simple g-cycle, gauge fixing a spanning tree leaves functions of the holonomy invariant under conjugation. The orthonormal physical basis consists of the characters χ_j. A product one-link Wilson convolution acts on the cycle's j-spin network by κ_j^g, and therefore the exact kernel for a clear m-step interval on this quotient is Σ_(j≥0) κ_j^(gm) χ_j(x)χ_j(y). This is the [standard Gauss-projected transfer](https://bib-pubdb1.desy.de/record/396349), with the cycle eigenvalues following directly by Schur orthogonality. Place a magnetic face on that cycle at one midpoint (in the square Wilson case g=4), and let ν now denote its normalized holonomy distribution against class Haar; in this case U=V. It is Haar if nothing is restored and Wilson tilted if the original weight exp(β Re U) is restored. Write α_i=κ₁^(g m_i) and B=χ₁(U)=2 Re U.

In the first subgap error, the j=1 term is α_L χ₁(x)B, and the corresponding right term is α_R χ₁(y)B. By the [Bessel label bound](https://arxiv.org/abs/1202.4853), all remaining characters are weighted by at most α_i^j. As a function of B∈[−2,2], the tail with j≥2 has Lipschitz norm O(α_i²) uniformly for α_i≤1/8. In detail χ_j(2cos θ) is the sum of cos(kθ) over its j+1 weights k. The derivative of cos(kθ) with respect to B has modulus at most k²/2 by |sin(kθ)|≤|k sin θ| including the limiting endpoints. Endpoint coefficients |χ_j(x)|≤j+1 then give the summable derivative majorant C Σ_(j≥2) α_i^j j²(j+1)². The independent-copy formula Cov(A(B),C(B))=E[(A(B)−A(B′))(C(B)−C(B′))]/2 bounds the covariance by the Lipschitz product times Var(B). Thus the exact residual after the one-sided dressing obeys, uniformly in x,y and any ν on the midpoint trace:
```text
R(x,y) = α_L α_R Var_ν(B) ·
         [χ₁(x)χ₁(y) + O(α_L+α_R)] .
```
In dividing by f g=1+O(α_L+α_R), the same variance-weighted error is retained, even if that variance is very small.

For Haar, Var(B)=1 by character orthogonality. For the actual restored strong Wilson face of strength β→∞, β² Var(B)→6. Indeed if θ is the class angle, its density is proportional to exp(β cos θ) sin²θ on [0,π]. Under y=√β θ, the limiting density is proportional to y² exp(−y²/2) on [0,∞); convergence with polynomial moments follows from 1−cos θ≥2θ²/π² and sin θ≤θ, and the normalizer has a uniform positive rescaled lower bound. Then β(2−B)=2β(1−cos θ) tends to y² in distribution and its first two moments converge by domination, so the limiting variance is that of χ² with three degrees of freedom, 6. Thus the principal connected coefficient after restoration is about 6/β² of its unmagnetized value at the same subgap clocks. This is a statement about the separated kernel modulo endpoint dressing, not a sign claim about arbitrary physical-source covariances. For any chosen fixed nonzero endpoint-character product the leading term is relative-asymptotic as α_i→0; near zeros only the uniform absolute error is claimed.

The restored face changes the midpoint local distribution by TV tending to one under the bounded-residual conditions of the previous note, while the distant connected coefficient is suppressed. This precisely distinguishes a local change from a two-sided propagation term. Neither the general product bound nor the cycle calculation compares the completely filled periodic four-dimensional action to the gap-separated action. The mechanism relies on certified clear subgaps and says nothing about strictly adjacent fully magnetic time slices or the normalized full stress source. It is compatible with gapless comparators after clearing action; it is not a physical gap or inverse-moment claim.

Separate internal adversarial review verified endpoint gauge projection, exact normalization, the product residual and the relative variance remainder. [Exact finite checks](verify-wilson-dense-restoration-connected-product.mjs) exercise 1,600 factorization identities, 1,600 residual inequalities and 1,800 independent-copy character covariance controls. The compact result uses analytic proof, not those fixtures.

# Two microscopically thin magnetic switches destroy the native separated trace signal

December 10 UTC · Track A C/D1 · base `41705b3c847e721c660024480964a6fc0afa75c6`. The [sparse-window result](2026-12-10-wilson-sparse-quiet-bridges.md) left a conditional alternative: if the switched action agreed with the intact physical scalar signal, the shorter switched source anchors had to grow faster than any power. The **literal pinned-source envelope excludes this alternative**. Moreover, only two contiguous strips of total vanishing physical duration are needed. A second version retains strictly positive Wilson magnetic couplings on every slice and gives a lower bound on the net signed response required to restore the full original action. This is an obstruction to a specific approximation of the intact normalized law, not a statement that its trace has or lacks a gap.

## 1. Literal normalized observable and exact original period

Fix the native signed scalar of the [pinned coherent calibration](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md), with its actual period-dependent running multiplier and fixed stencil. Choose the two separated real signed physical packets F,G defining a verified nonzero connected anchor in the assessed ordered hierarchy. Use the actual packet pair, for instance the signed bare spatial-cut pair where phase constants cancel. Put each complete support, including lattice stencil and discrete normalization, in one of two distinct slabs with fixed positive clearance on both sides. This is possible in the anchor geometry at each sufficiently large original physical period. Neither switching nor the subsequent coupling interpolation changes the period, the mesh, the packet weights, the stencil, or its normalization. In particular no new terminal map is computed from the switched law. Translation symmetry is not asserted for the switched action; all covariances subtract its actual means.

On every link configuration the same original packet has the subpower envelope
```
||F||_infty + ||G||_infty <= C_e a^(-4-e)   for each fixed e>0
```
on the qualified tails (fixed physical smears with bounded total absolute quadrature mass). This is the prior [pinned normalization bound](2026-11-26-trace-normalization-rare-pattern-cutoff.md), not a new continuum moment bound: in the actual source code use [Insertion.lean 76–114](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Insertion.lean#L76-L114) and [History.lean 75–119](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/History.lean#L75-L119). Backward coordinate bounds cost the product of columns. The logarithm of the late product is bounded by an arbitrarily small multiple of log(1/a), since order tends to infinity and log block factors telescope. The inverse threshold costs at most a fixed power of sqrt(hatBeta), hence subpower at logarithmic coupling. Evaluation of any fixed frame polynomial is bounded on its compact stencil. The explicit grade-four inverse mesh power is a^(-4). This argument does not give convergence of any coincident stress norm, and needs none.

## 2. The probability cost for two physical separators

The sparse-window cross-ratio lemma has a useful direct consequence at finite regulator. Suppose the two bridge position kernels, divided by their total integrals, are each within factors (1+e)^(-1) and 1+e of the product of **their own actual** one-side marginals. Keep both interacting source-slab path laws, including all their dependence on their two endpoints. If only the bridge kernels are replaced by those two rank-one products, the two source-slab paths are exactly independent: both endpoint factors of each slab depend only on that slab, and all internal fields and Gauss factors are integrated with the same positive local path weights. The actual normalized two-slab law has density relative to this independent law between (1+e)^(-4) and (1+e)^4, including the original partition ratio. Consequently, for e≤1,
```
|Cov_actual(F,G)| <= 3[(1+e)^4-1] ||F||_infty ||G||_infty
                   <= 45 e ||F||_infty ||G||_infty.
```
The bound subtracts both actual means and keeps the correlated exterior; none of the two conditional terms is dropped. The normalization cost is paid using the literal subpower envelope, not by equating small absolute raw error with small physical error. The independent law is only an auxiliary probability for this proof, not a claimed physical vacuum.

## 3. Two thin strips already select the failing branch

At fixed admissible physical period the number L of transverse links is polynomial in a^(-1); the proof allows any fixed O(a^(-d_*)) bound. In each of the two connecting arcs select **one** contiguous block of ell steps at positive clearance from its sources. Turn off its tangential magnetic factors and keep all temporal factors, all fields, all slab dynamics and the same exact periodic length. Absorb the other fully magnetic steps of each arc into the neighboring slabs. For a quiet block the normalized position kernel is at uniform distance delta_ell from one, with
```
delta_ell <= [(1+k_1^ell)/(1-k_1^ell)^3]^L-1;
k_1=I_2(beta)/I_1(beta) <= exp(-c/beta)
```
for some absolute c, by the same compact central Wilson expansion and [fixed-order Bessel asymptotic](https://dlmf.nist.gov/10.40.E1). For small delta the cross-ratio defect is at most C delta, and the relative product-marginal comparison follows by integrating the ratio as in the prior proof.

For any requested u>0 choose ell=ceil(C_u beta log(1/a)), with C_u large enough to make delta_ell=O(a^(u+10)). This uses L k_1^ell small in the displayed product; all source clearances remain fixed since ell a tends to zero. The covariance is O(a^u) by §2 and the literal envelope. Total duration of both strips is only O(a beta log(1/a)) at logarithmic coupling. In the intact ordered check the *same* connected measurement tends to a nonzero value, so along the qualified tails the absolute physical bias is at least a fixed fraction of that nonzero anchor; the switched-to-native ratio tends to zero. This proves which side of the earlier alternative occurs in this geometry: the switched anchors are at most polynomial (a direct consequence of the same literal supremum), and the physical comparison fails. It is not just a crude worst-case bound on how much the approximation might change.

## 4. Every magnetic term may stay positive at small strengths, and restoration pays a nonzero signed response

A related cutoff uses two slightly longer strips, O(beta log²(1/a)) each, divided into m=ceil(C_u log(1/a)) blocks of w=ceil(C beta log(1/a)) steps. Use positive common magnetic multiplier s on the tangential plaquette terms of the strips; all other terms stay at their original values. Let D_* bound the number of these faces per transverse link per step, including a consistent boundary assignment. For
```
0 <= s <= s_* := 1/(20 D_* beta L w)
```
each actual block kernel is pointwise between exp(-1/20) and exp(1/20) times its quiet counterpart: the Wilson normalized real trace is bounded by one and we absorb constants of the deficit convention in the partition. Using delta_w≤1/16, every such actual block is between 1-1/4 and 1+1/4 after the same harmless temporal scalar normalization. In the cross-ratio proof only these bounds and positivity were required for the contraction of ratios; the new blocks need not preserve the constant. The endpoint-marginal comparison follows by integrating the cross-ratio, independently of any Markov property. Hence the defect of each complete bridge is at most C(2/5)^(m-1), uniform in s. Using §2 and adjusting C_u gives O(a^u) uniformly on this interval, even at s>0 where **no spatial magnetic term is literally zero**. This is subthermal strength on two narrow strips, not full isotropic action there.

Let W=beta times the sum of retained real plaquette traces on these strips, so the law in this second geometry at strengths s, s+ds differs only by the exponential tilt exp(ds W). In the actual original period write C_s=Cov_s(F,G). Finite compact differentiation without touching the mark gives
```
C'_s = E_s[(F-E_s F)(G-E_s G)(W-E_s W)].
```
This is the connected signed response; the last subtraction is essential. Therefore, where the intact separated anchor has C_1≥c_0>0, the exact oriented restoration integral satisfies
```
integral_(s_*,1) C'_s ds = C_1 - C_(s_*) >= c_0 - O(a^u).
```
This is a quantitative original-signal obstruction to declaring the strength restoration negligible by its clock support alone. It does **not** claim that C'_s is positive pointwise, that this charge is near s=1, or that a small coupling bound extends to s=1. The full intact signal still needs a genuinely signed nonperturbative estimate.

The Maxwell and logarithmically soft controls are consistent: no compact probability-Haar kinetic replacement is available for noncompact Maxwell without modifying its law, and nothing here bounds the soft spectral measure of the intact interacting action. No assumptions were made about small, uncorrelated or noncoherent fields in the retained pieces. Source normalization and rare relative effects are explicit; hidden physical states and the inverse-5/2 stress moment remain unpriced. Pivot away from another deletion geometry to direct signed inequalities in the full original law.

[Exact finite probability audit](verify-native-thin-magnetic-barrier.mjs) checked 10,872 rational identities and inequalities, with 200 finite two-slab fixtures, both signs, independent differentiation of the normalized covariance and probability-ratio verification. It checks the probability algebra, not an experimental simulation or independent referee acceptance of the physical problem.

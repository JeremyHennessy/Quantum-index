# Strong-face Wilson shape derivative loses its leading transverse doublet signal

December 6, 2026 UTC · Track A/D1 · base `638968a5dbdba8ba38d57b4c3ae3abecfc93528f`. For the actual compact Wilson strip with spatial weights `(τ,λ,λ,τ)`, keep τ in a compact interval inside (0,∞), take the fixed-shape β expansion first, then let λ↓0. In the Gaussian S,T frame the **entire traceless second-order transfer matrix divided by its Gaussian eigenvalue** has a τ-independent weak-face limit. This is a nontrivial cancellation of the direct rooted geometry against the odd virtual matrix. Thus the actual symmetric pair-of-strong-faces action score has its order-β⁻¹ coefficient O(√λ), rather than an order-one transverse limit. This result is for one reflection-even shape direction, not all source directions or the native stress trace.

## Parameters and order of limits

Let s=√λ, t=β⁻½, a=√11/2, b=√19/2. Hold the two weak face weights λ fixed when varying τ (do not vary λ as τ changes). The two reflection blocks of the whitened covariance have matrices `[[4τ,−√(τλ)], [−√(τλ),dλ]]`, d=3,5. The low z values are a²λ,b²λ to leading order, independent of τ. The high limit is z_H=4τ. Write q for its transfer factor, so 4τ=(1−q)²/q and v_H=(1−q)/(1+q). Use `u=q/(1+q)` so v_H=1−2u. The external isolation of the occupancies (2,2,0,0) holds at each sufficiently small fixed λ on these τ intervals: competing low occupancies on its energy scale range over a fixed finite set, and their leading a,b combination cannot coincide unless the two occupations coincide (their ratio is irrational). Odd virtual denominators remain separated from zero on these compact τ intervals.

The two limiting high bare spatial vectors are proportional to h=(4,−1,−1,4),(4,−1,1,−4), with coefficient √(v_H/(2τ))/4. The d=y−x Gaussian sandwich covariance on the thirteen link noises is I−[v_H/(8·209²)]Σ H_h H_hᵗ with H_h=Dᵗ J h and J=209 C⁻¹, since each whitened difference variance is z(1−v). These formulas include the complement's actual correlated noise; replacing it by independent centered spots would lose the following cancellation.

## All nonscalar components

The direct spatial quartic has the same τ-independent weak-face limit as at τ=1: the two middle face amplitudes and coefficients are unchanged to leading order, and the strong-face quartics cannot retain four soft marker legs. Its off-diagonal is √5 ab/9, diagonal difference (a²+b²)/16−7ab/36. The intrinsic Fourier quartic depends only on difference coordinates and its nonscalar compression tends to zero: four uncontracted soft difference legs each pay O(√s), and all remaining degree-zero/two rotational scalars are scalar at fixed occupations.

For the rooted even BCH geometry use the exact homogeneous midpoint quadratic from the [off-diagonal certificate](2026-12-06-compact-crossing-complete-doublet-splitting.md). For arbitrary vector midpoint u_i and co-shifted means Ā_i,B̄_i,L̄_i, the quadratic difference-shift coefficient is

    ½ Var[Σ_i (δL_i·(u_i×Ā_i) + δA_i·(L̄_i×u_i))]
    − Σ_i [L̄_i·(u_i×(u_i×B̄_i)) + |u_i×Ā_i|²/2].

The potential cross term from a deterministic second-order shift of S=Σ L_i·q_i multiplies its centered mean, zero by color isotropy. The endpoint Wick product of the two degree-four states has degree 0,2,4,6,8. Degree zero and degree two paired with a rotationally invariant source can contribute only a scalar on this fixed-occupation pair (all number-preserving quadratic color contractions are number operators). The source has at most two midpoint legs and degree at most six; degree six therefore costs at least four difference legs and is O(s). In degree four exactly two midpoint and two difference legs contribute at order one, including both legs of each type in a **single** soft mode (needed for the diagonal difference). The two actual Wick cross contractions remove two equal color-mode pairs. On the remaining four labels assign two midpoint factors and two difference factors, giving a minus on each left difference and a plus on each right difference. A midpoint leg carries √a_k/2 after extracting s⁻½, and the bare difference combined with its endpoint contraction carries a_k√a_k/2 after extracting s^½. The code contracts this quartic by polarization on the two midpoint and two difference variables. It obtains all diagonal and off-diagonal coefficients, not only the off-diagonal already known. The even geometry is affine in u because its covariance is affine in v_H.

For the odd virtual part use the same exact cubic determinant polynomial, the normalized high factor q, and the first soft derivative −(a N₁+b N₂). The previously paid leading zero identities are polynomial in q. In the exact Hermite ladder in this batch, each retained derivative-vector coefficient is proportional to (1−q), componentwise and separately for the two soft derivative labels. Same-soft contributions do exist (on the T input), and their even-even soft occupations can interfere with one another. They do not interfere with the mixed soft assignment's odd-odd occupations. With the absolute denominator 1−q, the squared high amplitude and quadratic soft coefficients leave precisely the common factor q/(1+q). The fixture verifies the 1−q factorization and includes the same-soft cross term in the Gram calculation.

## Exact cancellation of all τ-dependence from the traceless part

After factoring the S,T norms (6,√180), represent geometry plus virtual by raw entries (A+B√209+(C+D√209)u)/(16·768·209⁴). The exact coefficients that depend on u are:

| Entry | C | D |
|---|---:|---:|
| SS | 10656147780089856 | 83294537103360 |
| ST | 0 | 0 |
| TT | 53280738900449280 | 416472685516800 |

The last row is exactly five times the first, so division by 180 versus 36 makes this dependence scalar. No assertion of zero slope for the two direct or virtual pieces individually was used. The full normalized limiting diagonal difference is about −1.12683781436 and off-diagonal +1.55960990024 in the pinned S,T signs. The latter agrees with the earlier rigorous interval. [Exact fixture](verify-compact-crossing-strong-shape-cancellation.mjs) constructs the two separate tensors over integers, reduces the square-root field explicitly, and asserts both cancellation identities; displayed decimals are only for orientation.

The fixed-degree formulas depend analytically on s after extracting the stated powers from their mode amplitudes. For the nonscalar terms retained above the integer-power constant term is just computed; smaller terms are O(s) also after one τ derivative on any compact positive τ interval (all Gaussian and virtual denominators entering these finite formulas are separated there after the displayed extraction). In the [actual even spatial score formula](2026-12-06-compact-crossing-reflection-shape-score.md) a scalar derivative contributes zero. Hence after taking β→∞ at each fixed λ the β-rescaled off-diagonal score for varying log τ is O(√λ). This does not control the full β,λ joint remainder or pay inverse fifth for an arbitrary refinement: even a small coefficient can be amplified by powers of the detuning.

## Limits and next choice

Uniform kinetic+magnetic scaling, odd reflection contrasts, and now the leading weak-face symmetric strong-face direction all fail to pick up the order-one split. The surviving task is a first nonzero subleading transverse coefficient for an actual physically prescribed even direction, or a structural comparison outside this narrow benchmark. Maxwell, logarithmically soft spectra and hidden-state controls are unchanged. The result is not a trace-channel threshold, continuum limit, prior-art priority claim or mass-gap proof.

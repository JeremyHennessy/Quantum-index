# Exact prime-power content and transport for the literal divided-Pfaffian family

Track B · additive Paper II · base `9620e32498a1616d6056c4eec7b3b11e6e22a05f`. The [exact seven summand](PAPER-II-DIVIDED-PFAFFIAN-EXACT-SEVEN-SUMMAND-2026-12-20.md) treated six carriers at one prime. The primitive Pfaffian now has a closed exact p-content for **every number of carriers and every odd prime power**, and its primitive reduction has an exact scaling law. New base checks plus transport prove further literal direct summands. At three the scale law transports a **vanishing quotient reduction**, not a nonzero one, despite exact order-nine witnesses at the base.

## 1. Exact coefficient content, including the small-prime transition

Let p be odd, m=p^ℓ, and let C be the 2s-by-2s matrix with C_ij=[ij]^m, skew by oddness. For each label i write f_t(i)=x_i^t y_i^(m−t). Put c_k=(−1)^k binom(m,k) for 0≤k≤(m−1)/2. Pair the k and m−k terms in the binomial expansion. Then C is a sum of rank-two alternating matrices, one for each ordered column pair (f_(m−k),f_k), with coefficient c_k. Consequently

    Pf(C) = Σ_(K: |K|=s) (Π_(k∈K)c_k) det[f_(m−k),f_k]_(k∈K ascending).

This is exactly the rank-two-block case of the classical [Ishikawa–Wakayama minor-summation identity](https://www.tandfonline.com/doi/abs/10.1080/03081089508818403), or follows from the exterior-power expansion and the determinant alternating sum. Different K have disjoint monomial supports: each term has the multiset of exponents at its 2s distinct labels exactly {m−k,k : k∈K}. Within a determinant each permutation has its own monomial with coefficient ±1 because these 2s exponents are distinct. Thus no cancellation is hidden in computing the coefficient content.

If 2s>m+1 there are too few pairs and the Pfaffian is identically zero. Otherwise let t=min{j≥0 : p^j≥2s−1}. The minimum valuation among products of s distinct coefficients is the sum of the s smallest coefficient valuations. There is one valuation zero (k=0). For k≥1,

    v_p(c_k)=ℓ−v_p(k),   c_k/p^(ℓ−v_p(k)) ≡ −(k/p^v_p(k))⁻¹ mod p.

Indeed binom(m,k)=m/k·binom(m−1,k−1), and (1+z)^(m−1) mod p is the degree-(m−1) truncation of (1+z)⁻¹. This supplies the displayed unit including the (−1)^k sign. For 0≤j≤ℓ, the number of coefficients of valuation at most j is (p^j+1)/2: exactly the counted multiples of p^(ℓ−j) in the lower half, including zero. Thus the **exact** p-content exponent is

    v_s = Σ_(j=0)^(t−1) [s − (p^j+1)/2]   (v_1=0).

The invariant-lattice content is the same as the saturated polynomial content; the integral standard-monomial leading coordinate argument used in the earlier theorem still applies. The normalized Θ_ℓ=Pf(C)/p^v_s is primitive. For six carriers: v_3=2 for p≥5, v_3=3 for p=3 and ℓ≥2, and the Pfaffian vanishes at m=3. In particular dividing by 9 at p=3 on the larger power scale misses an extra prime exactly.

## 2. Primitive reduction transport and exact annihilator bound

Put q=p^(ℓ−t). A minimal-valuation determinant uses only coefficient indices of valuation≤t (the s-th smallest is t), hence uses only k=qk′. Its ordered column exponents are q times the base exponents at m₀=p^t; its normalized coefficient products agree modulo p with the base products by the formula above, including signs. As Frobenius preserves determinant signs at odd p and distributes over the expansion,

    Θ_ℓ mod p = (Θ_t mod p)^q.

The equality lives in the full bracket ring as before, not just in a selected multidegree. Moreover v_s−v_(s−1)=t (the marginal s-th valuation), so the vertex expansion proves p^t Θ_ℓ U lies in the exact literal cut image whenever that star of cuts is present and U has the genuine residual grade. The smaller Pfaffian in each multiplier is divided by p^v_(s−1); the degrees are exactly those of the retained literal invariant input. This proves a bound on order; it does not assert quotient survival.

Take all cuts and n=m+dq with d=0 or 1 and six carriers. For d=0 use U=1, and for d=1 use U=M_P^q from the fifteen matching monomials. Under the [prior full-ring Frobenius splitting](PAPER-II-DIVIDED-PFAFFIAN-FROBENIUS-TRANSPORT-2026-12-20.md), with F_p in place of F_7 and the same flag-variety argument, membership modulo p at the base is equivalent to membership of its q-th power, and the base rank gain is preserved. No mixed-characteristic lifting or Frobenius of a divided expression before reducing is used.

## 3. Exact six-carrier consequences, and the triadic distinction

The modular replay constructs every exact input column using the integral straightened tableau basis, then reads unit-triangular ambient coefficient coordinates. It computes the rank before and after including the primitive witnesses. The tabulated degrees are literal; for d=1 they use a cutoff fraction 1/(p+1) at p≥5 (the original one-eighth ray remains the p=7 case). Degree d=0 is its own zero-residual-degree slice.

| Odd prime, seed power | d=0 rank change | d=1 rank change |
|---|---:|---:|
| 5, m=5 | 59→60 | 160→165 |
| 7, m=7 | 89→90 | 280→285 |
| 11, m=11 | 149→150 | 520→525 |
| 13, m=13 | 179→180 | 640→645 |
| 17, m=17 | 239→240 | 880→885 |
| 3, m=9, primitive denominator 27 | 119→119 | 400→400 |

For each tested prime p≥5, t=1, so every displayed nonzero d=0 class generates a split (Z/p) summand at every scale. The fifteen d=1 lifts give a split (Z/p)^5 at every scale, with all individual lifts nonzero. The proof is the prior split argument: the span is killed by p and has dimension at most five from the integral degree-one matching reduction; its image in N/pN has dimension five, so reduction is injective on the span and a vector-space projection gives a module retraction. We do not infer untested primes from the table.

Triadic m=9 is different. At n=9, and at n=10 for each of the fifteen matching lifts, the primitive target is in the literal image modulo 9, but its threefold is **not** in the literal image modulo 81. The cofactor annihilator gives ninefold membership integrally, so every checked base class has exact order nine. Being zero modulo 3 does not mean the localized class is zero; being divisible by nine in the cokernel is consistent with order nine in a larger-order Smith slot. Primitive transport proves vanishing of these reductions modulo 3 at all higher triadic scales, and the star bound still gives ninefold annihilation there. **Exact order at higher triadic scales and mixed-characteristic transport remain unresolved.** In particular we do not report a direct order-nine summand spanned by any triadic witness or count unrelated torsion.

## Verification and attribution

[Exact executable replay](../verify-paper-ii-odd-prime-pfaffian-content-2026-12-20.mjs): determinant/Pfaffian equality, binomial valuations and normalized residue scaling are cross-checked independently of the literal generators (123,311 arithmetic assertions); the --full option covers all modular bases shown. Triadic local membership was replayed using independently ordered dense and sparse elimination over 3,9,27,81, including the failed gain from an intermediate wrong edge exponent corrected before acceptance. Polynomial primitive content and all-scale reduction are analytic, not inferred from testing individual evaluations. Classical minor summation, binomial congruences, standard monomials and Frobenius splitting are credited. The literal image application and these explicit distinctions are not a worldwide priority claim. Frozen manuscript and readiness B are unchanged; no physical mass-gap claim changes.

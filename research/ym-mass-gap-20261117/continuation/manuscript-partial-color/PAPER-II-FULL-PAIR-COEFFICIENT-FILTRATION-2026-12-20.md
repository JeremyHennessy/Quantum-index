# A sharp prime-power coefficient obstruction for the complete fifteen-cut image

Track B · additive manuscript audit. The earlier [matching-power deficit](PAPER-II-MATCHING-POWER-FROBENIUS-DEFICIT-2026-12-20.md) controlled fifteen columns but could be filled when other columns entered. The obstruction below applies to the **whole integral all-pair image** on the actual literal quarter-cut degrees for every prime. It identifies an exact cyclic **coefficient projection** of the image; it does not determine the full Smith quotient.

## 1. Uniform valuation filter on all fifteen cuts

Use spinor coordinates x_i,y_i for i=0,…,5 and oriented [ij]=x_i y_j−y_i x_j. Set m=p^j≥7, j≥1, r=floor(m/7), n=m+r, so n−floor(n/8)=m. Let R_n be the integral bracket strand of equal degree n, and J be the sum of the fifteen images obtained by multiplication by [ij]^m from their literal residual bracket strands. For an exponent vector k, let c_k take the coefficient of ∏_i x_i^(n−k_i)y_i^k_i. Work over A=Z_(p).

To contribute to c_k, a term of [ij]^m must have y-exponents l on i and m−l on j, with residual exponents on i and j both in 0,…,r. Hence

    l ∈ I_ij(k) = [max(0,k_i−r,m−k_j), min(m,k_i,m+r−k_j)] ∩ Z.

Its coefficient is ±binom(m,l). At l=0,m the valuation is 0; at 0<l<m it is j−v_p(l). One elementary proof writes binom(m,l)=(m/l)binom(m−1,l−1); the latter factor is a p-unit because all base-p digits of m−1 equal p−1. Equivalently use the elementary factorial valuation formula. Let d(k) be the minimum of these valuations over all feasible pairs and l, with no feasible term interpreted as coefficient zero. Every c_k(J) lies in p^d(k) A, by termwise valuation before any straightening or quotient. In particular if **all six** r<k_i<m, then c_k(J)⊆pA: every cut, including those not in the matching-power calculation, requires a strictly internal binomial coefficient. This does not assume that the complete map has lost a given rank.

## 2. An exact coefficient ideal at every literal degree

Put M=m/p and choose k₀ to be the smallest positive multiple of M that is strictly larger than r. Then r<k₀<m: indeed k₀≤r+M≤m/7+m/2<m. Set k₁=n−k₀, t=r+1, and choose

    k₂=t, k₃=m−1−t, k₄=t+r+1, k₅=m−1−t+r+1.

All six entries lie strictly between r and m (m≥7 and r≤m/7); their sum is 3n. Consider the genuine invariant polynomial in the 01 cut

    F = [01]^n [23]^(m−1) [45]^(m−1) [24]^(r+1) [35]^(r+1).

Its six carrier degrees are exactly n; factoring [01]^m leaves an integral bracket multiplier with the correct residual degrees. In its last four carriers the total y-degree k₂+k₃=m−1 is the minimum from the 23 contribution, so both cross brackets (24 and 35) are forced to contribute every y to carriers 4,5. The remaining coefficient comes from uniquely specified binomial terms in 23 and 45. Thus

    c_k(F)=±binom(n,k₀) binom(m−1,t)^2.

Each binom(m−1,t) is a p-unit. For binom(n,k₀) use the factorial valuation sum over powers p^a. At a<j, k₀ is a multiple of p^a, so the floor contribution cancels. At a=j there is exactly one carry since n≥m while both k₀ and n−k₀ are <m. At a>j there is none, since n<2m≤pm. This gives v_p binom(n,k₀)=1. Consequently c_k(J)=pA exactly for this explicit k.

The ambient coefficient is a unit on a second explicit invariant:

    G = [01]^(m−1) [23]^(m−1) [45]^(m−1) [12]^(r+1) [04]^(r+1) [35]^(r+1).

Group the carriers into 01, 23, 45. The y-degree k₂+k₃=m−1 forces both crossing powers incident to 23 to send their y to outside carriers (1 and 5). The y-degree k₄+k₅=m+2r+1 is the maximum from the 45 group including crossings, and forces both powers incident to 45 to send their y there (4 and 5). Thus the remaining 01 meeting has exactly r+1 cross y on carrier 1 and none on 0. The 01 internal binomial selects k₀ at carrier 0, and its complement m−1−k₀ at carrier 1; both are legitimate. In total c_k(G)=±binom(m−1,k₀)binom(m−1,t)^2, a p-unit. Its degrees are again n, so it belongs to the *actual* integral invariant strand (not just the polynomial spinor space). This proves the induced scalar projection c_k(R_n)/c_k(J) is exactly A/(p).

## 3. Implication and scope

This establishes a sharp boundary on what adding arbitrary powered-pair columns can repair at prime powers: they cannot supply a unit in the interior scalar channel, and the full image supplies order p, not necessarily p², in the selected channel. The full quotient surjects onto this nontrivial scalar A/(p) via a literal invariant unit witness. Torsion in a scalar projection need not lift to full cokernel torsion; even a primitive sublattice can project to pA. In particular there is no inference about the ten order-49 factors at m=7,n=8, about global modular ranks, or about all-group Yang–Mills dynamics. The valuation and bracket calculus are standard ingredients; originality of the explicit full-image coefficient witness is unconfirmed. The next useful arithmetic step is a saturation witness within the actual ambient invariant lattice or a theorem bounding the full rank, not more isolated coordinate censuses.

[Exact replay](../verify-paper-ii-full-pair-coefficient-filtration-2026-12-20.mjs) checks (26998 assertions) the quarter relation, feasibility interval and binomial valuation, every one of the fifteen cuts under the general filter, and the unique coefficient of the displayed witness. Frozen manuscript and readiness B are unchanged.

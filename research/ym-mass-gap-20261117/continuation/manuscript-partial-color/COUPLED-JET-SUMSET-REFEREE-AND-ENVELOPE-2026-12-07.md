# Independent mathematical check of the coupled-jet gain, with a filtration envelope

December 7 UTC · Track B · additive internal referee review, not external peer review. This reviews the [jet sumset derivation](COUPLED-QUARTETS-JET-SUMSET-GAIN-2026-12-07.md) against the [prior admissible two-tail construction](COUPLED-QUARTETS-POSITIVE-VOLUME-2026-12-07.md). The frozen manuscript and readiness B remain unchanged.

## Referee finding

**PASS, conditional only on the already stated characteristic-zero two-tail admissibility, direct-volume count and actual-rank stability.** The normalized additive survivor ceiling is 101/128 − 79/131072000000. The count is a proved lower bound on additional independent leading directions, not the true rank or a priority claim.

1. The two exponent triangles contain (q+1)(q+2) distinct points. Evaluation of polynomials of degree <L imposes at most L(L+1)/2 linear conditions, so the high-order kernel has dimension at least 79q²/200+27q/20+1 with L=q+q/10+1. No equality of ranks is required.
2. The actual substitution has independent initial linear forms t3−t2 and t5−t2. At a fixed jet order, specialization t5=0 is an isomorphism on homogeneous translation-invariant polynomials in these variables. Echelon pivots then give distinct exponents e for the leading t2^e t3^(r−e). Restoring t5 yields smaller lexicographic terms only. Multiplication by the same nonzero leading residual does not change that ordering.
3. At fixed order r and k=t+j, the remaining tuple is determined by e−t, and t ranges over a consecutive interval of length ell_k. Increasing e contributes genuinely new right endpoints after the first interval, proving at least d_r+ell_k−1 slots. No assumption that the echelon exponents are consecutive is made. Different r and k are separated by the second and fifth coordinates. Since the new cap lies below the old 3q+1 cap, the previously certified all-cut rejection applies throughout. Dropping the positive interval-overlap contribution still yields (q/5)(79q²/200)=79q³/1000.
4. The existing direct count gives 54(n/8)^3+O(n²), and D_n~n³/2, leaving the direct survivor upper bound 101/128. The extra decrement is 2·79/(1000·640³)=79/131072000000. The bounded-gap progression suffices by actual rank stability; no continuity in asymptotic n/K beyond that lemma is assumed.

## A different interpolation proof with a cumulative rank envelope

Use the affine coordinates z=u+v and x=u. The points lie in 2q+2 distinct z-rows, with row sizes sorted in descending order q+1,q+1,q,q,…,1,1. Index rows i=0,…,2q+1, and in each row choose any ordering of its distinct x-values x_{i,j}. For a cell (i,j) with 0≤j<m_i put

    N_{i,j}(z,x) = ∏_{h<i}(z−z_h) · ∏_{k<j}(x−x_{i,k}).

Its evaluation is zero at all preceding cells in row-major order and nonzero at that cell. The full evaluation matrix is triangular, and any subfamily is linearly independent. Each polynomial has degree i+j. This proves a lower bound on evaluation rank at *every* degree and proves the cap 2q+1 without the split-triangle interpolation of the reviewed note.

The number of cells of degree d is d+1 for 0≤d≤q, and q−j+2 at degree d=q+j with 1≤j≤q+1. For the second formula, the eligible rows satisfy 2j−1≤i≤q+j. Taylor derivatives of monomials and ordinary polynomial evaluations have the same degree-filtered span (invertible falling-factorial change of basis). Therefore the actual jet kernels obey

    dim H_(q+j) ≤ (q−j+2)(q−j+3)/2  (1≤j≤q+1),
    dim H_(2q+2) = 0.

In particular, at the manuscript cutoff L=q+s+1, the envelope is (q−s+1)(q−s+2)/2 = (81/200)q²+(27/20)q+1. Together with the proven lower bound, the possible gap is exactly at most s²=q²/100, an uncertainty on the **single** jet space that can still become cubic-order after residual shifts. This does **not** imply an exact filtration, a lower bound from the upper envelope, or control of intersections among different coupled families after residual multiplication. Small modular ranks matching the envelope are corroboration only. The leading full rank remains open.

The exact script enumerates the graded staircase and independently evaluates all ordinary monomials through the cap at small sizes modulo a prime (136,990 assertions). The modular computations neither establish the general equality nor replace the characteristic-zero proof. Next: prove or disprove saturation of the envelope using the actual row geometry before spending work on coupling additional families. No new physical claim or originality classification.

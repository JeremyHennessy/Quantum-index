# A reusable mod-81 dual proves literal order nine beyond the triadic base

Track B · additive Paper II · base `39740947ccba99cf61eaceddafa4346dae686c10`. The native literal quotient at carrier degree n=m has an element of **exact order nine** at m=27 and at the larger scales listed below. The key gain is a sparse functional that can be reused after rescaling its coefficient indices, instead of storing the entire growing invariant matrix. This is a finite-scale exact theorem and a candidate general mechanism, **not** yet an all-scale transport theorem.

## 1. The literal degree slice and an exact small witness test

Let A=Z_(3), m=3^ℓ with ℓ≥2, and let N_(m,m) be the all-fifteen-cut quotient of the integral six-label invariant space of equal carrier degree m. The cut attached to i,j is [ij]^m times the four-label invariant lattice whose four degrees are m, and does not use extra degrees on i or j. Define Θ_m=Pf(([ij]^m))/27. By the [coefficient-content and star expansion](PAPER-II-ODD-PRIME-PFAFFIAN-CONTENT-2026-12-20.md), Θ_m is integral and 9Θ_m lies in the exact literal image. To prove its order is not three, it suffices to give an A-linear functional to A/81 that annihilates **each literal column** but is nonzero on 3Θ_m.

Write m=9q. At each label select only the x-exponents `u q` for u=0,…,9, numbered by the list `(0,9,1,8,2,7,3,6,4,5)` in units of q. The numbers 0 through 9 in a coefficient key denote **positions in this list**, not exponents themselves. Keep six-letter words balanced in each of the five complementary pairs: the two label counts for that pair are equal. There are 10,900 such words. This is a linear extraction of actual coefficients, including signed coefficients, not Frobenius applied to the torsion class. The dual evaluates a sparse linear combination of those coefficients modulo 81; arithmetic is valid over A because denominators prime to 3 are invertible.

For four remaining labels a<b<c<d set A₀=[ab][cd] and B₀=[ac][bd]. The m+1 products A₀^(m−j)B₀^j, 0≤j≤m, span the exact integral four-label equal-degree invariant space. Indeed any nonnegative four-vertex matching multigraph with equal degrees has opposite edge multiplicities equal by subtracting its vertex-degree identities, hence is a product of the three opposite matching products; the Plücker relation expresses the third integrally in A₀,B₀. Independence can also be read from their distinct leading coefficients under a monomial ordering that distinguishes the two products (or algebraic independence of A₀,B₀). Thus testing these m+1 columns for *each* i<j proves annihilation of the specified literal lattice; it would not prove annihilation of an ambient polynomial ideal, and is not intended to.

For a word with exponents x_i,x_j, the cut coefficient is zero unless x_i+x_j=m. Otherwise it is the signed binomial of [ij]^m at x_i, times the four-variable coefficient of A₀^(m−j)B₀^j in the retained slots. The latter equals the exact finite sum of four signed binomials obtained by choosing the exponent contribution s from [ac]^j to x_a and solving the remaining three edge exponents. This identity permits independent validation without any modular elimination. For the Pfaffian target, the verifier instead expands the original 15 signed matchings and evaluates the extracted coefficients of Pf/9=3Θ_m. No determinant expansion is needed for validation.

## 2. Exact witnesses and scale reuse

The base m=9 and the new m=27 were synthesized separately; their mod-81 functionals have 106 and 295 nonzero coordinates. The m=81 synthesis uses 431 coordinates. Keep these **same 431 coefficients in the same numbered words** and enlarge only q: the direct tests below certify the very same functional at these new degrees, not merely newly found ranks. Every one of these evaluations of 3Θ_m is 54 modulo 81, while every literal generator evaluates to zero.

| m=n | Nonzero dual coefficients | Complete number of verified literal generators |
|---:|---:|---:|
| 9 | 106 | 150 |
| 27 | 295 | 420 |
| 81 | 431 (same dual) | 1,230 |
| 243 | 431 (same dual) | 3,660 |
| 729 | 431 (same dual) | 10,950 |
| 2,187 | 431 (same dual) | 32,820 |
| 6,561 | 431 (same dual) | 98,430 |
| 19,683 | 431 (same dual) | 295,260 |

At every listed m, the cofactor annihilator 9Θ_m=0 in N and the exact output 54≠0 for the threefold establish **exact order nine in the original quotient**. No statement about a direct summand or the full Smith form at these higher scales follows. At n=m+dq with d>0, the cut input has nontrivial degrees on both removed labels and this specific certificate does not apply. The previous m=9, n=10 order-nine-submodule calculation is preserved.

## 3. Reproducibility, falsification boundary, and priority

The [sparse coefficient duals](PAPER-II-TRIADIC-SCALED-DUALS-2026-12-20.json) are independently verifiable certificates. Use [direct integer validation](../verify-paper-ii-triadic-scaled-duals-2026-12-20.mjs) for the three explicit synthesis scales, and [factorial-unit validation](../verify-paper-ii-triadic-dual-unit-factorials-2026-12-20.mjs) with the same JSON followed by the desired listed m≥81. The latter computes signed binomials modulo 81 (and modulo 729 before exact division by nine on the target) using the product of 3-free parts of all integers up to d and their summed valuations. It regenerates every literal equation, not just a submatrix; it stores at most 132 distinct four-exponent slices for the reused dual and length-(m+1) residues, not the enormous six-label matrix. A separate synthesis at 243 found a different 425-coordinate witness, and the independent check also succeeded there; the recorded reuse relies on the 431-coordinate m=81 witness, not this alternative.

[HMSV, §2 and Theorems 2.1–2.2](https://arxiv.org/pdf/0909.3230#page=5) supplies classical integral bracket straightening; the [integrality companion, Theorem 1.1](https://arxiv.org/pdf/0909.3242#page=1) treats degree-one defining relations for at least eight labels over a base inverting 3. [Lehrer–Zhang, Brauer category and invariant theory](https://ems.press/journals/jems/articles/12579) addresses tensor-functor kernels and centralizer relations; those assertions are not a torsion-order calculation for six-label literal bracket powers at this non-inverted prime. The proof uses the classical relations and does not improve those presentation theorems. The specific finite certificates are a nontrivial extension relative to the established base, with worldwide originality unresolved.

The next decisive question is whether these fixed 431 entries satisfy the entire mixed-characteristic coefficient recurrence for **every** further 3-dilation, or whether a first scale spoils it. A finite repeated witness, even at a large degree, is not that induction. Preserve frozen manuscript and readiness B. No external review, publication, or physical Yang–Mills inference.

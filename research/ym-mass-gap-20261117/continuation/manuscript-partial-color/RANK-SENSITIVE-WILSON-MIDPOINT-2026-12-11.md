# A rank-sensitive Wilson midpoint bound without a hard-cap logarithm

December 11, 2026 UTC · Track B addendum to frozen Theorem 2, with a Track A scope check · base d8a31d8f2048b660eef44402620a9dc4fcad9d71. Manuscript unchanged; no claim of priority.

**Result.** On the same actual isotropic Wilson SU(2) pages, a soft cutoff J≪√β pays a coupling-dependent price proportional to the square root of its exact Haar rank times β^(−3/4), per separated star. The result holds for the complete original low transfer band and the original thermal-period norm in the manuscript. For fixed cutoffs at logarithmic coupling it reduces the sufficient number of marks for polynomial mesh precision to order log(1/a)/log log(1/a). The Haar-fiber part of this power is sharp even on physical gauge invariants; no matching lower bound for the interacting transfer is claimed.

## 1. Set-up and the previously established dynamical input

Keep the exact hypotheses of [frozen Theorem 2](MANUSCRIPT.md#2-compact-wilson-soft-proper-subset-deletion). In particular keep the isotropic SU(2) law, compatible nondegenerate torus and exact marked geometry; for the original-period assertion require its even compatible N and log(2+β)/N≤B_0. Use T=R*R, Λ=||T|| and A=RR*/Λ on the genuine positive kinetic midpoint, with Z_N=Tr A^N. At each of the m separated stars choose one proper nontrivial subset, its crossing exposed elementary face p_i, and a possibly different inclusive highest-weight cutoff J_i≥0. Let P be the product of those commuting **different-star** orthogonal projectors and V=βΣ_i h(U_(p_i)), h=1−Re U. No new midpoint law or auxiliary kinetic heat is inserted.

Write X=R/√Λ. The [marked midpoint proof](MIDPOINT-ACTION-PROOF-2026-12-03.md) and [original-period repeated mark comparison, §1](../2026-12-03-actual-complete-cut-source-weighted-rare-midpoint.md#1-rare-midpoint-events-cost-their-full-exponent-at-the-original-period) give, for all s≥0, respectively

    || X* 1_(V>s) X ||_I ≤ d_I min{1, exp(C_I m−τ_I s)},
    I=operator norm, d_I=1;  or I=S_N, d_I=Z_N^(1/N).                     (1)

Here τ_I>0 and C_I≥0 are uniform under the applicable original hypotheses. This is the published bound of the current research branch at threshold K=s/m; use the Markov step before optimizing K. The “1” bound is positive operator order with X*X, using monotonicity of positive Schatten norms in the period case. The operator-norm version does not import the period restriction. The exact positive bridge, not an assumption of independent Wilson fields, is essential in both choices.

For 0<b<τ_I the positive layer decomposition gives

    ||X* exp(bV) X||_I / d_I ≤ [τ_I/(τ_I−b)] exp(b C_I m/τ_I).          (2)

Indeed e^(bV)=I+∫₀∞ b e^(bs)1_(V>s) ds, a bounded-operator integral at a finite regulator. Estimate the two pieces of (1) separately, splitting at s=C_I m/τ_I; the integrals sum to (2). This does not assume operator order against a differently tilted or normalized transfer. By polar decomposition, the nonzero spectral data of X* exp(bV) X agree with those of A^(1/2) exp(bV) A^(1/2) on the physical positive support. Equivalently

    || exp(bV/2) A^(1/2) ||_(I square root)² = ||X* exp(bV) X||_I,

where “I square root” means operator norm for I=operator norm and S_(2N) for I=S_N. This uses the original X and the same normalization; no inverse near physical zero spectrum is needed.

## 2. Insert a continuously weighted Haar estimate, not a threshold

Put d(J)=Σ_(n=0)^J(n+1)²=(J+1)(J+2)(2J+3)/6 and I_λ=∫_SU(2)e^(−λ h(w))dw in probability Haar. The established crossing-face pivot coordinates from Theorem 2 turn P into a tensor of ordinary central Peter–Weyl projectors in the active link variables. At fixed passive variables the exposed face price is a translated or inverted copy of h in each separate pivot, and the active reproducing diagonal is exactly ∏d(J_i). Cauchy–Schwarz in this finite range, followed by integration over the active and then passive variables, therefore gives

    ||P exp(−bV/2)|| = ||exp(−bV/2)P||
                      ≤ ∏_i [d(J_i) I_(bβ)]^(1/2).                     (3)

This estimate is on the original Haar Hilbert space, hence on its invariant subspace; it asserts no product structure under the actual Wilson measure. It keeps the true midpoint field V, including exceptional configurations, through the exact algebraic insertion exp(−bV/2) exp(bV/2)=1. Neither factor may be dropped on its own.

For the positive band Π_u=1_[e^(−u),1](A), use A^(−1/2) only on Π_u. For 1≤ℓ≤N/2, apply Schatten Hölder in

    P A^ℓ = (P exp(−bV/2))(exp(bV/2) A^(1/2)) A^(ℓ−1/2),

with reciprocal powers 1/(2N)+(ℓ−1/2)/N=ℓ/N. Together (2)–(3), using b fixed below the relevant τ_I, prove

    ||P Π_u|| ≤ e^(u/2) ∏_i [C_op d(J_i)^(1/2) β^(−3/4)],
    ||P A^ℓ||_(S_(N/ℓ)) / Z_N^(ℓ/N) ≤ ∏_i [C_B d(J_i)^(1/2) β^(−3/4)].  (4)

Each right side can be capped at one. Here I_(bβ)≤C_b β^(−3/2) for β≥1 from SU(2) angle Haar (2/π)sin²θ dθ and 1−cosθ≥2θ²/π² on [0,π]. Constants from (2) are absorbed once per mark, m≥1. The same argument at ℓ=1/2 gives the S_(2N) statement without the last blank factor. In particular the corresponding one-step defect X*P X on the original site slice has normalized S_N cost at most the **square** of the second product. This is the existing genuine kinetic-step placement, not two borrowed steps from the sources.

For β comparable to log(1/a) and J_i+1≤C_J β^(1/2−δ) with fixed 0<δ≤1/2, (4) gives a product ≤[C β^(−3δ/2)]^m. To attain a prescribed polynomial precision even after polynomially many cuts or polynomial source prefactors, choosing m of order log(1/a)/log log(1/a) now suffices on the qualifying pages, with its proportionality constant chosen for those budgets. The estimate applies only when those separated marks and the untouched original clocks and signed-source windows are admissible; it does not assert all cut placements are allowed. Feed (4) into the existing [relative-band estimate](RELATIVE-LOW-BAND-PRIORITY-2026-12-10.md) or the original signed Hölder estimate without altering their hypotheses. For J proportional to √β it instead recovers the previous constant-per-mark regime. The refinement is quantitative for subthermal cutoffs. It is not a different large-deviation law or an inference of spectral gap.

## 3. The weighted Haar power already has physical gauge-invariant witnesses

With probability Haar write χ_n for the SU(2) character and K_J(U)=d(J)^(-1/2)Σ_(n≤J)(n+1)χ_n(U). By character orthogonality it has unit L² norm. The wave function ψ=∏_i K_(J_i)(U_(p_i)) belongs to the gauge-invariant midpoint Haar space and satisfies Pψ=ψ: the functions are characters of actual loops, each exposed face contains precisely its one pivot, and different exposed faces are edge-disjoint and do not intersect another selected pivot. Conditional Haar on every pivot makes these variables uniform and separate for this calculation.

For J+1≤c₀√β take a cap θ≤c₁/√β with c₁ fixed small enough that (J+1)θ≤π/2. From χ_n(θ)=sin((n+1)θ)/sin θ, the elementary sine bound gives K_J≥(2/π)√d(J) there. The weight exp(−bβ h) is bounded below on the cap and the cap has Haar mass comparable to β^(−3/2). Evaluating ||exp(−bV/2)ψ|| therefore gives a lower bound ∏_i [c_b d(J_i)^(1/2) β^(−3/4)] with constants fixed in the stated cutoff range. Alongside (3) this pins the Haar component of the mechanism, even after gauge projection. **It is not** a lower bound on ||P Π_u|| or on the periodic compression defect; ψ is not shown to be in a low band or a typical midpoint state.

## 4. Claim and literature boundary

| Closest primary result | Established input | What it does not supply here |
|---|---|---|
| [Draper–Gupta §§3.2–3.3, (43)–(54), §4.1, (62)–(63), §5](https://arxiv.org/html/2610.23681v1) | Exact site-seam projectors/relative irrep and site-singlet weights; numerical anisotropic SU(3) ground-state measurement and discussion of cutoff. | Their seam operator can read an adapted proper-color projection at its stated site position. It does not give a uniform original isotropic SU(2) half-step norm, or (4) for every low eigenvector and the intact thermal period. |
| [Burbano–Bauer Appendix C.3.1, (293)–(297)](https://arxiv.org/html/2409.13812v2) | Exact translation of group actions and electric content between virtual point-split graphs. | The graph identification is shared prior art, not an ordinary extra kinetic heat or the interacting exponential moment (1) on the original dynamics. |
| [Brydges–Fröhlich–Seiler I, §2.4, Theorems 2.8, 2.10](https://repo-archives.ihes.fr/FONDS_IHES/I_Prepublications/FROHLICH/1978-1980/P_78_237/P_78_237_web.pdf#page=41), [Faria da Veiga–O’Carroll, Theorem 4 and §6.5](https://repositorio.usp.br/directbitstream/ef6d3c36-bb3e-4609-acf3-305a632492f3/3265110.pdf#page=23) | Periodic dissemination and bounds on specified local plaquette marks/generating functions in their stated laws. | The reflection step is credited. The complete, positive kinetic-half-step endpoint-relative estimate is needed to place the operator mark in the original compact transfer; local site-field bounds alone do not establish (1). |

The operator layer identity, finite kernel estimate and polar/Hölder consequences are direct classical mathematics once the actual midpoint bound is paid. Their combination gives a checked quantitative refinement of frozen Theorem 2; it is **not** a standalone novelty claim. The actual interacting, positive-half-step rare-input theorem remains the research candidate for priority verification. No conclusion about the typical retained neutral sector, absolute stress-trace weight, inverse-5/2 summability or mass gap is obtained. Readiness remains B.

**Verification.** [Fixture](verify-rank-sensitive-wilson-midpoint.mjs): 40 exact integer moment-layer comparisons with a noncommuting midpoint matrix, 320 independent cyclic spectral traces, and 500 exact Haar rank checks. Explicit angular quadrature checked 12 weight scales and 64 normalized Haar kernel cases (numeric checks, not proof). The analytic estimates above establish the stated constants and scaling. No separate referee or priority claim.

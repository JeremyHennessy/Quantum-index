# Cox-ring reduction, exact finite reproduction and attribution audit
December 3, 2026 UTC. Research-only additive review. Pinned research baseline d8d35dae37dbad4ab2daf7c32b5149cdb4715188. Frozen manuscript blob e7f43f486474844b83e1dbc1599d4c965edf3e2d. No change to the frozen paper, readiness B, production, or the ongoing research branch. No priority announcement.

## Decision
The uncertainty step is directly established; the interacting finite Wilson midpoint and same-original-period signed deletion remain potentially nontrivial extensions, priority unresolved. The simultaneous invariant-space problem is exactly reducible to a graded quotient of a published Cox ring. This is a substantial narrowing of the mathematical novelty question, not a new presentation of that ring or a proof that the asymptotic rank is already published.

## 1. Direct prior-art implication for the transfer theorem
Alagic and Russell, [Uncertainty principles for compact groups](https://arxiv.org/pdf/math/0608702), Illinois J. Math. 52(4), 1315–1324, DOI [10.1215/ijm/1258554365](https://doi.org/10.1215/ijm/1258554365), Theorem 1 and the immediate consequence on preprint pp. 1–2. Inspected the theorem and its definitions on both actual pages. Their Hilbert–Schmidt identity for a multiplication operator and a translation-invariant operator implies, with probability Haar and a finite-rank Peter–Weyl projection P_J,
```
||1_E P_J||_op² <= ||1_E P_J||_HS²
                 = Haar(E) sum_{j=0}^J (j+1)².
```
Apply on SU(2)^m active pivots, with each inactive Haar fiber fixed. The rank is the product of the individual ranks. Taking the essential supremum of the fiber operator bound proves the stated uncertainty input on the direct integral. No independence of actual Wilson fields is needed or implied. This is established harmonic analysis, not original research. Neither author's name occurs in the pinned core or LITERATURE.md; explicitly credit the theorem in the next candidate revision.

The remaining potentially distinct input is the geometry of the proper-subset gauge-compatible pivots together with an actual interacting Wilson midpoint marked-action tail bound uniform under the stated conditions and the full original-period normalized Schatten estimate. The min–max comparison, polar isometry, Hölder and telescoping consequences are standard tools. Review the dependency chain for direct implications of established reflection/chessboard, weak-coupling action and transfer estimates before claiming novelty. Do not describe this as a new abstract uncertainty or Ritz theorem.

## 2. Exact reduction of the simultaneous survivor dimension to an existing graded algebra
Work over C. Let X be the symmetric GIT quotient (P^1)^6//SL2 (the Segre cubic), L=O_X(1), Y=bar M_{0,6}, rho:Y->X the classical resolution, and D=rho^*L. The invariant space H_n is H^0(X,L^n) = H^0(Y,nD) by normality and proper birational descent. In the Kapranov model, Y is the blow-up of P^3 at five frame points, then of the ten joining lines; D=2H-sum_i E_i. See Dolgachev [Corrado Segre and nodal cubic threefolds](https://arxiv.org/pdf/1501.06432), section 2, pp. 3–4, and Castravet [The Cox ring of bar M_{0,6}](https://arxiv.org/abs/0705.0070), notation 1.2–1.3. Classical identification: 15 two-mark boundary divisors delta_ij map to planes, ten unordered 3+3 boundary divisors delta_S map to nodes.

For 0<=K<n define a=n-floor(K/2) and b=ceil((3n-K)/2). Denote by x_ij and x_S the canonical Cox sections of those boundary divisors. The single-cut identifications in SEGRE-COLLISION-IDEAL-IDENTIFICATION-2026-12-03.md and FIVE-POINT-TRIPLE-PULLBACK-AND-SIX-CUT-RANK-2026-12-03.md give the following exact section subspaces:
```
U_ij = x_ij^a H^0(Y,nD-a delta_ij)
V_S  = x_S^b H^0(Y,nD-b delta_S).
```
For the pair, vanishing to a along the generic plane equals the generic two-point bracket order; the strict boundary divisor is its birational transform. For the triple, blowing up the ordinary node measures the same order: its tangent cone is the irreducible rank-one quadric, so a nonzero leading homogeneous class cannot vanish identically on the exceptional quadric. Thus the divisorial valuation equals local maximal-ideal order for the sections in question. Equivalently use the exact five-point pullback line-ideal order already verified. The parity-adjusted inclusive threshold is b; if the soft triple range is empty, this section space is zero. No assumption that ordinary homogeneous powers on the singular cubic give the right section space.

For a smooth Y, multiplication by the canonical section of an effective Cartier divisor to its prescribed power identifies the indicated section space with the image of the vanishing subspace. Cox(Y) is Pic(Y)-graded, with each homogeneous piece a global section space. Form the homogeneous ideal
```
I_{n,K} = ( x_ij^a : 15 pairs ) + ( x_S^b : 10 unordered triples )
          in Cox(Y).
dim W_{n,K} = dim_C [ Cox(Y)/I_{n,K} ]_{nD}.
```
Indeed the nD component of the first ideal is exactly the sum of the 15 ranges, and similarly for the triples; the perpendicular complement has dimension equal to the vector-space quotient. Singleton restrictions vanish for K<n. Complementary triple cuts appear only once. Noncommuting projections are not diagonalized or counted by unrestricted inclusion–exclusion. This is an equality of dimensions, not a physical Hilbert-space isometry or spectral claim.

Castravet's Theorem 1.4 (2009, Trans. AMS 361, 3851–3878, DOI [10.1090/S0002-9947-09-04641-8](https://doi.org/10.1090/S0002-9947-09-04641-8)) gives the 25 boundary and 15 Keel–Vermeire generators. Bernal Guillén and Maclagan [A presentation for the Cox ring of bar M_{0,6}](https://arxiv.org/pdf/1712.08193), v1 2017, Theorem 1.1 pp. 1–2 and section 2 p. 3, give the full 225-relation presentation and the Picard grading. Those primary pages were inspected. Thus our rank is a specified homogeneous Hilbert function of that already known 40-variable presentation with additional boundary powers. This is not a sheaf quotient on Y (taking global sections of a sheaf sum instead would lose the degreewise rank), and is not a single ordinary fat-point intersection. The generators and relations are not our contribution. Neither a closed quarter-cutoff asymptotic nor an existing direct theorem giving our quantitative interval has been established by this reduction.

## 3. Independent exact computation using the known Cox generators
The companion script verify-cox-boundary-power-quotient.mjs independently computes the target degree without implementing all 225 relations. This uses their concrete section realization in the classical five-point model and exact integer polynomial coefficient rank over Q (fraction-free elimination with gcd normalization). The known Cox generator theorem ensures completeness of the monomial spanning set.

Use q1,...,q4 coordinate frame points and q5=(1,1,1,1). The 15 exceptional generators are the five E_i and ten E_ij, which contribute their respective formal divisor coordinates and no ordinary polynomial factor. The remaining ten boundary-plane generators have degree H-sum_{i in t}E_i-sum_{ij in t}E_ij and polynomial either one coordinate or a difference of the other two coordinates. The 15 Keel–Vermeire generators have degree 2H-sum_i E_i-sum_cross E_ij for a pair-pair matching among four of the five points, with the remaining point paired with mark six. Their polynomials are recovered from the five point constraints and four crossing-line constraints; after vanishing at the endpoints, checking their sum tests the remaining quadratic coefficient on the line. The script independently verifies rank five of each six-coefficient homogeneous linear constraint system, then finds a nonzero integer solution. Signs/scalars do not affect the section span.

Enumerate all products of the 25 positive-H generators of total H-degree 2n. For each product with deficits d_i and d_ij in the point and line coordinates, the unique remaining exceptional exponents required by grade nD are e_i=d_i-n and e_ij=d_ij. Keep precisely nonnegative exponents. The product lies among the ideal monomial generators exactly when a plane exponent or e_i >= a or an e_ij >= b. Here this phrase refers to divisibility of the representing monomial, not an individual polynomial membership test; the span of all such products equals the homogeneous ideal image even with relations. Compute exact ranks of the complete and removed spans in degree 2n of the ordinary polynomial ring. The small fixed n<=4 means the base-64 exponent encoding has no carries. No finite field rank inference or numerical tolerance is used.

| n | K | Ambient | Removed rank | Survivors | Allowed monomials | Soft monomials |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0 | 5 | 5 | 0 | 30 | 15 |
| 2 | 0 | 15 | 15 | 0 | 475 | 70 |
| 3 | 0 | 34 | 29 | 5 | 5190 | 120 |
| 4 | 1 | 65 | 55 | 10 | 43615 | 205 |

These four rows reproduce the earlier exact bracket calculations in EXACT-ALL-CUT-RANK-2026-12-03.md using a different representation and the published generators. The computation verifies only these small cases and the generator construction in this fixture, not a general growing-cutoff theorem. No claim that the new calculation itself is original or publishable.

## 4. Research priorities and disposition
* First, use the exact Picard-graded quotient above to look for known multigraded Hilbert-function, powers-of-boundary-ideal, syzygy or asymptotic results that imply the full mixed rank theorem. Do not claim that the 2017 presentation solves the explicit moving-grade asymptotic by itself.
* The latest research checkpoint already contains an any-six-of-ten triple-only directness theorem in the quarter regime and a near-equal-label extension. Preserve these. The precise remaining mathematical task is the ten-triple and mixed pair/triple system at growing K/n=1/4, not more small isolated cases.
* For the operator theorem separate the direct Alagic–Russell implication from actual compact interacting midpoint and repeated normalized signed-source estimates. Compare with exact seamed representation observables and reflection-positive dissemination. The Draper–Gupta preprint [arXiv:2610.23681](https://arxiv.org/abs/2610.23681) was confirmed via its primary abstract, but neither its HTML nor PDF could be retrieved in this pass; its complete theorem-level comparison remains pending. Do not infer novelty from inaccessibility.
* [Ciavarella et al., Quantum 10, 2216 (2026)](https://doi.org/10.22331/q-2026-09-24-2216) explicitly concern high-electric truncation uncertainties, with Schwinger and compact U(1) examples in the abstract. This is relevant prior work, not a direct identification of low SU(2) proper-subset deletion. Abstract-level scope only in this pass.
* Preserve the frozen mathematical pass as an internal result and readiness B. An additional proof check should review the new algebraic reduction, and a qualified literature review must assess whether the remaining quantitative bounds follow routinely from the published algebra/transfer machinery. No comprehensive textual similarity scan or originality certification was performed. No external contact, submission, or public announcement.

See PROPOSED-ATTRIBUTION-REVISION-2026-12-03.md for strictly additive editorial suggestions.

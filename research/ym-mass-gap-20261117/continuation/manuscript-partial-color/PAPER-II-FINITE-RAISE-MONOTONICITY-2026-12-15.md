# Paper II: finite-label monotonicity across the entire literal-quarter family

December 15, 2026 UTC · Track B · additive companion. Base 5ed83ebea30d78ea4dd4a6ce8fa976db61ffeca6. Internal mathematical and exact arithmetic review, not an originality or external peer-review verdict.

The [eleven-cut manuscript](PAPER-II-ELEVEN-CUT-MANUSCRIPT-2026-12-14.md), §3, proves strict increase of the **limiting** survivor fraction with each of its two raised labels. It expressly leaves finite-label monotonicity open. This companion closes that narrower quantitative question at every admissible finite size.

**Theorem (using the existing literal-quarter rank theorem).** Fix an integer \(n=8q+r\), \(q\ge1\), \(0\le r\le7\). For the eleven specified cuts and either highest-weight cutoff \(2q\) or \(2q+1\), write \(S(x,y)\) for the common-kernel dimension divided by the uncut invariant dimension at raises \((\delta,\varepsilon)=(x,y)\). On the entire integer grid \(0\le x,y\le q\), the fraction strictly increases under either one-step raise. For \(x>y\), \(S(x,y)>S(y,x)\): the larger raise belongs at \(a\), the leaf shared by the two chords. At each fixed finite \(n\) the minimum and maximum are therefore attained uniquely at \((0,0)\) and \((q,q)\), respectively. This statement concerns a **fraction**, with its actual changing denominator, not monotonicity across \(n\), arbitrary carrier labels or physical energy.

## 1. Exact fractional extension and chamber proof

Let \(A\) and \(D\) be 96 times the survival and uncut dimensions, respectively, continued to real \(x,y\) by the signed truncated-polynomial formula in §3. For each matching and each of the 64 subsets form
\[
\theta=a q+b r+c x+d y+e.
\]
Start with six degrees \((8q+r,8q+r,8q+r+2x,8q+r,8q+r,8q+r+2y)\). Subtract \(7q+r+x,\ 7q+r+y,\) or \(7q+r\) from both endpoints of a matching edge, as required by its literal cut. Add one to each residual degree; take half of the signed sum, negative at the subset vertices. The weight is \((-1)^{|M|+|J|}\); for \(D\), restrict to the empty matching. Grouping identical forms gives 115 nonzero terms for \(A\), 20 for \(D\), with 1, 11, 22, 4 matchings by size. The exact contribution on an active chamber is \(w(4f-f^3)\), where \(f=2\theta\). This verifies the factor 96 and keeps the finite linear part of the weight formula rather than replacing it by the volume limit.

Set \(t=q-1\ge0\), \(h=(q+1)/2\). In the half \(x\ge y\) use the triangles with vertices
\[
 ((0,0),(q,0),(q,1)),\quad
 ((0,0),(q,1),(h,h)),\quad
 ((h,h),(q,1),(q,q)).
\]
Reflect them for \(x\le y\). They cover the square. At \(q=1\) the degenerate triangles give only redundant tests. For each of the eight residues \(r\), the three vertex values of \(2\theta\) are affine in \(t\). In every case all six coefficients are nonnegative, or all six are nonpositive; zero forms are harmless. This checks the chamber selection for the **unbounded** range \(t\ge0\), including the translated finite-size wall \(x+y=q+1\). It is not a sign test at sampled \(q\).

Write \(u,v\) for two barycentric coordinates. On an active triangle compute exact polynomials for \(D\), \(N_x=(\partial_x A)D-A\partial_x D\), and \(N_y\) by the same rule. The derivatives are taken in physical label coordinates before pulling back, not by differentiating the barycentric map. For \(p=\sum p_{jk}(t)u^jv^k\) of degree at most \(d_0\) in \(u,v\), its coefficient in the degree-\(d_0\) Bernstein basis at \((i,j)\), multiplied by \(d_0!\), is
\[
 \sum_{\alpha,\beta}p_{\alpha\beta}(t)
 (i)_{\underline \alpha}(j)_{\underline \beta}(d_0-\alpha-\beta)!.
\]
This follows by taking factorial moments of two counts in a multinomial with probabilities \(u,v,1-u-v\). Use degree three for \(D\), degree five for the derivative cross-products. Every resulting coefficient is a polynomial in \(t\) with nonnegative integer coefficients. Over every triangle, residue and coordinate, the smallest constant coefficient in each family is:
 
| Certificate | Minimum constant coefficient |
|---|---:|
| \(3!\) Bernstein coefficients of \(D\) | 212,544 |
| \(5!\) Bernstein coefficients of \(N_x\) | 5,003,919,360 |
| \(5!\) Bernstein coefficients of \(N_y\) | 2,933,637,120 |

Thus the denominator and both piecewise derivatives of the fraction are strictly positive. The truncated-polynomial extension is continuous on the walls; no derivative agreement across the finite linear term's kink is required. On a coordinate segment, integrate one-sided chamber derivatives over the finite partition (or use a chamber restriction when the segment lies in a face). This proves strict increase including both grid endpoints.

The uncut dimension is symmetric by permuting \(a,d\). On the three triangles \(x\ge y\), apply the same degree-three test to \(A(x,y)-A(y,x)-2(x-y)\). All 1,200 stored power coefficients of its Bernstein polynomials are nonnegative; vanishing along the diagonal is allowed. This proves strict preference off the diagonal without assuming a finite version of the limiting placement formula.

## 2. Checked interfaces and limits

- The formula is applied only to the exact literal quarter family, not inferred from generic ideals, radical geometry or a fit to arithmetic. In the base theorem, coprime *individual* brackets give each matching intersection, not saturation of the sum. The relative spoke/chord/center long exact sequences in Appendix A.4 supply full rank; links plus that rank are needed for heredity. Full rank by itself would fail to imply the subfamily result for three distinct lines and their enclosing plane.
- The [weighted finite rank-one replay](PAPER-II-FINITE-EXCEPTION-REFEREE-2026-12-15.md) and [alternate small chain](PAPER-II-ALTERNATE-SMALL-CHAIN-REFEREE-2026-12-15.md) pay separate finite onset pieces of the *input* rank theorem. The present result is not a new review of its entire noncentral analytic descent. A modular rank lower plus exact adjacent-rank saturation is sufficient for finite exactness, but a modular rank failure alone gives no characteristic-zero upper bound.
- [The certificate](verify-paper-ii-finite-raise-monotonicity-2026-12-15.mjs) constructs the polynomials and signs with integer arithmetic, checks every coefficient, and separately reconstructs invariant dimensions by Clebsch–Gordan fusion in 16,416 actual matching terms over 432 grid points. An additional direct finite difference cross-check checked 83,200 neighboring comparisons through \(q=24\). The all-\(q\) result relies on coefficient positivity, not extrapolation from either finite sample.
- [Mandini, Theorem 3.4](https://arxiv.org/abs/0811.4062) supplies the polygon-volume term for individual large-label invariants, not the finite quotient's sign. [Maszczyk, Theorem 1 and Corollary 1](https://arxiv.org/pdf/0811.3997#page=3) supplies exactness given distributivity, not positivity of a finite rational ratio with changing carrier dimensions. Neither result alone gives the finite comparison here. This is a graph-specific quantitative extension of the existing manuscript, not a novelty claim for the general Bernstein method or proof of scientific priority.
- No all-25 extension, larger cutoff, gap, source-weight estimate, calibrated stress moment, or external review. The higher-cutoff homology control remains outside the theorem. The frozen manuscript and readiness B are unchanged.

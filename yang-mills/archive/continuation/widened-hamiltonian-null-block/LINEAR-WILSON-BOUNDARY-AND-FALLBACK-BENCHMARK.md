# Fixed-boundary Gaussian comparison and straight-path failure benchmark

Companion to [the Gaussian Euclidean blocked-curvature tail](LINEAR-EUCLIDEAN-BLOCKED-CURVATURE-TAIL.md) for the derivative of the [v7 cutoff average (35)](https://hexagonmath.org/pdf/2610.00341v7#page=193). All probability assertions here concern the linear Gaussian theory or an explicitly hypothetical transfer criterion. Nothing identifies the interacting compact law with that reference.

## Arbitrary fixed tangential data: center around the actual minimizer

On a finite open box fix any real tangential boundary links, and keep only included plaquettes as in the Wilson cell. Let F_* be the included curvature from any extension. Write D_0 for the coboundary from free-edge variations to included plaquettes. The curvature of the unique minimizing affine image is F_min=(I−Π)F_*, where Π projects onto im D_0; it is independent of the chosen extension. Fix the Gaussian normalization on (ker D_0)^⊥. The centered included curvature is then a Gaussian with covariance β^−1 Π, because the minimum curvature is orthogonal to D_0 variations. This uses no bound on prescribed values and claims no bound on F_min.

Whenever all b-shifted squares supporting the smeared test lie within the box, its free fluctuation is obtained from the same coefficient array; deleting pure-boundary faces only removes deterministic contributions. Every scalar centered test has variance at most 1/β, and any signed sum of s tests with disjoint fine coordinate supports has variance ≤s/β. This is the same proof as in the periodic reference, with Π replacing the periodic projection. In particular the centered joint-tail calculation survives this boundary conditioning.

## A straight fallback does not inherit the uniform variance

On a fine four-dimensional periodic torus of side at least 2b, let J be the oriented length-4b boundary current of one b×b straight square. Its edges are distinct, so ||J||²=4b, and J=d*F_square for the oriented square surface. Hence J belongs to (ker d)^⊥ and vanishes on all null directions. The Fourier symbol of d*d on the orthogonal slice is the scalar λ(q)=∑_{i=1}^4|e^(iq_i)−1|²≤16: this is the squared norm of exterior multiplication by the fine gradient on its orthogonal complement. Thus the scalar linear circulation has variance
```
β^(−1) <J,(d*d)^(−1)J> ≥ b/(4β).
```
The reference comparison of smeared versus straight is unconditional on the periodic Gaussian. In particular it is not a lower bound for the actual fallback taken on a rare event, which would itself change the law. It rules out treating an uncontrolled straight fallback as if it were another scale-uniform Gaussian linear test.

## A concrete transfer criterion (still open for compact Wilson)

Suppose actual coarse observables Y_i and reference G_i are placed on a common space, and fixed centered tolerances are chosen so that |Y_i|>ρ implies either |G_i|>ρ/2 or a named failure A_i (e.g. a cutoff fallback or a remainder exceeding ρ/2). Suppose further that each specified separated s-subset has Gaussian tail intersection ≤q_G^s and failure intersection ≤q_A^s. No independence between reference and failures is needed. For any separated n-set on which all Y_i exceed ρ, at least ceil(n/2) of the reference tests must exceed ρ/2, or at least that many failures occur. A subset union gives the bound 2^n(q_G^ceil(n/2)+q_A^ceil(n/2)). This can be substituted in the connected-set witness argument. Polynomially decaying q_A and q_G would yield constant cluster-size control at the corresponding scales. Marginal fallback estimates alone do not supply this hypothesis.

The exact Gaussian comparison therefore points to two distinct compact-Wilson tasks: match the centered smeared fluctuations on the good region, then bound intersections of fallback/remainder failures. It does not establish either comparison, and supplies no construction of the continuum law.

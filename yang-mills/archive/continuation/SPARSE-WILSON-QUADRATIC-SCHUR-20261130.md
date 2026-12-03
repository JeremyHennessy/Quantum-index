# Exact quadratic term of the full sparse Wilson elimination

30 November 2026. This separates the generated order-β interactions found in [the flat-exterior test](FLAT-EXTERIOR-GENERATED-INTERACTION-20261130.md) from the residual of the first actual Wilson elimination. Same full reflected side-four layout on periodic L=2^m≥8 and all retained edges at identity.

Let D be the oriented plaquette coboundary on real link coordinates in one tangent color at identity, and split its columns D_I,D_E into the two-link editable pairs I and exterior E. At the flat configuration each color has initial quadratic action (1/2)||D_I x+D_E e||². This is because the first-order plaquette Lie-algebra variable is the oriented real edge sum and the quadratic deficit of its half-trace is half its squared length. Let H=D*D. In the fixed positive direction orientation H_II is a direct sum of blocks H_0=[[6,−1],[−1,6]]: each edge occurs in six faces and the two shared positive-oriented links have opposite signs in the single common face. Distinct pairs have no common face.

## Schur complement, signs, locality, and null modes
Eliminating x at quadratic order gives
```
x_* = −H_II^−1 H_IE e,
H_eff = H_EE − H_EI H_II^−1 H_IE
      = D_E* (1−Π) D_E,   Π=D_I(H_II)^−1 D_I*.
```
Since Π is an orthogonal projection, 0≤H_eff≤H_EE as quadratic forms. Globally each face involves four edges and each edge occurs in six faces, so ||D||²≤24, independent of L. The same norm ceiling holds for H_eff. The flat directions are not diagnosed by a lower bound on H_EE: exactly, H_eff e=0 if and only if there exists an editable extension x with D_I x+D_E e=0. This includes restrictions of exact gauge gradients and harmonic flat modes of the original torus. The formula alone provides no positive volume-uniform gap on the physical orthogonal complement.

The subtractive term is a sum by stencil: for c_i=(c_1,c_2)=(H_IE e) on the i-th pair, its quadratic value is (6c_1²+2c_1c_2+6c_2²)/35. Exterior coordinates need not have shared a microscopic face to couple, but each new pair of coordinates in this expression belongs to the exterior of a single eleven-face stencil. This is finite-range on the old geometry for one pass. The example linking opposite private staples in the previous note is one such entry of H_eff. It is not an additional rare correction.

## Hessian of the exact effective Wilson action, not just a formal Gaussian
Define normalized effective action S^eff_β(e)=S_ext(e)−(1/β)Σ_i log Z_i(e) with the exact Haar integrals from [the exterior integration note](EXACT-EXTERIOR-ELIMINATION-20261130.md). At e=0 its Hessian in three colors is H_eff⊗Id_3+O(β^−1/2) in operator norm, with a constant independent of L. This is a statement at the identity background and for a single pass.

To see this, in any one stencil differentiate the positive finite-dimensional integral twice:
```
∂²[−β^−1 log Z_i] = E_β[∂²_e S_i] − β Cov_β(∂_e S_i,∂_e S_i).
```
The exterior gradient is evaluated at e=0. At that point each S_i has a unique nondegenerate minimum x=0 in local vector coordinates. Its quadratic block is H_0⊗Id_3, and Taylor expansion plus the compact tail gives E|x|^k=O(β^−k/2) for k=1,2,3,4. The scaled second moment is (H_0^−1⊗Id_3)+O(β^−1/2). For the error bound, shrink the coordinate ball until both the actual deficit and Gaussian quadratic are bounded below by c|x|²; after x=u/sqrt(β) the mean value estimate for the two exponentials bounds their difference by C β^−1/2 |u|³ exp(−c|u|²), and the smooth Haar Jacobian differs from its constant by at most C|u|/sqrt(β). Outside the ball the compact deficit gives exponentially decaying errors. This comparison holds for each weighted moment of degree at most two. The leading first moment is zero. For finite sets of local exterior coordinates, ∂²_e S_i = local H_EE+O(|x|), and ∂_e S_i = H_EI x+O(|x|²), since the flat configuration has zero first derivative. The moment estimates give the claimed local remainder, including the subtraction of the product of means. Each exterior coordinate lies in a uniformly bounded number of stencil supports (one can charge each occurrence to an incident face; there are six, and those stencil face sets are disjoint) and each support uses at most 44 edge occurrences. Therefore the sum of local error entries has a uniform row-sum bound and the same operator-norm order. No global saddle in dimension proportional to volume is used.

## Exact arithmetic replay
On a side-eight torus (16 pairs, 16,384 links, 24,576 elementary faces), use deterministic integer exterior entries ((593*i+11) xor (i shifted right twice)) mod 13 minus 6, with zero initial editable entries, in flattened coordinate order (x0 fastest, then x1,x2,x3, direction fastest within a vertex). Incidence was computed from oriented edge sums. The unrepaired ||D_E e||² was 1,359,062; the minimized value was exactly 47,534,404/35. Extending using the analytically specified integer numerator for x_*, then recomputing every face, recovers the same rational norm and zero editable gradient on all 32 edited edges, using integer arithmetic.

**Pass:** leading generated exterior bilinear interactions are now accounted for with a volume-uniform one-pass Hessian error at the flat background. **Not passed:** an error bound over typical or exceptional Wilson fields after many eliminations, an estimate at fixed physical size, or a mass gap. Next test: take the explicit Gaussian projection as the baseline and check whether the nonlinear remainder is small in a *specified physical observable* norm, rather than interpreting this flat-coordinate Hessian bound as a renormalization theorem.

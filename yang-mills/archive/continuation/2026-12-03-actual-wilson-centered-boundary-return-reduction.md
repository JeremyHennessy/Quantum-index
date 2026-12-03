# Exact reduction of the first Wilson interface return to a centered conditional boundary field

December 3, 2026. The previously verified [short open-link responses](2026-12-03-actual-open-link-boundary-return-two-sided.md) have order-one absolute loss. That does not say what survives normalization against the vacuum. Here a reversible ground-state transform identifies the remaining state-dependent second-order term as **multiplication by a conditional boundary field**, with an explicit Dirichlet error on the actual low band. This is a dynamical reduction of a declared interface term, not a bound on the centered field or a full-coupling mass statement.

## One side: exact endpoint identity

Let B be the original partially Gauss-projected side transfer, normalized by its unique top, with positive invariant ground vector Ω of L² norm one. On the fully invariant subspace its neutral restriction is D. By the ground-state transform, B acts as a reversible Markov kernel K on the stationary measure μ=dHaar·Ω²: use λ_top-normalized B, K(U,dV)= B(U,V) Ω(V)dV/Ω(U). For invariant vectors the transformed operator is the corresponding D. No stationary replacement of a finite-period native trace is made here: the interface coefficient itself uses the actual two component vacua.

The [open-link operator](2026-12-03-actual-wilson-interface-first-neutral-return.md) G(k) is exactly the k-step B kernel multiplied by
```
w(U,V)=Re[u(U)^* u(V)].
```
This follows by the matrix slot contraction of the open-link multiplication on the two ends of B^k. The two spatial link endpoints have the stated residual boundary gauges. The simultaneous residual root action preserves both the stationary pair and w, so m_k(U)=E[w(U,U_k)|U] is neutral. Also |w|<=1, w(U,V)=w(V,U); its conditional mean need not have a sign. Work in the Doob coordinates (physical vectors are multiplied by Ω to return to the original Hilbert space). For any invariant complex f,g the symmetry of the actual stationary endpoint pair gives the exact equality
```
<f,G(k)g> - <f,M_(m_k) g>
 = -1/2 E_mu [ w(U_0,U_k)
          (conj(f(U_0))−conj(f(U_k))) (g(U_0)−g(U_k)) ] .
```
Expand the product and reverse the endpoints in the two swapped terms; this is the reversible jump-form identity, with a signed multiplier and no positivity claim for the difference. Since (1/2) E|f(U_0)−f(U_k)|²=<f,(I−D^k) f>, the error absolute value is bounded by the geometric mean of the two exact neutral Dirichlet costs. Thus this step costs order k a√(E_f E_g) on bounded-energy bands, not a square root of a single endpoint displacement. It keeps the actual exterior-dependent conditional mean instead of treating the open-link response as scalar.

## The original first return after both vacua and the duration sum

For one crossing face use D=D_L⊗D_R on the original all-crossing-trivial sector, and the product of the two stationary endpoint laws at the zero interface. The exact factor G_L,p(k)⊗G_R,p(k) has weight w_L w_R and conditional mean m_L,p,k m_R,p,k. The same identity and Dirichlet bound hold with the product neutral D; independence here is the exact zero-interface factorization in the second-order calculation, not independence of two regions in a filled Wilson slice.

Let r_0=κ_1², r_λ=κ_1²/λ, where λ is a designated eigenvalue of D in the actual physical band E<=E_* and above the other crossing sectors. The coefficient E_λ/λ from the [first closed-return theorem](2026-12-03-actual-wilson-interface-first-neutral-return.md), before removing the deformed vacuum, is (β²/8) times the projection of the sum over marked faces of
```
w_p² [ I + 2 Σ_(k>=1) r_λ^k G_L,p(k)⊗G_R,p(k) ] .
```
Here w_p denotes the real activation weight, not the endpoint function. On the full neutral space define the exact positive operator
```
F_r(D)= Σ_(k>=1) r^k (I−D^k)
      = r(I−D) / [(1−r)(1−r D)],   0<r<1 .
```
The second equality is spectral calculus on one bounded positive contraction. Sum the endpoint errors with Cauchy–Schwarz in k, not a raw source sup envelope. For a fixed face the difference after replacing the entire length-weighted pair by its conditional multiplication has form bound
```
2 <f,F_(r_λ)(D) f>^(1/2) <g,F_(r_λ)(D) g>^(1/2).
```
In a physical low band with a beta→0 this is O(a E_* beta²)||f||||g||, since 1−r_λ>=c/beta and 1−D<=1−exp(-aE_*) there. The fact that the true λ may be highly degenerate does not affect this estimate.

Let b_i(p,k)=E_(μ_i) m_i,p,k for the left and right side. The actual vacuum expectation of the product factor is exactly b_L b_R, since G_i(k) acting on the vacuum in Doob coordinates acts on 1. The deformed vacuum's second-order coefficient therefore subtracts the same series with r_0, not with r_λ. Changing just those scalar weights costs at most
```
2 Σ_(k>=1) (r_λ^k−r_0^k)
 = 2 (r_λ−r_0)/[(1−r_λ)(1−r_0)]
 = O(a E_* beta²).
```
The first equality uses λ≤1, the bound uses |b_L b_R|<=1 and the genuine low physical band. The contact identity term cancels exactly.

Consequently, after factoring β²/8 out of the **vacuum-relative logarithmic eigenvalue coefficient**, the only unestimated contribution at this order is the low-band compression of the actual multiplication field
```
2 Σ_p w_p² Σ_(k>=1) r_λ^k [m_L,p,k m_R,p,k − b_L(p,k)b_R(p,k)] ,
```
up to the sum of the explicit Dirichlet and scalar-weight errors above. This statement retains both disconnected single-block responses b_L(m_R−b_R), b_R(m_L−b_L), and the genuinely joint product (m_L−b_L)(m_R−b_R). If only the last contribution is being bounded, the product neutral low-band projection is contained in each side's individual E<=E_* projection; the norm of its mixed term is bounded by the product of the two centered compressed side norms, without a band-dimension or state count factor. No estimate on those side norms is supplied by the absolute-response bound.

## Decision and limitations

The state dependence has been localized in a **conditional, centered but not necessarily local boundary predictor** in the actual stationary interacting blocks. The derivative error is small at fixed β-free physical energy *before* multiplying by β² and summing over a dense surface; after also dividing by a to turn logarithmic ratios into physical energies the naive total error can be O(E_* β⁴ Σ_p w_p²). It must not be called a vanishing physical error. Order-one uncentered loss does not imply a nontrivial difference between two physical states, and the exact conditional multiplication may still contain separated collective correlations. Next seek a Wilson-specific estimate on this centered field (or return to the finite-period native source via a separate argument), not another estimate of the already paid absolute return. No t=1 control, stress-trace moment, mass threshold, or priority conclusion. Independent internal review checked complex endpoint symmetrization, tensor weighting, vacuum scalar correction and beta/a bookkeeping. [728 finite checks](verify-centered-wilson-boundary-return.mjs) verify the signed reversible algebra.

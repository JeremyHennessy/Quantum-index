# The first finite-torus odd-coupling asymmetry of the physical Wilson gap

Research only, fixed finite spatial torus with side lengths at least six and at least two odd sides; temporal coupling t sufficiently large but fixed, spatial coupling v near zero. Put S=min L_i L_j over odd pairs and q=(I₂(t)/I₁(t))⁴. Let U(v)=T(v)/λ₀(v) be the physical vacuum-normalized transfer. Write z(v) for the largest nonvacuum eigenvalue for small nonzero real v, and G(v)=−log z(v). They extend as analytic branches to v=0 at fixed volume (not claimed uniformly in volume).

The first odd term of G is at degree S−2 and is strictly negative. In particular, writing C for the odd degree-(S−2) coefficient of the free-parameter plaquette Schur kernel of U as in [the preceding entry calculation](2026-11-29-odd-sheet-feshbach-entry.md), and u for the constant unit array on all elementary faces,
     
    z(v)−z(−v) = 2 ⟨u,C u⟩ v^(S−2) + O(v^S),
    G(v)−G(−v) = −(2/q) ⟨u,C u⟩ v^(S−2) + O(v^S).
     
All constants and the analytic neighborhood in this note may depend on the torus and t. This distinguishes the actual finite-box gap from the intermediate comparison kernel, not a continuum result.

## Resolving the q degeneracy before comparing signs

Let P be the free q projector, Q=I−P, and use the normalized spatial transfer U. The ordinary Schur complement
     
    F(z,v)=P U(v) P + P U(v) Q (z−Q U(v) Q)^(-1) Q U(v) P
     
is analytic near (q,0), since the complementary inverse exists at zero. Solving F(z,v)c=zc is equivalent to the full eigenvalue equation there by solving the Q component and substituting (the basic [Feshbach principle](https://doi.org/10.1016/S0022-1236(03)00057-0)). We have F(z,0)=q I for all z near q, and its linear term in v vanishes by the previously proved center parity rule. As a result
     
    B(μ,v) = [F(q+v²μ,v)−q I]/v²
     
extends analytically to zero. At zero it is independent of μ and equals q D_t/2 by the [normalized q-Hessian calculation](2026-11-27-wilson-transfer-plaquette-gap-hessian.md); the derivative in z of F is O(v²) here, since both P-to-Q factors vanish at v=0.

On the torus D_t=A I+B(12I+Adj), with B>0 for large t. The degree-12 plaquette adjacency graph is connected: one can shift any face within its plane by sharing edges, shift normally by two successive perpendicular-face adjacencies, and change orientation across a shared edge. Its top eigenvalue 12 is therefore simple with constant eigenvector. Equivalently the Laplacian quadratic form as a sum of squared differences vanishes only on constants. The top eigenvalue μ₀ of B(μ,0) is simple. At fixed volume, its local analytic continuation a(μ,v) is obtained from that isolated finite-matrix eigenvalue, and ∂_μ a(μ,0)=0. Hence a(μ,v)=μ has an analytic solution μ(v) by the implicit-function theorem. The eigenvalue q+v²μ(v) is the top nonvacuum branch for both signs of small real v: the other q-originated roots split at order v² with lower limiting coefficients, and the rest of the physical free spectrum was already separated from q. For example, all roots near q are O(v²) from q by the uniform-in-z finite-volume Schur expansion, and any subsequential limit of their scaled displacements must be in the spectrum of B(0,0). The simple largest root is the only root near μ₀.

## Odd term for the actual branch

The center support argument for the Schur kernel holds with any z near q, not just fixed z=q, because the free complementary resolvent preserves each link parity. Thus every odd coefficient of F of degree below S−2 vanishes as a function of z. The degree-(S−2) coefficient at z=q is C. Vacuum division cannot change that first odd coefficient: its first odd contribution is at degree S, and all even lower factors only mix with lower odd Schur terms that vanish. Substituting q+v²μ into F and dividing by v² gives no odd coefficient in B below S−4, and at degree S−4 gives exactly C, independent of μ. At any fixed nearby μ, the corresponding first odd coefficient of a(μ,v) is ⟨u,C u⟩. To see this without a formal series convention, use the even part of B as the reference; the difference begins at degree S−4, and the first variation of its simple eigenvalue is the quadratic form of that leading perturbation on the limiting unit eigenvector u. The same conclusion holds with μ near μ₀.

The implicit root has the same first odd coefficient: comparing μ(v) to μ(−v), the term produced by varying μ at the same v is bounded by O(v²)|μ(v)−μ(−v)|, while at the same μ the signs of a differ by 2⟨u,C u⟩v^(S−4) plus higher orders. Real analyticity of the root then yields the stated odd expansion of z, and applying −log gives the one for G. By the earlier entry computation C has zero diagonal, nonnegative off-diagonal entries, and strictly positive entries on pairs of distinct faces in a minimum odd sheet. Thus the indicated constant-vector matrix element is strictly positive.

This determines the first odd response of the largest nonvacuum branch on a frustrated finite torus. It does not say how a uniform analytic radius behaves, control individual degenerate branches, or settle the continuum mass gap.

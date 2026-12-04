# Actual open Wilson: a horizontal gradient defeats uniform diagonal coercivity in ordered limits

December 4, 2026 UTC · Track A / C · base `a3c569024c6d9fa0e76b8732ee6f991b0fd9902b` · separate internal mathematical review. The [integrated link estimate](2026-12-04-actual-wilson-integrated-link-coercivity.md) exhibited an order-β cancellation on a gauge-orbit direction, which is weighted divergence free and cannot be used as a scalar gradient. Here an explicit gauge-invariant scalar on the **genuine compact open Wilson law** gives analogous near-cancellation on an exact horizontal gradient, in the ordered limit of weak coupling at each fixed open box followed by growing box size. This does not give a periodic physical-scale inference or the complete stress trace.

## 1. Setting and target

Take the free four-dimensional cubical box with L+1 vertices per direction, all its internal links and plaquettes, all site gauges, unit quaternion round metric and probability Haar links. Let V₀=Σ_p(1−Re P_p) and dμ_β∝exp(−βV₀)dHaar. Write ℒ_β=Δ−β∇V₀·∇ for the reversible invariant-scalar diffusion. It is not the physical Wilson transfer generator. Define the actual weighted one-form form H by its integrated Bochner identity; D retains all field-derivative squares, the Ricci diagonal and the individual-link diagonal blocks of β Hess V₀, as in the linked note. At each link e with n_e incident plaquettes, the diagonal block of Hess V₀ is (Σ_(p∋e) Re P_p)I, and 3≤n_e≤6 on these boxes. Let d and d* denote cubical coboundary and its counting inner-product adjoint, not the configuration-space exterior derivative.

There is a real smooth gauge-invariant g_L such that for w=∇g_L (horizontal everywhere),
    
    lim_(β→∞) H[w]/D[w] = 2λ_L/(λ_L+n̄_L),
    λ_L=8 sin²(π/[2(L+1)]),       n̄_L=Σ_e n_e |b_e|²∈[3,6].

The ratio goes to zero like L⁻². This rules out a constant H≥cD independent of L and β on all exact gauge-invariant gradients on this open family. No vertical test field is involved. It does not rule out weaker scale-dependent comparisons or a comparison for one specific native source.

## 2. Explicit source and original-law weak-coupling limit

For the open path on L+1 vertices take its normalized first nonconstant Neumann mode φ(i)=√(2/(L+1)) cos(π(i+1/2)/(L+1)), with positive eigenvalue λ₁=4 sin²(π/[2(L+1)]). Its unit edge derivative ψ=dφ/√λ₁ has the same eigenvalue under the edge Hodge operator. On the fourfold product take the unit face form c₀ having factors ψ in the first two directions, and the normalized constant vertex factor in the other two, supported on that face orientation. The product Hodge operator separates by axis; equivalently its cross terms cancel by the signed cubical differential, so the eigenvalue of c₀ is 2λ₁=λ_L. Its coboundary is zero because the nonconstant factors are already edge factors and the other factors are constant. Taking c=c₀/√λ_L and b=d*c gives d*b=0, ||b||²=1 and d*d b=λ_L b. The edge-incidence average can also be evaluated by the squared product factors:
    
    n̄_L=6−4/(L+1)−[4/(L+1)] cos²(π/[2(L+1)]).

For each based plaquette P_p choose one fixed path from a common root to its base; write P̃_p for its conjugate back to the root. Define
    
    g_L(U)= |Σ_p c_p Im(P̃_p)|² .

All transports use original links. The sum rotates by the adjoint at the root under site gauges and its squared norm is gauge invariant. In particular its Riemannian gradient is pointwise orthogonal to the orbit tangent, not merely orthogonal on average.

Fix L. Gauge fixing a tree to identity leaves probability Haar on its complement before inserting the action, by recursive Haar multiplication; the residual gauge is global conjugation. Flat configurations have a unique representative in this chart because the open box is contractible. In Lie coordinates around that flat point, the quadratic action is ||dX||²/2 separately in each color. It is positive definite on the tree-fixed link variables: an edge cocycle there is a gradient and vanishes if it vanishes on all tree edges. Orthogonal projection from the tree-fixed linear space onto ker d* is a linear isomorphism, changes volume only by a constant, and preserves dX and b·X. Hence in the scaled X=√β log U chart the mode Y=b·X converges to three independent centered normals of variance λ_L⁻¹. This is finite-dimensional Laplace asymptotics for the **full original compact action**, not a replacement of it by a Gaussian at fixed β. A sufficiently small chart has quadratic domination; off it the strictly positive action minimum and compactness give an exponential tail relative to a polynomial partition lower bound. Polynomially bounded scaled Taylor integrands therefore converge in moments at fixed L. No constants uniform in L are needed or asserted.

## 3. Full derivatives and relative cancellation

Use full link derivatives before inserting the tree-gauge coordinates; all scalar contractions are gauge invariant and gauge actions are metric isometries. At a flat identity representative the path transports do not affect first-order plaquette logs, since they conjugate an identity zeroth-order value. The quadratic form of g_L is |b·X|². With X now scaled by √β, Taylor expansion gives
     
    √β ∇g_L → 2 b⊗Y,
    Hess g_L → 2bbᵀ⊗I₃,
    Δg_L → 6,
    β∇V₀·∇g_L → 2 λ_L |Y|².
    
The last equality uses d*d b=λ_L b on the full link space, not a derivative on tree variables. Smoothness gives uniform bounded Hessians on the finite page; the product of the two gradients near flat is O(||log U||²) and the off-chart contribution with β prefactor is exponentially small. These facts justify the needed L² convergence of ℒ_βg_L, and convergence of the integrated quadratic forms.

For an exact one-form H[∇g_L]=E[(ℒ_βg_L)²]. The limit is E(6−2λ_L|Y|²)²=24. The full derivative square in D has limit ||2bbᵀ⊗I₃||²_HS=12, the Ricci term tends to zero, and the β curvature diagonal tends to 4 n̄_L E|Y|²=12 n̄_L/λ_L, proving the claimed ratio. In the equivalent relative mixed-Hessian denominator this gives C/D→−1+2λ_L/(λ_L+n̄_L). The use of H/D, not H divided by the ordinary one-form norm, matters.

The same test bounds the gauge-invariant scalar diffusion Rayleigh quotient from above: β E||∇g_L||²→12/λ_L and β² Var(g_L)→6/λ_L². Thus the infimum of the positive invariant scalar diffusion spectrum divided by β has limsup ≤2λ_L at each fixed L. This is an ordered-limit comparison for an auxiliary stochastic operator. It is not an upper or lower bound on physical transfer energies; in particular it is not a gaplessness result for Yang–Mills.

## Verification and direction

[Fixture](verify-open-wilson-horizontal-diagonal-obstruction.mjs): verifies coclosedness, edge eigenmode, normalization and face-incidence weights for 13 box sizes up to L=64, with 26,855 numerical checks and 16 exact logical/Wick checks. At L=64 the ratio in the proved limiting formula is about 0.00158837. The fixture does not sample the compact law; the finite-volume Laplace calculation makes the exact statement about it. A separate internal referee checked the tree-chart assumptions, product edge and face eigenvectors, horizontal source gradient and all factors in the numerator and denominator. No external review or novelty claim.

This rules out recovering a box-uniform horizontal comparison by deleting gauge-orbit fields alone in the open ordered regime. It does not close the actual periodic source question: fixed physical/logarithmic refinement, broad neutral transfer and the normalized trace covariance all remain unpaid. Pivot from a uniform diagonal comparison to a source-resolved mixed operator estimate (or a distinct direct physical scalar mechanism); do not extrapolate these boxes to the periodic logarithmic clock.

# Compact Wilson seam fluctuations select orientation despite degenerate exact minima

December 3, 2026. For the [two-sided Wilson circulation counterexample](2026-12-03-actual-wilson-two-sided-floor-rotor-null.md), every uniform crossing orientation H is an exact global minimum. Even so, the **actual conditional law** of the root orientation at fixed finite transverse volume has a nonconstant leading fluctuation determinant. At thermal-size endpoint circulation θ=ε/sqrt(beta), this gives a rigorously signed log-density difference of order 1/beta between two inequivalent orientations. This is an entropic coupling in a compact Wilson seam, not a uniform physical-volume effect.

## Root slicing and the actual Hessian

Use one fixed periodic transverse cube of side 12 with the four congruent oriented xy circulation loops stacked at heights 2,4,6,8, as in the exact rotor-null construction. The two left-side loop axes are i,j and the two right-side axes are i,j; their supports do not overlap. Choose a root away from their edges. Let H be its actual crossing quaternion and write all other crossings as g_s=exp(X_s)H with X_root=0, in a fixed local principal-log chart. The original conditional action has the same minimum for every H. Once H is fixed the unique minimizing crossing tuple is g_s=H everywhere; the [uniform energy estimate at the level of the fixed graph](2026-12-03-actual-wilson-two-sided-floor-rotor-null.md) bounds deviation by cΣ ||g_t−g_s||². Thus the anchored transverse Hessian is positive definite uniformly for small θ and all H on this finite graph. This is not strict convexity on the unanchored space.

Define J_a X=a×X, a real skew matrix. Define L_p the real skew vertex matrix with entry -1 along each oriented edge s→t of a circuit and +1 for its transpose, zero elsewhere. Every L_p kills constants on both sides. The anchored Hessian of the **unscaled** action is
```
K(θ,H) = L_cos(θ) tensor I_3
  + sin(θ) [Σ_(p left) L_p tensor J_(a_p)
                    + Σ_(q right) L_q tensor J_(Ad_H b_q)] .
```
L_cos has scalar graph weights cos(θ) on active edges and one elsewhere. Check the orientation explicitly: in the left variation previous formula h'' has contribution +4θ a·(X_s×X_t) from the covariant difference and -2θ a·(X_s×X_t) from the imaginary trace, for net +2θ. On the right V-active edge U=I, Im(p)=-sin(θ)Ad_H b, giving the same skew sign directly. The exact Hessian above also follows by expanding Re(U e^{X_t}e^{-X_s}) on the left, and Re((H V^* H^*) e^{-X_s}e^{X_t}) on the right; the scalar part gives cos(θ) times Laplacian on both. This accounts for the two distinct orderings, not a commuting approximation.

## Strict sign of the cross determinant coefficient

Let G be the inverse of the scalar torus Laplacian on mean-zero fields. The inverse of the root Dirichlet Laplacian is G(u,v)-G(u,r)-G(r,v)+G(r,r) on other sites, with r the root; all added row/column terms vanish against the circuit matrices. For two congruent circuits p,q at vertical displacement d, let M_d be the 4×4 cross Green matrix between their corners, with both corner spaces restricted to mean zero. It is symmetric and strictly positive definite there. To see this, take the horizontal Fourier transform: any nonzero mean-zero corner test has some nonzero horizontal Fourier coefficient; on each nonzero horizontal frequency the scalar vertical operator is the one-dimensional periodic Laplacian plus strictly positive mass, and its inverse entry at displacement d is strictly positive by the positive random-walk resolvent. The horizontal zero term is killed by the corner test. Because the two circuits have identical orientation and L_circle has zero row and column sums, this gives
```
d_(pq) := −Tr(L_p G L_q G)
        = || M_d^(1/2) L_circle M_d^(1/2) ||_(HS)² > 0.
```
The strict inequality uses that the skew circuit is nonzero on that mean-zero corner space, not an unsupported entrywise Green sign argument.

Expand log det K on the fixed anchored finite matrix. The term linear in θ vanishes since Tr J_a=0. At order θ² the cosine weight and same-side pairings are H-independent. Since Tr(J_a J_b)=−2 a·b, the mixed part at this order is
```
−2 θ² Σ_(p left,q right) d_(pq) a_p · Ad_H b_q .
```
The root-density Gaussian prefactor is det(K)^(−1/2), so its log carries the **positive** θ² coefficient Σ d_(pq) a_p·Ad_H b_q. In particular compare H=I to a quaternion H_π inducing rotation by π around the k axis. Both i and j flip, and at identity the mixed unequal-axis dots vanish. Therefore this log-density difference at order θ² is strictly positive, with coefficient 2(d_(i,i)+d_(j,j)). These are inequivalent orientations under the actual centre-only endpoint stabilizers. The mechanism of fluctuation selection by a determinant is classical (e.g. [Villain et al., Order as an effect of disorder](https://web.physics.ucsb.edu/~phys220/spring2012/villain1980.pdf)); the explicit signed mixed Wilson coefficient is the result here.

## Actual compact conditional at thermal θ, not just its Gaussian term

Given H, integrate all other crossings in the original compact conditional density. After factoring the common minimum and the scale beta^(-3(M−1)/2), where M is the number of crossing vertices, the anchored integral has leading amplitude a positive H-independent Haar constant times det(K(θ,H))^(−1/2). The relative remainder is O(beta^(-1)) in C² with respect to θ, uniformly H and small θ on this **fixed graph**. Here is a control of the parameter derivatives: the fixed anchored stationary point and factored minimum give ∂_θ^j of the residual action vanishing to order two in the local logs, for j=0,1,2. Uniform fixed-graph coercivity gives a Gaussian envelope after scaling logs by beta^(-1/2), also after those parameter derivatives (only polynomial weights occur). On a growing scaled ball of radius C sqrt(log beta), Taylor the original smooth compact action and Haar density. The β^(-1/2) term is odd and integrates to zero even after two θ derivatives; the integrated remaining terms are O(beta^(-1)) using Gaussian polynomial moments and ordinary Taylor bounds. The complement is negligible by the fixed-graph energy lower bound. Thus one may differentiate the leading determinant and remainder in this parameter range, without requiring analyticity across a moving physical graph.

At θ=0 all anchored partition weights are exactly H-independent. Their θ derivative also vanishes: in the anchored g_s H^* variables the pure O(4) relative action has simultaneous conjugation symmetry and each differentiated skew term is a color vector, whose mean is zero. The leading determinant has the same zero derivative. Hence in any **difference** of anchored log weights at two H values the O(beta^(-1)) remainder improves to O(θ²/beta), by the uniform C² remainder and its vanishing value and first derivative for that difference at zero. Ordinary log-det expansion leaves O(θ³). We obtain for θ=ε/sqrt(beta) the actual fixed-graph limit
```
β [log p_beta(I) − log p_beta(H_π)]
    → 2 ε² (d_(i,i)+d_(j,j)) > 0 ,
```
where p_beta is the normalized conditional root density relative to Haar, defined continuously; its common normalization cancels in the ratio. This proves that effective two-sided continuous coupling can appear even when deterministic minimization gives no orientation preference.

## Limits and next estimate

Only a fixed transverse box is controlled. No uniform estimate on the Laplace remainder at physical size, on the distribution of these specially coherent endpoint circulations, or on the complete native signed stress-trace overlap is given. The determinant correction is not a positive spectral threshold or a substitute for neutral connected decay. A next useful question is whether a twist-dependent effective response can be estimated under the actual source-weighted endpoint distribution (or through a real joint coarse transfer), not from the two separate endpoint floors. Independent internal review checked the quaternion skew sign, the cross Green positivity and the two-parameter fixed-graph remainder. [Finite Fourier checks](verify-wilson-entropic-seam-orientation.mjs) reproduce the cross sign independently. No priority claim for Gaussian determinant selection.

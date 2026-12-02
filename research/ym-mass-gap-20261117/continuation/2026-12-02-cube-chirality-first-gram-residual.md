# The first residual beyond the Gram matrix is chiral on the compact Wilson cube

2026-12-02 UTC. In the actual six-face SU(2) cube, the pairwise Gram matrix of four side orientations captures the leading weak-coupling bottom-face conditional mean, but misses a computable term from the order of multiplication. This is a finite neutral response calculation, not a macroscopic shell or mass-gap estimate.

Use the [exact face chart and conditional bottom response](2026-12-02-cube-side-energy-compression-fails.md). With side quaternions V₁,...,V₄, P=V₄V₃V₂V₁, and (r_1) the radial SU(2) mean, write

    H_β(V)=β[1−h(P) r₁(2β h(P))],       h(P)=|1+P|/2.

Let x_i=√β log V_i and G=(x_i·x_j). On any fixed compact set of these scaled logs, quaternion multiplication gives

    Re P = 1 − |Σ x_i|²/(2β) + C(x)/β^(3/2) + O(β^(-2)),
    C(x) = Σ_(i<j<k) det(x_i,x_j,x_k).

The real part of three successive imaginary quaternion factors is minus their oriented triple determinant; the descending order V₄...V₁ reverses this sign. Scalar factors and any pair of imaginary factors contribute only orientation-even terms. Since h(P)=√((1+Re P)/2), the radial expansion (r_1(κ)=1-3/(2κ)+O(κ^{-2})) gives

    H_β = 3/4 + |Σ x_i|²/8 − C(x)/(4√β) + O(β^(-1)).                 (1)

The radial expansion follows directly by scaling y=κ(1−Re U) in the one-quaternion Haar density proportional to √(z(2−z)), z in [0,2]: the leading Gamma(3/2) moment is 3/2 and Taylor with the true exponential tail gives the O(κ⁻¹) error for that scaled mean. The same moment bounds give (r_1'(κ)=\operatorname{Var}(\Re U)=O(κ^{-2})). Thus the leading Gram predictor is exact in the limit, but reflection (x_i\mapsto-x_i) keeps the Gram matrix and reverses the first ordered chiral term.

## Exact irreducible prediction error

Almost every Gram fiber has rank three. Under the side reference Haar distribution the conditional fiber is a common O(3) orbit, with equal weight for the two SO(3) orbits, by invariance under simultaneous rotations and inversion. After integrating the actual W variable, the side law is proportional to

    exp(β Σ Re V_i) Z(β |1+P|)

relative to that product Haar. The exponential side factor is a function of G. The two orientation classes are reweighted by their respective Z values, and all other orientation choices in each class are gauge equivalent. Let (p_+), (p_-) be the resulting two probabilities, and (H_+), (H_-) their conditional bottom means. The difference in β|1+P| on the two classes is O(β^-1/2) on fixed compact scaled sets, so |(log Z)'|≤1 implies (p_+p_-\to1/4) there. The exact conditional variance is (p_+p_-(H_+-H_-)^2), hence

    β Var(H_β | G) → C(x)²/16

uniformly on compact scaled sets (the squared C value does not depend on the chosen handedness).

For expectation convergence, first use a fixed small unscaled log box for all sides, invariant under changing handedness. The exact quaternion product has only terms of degree three in sine-vector factors that change under a common orientation reversal (with cos factors elsewhere), giving (|\Delta\Re P|≤Cβ^{-3/2}(\sum|x_i|)^3). On this log box h is bounded below and the radial derivative bound above gives (|dH_β/d(\Re P)|≤Cβ). Consequently (eta|H_+-H_-|^2≤C(\sum|x_i|)^6). Outside the box the absolute error costs at most O(β³) in the last variance expression, while the true cube probability is exponentially small up to a polynomial factor, by the positive energy of a side not near identity and the Haar cap denominator. The [actual cube Laplace limit](2026-12-02-wilson-cube-neutral-sheet.md) gives uniform moments of every polynomial order in the scaled side logs. These bounds justify convergence of the expected conditional variance.

In that Gaussian limit the three color rows of the 3×4 side matrix are independent with covariance Σ=I₄−11ᵀ/6. Wick pairing gives covariance of any two 3-column determinants (3!\det Σ_{I,J}). In the basis of ascending triples, C has coefficient v=(1,1,1,1). Its Hodge dual alternates signs and is orthogonal to the four-dimensional all-ones vector. Thus v is in the eigenvalue-1/3 subspace of the induced third exterior power of Σ, and (E[C^2]=3!\|v\|^2/3=8). The sharp result is

    lim_(β→∞) β E Var(H_β | G) = 1/2.

Equivalently, retaining all pairwise transported orientation dot products leaves a mean-square residual exactly (1/(2β)+o(1/β)) in this scaled bottom conditional response. Retaining handedness resolves this particular ambiguity. The result tests ordered noncommuting geometry; it does not imply the same coefficient for the physically normalized trace on an arbitrarily large shell (whose symmetries and dynamics may be different). Maxwell lacks this ordered quaternion chiral term but still supplies independent low-energy controls. No macroscopic contraction, hidden/neutral exclusion, or mass gap follows.

Independent internal review checked the cube probabilities, Laplace domination and Wick coefficient. The [fixture](2026-12-02-cube-chirality-fixture.mjs) checks the exact Gaussian minor sum and four compact radial/chirality cases, not finite-regulator simulation.

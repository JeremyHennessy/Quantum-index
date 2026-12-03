# Exact claw-tree crossing singlet maximum

December 3, 2026 UTC. Additive Track B. Completes the second topology in [the fixed-tree counterexample](VIRTUAL-TREE-CROSSING-SINGLET-PRIORITY-2026-12-03.md), alongside the [exact path result](VIRTUAL-PATH-OPTIMAL-CROSSING-SINGLET-2026-12-03.md). No change to the frozen manuscript or readiness B.

## Statement

Let the six carriers be the equal SU(2) spin-j representation, j=n/2, on their invariant tensor space. Let 0≤K<n be the highest-weight cutoff, q=floor(K/2); a tested pair is soft when its spin is at most q. Write S_ab for its orthogonal soft projector. In the claw the three pair tests commute:
\[
 P=(1-S_{12})(1-S_{34})(1-S_{56}).
\]
Let Q project on the exact 13 singlet. With α=((q+1)/(n+1))² the eigenvalues of QPQ on ran Q are indexed by the 56 spin J∈{0,...,n}. They are 0 for J≤q and 1−2α+c_J for J>q, where
\[
 c_J=\frac{1}{n+1}\sum_{a,b=0}^{q}(2a+1)(2b+1)
 \left\{\begin{matrix}j&j&J\\ b&a&j\end{matrix}\right\}^{\!2}.
\]
In particular c_J=0 for J>2q. The exact maximal **squared** crossing overlap among unit vectors passing the claw tests is the largest eigenvalue of QPQ, i.e. 1−2α+max_(J>q)c_J. At K/n→1/4, this maximum converges to 0.974893415115684 (decimal evaluation). The path limit is 0.984375, and the claw limit is strictly below it. Neither number is a proportion of states or a physical energy bound.

## Exact reduction

On ran Q the 13 factor is the fixed singlet. The remaining four legs have one normalized invariant for each matching spin J on 24 and 56: all pair tensor products are multiplicity-free and only equal pair spins can couple to the singlet. QPQ commutes with the 56 Casimir, so each such block is scalar. On J>q, expand the two surviving hard factors. Each single soft expectation is α: tracing the fixed singlet gives I/(n+1) on leg 1 or 3, and the partial trace of the corresponding invariant pair projection is scalar by Schur's lemma, with normalized trace sum_(a≤q)(2a+1)/(n+1)². Their joint expectation is the probability of a,b≤q in the four-leg state consisting of the 13 singlet and the normalized spin-J projector on 24. In the total-J sector this is the squared normalized recoupling coefficient from (13)0,(24)J to (12)a,(34)b. The 9j array with rows (j,j,a),(j,j,b),(0,J,J) transposes and then cycles rows to (j,j,J),(a,b,J),(j,j,0). Its one-zero-entry identity gives the stated 6j after multiplying by the recoupling dimension factors, including cancellation of (2J+1). See [DLMF 34.7.1](https://dlmf.nist.gov/34.7.E1). The triangle on (a,b,J) forces c_J=0 above 2q. Finally ||QP||²=||QPQ|| gives both the upper bound and attainment by a singular vector in ran P.

## Sharp joint law, without pointwise large-spin 6j asymptotics

Set κ=1/8. On any sequence J>q take a subsequence J/n→t≥κ. The coherent-state unital positive quantization Φ_j on the unit sphere uses the rank-one spin coherent states with Haar surface measure times 2j+1. Rotational covariance and the coherent-state expectation jx give Φ_j(x_i)=S_i/(j+1) (take traces against S_i to fix the coefficient). The sum of its coordinate Schwarz defects is
\[
 \sum_i\big(\Phi_j(x_i^2)-\Phi_j(x_i)^2\big)=I/(j+1).
\]
Stinespring Cauchy–Schwarz then bounds the error of replacing Φ_j(x_i f) by Φ_j(x_i)Φ_j(f) by ||f||∞/sqrt(j+1). For clarity, write Φ(f)=V*π(f)V and the defect term as V*π(x_i)(1−VV*)π(f)V; bound its first factor squared by the Schwarz defect. The same estimate holds on the four-sphere product with the tensor quantization. Telescoping each fixed coordinate monomial identifies joint polynomial moments in the coherent probability measure with normalized spin moments up to o(1). The usual spin coherent limit has antecedents in [Lieb, 1973](https://collaborate.princeton.edu/en/publications/the-classical-limit-of-quantum-spin-systems/); no originality is asserted for this method.

The state factors on (13)|(24), with each factor rotation invariant. Along the subsequence the limiting coherent law is concentrated on x3=−x1 and |x2+x4|=2t, by the first and second moments of the respective sharp pair Casimirs divided by (j+1)². The two pairs remain independent. On each fixed-angle orbit there is a unique rotation-invariant probability, so the weak limit is determined. The **commuting** soft-test Casimirs of 12 and 34 similarly converge jointly by moments to |x1+x2|² and |−x1+x4|², with both normalized spectral thresholds tending to 4κ². Boundaries have measure zero since x1 is independent and uniform. Therefore c_J converges to the area fraction of two caps of radius ρ=2arcsin κ centred at −x2 and +x4, separated by δ=2arcsin t. This argument also covers tangent or disjoint caps. It uses no simultaneous classical law for noncommuting quantum observables at finite n.

Bisector coordinates give the intersection as cos(δ/2)x−sin(δ/2)|y|≥cos ρ. For 0≤δ<π and positive right side this forces x>0 and the sets decrease with δ; at δ=π the intersection is empty. Hence any maximizing subsequence is bounded by the lens at δ=ρ, which is attained in the limit by J=q+1. This proves the limiting maximum, not a finite-n maximizing-index claim.

The spherical triangle of the two centres and an intersection point has sides ρ,ρ,δ, angles A,A,G, where A=arccos(cot ρ tan(δ/2)) and G=arccos((cos δ−cos²ρ)/sin²ρ). Add the two cap sectors of azimuth 2A and subtract the two spherical triangles of excess 2A+G−π: the lens area is 2π−4A cos ρ−2G. The sharp limit is 1−2κ² plus this area divided by 4π at δ=ρ. There the triangle is equilateral, cos ρ=31/32 and A=G=arccos(31/63), so the lens fraction is exactly 1/2−47 arccos(31/63)/(32π). The overlap lens is a proper subset of a cap (area fraction κ²) and has positive area at δ=ρ, so the result is strictly between 31/32 and 63/64. The lower endpoint 31/32 is also the limit of the minimum over hard-56 blocks, since every J>2q has zero joint soft probability.

## Verification and limits

[Exact factorial fixture](verify-virtual-claw-optimum.mjs): 189 block normalizations, 4,938 marginal identities, 615 vanishing triangle cases and 17 independent closed q=1 correction checks, all exact rational arithmetic. The spherical lens was checked separately by polar quadrature. Independent internal referee checked the scalar block and recoupling placement, the orbit law, the indicator limit and the attainment argument. Classical recoupling supplies the coefficient formula; priority for the application and sharp lens evaluation is unresolved. This kinematic result does not control the actual interacting Wilson transfer, prove a physical low-energy band, modify the manuscript, or help the unpaid normalized trace moment without an independent dynamical estimate.

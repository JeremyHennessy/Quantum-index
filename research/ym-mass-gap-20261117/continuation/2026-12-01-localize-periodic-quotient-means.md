# The quotient-projected Wilson sign mean is local in annealed norm

**Scope:** actual finite periodic isotropic SU(2) Wilson measure on dyadic tori. This uses the [replica cancellation](./2026-12-01-periodic-center-replica-cancellation.md) with two *different* exteriors of one shared quotient window. It does not assert uniform boundary mixing or exponential clustering of the continuous quotient.

Let A_R be the distance-R ball of faces centered at p in the shared-cube graph, and Q_R the quotient links needed for every face of A_R. Let M(Q)=E[I_p|Q] for the full SO(3) quotient, and M_R=E[I_p|Q_R]. Assume 1≤R≤L/8 and L sufficiently large that the lifted graph ball and its cells lie in a contractible coordinate box of side <L. This follows since each adjacency moves a lower corner by at most one step in each coordinate, and cell extent is bounded. Let τ_β=400(2sqrt(q_β))^(1/6)<1 as in the preceding note, with q_β the fixed-threshold joint bad-cube base of [Theorem 140](https://hexagonmath.org/pdf/2610.00341v6#page=77).

## Two true draws sharing only the quotient window

Draw Q_R from its true marginal and independently complete Q and Q′ from its true conditional law. Draw independent full Wilson center lifts given Q and Q′ respectively. Each entire replica has the original Wilson marginal. The sign weights and the six-face parity sources coincide inside the window wherever all the links of the face/cube are in the shared data. The outer quotient values, outer sources and global affine fibers may differ.

Let D be the shared-cube graph of sign disagreements on the *whole* torus. The full D need not be closed now. For a pair differing at p, if its component C stays strictly within A_(R−1), or more generally never hits any face at distance R, then each cube touching C has all its faces in A_R. On those cubes the two parity constraints coincide. Since any other disagreement in a touching cube would be in C, C is therefore a closed two-cochain. It is a coboundary in the whole torus, because its dual closed surface lies in the lifted contractible box. Swapping the two signs on C preserves the two separate affine fibers; it also preserves the product of the two Wilson weights because the magnitudes coincide on C. The involution keeps D and the event unchanged, and reverses I_p−I′_p. Conditional on Q,Q′, this gives

    |M(Q)−M(Q′)| ≤ P(p has a disagreement component reaching distance R | Q,Q′).

The statement is exact on this conditional pair but does not infer that the right hand side is small for each pair.

A reaching component has at least R+1 faces. On the full two-replica law each disagreeing face is negative in at least one true Wilson marginal. Apply the same Cauchy–Schwarz and assignment count to k≥m/6 selected lower-corner cubes, and sum over connected rooted sets. Thus, for every finite u≥1,

    E |M(Q)−M_R|^u
       ≤ E |M(Q)−M(Q′)|^u
       ≤ τ_β^(R+1) / [400(1−τ_β)].

The first step is conditional Jensen and the second uses the bound by one before taking a power. This is localization in a true-law averaged norm. The version M_R can be defined as a regulator-dependent measurable function of the displayed quotient links, not an arbitrary choice of free-boundary conditional sign model.

## Consequence for curvature packets

The full quotient-projected curvature D_p=β(1−r_p)+2βr_p I_p has mean β(1−r_p)+2βr_p M(Q). Replace M by M_R, retaining the exact local r_p. A deterministic packet of ℓ¹ weight L_A has replacement error in L² at most 2β L_A sqrt[τ_β^(R+1)/(400(1−τ_β))]. The same holds for a second packet. Both full and local projected packets are bounded by 2β times their weights, so the corresponding covariance replacement error is at most a constant times β² L_A L_B times this square-root probability factor without the 2β L_A. Add the separately controlled conditional covariance. For β comparable to log(1/a), any fixed cutoff power of precision can be achieved with a sufficiently large but fixed lattice window R (depending on the requested power and packet factors); alternatively subphysical R→∞ allows a stronger error when β→∞. Neither estimate requires an unverified continuum field.

The next step is no longer to prove that quenched sign means are local. It is to prove separation for these local **continuous** quotient observables under the actual marginal or across a justified physical blocking map. Their local representation does not identify the correct stress renormalization or give any mixing in the continuous field.

## Independent check

On two cubes sharing one face, used eight pairs of affine parity classes that agree on the first cube and can differ on the second, with differing outer activities but equal inner activities. Across 2,097,152 ordered pairs, 524,288 disconnecting pairs were checked: swapping the interior disagreement component preserved both classes and reversed the marked difference. The direct weighted mean-difference remainder matched the boundary-reaching part to 6.07×10⁻¹⁷. The torus exactness and graph tail in the proof do not follow from the fixture.
# Ordinary Wilson star decimation: a pair approximation fails on a physical packing

December 7 UTC · Track A C/D1 · a tested sign-free comparison, not a physical gap result. The [exact eliminated-star factor](2026-12-07-wilson-integrated-star-mixed-signs.md) is close to a quadratic pair interaction on each bounded thermal chart. Is this enough to replace it on a physical region? No: in a specified packed conditional comparison, even arbitrary separate counterterms on the two retained variables leave a uniformly detectable mixed residual.

## Exact interacting cells on typical original exteriors

Use nonaliasing isotropic SU(2) tori satisfying the [original marked-action moment hypotheses](2026-12-07-wilson-paired-retained-commutator-expansion.md), with sufficiently large linear sizes. Each cell frees the center X and two of its parallel opposite plaquette edges Y_1,Y_2, with no plaquette containing both Y's. Separate cells by a fixed lattice spacing large enough that no plaquette touches variables of two cells. Freeze the entire complement E, then integrate each X. The actual conditional law of the retained pairs is an exact product over cells, with no assumption that E is an independent field. In quaternion staple charts its per-cell density, relative to product Haar, is

    p_E(B_1,B_2) ∝ exp[β S_1·B_1 + β S_2·B_2] Z(β h),
    Z(z)=∫ exp(z X_0)dHaar(X),  h²=36−2D,
    D=∑_(i<j)(1−B_i·B_j).

Here B_3,…,B_6 are fixed by E. For i=1,2 the five plaquettes incident on Y_i other than the one containing X produce the exact exterior field S_i in its B_i chart. All these fixed targets are held in E. No physical factor was removed before integrating X.

Fix a large finite M and call E good in this cell if B_4,…,B_6 and the five targets in each S_i are within chord M/√β of B_3 in the common center-link chart. If every incident unconditioned plaquette in this finite neighborhood has thermal deficit below c M², the good event holds. Indeed ||B_i−X|| is the corresponding center-face chord; each outside Y_i plaquette controls its target-to-B_i chord in an isometric chart. A triangle path of at most three such chords compares any target with B_3. Thus the good event is E-measurable and has actual-law probability at least 1−C/M² using only the uniform first marked moment. No conditioning on a draw subsequently used in a density, no independence of good events, and no exponential rare-event bound required.

Rotate B_3 to the unit pole. Write B_i=(√(1−|x_i|²/β),x_i/√β) on the positive-real cap. For good E and large β the true conditional density p_E relative to dx_1 dx_2 on any fixed bounded tangent box is at least c_M>0 (constant may depend on that box). To verify: the exterior target alignment gives |S_i|≥4 and β(|S_i|−S_i·B_i)=O_M(1) on the box. Also h=6−O_M(β^−1), and |(log Z)'|≤1 gives Z(β h)≥e^(−C_M)Z(6β). The full two-link normalizer is at most Z(6β)∏_i Z(β|S_i|); the one-link Laplace bound Z(b)≤C e^b b^−3/2 for b≥1 cancels the two factors β^−3/2 from the Haar-to-tangent Jacobians. These arguments do not need control of the exterior partition function.

## Nonseparable residual at order 1/β

Compare to any product over these same cells whose conditional cell density is of the following class, with counterterms allowed to depend arbitrarily on E:

    q_E(B_1,B_2) ∝ exp[A_E(B_1)+B_E(B_2)−(β/6+c_E) D],   |c_E|≤C_0.

Allow any measurable normalizable separate factors, including vanishing factors; do not allow a bivariate counterterm. The quadratic comparison is slope matched, since Taylor expansion of h gives 6−D/6−D²/432+O(D³). Write d=(1/2)∑|x_i−x_j|². On bounded boxes and good E,
    D=d/β+O_M(β^−2),
    log Z(β h)−log Z(6β)+(β/6+c_E)D
       = β^−1[(1/24+c_E)d−d²/432]+O_(M,C_0)(β^−2).
The entropy term comes from −(3/2) log(h/6). The uniform error in the ratio of the one-link Laplace prefactors follows from the first two terms of the [fixed-order Bessel expansion](https://dlmf.nist.gov/10.40.E1): the first inverse-argument coefficient changes by O_M(β^−2), as does the remainder bound. Equivalently it follows by the axial integral with u=b(1−X_0).

Take x_1=t e_1 and x_2=s e_2 for t,s∈{−1,0,1}, e_1⊥e_2, using the three-point second difference [1,−2,1] in each variable. It kills the separate terms and normalization exactly, at every β. Along the exact grid d=(5/2)(t²+s²)+ linear terms + constant, since each of the two varying sites has five partners and their mutual dot product vanishes. The double second difference of d is zero; of d² it is 50. Thus the double second difference of the log density ratio on positive finite values equals −25/(216β)+O_(M,C_0)(β^−2). This is independent of the fixed background's four tangent coordinates at leading order. The same lower magnitude c/β holds for every arbitrary choice of one x_1 point in each of three small distinct boxes around its nodes and one x_2 point in each corresponding box; choose the box radius using compactness of the frozen good-chart coordinates and the bound on c_E. The separate-term cancellation remains exact away from grid centers.

## Local divergence and macroscopic loss

Let H²=∫(√p_E−√q_E)². It is unchanged by moving from Haar to tangent Lebesgue on the chart when both densities are transformed. For a constant ε>0 small enough, if every ratio were within |log(p_E/q_E)|<ε/β on the nine grid pairs chosen in those boxes, the absolute double difference would be at most 16ε/β, contradicting the lower bound on the stencil. At points with ratio outside that tolerance (including q=0), (√p_E−√q_E)²≥c(ε/β)²p_E. By the lower density bound and union bound over the nine pairs, independently sample three x_1's and three x_2's uniformly in their boxes. If H² were smaller than c_M'β^−2, there would be positive probability that all nine ratios satisfy the tolerance. Each marginal pair has the product of two uniforms; full independence of the nine events is not needed. The contradiction proves H²≥c_M'β^−2 uniformly on good exteriors, even with arbitrary separate retuning.

For K packed cells, the expected bad fraction under the actual exterior is at most C/M². Hence with probability at least 1−2C/M² at least K/2 cells are good. Product Hellinger affinity on those exteriors is at most exp(−c_M' K/(4β²)), from affinity=1−H²/2. Conditional total variation is at least one minus affinity. For sequences with K/β²→∞ the conditional total variation tends to one in actual-exterior probability (choose M for any desired probability first). With the same original exterior marginal the joint total variation also tends to one. A fixed four-dimensional region can accommodate K of order a^−4 disjoint cells and has this divergence in logarithmic refinement. There is no rate claimed uniform in an arbitrary M growing with β.

## Decision and checks

Small local errors and loss of coordinatewise positivity are distinct obstructions. The slope-matched pair surrogate cannot be used as a globally close replacement even on this ordinary interacting retained block, with no need for sign assumptions or special exterior point probabilities. This does not rule out a genuinely interacting approximation including the mixed term, a localized comparison weighted by the original signed source, or a bound on a particular observable. Total variation separation is not a counterexample about the Yang–Mills gap. Maxwell/coherent controls are consistent with this conclusion; none of the original-period, exact stress normalization, separated ambient covariance, hidden-state or missing inverse-moment requirements has been paid. This is the second local density-comparison obstruction; pivot to a Wilson-specific signed source-weighted block quantity instead of adding more unweighted comparison variants.

[Exact fixture](verify-wilson-packed-star-pair-separation.mjs): 19,200 integer checks, with independently evaluated sum-of-squares and center-sum identities, arbitrary exterior tangent backgrounds, translated grids, and separately charged lower-degree and separated terms. The analytic uniform comparison is not a simulation result or an externally refereed claim.

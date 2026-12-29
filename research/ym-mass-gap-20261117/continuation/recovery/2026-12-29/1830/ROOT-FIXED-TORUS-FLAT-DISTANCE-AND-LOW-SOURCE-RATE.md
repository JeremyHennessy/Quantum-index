# Fixed periodic compact Wilson: quantitative flat-distance and actual low-source compression

2026-12-29 18:30 UTC, base a749f799ef57e2eaf1ec3a46df70fde608160c3c. Track A neutral dynamics. This is a fixed finite nondegenerate periodic cubic torus with actual compact SU(2) Hamiltonian, large native κ limit at FIXED graph. Constants may depend on the entire graph. No extrapolation to L growing exponentially with κ or canonical logarithmic physical refinement, no continuum mass-gap claim.

## 1. Actual almost-flat fields are within O_L(W^(1/4)) of a flat field

Write Hκ=−Δ_round/(2κ)+κ W on compact full link manifold M=SU(2)^E, W=sum over actual plaquette deficits 1−cos θ_p≥0; product Haar. F=flat locus (all plaquette holonomies I). The kinematic ground is strictly positive simple, hence gauge invariant by symmetry; its E0 is also the physical ground. Full kinematic lower bounds apply without choosing a quotient slice.

Fix a spanning tree and the three fundamental torus cycles. Gauge fix the given link configuration by a tree transformation. In the fixed finite cubical 2-complex, every tree-based non-tree edge loop is a word in three fundamental cycles modulo finite products of conjugates of plaquette relators; similarly the three pair commutators lie in the relator normal closure, since π1(T³)=Z³. Choose these word expressions ONCE at fixed graph, with finite lengths. For W small every plaquette group distance to I is ≤C√W (1−cos θ≈θ²). Bi-invariance and triangle inequality propagate this error through words and conjugates. Thus tree-gauge non-tree holonomies differ from chosen toron words by ≤C_L√W, and actual three holonomies U_i satisfy d([U_i,U_j],I)≤C_L√W.

Express U_i=a_i+v_i as unit quaternions. Since U_i U_j−U_j U_i=2 v_i×v_j and multiplication by unit quaternions preserves norm, |v_i×v_j|≤C_L√W. If max_i |v_i|≤W^(1/4), approximate each by sign(a_i)I (for W sufficiently small), distance ≤C W^(1/4). Otherwise choose a maximal vector, axis n. Every perpendicular component |v_j−(v_j·n)n|≤C_L√W/max|v_i|≤C_L W^(1/4). Normalize the quaternion (a_j,(v_j·n)n); its norm is near1, so distance to U_j ≤C_L W^(1/4). The three resulting U'_i commute in one maximal torus. The corresponding flat connection in tree gauge is built from those commuting generators by the same fixed words; no assumed global triviality of toron holonomies. Product distance from original gauge-fixed links ≤C_L W^(1/4). Undo the isometric tree gauge operation. At all finite configurations this proves
 dist(q,F) ≤ C_L W(q)^(1/4) for small W;
 equivalently W(q)≥c_L min(dist(q,F)^4,1)
after adjusting constant on compact complement. This explicit exponent uses actual SU2 nonabelian flat geometry. It is not a volume-uniform rigidity theorem.

## 2. Uniform in singular flat points, fixed graph quantitative spectral lower

For z∈F let λ_i(z)≥0 be Hessian eigenvalues of W in round orthonormal coordinates (including exact gauge-zero and harmonic-zero directions). Define e(z)=½ sum_i sqrt(λ_i(z)), e_* = min_F e(z). Continuity, compactness, finite graph. No claim that the Hess rank is constant; at center it is NOT.

For r small construct ordinary smooth IMS partition on full compact M subordinated to r-scale coordinate balls from a separated net, bounded multiplicity and ∑|grad χ_j|²≤C_L/r², ∑χ_j²=1. If support meets dist(q,F)≤r, choose z∈F at distance ≤C r of that support; every support point lies in an enlarged smooth normal chart about z of radius C' r. Other patches have dist≥r, so by §1 V≥κ c_L r⁴.

On near-flat patch use round normal coordinates with metric/density within 1±C_L r of Euclidean values (constant common normalization harmless), W Hess coordinate derivatives uniformly Lipschitz on all charts since fixed smooth compact graph. Split orthogonal x variables with Hess eigenvalues λ_i≥A r, y the rest, with A fixed sufficiently large compared to chart derivative constants. If no x directions, e(z)≤C_L√r and trivial nonnegative form suffices. Otherwise throughout enlarged chart Hess_x W ≥diag(λ_i)−C_L r I≥A r/2. Because z is zero minimum, grad W(z)=0 and Hess xy mixed vanishes in this eigenframe, ∂_x W(0,y)=O_L(|y|²)=O_L(r²). For fixed y from support, minimize W(x,y) in a ball of radius C r²/(A r) centered x=0 contained in expanded chart. The convexity lower and gradient at 0 force outward radial derivative at that boundary (choose radius factor >2 gradient constant); thus unique interior minimizer x*(y), norm ≤C_L r²/(A r), and W(x*,y)≥0. For all x in support the segment stays inside expanded chart, so
 W(x,y) ≥ ½ Σ_(λ_i≥Ar)(λ_i−C_L r)(x_i−x*_i(y))².
Uniform constants including at rank-changing flat points. No assigning a negative potential outside chart, implicit normal inverse or unproved global smooth minimizer.

For f supported in patch, compare metric/density with Euclidean and discard y derivative; slices in x extend by zero to whole Euclidean normal space. The usual oscillator form −Δ_x/(2κ)+κ/2 Σ(λ_i−C_L r)(x_i−x*_i)^2 has ground energy ½Σ sqrt(λ_i−C_L r), independent center and κ. Fubini/metric comparison bound patch Rayleigh quotient below by (1−C_L r) times this energy. Discarded frequencies contribute at most (dim M)√(A r)/2; retained λ frequency difference bounded by C_L√r each. Thus each near-flat patch ≥e(z)−C_L√r≥e_*−C_L√r.

Choose r=M_L κ^(-1/4) for large κ, fixed M_L so other patch κ c_L r⁴≥e_*+1. IMS kinetic loss ≤C_L/(κ r²)=O_L(κ^-1/2). It follows by full compact form that
 E0(κ) ≥ e_*−C_L κ^(-1/8).
This is a true ground energy lower, not merely trial absolute eigenvalues. Valid for actual Wilson finite periodic L and arbitrary singular flat rank; constants carry graph. No gauge reduction in lower proof.

## 3. Center zero-point, upper family and exact magnetic coupling comparison

Companion proof derives e_* at the center (the flat transverse Fourier zero-point trace is minimized at unshifted adjoint torons because the finite-cycle heat trace Fourier coefficients are nonnegative, and square root is a Bernstein subordination integral). It constructs actual gauge-invariant scalar upper trial families centered at identity with fixed transverse normal width κ^-1/2 and harmonic-zero coordinates width κ^-2/5; all mixed Taylor errors bounded by C_L κ * (κ^-2/5)^3=O_L(κ^-1/5), zero-mode kinetic O_L(κ^-1/5), normal oscillator leading e_*; metric and gauge quotient handled separately there. The quantitative lower above plus that upper yields |E0−e_*|≤C_L κ^-1/8 and genuine collapsing native low eigenvalues (fixed number of scalar families, fixed graph).

Here is a separate exact source use of the quantitative ground-energy convergence. Let Vκ=κW, Hκ,λ=−Δ/(2κ)+λκW=√λ H_(κ√λ). With fixed L and λ∈[1/2,3/2], the ground energies satisfy
 E0(κ,λ)=√λ e_*+O_L(κ^-1/8)
uniformly λ (two-sided convergence, not analytic perturbation of possibly tiny gaps). For any unit u in actual physical Pδ=1_[E0,E0+δ](Hκ), Rayleigh variational at λ=1±t, 0<t≤1/2 gives
 [E0(κ,1+t)−E0(κ,1)−δ]/t ≤〈u,Vκ u〉≤[E0(κ,1)+δ−E0(κ,1−t)]/t.
Uniform Taylor difference of √λ only, not differentiating the unqualified O term, yields
 ||Pδ(Vκ−e_*/2)Pδ|| ≤ C_L[t+(δ+κ^-1/8)/t].
For δ+κ^-1/8 sufficiently small choose t=√(δ+κ^-1/8), paying
 ||Pδ(Vκ−e_*/2)Pδ|| ≤ C_L sqrt(δ+κ^-1/8).
Since vacuum is in Pδ, its expectation differs from e_*/2 by same bound. Hence actual original centered magnetic root Fκ=(Vκ−Eμ Vκ)/√N satisfies
 ||1_(0,δ](D_phys) Fκ ψ||² ≤ (C_L/N)(δ+κ^-1/8),
where D_phys here denotes regulated native Hκ−E0 on physical Hilbert space (not the continuum-clock rescaling); N fixed site count and source calibration carried separately. The signed original nonstatic vacuum source equals its prescribed factor times this centered magnetic term by exact energy conservation. Unlike pointwise rank-free transport conjecture, this bound uses the actual interacting global variational structure and acts on arbitrary coherent low-band superpositions, not just diagonal densities. No presumption about multiplicity or commutator signs. It also shows the existence of many collapsing neutral states need not imply nonvanishing normalized magnetic low-frequency weight in this order of limits. The estimates give no lower nonzero weight and no uniform inverse moment; one cannot discard the κ^-1/8 term at δ below it.

Physical scaling at lattice mesh h still requires actual L growth, κ~log(1/h), source factor and physical energy c_h(Hκ−E0). Constants C_L and the native κ decay do not qualify this path, and shrinking δ without uniform rates is invalid. Maxwell/gauge zero modes and hidden-state controls remain. This is substantive actual periodic neutral dynamics and restricted source suppression, not the continuum D1 closure, no common gap. Proof of center minimizer and gauge-invariant scalar upper is companion evidence, not deduced from source inequality.

## 4. Sharp quartic obstruction in the actual periodic model

The distance exponent 1/4 cannot in general be uniformly replaced by a larger positive exponent even at fixed graph L. Put constant links U_x=a+s i, U_y=a+s j, U_z=1, a²+s²=1, s>0 small. These are genuine periodic compact configurations, not a linearized field. Nontrivial xy plaquette commutator has deficit exactly 2s^4 from the quaternion difference identity above; all xz,yz plaquettes trivial, so W=2N s^4. Based torons U_x^L and U_y^L have orthogonal imaginary vectors of common magnitude |sin(L arcsin(s))|≥c_L s for s→0. For every flat connection its based torons commute, so their imaginary vectors are collinear (possibly zero). The sum of squared Euclidean errors approximating these two orthogonal equal-norm vectors by collinear vectors is at least sin²(L arcsin(s)): project onto a chosen line, squared residual sum ≥ that value. By product word Lipschitzness, actual link distance to any flat field is consequently ≥c'_L s. Thus dist to flat ≍_L W^(1/4) along this coherent nonabelian family. A hypothetical W≥c dist² (or dist estimate with higher exponent) would discard precisely the degenerate harmonic neutral configurations. This is an actual compact periodic negative control, not a low-energy eigenstate or stress-overlap statement.

## Literature scope

Small periodic-volume Yang–Mills zero-mode weak-coupling spectra are classical: M. Lüscher, *Some analytic results concerning the mass spectrum of Yang-Mills gauge theories on a torus*, Nucl. Phys. B219 (1983), DOI 10.1016/0550-3213(83)90436-4, [primary publisher abstract](https://www.sciencedirect.com/science/article/pii/0550321383904364); and Lüscher–Münster, *Weak-coupling expansion of the low-lying energy values in the SU(2) gauge theory on a torus*, B232 (1984) 445–472, DOI 10.1016/0550-3213(84)90038-5, [primary publisher abstract](https://www.sciencedirect.com/science/article/pii/0550321384900385). Their published perturbative small-volume context is explicitly not a general physical gap theorem. We claim no originality here; the above direct fixed finite compact-regulator inequalities are internally established with explicit scope, not a claimed theorem-level comparison with full texts of those classical papers.

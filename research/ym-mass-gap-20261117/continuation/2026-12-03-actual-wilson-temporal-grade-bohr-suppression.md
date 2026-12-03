# Actual Wilson temporal derivative has quadratic Bohr suppression in fixed strong-temporal grades

Track A. This is a source-specific quantitative upper bound on **positive physical differences**, not another filter representation. It uses the full fixed spatial magnetic factor. Its scope is a fixed finite spatial regulator, sufficiently small temporal coupling b and a fixed electric grade q. It is not the isotropic continuum limit or the complete scalar stress trace.

## Resolve the actual transfer by graded small-b clusters

Use spatial magnetic multiplier M with arbitrary fixed finite β_s>0, and the actual vacuum-normalized one-link kinetic coefficients r_n(b)=I_(n+1)(b)/I_1(b). Write T_b=M K_b M on the Gauss-invariant Hilbert space and keep a reference b>0 when normalizing the marked derivative. Let E_r project onto total link highest weight r. On this finite-rank block K_b=b^r C_r(b²) with C_r analytic and strictly positive at zero. Operator norm analyticity near zero and grade support of Taylor coefficients follow either from the uniformly analytic compact Wilson kernel or its factorially summable Bessel series on a fixed finite number of links. Multiplication of every spatial link by the center sign preserves the full spatial plaquette factor (four signs), commutes with Gauss, and acts as (−1)^r on this grade. Thus all comparisons can be made inside one total-parity sector.

The nonzero spectrum of T_b equals that of K_b^(1/2)M²K_b^(1/2). At fixed spatial lattice, M² is bounded above and below by positive constants, so minmax puts precisely dim E_q eigenvalues at scales Θ(b^q) in each fixed grade q once b is sufficiently small. Within one parity, adjacent grades are at least two powers apart. Let Π_q denote this true transfer cluster projection. In particular no bound on **internal** splittings is assumed.

There is already a direct physical cluster estimate. From the eigen-equation,
```
E_r M Π_q = (K_b|_{E_r})^(−1) E_r M^(−1) Π_q T_b Π_q,
```
so its norm is O(b^(q−r)) for each r<q. In Π_q(T_b'−qT_b/b)Π_q the r=q summand is O(b^(q+1)) by the even analytic coefficient; the summands r≥q+2 give the same bound by the analytic Taylor tail. For r<q, the squared leak multiplies the O(b^(r−1)) derivative price, giving O(b^(2q−r−1))≤O(b^(q+1)) because r≤q−2. Thus the actual leading 1/b mark is diagonal in the eigenbasis and the off-diagonal operator on that fixed grade costs two additional powers of b relative to it.

## Gain an actual positive-energy-difference power

We can avoid a derivative singularity at an internal level crossing. In parity ε∈{0,1}, b^−ε T_b is an analytic compact selfadjoint family in z=b² near zero, with finite-rank Taylor coefficients. At z=0 remove the nonzero finite-rank Riesz block, transporting its projection to a fixed subspace by the analytic direct rotation (unitary for real z). Compress to the fixed complement. Its constant coefficient is zero, so divide by z and repeat a finite number of times up to grade q. If no leading grade is present at some step simply divide the vanishing family. At each step the minmax orders above identify the rank of the nonzero limiting block: lower grade blocks were removed exactly, the desired graded eigenvalues remain bounded away from zero after rescaling, and the next grade is O(z). Each complement remains norm-analytic and compact. Applying the classical finite-dimensional Rellich theorem to the final nonzero block, then undoing the analytic transports, gives normalized eigenvectors ψ_i(z), analytic at zero, spanning Π_q for positive small b even if the original exact eigenvalues cross. In particular ||∂_b ψ_i||≤C_q b.

Let Λ(b) be the actual vacuum eigenvalue and λ_i the normalized eigenvalues of A=T_b/Λ. The exact source on one true time strip for the derivative of the uniform temporal coupling is B=T_b'/Λ, at the reference normalization. The derivative of the kinetic scalar normalization only subtracts a common multiple of A from B and has no offdiagonal effect. For i≠j in the grade, differentiation of the eigen-equation now gives
```
B_ij = (λ_j−λ_i) ⟨ψ_i, ∂_b ψ_j⟩ ,
|B_ij| ≤ C_q b |λ_j−λ_i| .
```
Put E_i=−log λ_i/a for the actual time-step convention a. In a positive physical difference window 0<|E_i−E_j|≤δ lying in the grade, the mean-value inequality yields |λ_j−λ_i|≤C_q b^q aδ. With N≥2 original-period slices and g+h=N−2 genuine unmarked powers around the two derivative blocks, the positive reflected weight in that window is therefore bounded by
```
Z_N^(-1) Σ_(i,j∈Π_q, 0<|E_i−E_j|≤δ) λ_i^g λ_j^h |B_ij|²
   ≤ C_(q,N) b^(qN+2) a²δ².
```
Here Z_N≥1 is the original physical partition trace and the finite grade dimensions are included in constants. For fixed finitely many grades, pairs between different grades have |E_i−E_j| tending to infinity as b→0. The previous winding-sector plateau can have diagonal weight on the order b^(qN−2); it is not bounded by the quadratic positive-difference estimate and must still be removed exactly.

Independent internal review checked parity, the cluster reduction through degeneracies, normalization and actual signed-source scope. [160 finite magnetic matrix checks](verify-wilson-temporal-grade-bohr-suppression.mjs) corroborate the extra factor b times transfer spacing, but do not certify an isotropic limit. Rellich analytic perturbation is classical; see [Greenbaum–Li–Overton, discussion of Rellich](https://doi.org/10.1137/19M124784X). Not controlled: constants as grade, volume or period grow, source variations other than this uniform temporal derivative (in particular the spatial magnetic response), and b in the physically relevant isotropic weak-coupling regime. This is a restricted actual interacting Bohr bound; do not identify it with the missing physical stress-trace moment.

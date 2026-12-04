# Exact first-order matching still leaves a sharp second-order Wilson vacuum residue

December 4, 2026 UTC · Track A / D1 · base `a77188b504fd36d3ce163c602ef2ffd06d6c75a4`. This supplement independently re-derives a background calculation on the same fixed compact Wilson family as the [matched cancellation](2026-12-04-wilson-matched-weak-temporal-derivative-cancellation.md) and [detuning threshold](2026-12-04-wilson-matched-derivative-detuning-threshold.md). Even with **zero** detuning, a genuine cluster has precisely order t⁴ soft vacuum spectral weight. It makes the original-period positive four-frequency test diverge at least as t⁻³ for this comparator, while not establishing anything about divergence of the full isotropic native response. No separate cycle receipt.

## 1. Fixed labels and full-band compactness

Use t=1/β_temporal, V=κΣ spatial Wilson half-traces for fixed κ>0, fixed finite nontrivial spatial graph and fixed a. Write D for the nonnegative sum of kinetic generators with link eigenvalues d_j=j(j+2)/2, K=K_t for normalized temporal convolution, M=exp(tV/2), T=MKM, and H=D−V on the physical invariant slice space. D has compact resolvent on the fixed compact graph, V is bounded real multiplication, and H is self-adjoint on Dom(D). The full group heat kernel plus bounded potential is positivity improving; its simple strictly positive ground is gauge invariant by uniqueness. We consider a graph on which the spatial potential is nonconstant.

For each fixed j the normalized radial character gives
```
r_j=1−d_j t+(d_j²−d_j)t²/2+O_j(t³),
t∂_t r_j=−d_j t+(d_j²−d_j)t²+O_j(t³).
```
To verify the derivative without differentiating a bare remainder, write m₂ and m₄ for the averages of m²,m⁴ in the weights m=−j,−j+2,…,j. For the radial law proportional to sin²θ exp(cosθ/t), Gaussian expansion yields Eθ²=3t+t²/2+O(t³), Eθ⁴=15t²+10t³+O(t⁴), Eθ⁶=105t³+O(t⁴). For example the first relative correction under the Maxwell radial law is x⁴/24−x²/3 with x=θ/√t. These moments yield Cov(θ²,cosθ)=−3t²−t³+O(t⁴) and Cov(θ⁴,cosθ)=−30t³+O(t⁴). Expand the character through m₄θ⁴/24 and use −Cov(f_j,cosθ)/t for the true t derivative; the fixed-label remainders then have the asserted order. Using m₂=j(j+2)/3 and m₄=j(j+2)(3j(j+2)−4)/15 gives the displayed coefficient. The fixed product label with eigenvalue d of D has the same expansions with d in place of d_j, by adding the logarithms or multiplying. This is not a uniform second-order Taylor expansion in all labels.

Use the preceding all-label factorization R_K=t∂_tK−(K−I)=(I−K)D_t(I−K), ||D_t||≤C. The fixed-label quotient tends to (1−1/d)/2 on d>0; set the constant component to zero. Dominated summation gives strong convergence of D_t on the entire fixed-graph Hilbert space. The generator H_t=(I−T)/t converges to H on Dom(D): use 1−k≤Ctd for the kinetic part and operator-norm expansion of the bounded sandwich. For a bounded-eigenvalue true H_t eigenvector (μ_t,ψ_t),
```
(I−K)Mψ_t/t = M⁻¹[((M²−I)/t)+μ_t]ψ_t .
```
The right side is uniformly bounded; the earlier all-label lower bound gives 1−k≥c min(td,1) on the fixed product. Thus the d>R tail of Mψ_t has norm ≤C/R for tR≤1. As M→I uniformly and each bounded D band is finite-dimensional, these eigenvectors are precompact. Any limit satisfies Hψ=μψ by testing against Dom(D). Min–max on fixed finite limiting eigenspaces supplies the upper bounds for ordered eigenvalues, and precompactness of mutually orthogonal true low eigenvectors excludes surplus/missing copies. Consequently each bounded isolated H cluster can be realized by the true T clusters with the right finite multiplicity. There is no unproved global inverse-power expansion.

## 2. Actual quadratic coefficient between distinct low clusters

For convergent true low eigenvectors ψ_i,t→φ_i with energies μ_i,t→μ_i of H_t, the exact identity just above gives (I−K)Mψ_i,t/t→(V+μ_i)φ_i=Dφ_i in norm. Thus the kinetic term in the matrix element of t⁻²[t∂_t T−(T−I)] tends to
```
(⟨Dφ_i,Dφ_j⟩ − ⟨φ_i,Dφ_j⟩)/2 .
```
This denotes a quadratic form on Dom(D) and does not assume Dom(D²). The term I−M²+(t/2)(VT+TV) gives −(V²+{V,H})/2 in the same limiting matrix elements, using the *actual* T eigenvalues on both legs in the anticommutator. Their sum is the form (H²−D)/2. Between disjoint limiting H eigenspaces this is −V/2, because D=H+V and H² is diagonal there. Subtracting T−I, or changing the scalar vacuum normalization, adds no distinct-energy matrix element.

In particular Vφ_0 cannot be proportional to the strictly positive limiting ground φ_0 unless V is constant. Some finite isolated excited cluster μ therefore satisfies ||Π_μ Vφ_0||>0. The sum of squared actual block amplitudes from the true vacuum to that cluster, divided by t⁴, tends to ||Π_μ Vφ_0||²/4; subspace convergence makes this independent of a basis in a split degeneracy. Fixed genuine blank powers and the scalar division by ||T|| approach one on these states. The exact physical transition frequencies are (t/a)(μ−μ_0)+o(t). Distinct-band separation here does not assert a positive physical limit at fixed a.

Choose from the outset original periodic pages with N≈t⁻² in multiples of the true padded source length. The finite limiting H vacuum gap implies the second normalized transfer eigenvalue is at most 1−ct by the just-proved spectral convergence. The fixed-graph kinetic diagonal and bounded sandwich give Tr A≤C t^(−3m/2), so Z_N=1+o(1) in that **original** period. The cluster's physical vacuum-pair weight is Θ(t⁴), and the genuine [four-frequency kernel](2026-12-04-native-four-frequency-inverse-seven-certificate.md) is ≍a⁷t⁻⁷ there at its first four nonzero nodes. This forces a lower bound c a⁷t⁻³ on the full nonnegative test along those pages. Neither the tensor rank nor a vacuum substitution is used to produce this lower bound.

## 3. Corrected comparison clock and scope

If the spatial coupling is κ(t+αt²), use the same proof with M=exp[(t+αt²)V/2]. In the defect the derivative now has t(1+2αt) times the spatial anticommutator divided by two, and I−M² includes the extra −αt² V. The second-order coefficient gains αV, so it is (α−1/2)V between distinct limiting bands. At α=1/2 the selected second-order coefficient vanishes. With current convergence this gives only o(t²) distinct-cluster amplitude, not an O(t³) estimate or bounded four-frequency response. The exactly matched first-order cancellation alone is now falsified as a sufficient infrared mechanism even in this comparator. The actual native coefficients, source normalization and complete isotropic interacting response remain open. Next pivot toward the literal stress construction rather than optimizing this fixed anisotropic clock indefinitely.

[Exact fixture](verify-wilson-exact-match-second-order-soft-residue.mjs) passed 2,445 bounded rational checks of radial coefficients, covariance differentiation, and noncommuting second-order/tuned off-diagonal identities. The analytic estimates do not rely on numerical Wilson sampling. Separate internal referee checked full-band compactness, controlling the label tails and correction, exact original-period scaling, and the distinction between o(t²) and O(t³). No external review, production action or frozen manuscript edit.

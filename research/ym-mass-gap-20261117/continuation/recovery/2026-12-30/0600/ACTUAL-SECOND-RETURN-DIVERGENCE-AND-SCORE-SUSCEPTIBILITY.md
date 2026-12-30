# Actual O4 centered susceptibility: high-intermediate-charge divergence paid
2026-12-30 06:00 UTC. Separate internal Track A derivation, root reconstruction. Actual fixed compact periodic SU(2) Wilson vacuum μ=φ² Haar, original D, shifted charged A≥9/(7κ), true Schur, entire-band annulus, target δ=aΩ at fixed physical volume with N=O(a^-3), κ logarithmic. This is a quantitative bound on an actual part of the remaining inverse-first norm of O4, not a substitute approximation of the already-paid higher midpoint terms.

For low external eigenvector fφ, E=λ>0, O4 matrix is Σ〈X_e(fφ), M_λ(A_e) X_eφ〉 with
 M_λ(A)=(A−λ/2)^−2 − (λ²/4)(A−λ/2)^−4
       = Σ_{j≥0} m_j λ^j A^(−2−j),
 m_j=2^-j[(j+1)−1_(j≥2) binom(j+1,3)].
In particular m0=1, m1=1, m2=1/2, m3=0, m4=−5/16. For real vacuum and real components use real pairings; complex extend by polarization. Define x_e=(X_eφ)/φ, w_{j,e}=A_e^(-2-j) X_eφ/φ, G=κ^-1/2∇ with physical covariant horizontal adjoint, D under ground transform G*G/2. Product X(fφ)=φ Xf+f Xφ yields exact coefficients
 h_j=−κ^-1/2 G* w_j  (ground Dirichlet divergence, defined as form/distribution if needed),
 s_j=Σ_e x_e·w_{j,e}  (actual multiplication score-return density).
 Thus P O4 φ corresponds in L²(μ) to Σ_j m_j D_P^j P(h_j+s_j), nonzero external P=(0,δ]. Centering automatic under P. No approximation of actual low eigenvalues or missing neutral measure.

## 1. Exact low-band gradient projection criterion
Spectral isometry G(2D)^-1/2 on nonvacuum physical functions gives
 ||D^-1/2 P h_j||² = (2/κ)||Π_{G Ran P} w_j||².
Here physical gradients annihilate all vertical gauge vectors pointwise, so the projection is horizontal but much smaller than arbitrary covariant vector space. No uniform Poincaré/gap used. At finite regulator P has finite rank; all pairings justified on smooth eigenfunctions. This identifies the actual source-specific cancellation needed, not a conditional rotor or generic positive bound.

Split w_j by charged intermediate spectral A≥b, b>0 FIXED native energy, and A<b. True shifted Schur on the vacuum yields Σ||A^-1/2 X_eφ||²≤CN/κ. For high intermediate charge,
 ||w_{j,hi}||²≤b^(-3-2j) CN/κ,
 hence κ/√N ||D^-1/2 P Σ m_j D_P^j h_{j,hi}||≤C b^-3/2 Σ |m_j|(δ/b)^j = O_b(1).
The entire high-intermediate-charge derivative source in the physical inverse-first contribution is uniformly bounded even with NO lower positive external cutoff. This is not an assumed separation in external E; b belongs to true A. It pays one genuine part of the retained O4 term.

For all charge, charged A≥c/κ gives ||w_j||²≤CN κ^(2+2j). The contribution of *j≥1* to the derivative inverse-first norm with original factor κ/√N is bounded by C Σ |m_j| κ^(j+3/2) δ^j = O(κ^(5/2)δ)→0 for δ=aΩ. Thus all energy-dependent divergence corrections are paid, leaving only static h_0. Its low-charge projected condition is exactly ||Π_{G Ran P}1_(A<b)w_0||²≤CN/κ (indicator acts on Xφ in original charged space before division by φ). Crude current bound CNκ² misses κ³, and one cannot assume full inverse4 charge moment. The actual horizontal-gradient projection may remove the offending weight; this is a concrete target.

Static divergence is not identically a gauge derivative shortcut: x=−κ^-1∇logφ belongs to closed physical gradient range. By genuine native intermediate annulus, 〈x,w0〉=Σ〈Xφ,A^-2 Xφ〉≥cN/κ, while ||x||≤C√(N/κ). Consequently ||Π_grad w0||≥c√(N/κ), and whole-positive-spectrum normalized inverse-first norm of h0 is ≥c. This is NOT a low-physical-band lower; could all lie in UV. It proves the derivative part cannot be dropped by gauge neutrality itself.

## 2. Remaining scalar score-return density
For coherent normalized fφ∈P_low including vacuum, product relation gives ||f x||≤||X(fφ)||+κ^-1||φ∇f||≤C√(N/κ) since T≤H and D≤δ. Thus ||P s_j||≤CN κ^(j+1/2) by Cauchy; no relative concentration hypothesized. Scalar j≥3 terms contribute ≤C √N Σ |m_j| κ^(j+3/2) δ^(j−1/2), vanishing at fixed physical volume, with m3=0 (leading remaining tail j4 O(a²κ^(11/2))). This uses positive power D^j minus inverse half on the entire uncut P. Scalar m0,1,2 and static low-charge divergence remain unpaid.

No bound on retained ambient source beyond these partial amplitudes; do not assert total O4 bounded, or combine with O2 as if their interference had definite sign. Maxwell/log-soft and exact Ward-compatible three-channel countercontrol retained. The next actual target is the centered score-return covariance and low-intermediate-charge projected physical gradient, or a Wilson-specific joint cancellation against O2. No physical continuum, thermal near-tie, inverse-fifth, common mass-gap or originality conclusion.

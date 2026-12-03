# Thermal-scale collective label-jump bound for the complete signed Wilson packet

Track A. At a fixed compatible periodic page, arbitrary unmarked transport depth does **not** by itself enlarge the angular jump cost of the genuinely signed reflected packet. Rotating the two external endpoints only, and spending genuine blank buffers in Schatten 8, 4, 8, yields an original-period quadratic exponential bound. In particular simultaneous large label jumps start at the thermal scale without the one-link operator-norm logarithm. This does not pay the near-diagonal neutral sector or a Bohr-energy band.

## One physical endpoint, not every transfer step

Write A=T/Λ on the gauge-invariant space and extend it to the raw Haar space by zero off that space. The extension is P T/Λ for the positive gauge average P and has a nonnegative kernel. For integer ℓ≥1 the A^ℓ kernel is the genuine Wilson positive path with gauge averaging, the original normalization and true unmarked intermediate slices. Apply independent left-link rotations to **one endpoint**, represented as an operator D_θ A^ℓ (or A^ℓ D_−θ for the other endpoint) on the raw space. Axis rotation for each chosen link is unitary at real angles. Extend the kernel as a function of θ+i s, with each |s_e|≤1; do not define D on arbitrary L² vectors at complex angles.

Only the original spatial magnetic half-weight at that endpoint and the temporal plaquettes of the adjacent strip see these complex arguments. All other factors, including internal integrations and the gauge average, are unchanged. More explicitly, in each affected face the directional derivative in imaginary angle at a real configuration is purely imaginary. The second derivative along t↦θ+i t s has modulus at most C(Σ_(e∈face)|s_e|)² for 0≤t≤1, by differentiating the fixed number of bounded group matrices on that face. The incidences per marked endpoint link are uniformly bounded. Thus relative to the positive real-angle kernel the complex modulus is dominated pointwise by exp(CβΣ_e s_e²), independent of ℓ and unrotated volume. This is why one must not repeat the earlier all-steps bound and incur ℓβ.

If |Q(x,y)|≤c K(x,y) and K has nonnegative kernel, the even Schatten inequality ||Q||_(2m)≤c||K||_(2m) follows by expanding Tr[(Q*Q)^m] and dominating the alternating cyclic kernel product. The true rotated real-angle kernel has the same singular values as A^ℓ. In particular with N=8ℓ the **actual physical** trace Z_N=Tr(A^N), not the raw unprojected trace, satisfies
```
||D_(θ+is) A^ℓ||_8,  ||A^ℓ D_(−θ−is)||_8
    ≤ exp(Cβ Σ_e s_e²) · Z_N^(1/8).
```
The notation denotes analytically continued one-sided kernels. It requires genuine positive integer blanks, not arbitrary fractional powers.

## Preserve the signed source and its original period

Take the complete native signed block B of d steps on the qualified geometry. For p=2 choose its known inner split pad L=N/4−d≥0 and W₀=A^x B A^(L−x), with ||W₀||₄≤q₄ Z_N^(1/4) using the true separated signed four-copy budget (fractional inner padding, if used, is only the earlier interpolation, not the endpoint path argument). Then W=A^ℓ W₀ A^ℓ is the original half-period signed kernel, including signed B and all its margins. Conjugate W by the simultaneous real-angle product rotation at both external cut endpoints and analytically extend by the two one-sided blank kernels above. Schatten Hölder gives
```
||W_(θ+is)||₂ / √Z_N ≤ q₄ exp(Cβ Σ_e s_e²).
```
The same in-volume physical partition Z_N occurs in all three factors. No signed kernel has been replaced by its absolute value, no source support removed, and no shorter-period partition ratio introduced. Absolute values were used only for the two positive blank kernels. The separated four-copy budget remains an assumption on the actual authorized geometry and periods.

## Many labels simultaneously

In the raw Hilbert–Schmidt space let W^[j] be the orthogonal multirank component under independent edge rotations, with j=(j_e) over the marked edge set. This space is unitary under the real product action even though its rotations do not individually preserve Gauss. For each selection of axes apply multivariate contour Fourier Parseval to the continued W and then integrate those axes over independent Haar rotations. Irrep weight multiplicities within a fixed SU(2) carrier are one, and Schur averaging makes the squared weight uniform on that carrier; any copy multiplicities are inert. It follows that
```
Σ_j [||W^[j]||₂² / Z_N] ∏_e M_(j_e)(s_e)
    ≤ q₄² exp(Cβ Σ_e s_e²),
M_j(s)= (1/(j+1)) Σ_(m=−j,−j+2,…,j) exp(2sm)
      = sinh(2s(j+1))/[(j+1)sinh(2s)] .
```
The s=0 values are 1. Weighted Parseval can be justified first by taking Fourier partial sums on shifted tori and then positive convergence. All rotations are outside the packet. One has M_j≥1 and M_j≥exp(sj)/4 for s≥0, because at least one quarter of the weights are ≥j/2 (with j=0 immediate). The angular component between endpoint label sets I_e,J_e must have j_e≥D_e=dist(I_e,J_e), by Clebsch–Gordan. Both endpoint label projectors intertwine this product rotation and contract Hilbert–Schmidt norm. Thus for sets with D_e≥1 on J (no condition on other links),
```
||P_I W P_J||₂²/Z_N
 ≤ q₄² inf_(0≤s_e≤1) exp[ |J|log 4 + Cβ Σ_(e∈J)s_e² − Σ_(e∈J)s_e D_e ] .
```
Here P_I and P_J denote the two endpoint product projectors; J in the exponent is the set of constrained links. The same bound holds for the sum when using the joint orthogonal input/output label blocks restricted to each difference ≥D_e, because those block restrictions commute with angular decomposition. In particular the factor is ≤exp[|J|log 4−c Σ_e min(D_e²/(1+β),D_e)]. If a common s is used and only total displacement across marked edges is constrained, replace Σ_e s_e D_e by s times that displacement. For k marked links and total displacement D this gives ≤exp[k log 4−c min(D²/((1+β)k),D)]. Unlike the earlier operator-norm tail the penalty per edge is constant, not logarithmic in β; unlike its k-step bound there is no duration multiplying β.

**Limit.** This actually screens large simultaneous recouplings of the normalized signed packet at the thermal label scale, with physical blank buffers and no extra period normalization. It does not screen close labels, repeated small internal jumps with unchanged endpoint labels, surviving correlated exterior means, or the small physical transfer energies. A model can be massless and obey angular locality. No inference to the missing inverse stress moment or a common gap. Independent internal referee checked Gauss averaging at endpoints, analytic kernel domination, exact signed allocation and joint angular reduction. No external peer review.

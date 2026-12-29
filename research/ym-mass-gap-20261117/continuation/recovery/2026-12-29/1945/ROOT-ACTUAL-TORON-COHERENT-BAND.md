# Uniform flat-holonomy Casimir scale and actual coherent toron-band exclusion

29 Dec 2026 19:45 cycle, base 67073111966212275899a57e8c4ebdb6af755b12. Track A. Uses original compact periodic SU(2) Wilson Hamiltonian, native Hκ=−Δ/(2κ)+κW, W sum of plaquette deficits, N=L³. This is a new quantitative uniform flat-Hessian calculation and actual low-band consequence on a sufficiently fast weak-coupling diagonal. **Not** prescribed logarithmic continuum coupling or the full magnetic-source physical response. Prior fixed-L actual compact IMS charts and flat distance (18:30) preserved.

## 1. Exact large-L coherent flat-holonomy Casimir scale

Let f(k)=sqrt(2 Σ_i (1−cos k_i)) on T³, k∈[-π,π]³. The previous actual Hessian calculation around every commuting flat torus connection gives e_flat(θ)=S_L(0)+2S_L(θ), where S_L(θ)=Σ_{k∈{0,...,L-1}³} f((2πk+θ)/L) and θ are the adjoint phases. Its minimum is e*=3S_L(0), attained at central fundamental holonomies. This was proved via positive lattice heat winding; no assumption of flat true vacuum.

New quantitative winding estimate: near the sole singularity on T³, f(x)=|x|+R(x), with derivatives of R through order 4 bounded by C_m |x|^(3-m), by Taylor expansion of cosine and smooth angular differentiation off 0. In 3D, Δ|x|=2/|x| distributionally, Δ²|x|=−8πδ_0. Use a smooth cutoff near 0, then the fourth derivative of R is locally O(1/|x|), integrable. Its distributional derivatives have no contact mass (third derivatives bounded, surface flux vanishes). Consequently Δ² f=−8πδ_0+g with g∈L¹(T³). For normalized Fourier fhat(n)=(2π)^−3∫f(x)e^(−in·x) dx,
 |n|⁴ fhat(n)=−1/π²+ghat(n)=−1/π²+o(1)
uniform as |n|→∞ by Riemann-Lebesgue; also |fhat(n)|≤C/(1+|n|)^4. Since these coefficients are absolutely summable, exact grid sampling gives S_L(θ)=L³ Σ_w fhat(Lw)e^(iw·θ), no formal Poisson remainder. Pair w and −w. Define
 Ψ(θ)=π^−2 Σ_(w≠0) [1−cos(w·θ)]/|w|⁴.
Uniform coefficient convergence and summability prove
 L[S_L(θ)−S_L(0)]→Ψ(θ) uniformly in θ.
More strongly, for all L sufficiently large all w≠0 satisfy −L⁴ fhat(Lw) between (1/2π²)|w|^-4 and (3/2π²)|w|^-4. Thus pointwise multiplicative comparability to Ψ valid EVEN AS θ→0.

Ψ continuous, positive except θ∈2πZ³ (unit windings), separately even in each coordinate. At θ=ρv, |v|=1, Ψ(ρv)/ρ is Riemann sum (ρ³/π²) Σ_(w≠0) (1−cos(v·ρw))/|ρw|⁴. Uniform small-ball bound by C|x|^-2 and tail by C|x|^-4 establish uniform Riemann convergence in v (bound lattice shells near zero and large radii). Integral rotationally invariant, equals π² before dividing by π²: integrate transverse plane first ∫_R² dx₂dx₃/(x₁²+x₂²+x₃²)²=π/x₁², then ∫_R (1−cos x₁)/x₁² dx₁=π (elementary integration by parts/Dirichlet integral). Hence Ψ(θ)∼|θ| at zero. Compactness elsewhere gives universal c,C>0:
 c dist(θ,2πZ³)/L <= e_flat(θ)−e* <= C dist(θ,2πZ³)/L
for all sufficiently large L and all flat holonomies. The uniform **physical-volume-order** 1/L is sharp, not the crude extensive Hessian derivative error.

The elementary harmonic magnetic expectation at a flat background (positive oscillator ground, zero directions not assigned a fictitious Gaussian) equals e_flat/2, so its variation is ΔS. For homogeneous root divisor sqrt N, this is of order L^-5/2; on mesh h with Lh fixed the squared physical magnetic-source factor h^-5 leaves a finite nonzero difference for fixed noncentral θ. Thus flat collective backgrounds cannot be assumed irrelevant to physical source normalization just because their native energy-density difference tends to zero. This is not evidence of actual vacuum probability or covariance; it identifies the scale.

## 2. Actual full Wilson form controls coarse toron distance on a fast diagonal

Fix three oriented based fundamental torus cycles from the previous actual flat-distance proof. For any original compact field q, let U_i(q) be their holonomies. Set θ_i(q)=2 dist_round(U_i(q),{I,−I})∈[0,π], Θ(q)= (Σ θ_i(q)^2)^1/2. This is bounded, gauge invariant, and Lipschitz with constant C_L via product words and bi-invariance; no commuting assumption away from flat. On actual flat fields it is the wrapped adjoint phase norm; signs are irrelevant by evenness. Use the original 18:30 actual full-link IMS lower, not a hypothetical effective operator. At r=M_L κ^-1/4, each near-flat patch has a representative flat z, support distance O_L(r), local form lower e_flat(z)−C_L sqrt r. Therefore for every point of that support
 e_flat(z) ≥ e* + c Θ(q)/L − C_L r/L.
Each remaining patch is separated by r from flat; actual Wilson potential κW≥κ c_L r^4≥e*+1 with M_L sufficiently large. Choose universal c smaller if necessary so 1≥c supΘ/L. Thus both patch classes bound the actual form below by e*+cΘ(q)/L minus C_L sqrt r. The kinetic IMS localization error C_L/(κ r²)=O_L(κ^-1/2) stays smaller. Original full form, including all kinetic terms and actual potential, gives
 Hκ >= e* I + (c/L) Θ − C_L κ^-1/8 I.
Original upper E0≤e*+C_L κ^-1/8 then for every unit coherent u in true physical Pδ=1_[E0,E0+δ](Hκ),
 <u,Θu> <= C L (δ+C_L κ^-1/8).
In particular norm Pδ Θ Pδ bounded by right hand side, no rank debit. Actual gauge-invariant holonomy occupation with Θ≥a is ≤C L(δ+C_L κ^-1/8)/a for every a>0; this uses probability in u and not a guessed classical ensemble. Constants C_L may grow arbitrarily; no assertion at κ~log(1/h).

## 3. Physically scaled explicit toron observable in the true low-energy band

Define actual bounded gauge-invariant multiplication A_L(q)=S_L(θ(q))−S_L(0), using the three individual toron angle magnitudes even if U_i do not commute. This is an explicit coherent flat-response **comparator observable** on actual configuration space; it is NOT the complete magnetic Vκ or its compression. Since 0<=A_L<=C Θ/L over all q, the genuine band control gives
 ||Pδ A_L Pδ||<=C(δ+C_L κ^-1/8).
For the actual vacuum φ and centered A_L, ||1_(0,δ](Hκ−E0)(A_L−EA_L)φ||<=2C(δ+C_L κ^-1/8).
At fixed physical spatial side ℓ=Lh>0, use comparator source F_h=h^-5/2 N^-1/2(A_L−EA_L). At native δ=h ω, its actual low physical-band weight obeys
 μ_Fh((0,ω])<= C ℓ^-5 [ℓ ω+ L C_L κ^-1/8]^2.
Here physical clock is explicitly chosen D/h for this estimate; not a proof of prescribed physical calibration. Along any deliberately fast diagonal κ(L) making L C_L κ^-1/8→0, actual low physical-frequency weight for this toron observable is O_ℓ(ω²) after joint limsup; low states with δ L→0 concentrate near central holonomies. No inverse fifth, and no statement about matching A_L to full physically normalized scalar source. At true running logarithmic κ the error is unpaid. This is an actual compact interacting coherent collective-band bound at fixed spatial scale only on the specified alternate diagonal; it must not be substituted for the physical construction.

Controls: Maxwell and gapless spectra can satisfy such polynomial toron/source bounds. Central torons do not eliminate arbitrary nonflat neutral configurations; earlier genuine scalar state collapse and hidden state controls preserved. No claims of new continuum toron physics, and classical small-volume toron literature credited in prior 18:30 proof. Next mechanism must pay actual log-coupling errors or control true normalized magnetic source by a different dynamical identity, rather than optimizing fixed-L estimates.

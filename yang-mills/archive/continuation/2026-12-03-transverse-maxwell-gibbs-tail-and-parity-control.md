# Massless connected Maxwell control: high Gibbs energies clear, odd low energies remain

December 3, 2026. This tests the source-free input left by the [actual Wilson parity-overlap inequality](2026-12-03-actual-half-translation-odd-gibbs-frequency-overlap.md). A **connected** transverse Maxwell lattice with an exactly computable periodic transfer has negligible high-common absolute energy weight on the fixed-aspect large-volume path, without a mass gap. Yet the opposite-parity Gibbs overlap in its lowest physical bin stays strictly positive. Thus the high-common tail and the near-zero thermal overlap are independent physical issues. This is a free control, not an evaluation of the Wilson Gibbs distribution or stress trace.

## Exact normalized oscillator transfer

Take the noncompact Gaussian nearest-neighbor Maxwell action, restrict the physical degrees of freedom to the two transverse polarizations, and remove the spatial zero Fourier harmonic modes explicitly. This ensures finite vacuum-normalized thermal traces; no claim is made about a separate compact holonomy zero mode. The periodic spatial side has even L sites and physical length ℓ=aL. For a nonzero integer momentum k in a centered representative cube, the Gaussian oscillator recurrence, equivalently the transfer Mehler eigenvalue formula, is
```
cosh(a ω_a(k)) = 1 + 2 Σ_(j=1)^3 sin²(π k_j/L),
c |k|/ℓ ≤ ω_a(k) ≤ C |k|/ℓ .
```
The latter follows from sin x comparable to x on the centered interval and arcosh(1+x) comparable to sqrt(x) on the bounded lattice Laplacian range. Real conjugate k pairs give two real coordinates per polarization, so counting every nonzero k once with two polarizations gives the full oscillator density (including self-inverse k in the usual real form).

For physical period T=Na, put q_k=exp[−Tω_a(k)]. The vacuum-relative heat trace is the exact product
```
Z_a(T) = ∏_(k≠0) (1−q_k)^(-2).
```
If T/ℓ≥ρ₀>0, its logarithm is bounded uniformly over the mesh and ℓ by a convergent integer-lattice sum of exp(−cρ₀ |k|). The same holds replacing T by T/2. Therefore for fixed absolute energy M>0,
```
Pr_(T)(E≥M) ≤ exp(−TM/2) Z_a(T/2)/Z_a(T) ≤ C(ρ₀) exp(−TM/2).
```
On the large-volume path with T≥ρ₀ℓ this tends to zero. Conversely a one-photon k=(1,0,0) has energy comparable to 1/ℓ, showing that this uniform high Gibbs tail does not supply a uniform continuum gap. The result is a proof in a spatially connected lattice, not a spectator factorization assumption.

## Opposite parity overlap in the lowest bin

The same central half translation as in the Wilson inequality signs a photon by u_k=(−1)^(k₁+k₂+k₃). The exact vacuum-normalized signed thermal twist and probability split are
```
Tr(U exp(−T H)) / Z_a(T)
    = ∏_(u_k=−1) [(1−q_k)/(1+q_k)]² ,
p_±=(1±this ratio)/2 .
```
If T/ℓ is also bounded above, both the even vacuum and a specific odd k=(1,0,0) photon carry Gibbs probability ≥c'>0 uniformly. They both lie in [0,Δ) for every fixed Δ>0 once ℓ is large. Consequently the opposite-parity overlap term in that bin cannot tend to zero (for the positive blank exponents used in the Wilson inequality).

More precisely, along L→∞ and T/ℓ→ρ∈(0,∞), fixed k has T ω_a(k)→2πρ |k|, and the same summable exponential envelope gives the limiting twist
```
R_ρ = ∏_(k in Z³, k₁+k₂+k₃ odd)
          [(1−exp(−2πρ |k|))/(1+exp(−2πρ |k|))]² ∈ (0,1).
```
For fixed Δ its limiting lowest-bin parity weights are p_±=(1±R_ρ)/2: the complement is bounded by the fixed-M high tail with M=Δ. Thus the d=0 overlap in the lowest bin tends to p_+^α p_-^(1−α)+p_-^α p_+^(1−α)>0 for fixed 0<α<1. On the geometrically different path T/ℓ→∞ the odd weight goes to zero by the same geometric occupation sum, without changing the fact that 1/ℓ goes to zero. This difference is why finite-outer-volume aspect ratio cannot be omitted from a thermal argument.

## Scope

The two conclusions coexist: the high-common portion with both energies above a fixed M is small in this control, while the near-zero source-free overlap without that lower cutoff need not be small. In the conformal Maxwell stress the trace is zero, so a positive source-free overlap does not give a lower bound for any actual nonzero trace source. For Wilson, even the connected/source-free heat-trace ratio along the prescribed ordered limit has not been proved; and a high-common tail by itself would still leave the source-specific low absolute energy problem. Internal independent review checked the Fourier mode count, harmonic exclusion, and heat/overlap limits. [Twelve finite spectral product checks](verify-transverse-maxwell-parity-heat.mjs) illustrate the formulas, not a Wilson simulation.

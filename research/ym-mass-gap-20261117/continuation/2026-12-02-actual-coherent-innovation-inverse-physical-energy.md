# A true Wilson conditional innovation gains one inverse physical energy

2026-12-02 UTC. This extracts a **weighted spectral estimate**, rather than just a shrinking-projector estimate, from the [actual tensorized physical-energy comparison](2026-12-02-actual-many-orbit-physical-band-energy-comparison.md). It is for that definite path-centered component in the true stationary transfer, not for the exterior mean or the whole pinned stress trace.

Let K=T/Λ be the original stationary Wilson slice transfer with the same gauge constraints and fixed spatial regulator. Use its stationary path embedding Iψ=(ψ/Ω)(U_0), the genuine two-slice retained data H, and B=(1−E_H)I. Keep the exact endpoint displacement energy in the previous proof instead of replacing it by a band bound. At l steps
```
E |(Iψ)(U_0)−(Iψ)(U_l)|²
 = 2⟨ψ,(1−K^l)ψ⟩ ≤ 2l⟨ψ,(1−K)ψ⟩.
```
The notation means the same ground-transformed wavefunction evaluated at the indicated slices. Every occurrence of u||ψ||² in the proof came from just such an endpoint difference of length at most three. All exterior and cap rare bounds were already paid by nonnegative true Wilson kernels or by an H-conditional probability times the beginning value. They did not require ψ in a band. The joint cap variance comparison works for arbitrary L² functions. Thus for ε=C₀Σ_j exp(−cβm_j) (constants absorbed)
```
B*B ≤ C[(1−K)+ε I]
```
as a form on the whole gauge-invariant slice. This keeps the same actual raw path, conditioning, and geometry.

For any path J with E[J|H]=0 and ||J||₂ finite, its stationary slice vector j=I*J equals B*J. The adjoint of B[(1−K)+ε I]^(-1/2) therefore gives the exact weighted spectral bound
```
∫_[0,1] [1−λ+ε]^(-1) dμ_j(λ) ≤ C ||J||₂².
```
Here μ_j is the true positive normalized transfer spectral measure of j, not an auxiliary rotor spectral measure. For the physical-energy consequence write E=−a^(-1) log λ for physical transfer energy and use 1−exp(−aE)≤aE; with the same pushforward measure,
```
∫ (E+ε/a)^(-1) dμ_j(E) ≤ C a ||J||₂².
```
At λ=0 set E=∞, contributing zero in the latter inequality. If a comparison had ε=0, take the monotone regularized limit and restrict to the resulting range orthogonal to the zero mode.

For example, take the actual bounded thermal-scale magnetic energy F=βh_p on a selected local face, then subtract E[F|H]. Its stationary L² norm is uniformly paid by the true face tail, and the displayed regularized inverse physical-energy moment is O(a); groups of logarithmically increasing size make ε/a superpolynomially small. This is a precise source-weight exclusion of **independent coherent-orbit innovations**; it does not require any suspected physical gap. For the fully normalized stress trace, the raw centered innovation L² norm may not be paid, and its retained H-mean carries the already observed nonzero separated signal. The all-thermal signed transfer has an extra energy-difference problem. No implication for the missing stress-trace moment or gap follows without a further bound on those parts.

Independent internal review verified the form proof and physical spectral factor. [864 finite checks](2026-12-02-verify-coherent-inverse-physical-energy.mjs) test the elementary energy and dual-square inequalities, not stationary-to-thermal transfer.

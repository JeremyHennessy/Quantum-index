# Uniform block-time concentration of a local Wilson plaquette probe

Research only, at fixed spatial spacing. This strengthens the [one-step quasimode](2026-11-29-discrete-local-spectral-window.md), whose bound deteriorated exponentially in t. For arbitrary finite open spatial boxes let T(v)=exp(vV/2)K_t exp(vV/2), U=T/λ₀, and Ω be the exact normalized positive vacuum. Set r=I₂(t)/I₁(t), m=ceil(log(16)/(−log r)). For F=χ_j(U_p), j≥1, define the exact centered source (F−⟨F⟩)Ω. Then its U^m spectral mass within radius δ of ℓ_j^m, ℓ_j=(I_(j+1)/I₁)^4, is at least

    exp(−96m|v|) − osc(F)^2 tanh^2(20m|v|)/δ².

No minimum spatial bulk depth is needed.

## Block vacuum bound

For a positive continuous f, c_e(f) is the maximum change in log f from changing only spatial link e. Expand T^m as m temporal steps, with spatial potential weights v at the interior and v/2 at both endpoints. Delete the spatial plaquettes incident to e in these weights only. There are at most four per slice, so the ratio of full and deleted block outputs at each input is between exp(−4m|v|) and exp(4m|v|). In the deleted block the e path separates. Integrating the other paths against terminal f gives a positive terminal function of the single e edge, with log oscillation at most c_e(f); for two initial configurations differing only at e the other path weights are identical.

The free one-link m-step kernel differs from 1 by at most D=977/3375: r_n≤r^n, r^m≤1/16, and the Peter–Weyl sum is bounded by Σ_(n≥1)(n+1)^2 (1/16)^n=D. See the order-ratio argument in [the block mixing proof](2026-11-29-column-block-uniform-temporal-scaling.md). For two initial e values the log ratio of these kernels has oscillation ≤2 log[(1+D)/(1−D)]. Multiplying both by the same positive interpolation h^s and normalizing does not change the oscillation. The TV bound tanh(log-ratio oscillation/4) is therefore ≤D. Integrating from s=0 to 1 the difference of log-integral derivatives, which are expectations of log h, gives log-output contraction by D in the deleted kernel. Restoring the plaquettes adds at most 8m|v| across two compared inputs. Applying the estimate directly to T^mΩ=λ₀^mΩ gives

    c_e(Ω) ≤ 8m|v|/(1−D) ≤ 12m|v|.

Positivity and continuity of Ω ensure finite oscillation on each finite box, so no uniform normalization constant of Ω is needed.

## Block local residual

The ground-state Markov operator is P=Ω⁻¹U(Ω·). In its m-step path, condition on the outside histories of the four edges of p with the starting slice fixed. Delete all spatial terms touching these four edges and omit the terminal Ω factor. Up to normalization the conditional reference is the product of four independent free edge paths. Restoring those spatial terms, at most sixteen per time slice, contributes at most 32m|v| to log oscillation across paths. Restoring terminal Ω contributes at most 48m|v| by the previous estimate; its starting factor is constant. The full/reference conditional TV is at most tanh(20m|v|). Since the reference endpoint expectation is the free K_t^m F=ℓ_j^m F for every outside history, we obtain

    ||P^m F−ℓ_j^m F||∞ ≤ osc(F) tanh(20m|v|).

In stationary L²(Ω²dHaar), exact centering subtracts the mean of this residual, hence does not increase its norm. The conditional Ω² density on the four edges, relative to product Haar, is at least exp(−96m|v|) by the corresponding log-oscillation bound. Haar variance of χ_j is one. Minimizing over constants gives Var_(Ω²)(F)≥exp(−96m|v|). Spectral Chebyshev for U^m now gives the displayed bound.

## Physical-time energy window

Write E=−t log U by spectral calculus and E_j(t)=−t log ℓ_j. A spectral point outside radius η>0 of E_j(t) is mapped under U^m to distance at least ℓ_j^m[1−exp(−mη/t)] from ℓ_j^m; the distance on the lower-energy side is no smaller. With v=g/t, m/t→(2/3)log 16 and E_j(t)→2j(j+2). For fixed j and η the mapped distance therefore has a positive lower bound for all sufficiently large t. Apply the estimate with radius η/2 at E_j(t) and let t be large enough that this interval lies inside the radius-η interval at 2j(j+2). The centered source has at least 1−C_(j,η)|g| weight there for small |g|, uniformly in open-box volume and face placement. The estimate follows from exp(−x)≥1−x and tanh x≤x. Even when the mapped radius is very small the constant is finite for fixed j,η; no claim is made about uniformity in either.

For the fundamental probe this controls almost all local weight near energy 6 in the actual transfer. For higher spins it controls the dominant signal near their own free energy, not the much smaller weight near 6. A local quasimode does not bound the multiplicity or spectral support of other observables and does not establish an isolated discrete excited band, much less the four-dimensional continuum mass gap.

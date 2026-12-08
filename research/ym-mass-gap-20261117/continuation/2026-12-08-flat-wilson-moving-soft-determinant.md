# The nonconstant quadratic determinant needs a moving soft-mode split

December 8 UTC · Track A C/D1 · Follow-up to the [restricted central quartic](2026-12-08-compact-wilson-constant-mode-plateau.md). Quantifies one part of the nonconstant-mode weight at **exactly flat** periodic backgrounds. No statement about integrating the nonlinear field.

## Precisely which determinant

The same constant commuting SU(2) links in a flat representative induce a charged adjoint phase φ per link, with total twist θ=Nφ modulo 2π in each coordinate. The conjugate charge has the inverse phase and the neutral component has zero phase. Write λ(p)=4∑ sin²(p_i/2) and p=(2πk+θ)/N for one charged character. Its positive transverse curl Hessian, at any p≠0, has eigenvalue λ(p) with multiplicity three; this follows from D(p)=d(p)∧ and d_i=e^{ip_i}−1. Define
    L_N(θ)=∑_{k other than one lowest mode} log λ((2πk+θ)/N).
A lowest mode minimizes the Euclidean representative coordinatewise on the Brillouin torus; at a tie those eigenvalues are equal. It is excluded **even if it is positive**. This is not the full determinant (which includes a potentially arbitrarily small eigenvalue), nor a gauge-fixed path integral with a purported measure. It gives the transverse Gaussian determinant factor and also controls any fixed power of this same eigenvalue product, should a separately justified measure reduction yield that power. See [Friedli, The bundle Laplacian on discrete tori](https://doi.org/10.4171/aihpd/66) for the twisted Laplacian and determinant asymptotic background; no novelty claim for those ingredients.

## Quantitative, uniform branch estimate

After reducing θ into [-π,π]^4 and relabeling the momenta, exclude k=0. For N≥4 and all such θ,
    |L_N(θ)−L_N(0)| ≤ C |θ|².
In particular the ratio is bounded above and below uniformly in N, including around exactly central or arbitrarily close nontrivial holonomies. Outside the principal cube this is read with the reduced twist. Proof:

1. On its principal branch L_N is smooth since the nonzero labels do not approach the singular origin closer than c/N. L_N is even near zero by momentum reversal. Its θ Hessian is N⁻² times the sum of the p Hessian m=∂_i∂_j log λ over these labels. Each m is periodic, has derivatives of order ℓ of size O(|p|^(-2−ℓ)), and has zero integral. For the last fact integrate the divergence off a ball of radius ε; the normal flux of ∂ log λ is O(ε²) and opposite faces of the periodic coordinate box cancel.
2. Split m into smooth annuli of radii ρ≳1/N, a smooth high term, and a cutoff at radius O(1/N). An annular Fourier coefficient at y is bounded by C_M ρ²(1+ρ|y|)^(-M). Shifted-grid aliasing at multiples Nℓ therefore costs C_M ρ²(Nρ)^(-M) in the normalized quadrature, M>4. Choose the innermost cutoff equal to one on all possible excluded k=0 points in the principal cube, so deletion has no effect on the annular/high sums. Sum these bounds to obtain O(N⁻²).
3. The normalized sum for the innermost part has O(1) retained labels with |p|≥c/N and |m|≤C N², hence is O(N⁻²); the integral is O(N⁻²) since m has degree −2 in dimension four. Thus the entire unnormalized sum is O(N²) from the zero-integral cancellation. The θ Hessian is bounded uniformly. Taylor's integral formula and the vanishing first derivative give the asserted bound. Face ties cause no ambiguity because exchanging the omitted equal eigenvalues does not change the determinant.

## Why deleting the literal constant Fourier label is not uniform

In a fixed coordinate decomposition, removing k=0 for every **unreduced** φ fails already at a flat tuple with φ=(2π/N,0,0,0). The mode k=(−1,0,0,0) is actually zero and k=0 is not. Along φ_1=(2π−ε)/N for fixed N, the fixed-deletion product has a factor proportional to ε²/N², and the remaining factors converge to positive finite values. In multiplicity three that factor is cubed. Therefore its inverse Gaussian weight cannot be bounded uniformly through the resonance. The moving lowest mode restores the flat-background estimate by returning precisely the charged resonance to the retained sector. It does not explain how to choose and transport that sector on nonflat charts or across face ties, and it does not authorize discarding any near-resonant physical component.

## What is and is not paid

We now have quantitative flat-background, nonzero-mode Gaussian normalization constants **after** a covariant spectral deletion; their curvature counterpart is the earlier flat-twist result. The estimate says nothing about nonlinear, near-flat integration, the gauge measure or Jacobian, the stress-trace source, singular-chart overlap, or global exterior covariance. In particular it cannot be used to transfer the four-Haar plateau into the ambient periodic model. Next test whether the retained charged sector has consistent local sections on overlapping holonomy charts and whether the nonlinear magnetic terms couple to it at a scale competitive with the native source. Do not infer a gap from a bound shared by a quadratic comparison.

Verification: analytic derivative/aliasing bounds; 35 finite-grid cross-checks at five volumes for the equivalence of shifted spectra, the exact missed zero, smooth remaining product, conjugation and the tied deletion. The floating test compares the remaining product after explicitly dividing out the soft eigenvalue; using a raw asymptotic tolerance without accounting for the smooth factors was too strict and was not used as evidence.

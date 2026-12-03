# Finite temporal Wilson step: a logarithmic obstruction to bounded perturbation

Research only. This tests a possible extension of [volume-uniform Hamiltonian plaquette visibility](2026-11-29-local-all-spin-uniform-hamiltonian.md), not the isotropic continuum.

Let T(v)=e^{vV/2}K_t e^{vV/2}, with t>0 fixed, V=Σ_p χ₁(U_p)/2, and K_t the normalized electric product transfer operator. Set H_f=−log K_t and H(v)=−log T(v) by spectral calculus. The logarithms are unbounded even in finite volume. On a single elementary plaquette, and on any finite open physical box containing one, the following proposed perturbative hypothesis is false:

    H(v)=H_f+B(v), B(v) bounded, ||B(v)||≤C|v| for all sufficiently small real v.

The constant may even depend on the finite box and t. Adding a scalar shift to H(v) cannot fix the off-diagonal obstruction, provided the shifted operator obeys the same hypothesis; the scalar shift must then be O(|v|), as follows by comparing spectral tops of the transfers.

## Proof without differentiating an unbounded logarithm

If the hypothesis held, the bounded-perturbation Duhamel expansion would give

    T(v)−K_t = −∫₀¹ e^{−(1−s)H_f} B(v) e^{−sH_f} ds + O(v²)

in operator norm. The remainder follows from the iterated time integrals and ||e^{−s H_f}||≤1. This step does not assume differentiability of B. On the other hand, T'(0)=(VK_t+K_tV)/2 by bounded exponentials. For free energies E_a,E_b and k_a=e^{−E_a}, k_b=e^{−E_b}, these identities force each scalar limit

    lim_{v→0} ⟨a,B(v)b⟩/v
      = −⟨a,Vb⟩ (k_a+k_b)/2 × (E_a−E_b)/(k_b−k_a)
      = −⟨a,Vb⟩ f(E_a−E_b),
    f(x)=(x/2)coth(x/2), f(0)=1.

For this formula the integral is a strictly positive scalar at every fixed pair of free eigenvalues; no uniform exchange over spin labels is needed.

For normalized gauge-invariant states |n⟩=χ_n(U_p), take a=n+1, b=n. Other faces have a link not in p on which Haar integration kills their contribution. Thus ⟨n+1,V n⟩=1/2 and the required slope has magnitude f(x_n)/2, where

    x_n=4 log[I_{n+1}(t)/I_{n+2}(t)].

The [positive Bessel series](https://dlmf.nist.gov/10.25.E2) implies at fixed t that I_m(t)=(t/2)^m/m! × [1+O_t(1/m)]: bound the series after its first term by exp(t²/[4(m+1)]). Hence x_n=4 log[2(n+2)/t]+O_t(1/n) grows unboundedly. In fact f(x_n)/2=log[2(n+2)/t]+o(1). A constant C would bound every such matrix-element slope, contradiction. This also rules out a norm-differentiable bounded interaction path at zero. For the optional scalar shift, the spectral top of T(v) is 1+O(v) because T(v)=K_t+O(v) in norm. If H(v) minus a scalar were H_f plus B(v) of norm O(v), comparison of ground energies forces that scalar to be O(v). The neighboring-spin argument is unchanged.

## What survives the obstruction

The first-variation matrix is nevertheless local on the finite-spin core. For a single V_p, external edge labels are unchanged, so their electric energies cancel from f(E_a−E_b). The four affected labels shift by ±1, with at most 16 shift patterns, using the standard Clebsch–Gordan rule. For a fixed pattern, label blocks have operator norm at most ||V_p|| and each input label tuple has a unique output tuple, and conversely within the pattern. The scalar factor satisfies |f(E_a−E_b)|≤C_t[1+Σ_{e∈p}log(n_e+2)] on input labels n_e. This follows from the same Bessel ratio bound on each shifted edge, absorbing finitely many low labels into the constant, and f(x)≤1+|x|/2. Input and output weights are comparable because the labels differ by at most one. Applying 2ab≤a²+b² block by block, then summing over patterns, gives a quadratic-form bound for this formal local derivative. For each ε>0 it is bounded in absolute expectation by

    ε Σ_{e∈p} ⟨ψ,h_e ψ⟩ + C_{ε,t}||ψ||²,

where h_e=−log(K_t on edge e) has eigenvalues −log[I_{n+1}(t)/I₁(t)] which grow at least linearly in n for n sufficiently large. Summing over p preserves a uniform relative coefficient up to the bounded incidence number four, with an extensive scalar bound. This is a bound on the first-variation matrix, not a claim of form differentiability of the full path or of higher-order locality.

Thus direct substitution of the transfer logarithm into the bounded-interaction spectral-island theorem is blocked already at its first derivative, despite the existence of finite-spin Taylor coefficients. Neither the discrete-time overlap nor uniform spectral isolation has been disproved. A route around this needs control of a genuinely form-bounded logarithm beyond first order, or a direct transfer argument that avoids the logarithm.

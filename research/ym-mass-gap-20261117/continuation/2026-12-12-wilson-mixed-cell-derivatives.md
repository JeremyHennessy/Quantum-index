# The native mixed electric–magnetic derivative budget at the cell clock

December 12, 2026 UTC · Track A D1 · exact base 9061f8216f2fe86fe7bc93731c9b3fb7b0bb5d1c · research only.

**Result.** In the same time-refined compact SU(2) Wilson Gibbs law and spatial-refinement regime as the [instantaneous magnetic endpoint](2026-12-12-wilson-magnetic-endpoint-bridge.md), the complete signed Hamiltonian cell has a uniform Gibbs Schatten-four bound for each **fixed order** \(n\) of the cell-clock commutator \(\operatorname{ad}_{\ell H}^{n}\). This includes ordered electric–magnetic products, which could not be bounded by naively multiplying thermal norms. Consequently the exact two-high-leg Bohr replacement carries a uniform \(C_n\Lambda^{-2n}\) debit in cell units with the cutoff on the physical axis at \(\Lambda/\ell\). The retained near-null weight, a fixed physical frequency window with uniform cost, and the normalized physical stress remain open.

## 1. Actual differential algebra, no electric–magnetic independence

Use probability Haar on the compact raw link space and the Gauss-invariant restriction. Let \(b=\sqrt{\kappa\gamma}\ge2,\ t_*=\sqrt{\kappa/\gamma},\ v=\ell/t_*\) uniformly bounded, and \(H^+=D+\gamma\sum_p h_p\), \(h_p=1-w_p\), as in the endpoint result. In a unit-quaternion left-invariant orthonormal frame on each link write \(X_{e,\mu}=-i b^{-1/2} L_{e,\mu}\), and let \(Y_p=b h_p\) be multiplication. Thus
\[
 \ell H^+=v\Big(\tfrac12\sum_{e,\mu}X_{e,\mu}^2+\sum_p Y_p\Big).
\]
A real Hamiltonian cell stencil F is a bounded-coefficient local signed linear combination of these terms, without requiring the signs to be the same. Additive constants do not affect commutators, and they change no positive-frequency observation.

Introduce multiplier generators \(A_{p,e,\mu}=\sqrt b L_{e,\mu}h_p\) and smooth bounded coefficients whose every fixed scaled local derivative is uniformly bounded. Products of multipliers are pointwise and commute, but the electric differentiations in products need not commute. The exact relations on the smooth core are
\[
 [X_{e,\mu},Y_p]=-i A_{p,e,\mu}, \qquad
 |A_{p,e,\mu}|^2\le 2Y_p,\qquad
 [X_{f,\nu},A_{p,e,\mu}]=-i L_{f,\nu}L_{e,\mu}h_p .
\]
The inequality uses \(|\nabla_e w_p|^2=1-w_p^2\) for an incident link; nonincident derivatives vanish. Every fixed higher ordinary derivative of a plaquette multiplier is uniformly bounded: it differentiates the trace of a product of four unit quaternions with finitely many fixed unit Lie algebra insertions. Hence derivatives of A of scaled order ≥1, and of Y of scaled order ≥2, are uniformly bounded. The displayed class of multiplier polynomials is closed under scaled differentiation. No reordering of the electric vector fields with one another is necessary.

It follows by repeated Leibniz differentiation and local commutation that \(\operatorname{ad}_{\ell H^+}^{n} F\), for fixed n, is a finite sum of \(M_P W\), with P from this multiplier class and W an ordered finite word of X fields. Constants and word lengths depend on the fixed stencil, v upper bound, and n, not b, volume, B or \(\ell\). Indeed the commutator of a local coefficient or derivative with a Hamiltonian summand of disjoint support is zero. Each commutation enlarges support at most through a touching Wilson plaquette, so there are only boundedly many retained summands for fixed n. This is the first distinction from bounding the extensive Hamiltonian in a thermal operator norm.

## 2. Pay mixed ordered words by normal ordering their norm, not their state

The endpoint exponential tail controls all fixed thermal moments of \(Y_p\) uniformly under the hypotheses \(B\ge4t_*\), dyadically tiled tori and bounded \(\log b/L\). The A bound above, and classical Hölder for the original joint one-time position law, therefore give \(\operatorname{Tr}\rho_B |P|^q\le C_{P,q}\) for every fixed polynomial in a fixed local set. No factorization or conditioning of that position law is used. Separately, each raw \(X_e\) preserves every ordinary-link Casimir label and has operator norm at most \((C_e/b)^{1/2}\) on its label block. Therefore any pure electric word W with length d supported on S has
\[
 W^*W\le (1+\sum_{e\in S} C_e/b)^d
\]
on the smooth core, by multiplying bounds blockwise. The [adaptive same-period electric guard](2026-12-12-wilson-adaptive-electric-guard.md) gives the required uniform original thermal trace of this polynomial. Independent electric variables are not being assumed either.

It would not be valid to conclude a mixed bound by multiplying the two one-sided Gibbs norms. Instead take \(O=M_P W\) and normal order \(O^*O=W^*M_{|P|^2}W\), commuting each left derivative past the multiplier using the exact scaled Leibniz rule. This gives a finite sum of \(M_{P_j}W_j\) in the same product class. For every smooth vector \(\psi\), each corresponding form is bounded by \(\|\overline{P_j}\psi\|\,\|W_j\psi\|\). Sum over the true normalized Gibbs eigenvectors and apply scalar Cauchy–Schwarz over that summation. Each term is at most
\[
 \big(\operatorname{Tr}\rho_B |P_j|^2\big)^{1/2}
 \big(\operatorname{Tr}\rho_B W_j^*W_j\big)^{1/2}.
\]
Thus \(\operatorname{Tr}\rho_B O^*O\) is uniformly bounded by the two known pure moments. The same reasoning applies to finite sums by triangle in the weighted S2 norm. Now \(O^*O\) is itself a member of the normal ordered class, and so is \(OO^*\). Applying the mixed S2 result to both gives \(\operatorname{Tr}\rho_B (O^*O)^2\) and \(\operatorname{Tr}\rho_B (OO^*)^2\) uniformly bounded. The usual positive Hilbert–Schmidt trace comparison gives
\[
 \|O\rho_B^{1/4}\|_4^4\le\operatorname{Tr}\rho_B(O^*O)^2,
 \qquad
 \|\rho_B^{1/4}O\|_4^4\le\operatorname{Tr}\rho_B(OO^*)^2 .
\]
For domain rigor these traces can be defined first by summing increasing finite physical energy subsets and the exact quadratic forms there. All H eigenfunctions on the compact raw link space are smooth by ellipticity with smooth bounded magnetic potential; physical restriction is by the commuting Gauss projection. The forms use the raw extension of the normalized physical state by zero off Gauss, so individual \(X\) operators may leave the physical space, but the actual commutator is physical. Finiteness gives \(O\rho^{1/2}\) and \((O^*O)\rho^{1/2}\) Hilbert–Schmidt by completion from finite subsets, and then the displayed Schatten bounds by Hilbert–Schmidt Cauchy–Schwarz on those subsets and limit. No positive claim for an arbitrary commutator multiplier on the Gibbs space is made; the normal-ordered local algebra is essential.

## 3. What has and has not become uniform

Use the [exact opposite-leg filter split](2026-12-12-wilson-opposite-bohr-excursion-budget.md) with the cell clock \(\ell H\), its derivative moments now uniform. The physical Hamiltonian and period are **not** replaced in the normalized state; only the Fourier multiplier parameter is expressed in cell units. For F, G complete signed cell stencils (and any real-time translates) and external physical frequency band \(|E_i-E_j|\le\Omega\) with \(\ell\Omega\le\Lambda/4\), the omitted product of cutoff-\(\eta(\ell\omega/\Lambda)\) factors has
\[
 \big\|\Pi_\Omega(F G-F_{\Lambda/\ell}G_{\Lambda/\ell})\big\|_{\rm bal}
 \le C_n\Lambda^{-2n},\qquad
 \|A\|_{\rm bal}=\|\rho_B^{1/4}A\rho_B^{1/4}\|_2.
\]
The Fourier kernels and both high legs are the previous exact same-band estimates; no high common state is discarded. If a physical cutoff \(\Lambda_{\rm phys}\) is fixed, \(\Lambda=\ell\Lambda_{\rm phys}\to0\). Hence this is not a uniform fixed physical frequency separation, nor uniform control of time derivatives **without** the factor \(\ell^n\). No n-uniform growth control or analyticity is implied either. Conversely it is a genuine uniform ultraviolet omission after the time limit. A global infrared conclusion cannot rest on this: local Gaussian Maxwell modes have the analogous cell-derivative scaling though massless. Gapless log-soft tails, neutral collective modes and hidden physical weight are untouched; the continuum stress and all-orders correlated source scaling are separately needed.

[Structural verifier](verify-wilson-mixed-cell-derivatives.mjs): 3,822 exact integer normal-ordering identities, 126 weak-coupling scale checks and 4,689 exact external-band split fixtures. These are algebra/scale tests; no numerical Yang–Mills continuum claim.

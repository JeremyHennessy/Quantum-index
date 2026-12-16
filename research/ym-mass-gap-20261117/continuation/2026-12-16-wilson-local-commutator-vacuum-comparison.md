# Source-local vacuum comparison for the original Wilson moving commutator

Track A C/D1. Ordered-time Wilson Hamiltonian at fixed compact spatial regulator; bounded literal signed site source or bounded, local gauge-invariant clipping of that source. Base `ff01505c3abc8c997118fa4527f31959ee3b86f0`. This bound does not assume a gap.

**Result.** At every physical lattice momentum, positive vacuum shell weight for the bounded source is bounded by the corresponding Gibbs commutator in a slightly wider shell, plus a locally measurable state difference on one causal ball and an explicit time-tail error. No full-volume Gibbs-to-vacuum fidelity or partition penalty occurs. This is a conditional transfer estimate: it does not bound the actual required local discrepancy on the physical scaling path, and extending a clipping result to the full unbounded source needs a separate source-weighted debit.

## What must be measured

Work in the kinematic tensor product of compact link Hilbert spaces. Use the actual Wilson dynamics \(H=K-gW\) with onsite electric \(K\), finite-range bounded magnetic interaction \(gW\), and the states \(\rho_B,\rho_0\) on its physical invariant sector. Choose an invariant vacuum state (e.g. the normalized ground-band projection if necessary), extended together with the physical Gibbs density to the kinematic tensor product. Operators and source normalization are unaltered by this representation. A bounded self-adjoint gauge-invariant link stencil \(A\) with radius \(r_0\) and norm \(M\) generates the physical source \(A_k=V^{-1/2}\sum_x e^{-ikx}A_x\). Let
\[
 \epsilon_R=\|\operatorname{Tr}_{B_R^c}(\rho_B-\rho_0)\|_1
\]
be the true local density discrepancy on a ball of radius \(R\) around this stencil; no tensor factorization of the physical Gauss space is assumed. Round to physical link cells. Set \(v>0\) to a locality velocity in sites per Hamiltonian-time unit and take \(R\ge16(1+r_0)\). Balls and distances are on the actual periodic regulator. Boundaries can be avoided by taking \(R\) smaller than a quarter side in an increasing family.

For \(\eta>0\), take one fixed smooth real bump \(0\le f\le1\) supported in \((1/2,4)\), identically one on \([1,2]\). For every fixed \(q>0\) the same bump yields constants \(C_q,c>0\) at this regulator and stencil. The statement for spatial dimension \(d=3\) is
\[
\begin{split}
 \sigma_{0,k}^{A}([\eta,2\eta])
 &\le \mu_{B,k}^{A}([\eta/2,4\eta])+
 C_q M^2\left[
 (1+v/\eta)^3 \epsilon_R
 +(1+R)^3e^{-cR}
 +(1+v/\eta)^3(1+\eta R/v)^{-q}\right].
\end{split}
\]
Here \(\mu\) is the **positive-frequency commutator** spectral measure, not the forward measure, and \(\sigma_0\) is the vacuum forward measure on positive frequencies. The same error bounds the difference of the two measures integrated against \(f(\omega/\eta)\). It is not a direct bound on the difference of sharp-window weights.

## Proof without a volume-sized error

For a stationary state diagonal in the energy basis, \(\operatorname{Tr}\rho[A_k^*,\alpha_t(A_k)]\) has exact coefficients \((p_i-p_j)|(A_k)_{ji}|^2\) at \(\omega=E_j-E_i\). At positive frequency these are nonnegative for Gibbs, with detailed-balance factor \(1-e^{-B\omega}\), and equal the vacuum forward measure for the normalized ground-band state. Degenerate frequencies are absent from the bump, independently of the behavior of the zero-frequency diagonal. Fourier inversion weights the commutator by an integrable time kernel of the form \(\eta\widehat f(\eta t)/(2\pi)\) with consistent inverse sign. Translation invariance converts the normalized momentum commutator to the sum over **relative displacements**
\[
  \sum_x e^{ikx}\operatorname{Tr}\rho[A_x,\alpha_t(A_0)].
\]
This is not the sum of absolute *connected correlations* of two distant observables.

On the kinematic product use the interaction-picture finite-range Lieb–Robinson estimate with onsite electric dynamics left intact ([Nachtergaele–Sims](https://arxiv.org/abs/1410.8174); [Nachtergaele–Sims–Young, Theorem 3.1 and local approximation machinery](https://arxiv.org/pdf/1810.02428#page=20)). Its minimum with \(2M^2\) controls the sum of commutator norms by \(CM^2(1+v|t|)^3\): split at the cone and sum the exponential spatial tail using cubic ball growth.

For \(|t|\le R/(4v)\), omit \(x\) outside radius \(R/2\); their summed commutator norms are at most \(CM^2(1+R)^3e^{-cR}\). Approximate \(\alpha_t(A_0)\) inside \(B_R\) with operator norm error \(CM e^{-cR}\), by the supported dynamics in the truncated ball (finite range and buffer from the cone). For all retained translates, the commutator of that approximant with \(A_x\) is supported in the same ball. The **sum** of their norms is bounded by the sum for the true commutator plus the just-paid approximation error, so the trace-distance term is \(CM^2(1+v|t|)^3\epsilon_R\), not \(CM^2R^3\epsilon_R\). Use trace duality and pay the approximation errors for each of the two states separately. This is also valid when only gauge-invariant measurements are desired: the supported dynamics built from the retained Casimirs and full plaquettes preserves gauge invariance. For longer times use the unrestricted commutator norm sum. Fourier integration and Schwartz decay give the displayed error; for the tail use \(1+(v/\eta)|u|\le (1+v/\eta)(1+|u|)\) with \(u=\eta t\). No guess about Gibbs mixing, source signs, entanglement or physical spectral density is involved.

## Falsification and decision

A tensor product of independent spectator Gibbs factors leaves the reduced discrepancy on the **source sector** and all source commutators unchanged. If choosing the full local trace norm would unnecessarily count such spectators, use the norm restricted to the supported source algebra containing the truncated commutators; trace duality is the only use of the norm. In an interacting Wilson ball one cannot omit coupled neutral variables without proving this algebra reduction. Maxwell or a gapless neutral system can satisfy the same conditional comparison, so it does not imply a gap. Small local discrepancies on physically shrinking windows cannot pay the causal ball required at frequency \(\eta\), and the product \(M^2\epsilon_R\) cannot be replaced by an unweighted error when the source normalization grows. The bound also gives no thermal suppression for genuinely surviving low-energy weight. The decisive next input is actual source-weighted local Gibbs/vacuum closeness or an interacting bound on the wider thermal commutator, with appropriate limits and the original source restored. This is distinct from the [known-gap cooling estimate](2026-12-16-wilson-vacuum-compressed-light-cone.md): it gives a vacuum comparison and requires no cold dressed product vacuum.

[Independent fixture](verify-wilson-local-commutator-comparison-2026-12-16.mjs) compares the signed positive-frequency commutator from explicit finite Fock-space state/transition sums against the independent occupation-difference formula at fixed momenta: 96 exact comparisons, including 12 nonzero transitions and spectator invariance. The fixture verifies spectral orientation and normalization; the analytic locality derivation establishes the estimate. No novelty, continuum, inverse-5/2 or dense gap claim.

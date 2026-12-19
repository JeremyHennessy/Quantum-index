# Original Wilson periods pay the time-centering correction after a spatial-coupling average

December 19, 2026 UTC · Track A C/D1 · actual compact SU(2) Wilson finite-step transfer. This bounds one exact component of the full signed boundary mark in the inverse-fifth dissipative norm, with all common thermal energies, no low band projection on either common energy, and constants independent of volume and time period. The bound is integrated across spatial coupling at fixed temporal coupling and fixed clock; it is not the original full source or a pointwise physical infrared estimate.

## 1. Exact discrete susceptibility with the static block separated

Fix spatial volume V, temporal Wilson coupling \(\beta_t>0\), an integer period \(N\ge4\), and any clock \(h>0\) constant in this comparison. Let k be the variable spatial Wilson coupling, \(T_k=e^{-kW/2}K_{\beta_t}e^{-kW/2}\) on the Gauss space, and \(W\) the spatial plaquette-deficit sum, \(0\le W\le6V\). Write \(U=W/\sqrt V\) and
\[
 p(k)=(NV)^{-1}\log {\rm Tr}_{G} T_k^N,\qquad
 p'=-\langle W\rangle/V .
\]
The normalizer of \(K_{\beta_t}\) is fixed during this derivative. The derivative of the *original* Wilson product measure with total action term \(k\sum_tW_t\), followed by cyclic invariance, gives exactly
\[
 p''=\sum_{j=0}^{N-1} \operatorname{Cov}(U_0,U_j).
\]
This is the standard time-slice transfer representation (see [Lüscher, Les Houches transfer-matrix lecture](https://luscher.web.cern.ch/luscher/lectures/LesHouches88.pdf#page=8)); the \(j=0\) term is included and there is no rescaling of N or h. Equivalently multiply the original temporal kernels and bounded spatial weights; all derivatives are dominated on compact k intervals at fixed finite lattice. In the exact positive transfer eigenbasis let \(\lambda_i=e^{-hE_i}\), \(w_i=\lambda_i^N/\sum_b\lambda_b^N\). True unequal-energy pairs with \(\omega=E_b-E_a>0\) have dissipative weight \((w_a-w_b)|U_{ab}|^2\). Put these in the positive measure \(\nu_k\), and let \(z_k\ge0\) be the variance of the block-diagonal part of U, retaining *every* equal-energy block and subtracting the squared Gibbs mean. For \(x=h\omega\), the pair's bare geometric sum is
\[
 \sum_{j=0}^{N-1}(w_a e^{-jx}+w_b e^{jx})
  =(w_a-w_b)\frac{1+e^{-x}}{1-e^{-x}} .
\]
Absolute convergence may be checked before summing finite j: trace Hölder gives \({\rm Tr}(T_k^{N-j}U T_k^j U)\le\|U\|^2{\rm Tr}T_k^N\), and all uncentered terms in this spectral expansion are nonnegative. Thus the classically integrated covariance, with its correct discrete endpoint convention, gives
\[
  p''(k)=N z_k+\int_{(0,\infty)}\coth(h\omega/2)\,\nu_k(d\omega),
  \qquad q_k:=\int\omega^{-1}\nu_k(d\omega)\le (h/2)p''(k).
\]
No finite-dimensional thermal approximation, small total excited heat, or identification with update-generator energies is needed. In particular for \(0<k_-<k_+\),
\[
 \int_{k_-}^{k_+}q_k\,dk
 \le \frac h2\,\frac{\langle W\rangle_{k_-}-\langle W\rangle_{k_+}}V
 \le 3h .
\]
This is distinct from the earlier [continuous-time signed coupling susceptibility](2026-12-17-wilson-fixed-period-coupling-susceptibility.md): the present susceptibility is spatial only, at the original integer thermal period, and pays a known component of the native anisotropy mark.

## 2. A quantitative upper bound for the exact correction, not for the other derivative

The [exact Wilson double commutator](2026-12-19-wilson-boundary-clock-subtraction.md) puts the site mark at its true time. Normalized by the original pair of step weights, its actual off-diagonal coefficient is
\[
  B_{ab}=-(k/2)\big(\cosh(h\omega)-1\big)U_{ab}.
\]
The division is just the source normalization paired with the original complementary transfer; the Gibbs weights are the original \(w_a,w_b\). For \(0<h\omega\le1\) the factor has absolute value at most \(k h^2 \omega^2/2\). In particular the true dissipative inverse fifth of **this correction** on that band, \(J(k)\), is \(\le k^2 h^4 q_k/4\). Consequently
\[
 \boxed{\int_{k_-}^{k_+} J(k)\,\frac{dk}{k}
 \le \frac{k_+ h^5}{8}\frac{\langle W\rangle_{k_-}-\langle W\rangle_{k_+}}{V}
 \le \tfrac34 k_+ h^5.}
\]
All constants are independent of \(N,V\) and of the fixed temporal coupling. A vacuum version follows by keeping each finite-volume pair with the ground state as \(N\to\infty\) and using positivity and Fatou (the strictly positive compact kernel and Gauss-invariant vacuum give a unique top eigenfunction, with no uniform volume gap assumed). The same bound does not hold for the unweighted forward readout just by substituting \(w_a\) for \(w_a-w_b\). On an arbitrary h-dependent trajectory the inequality still requires whatever source normalization and clock are appropriate: replacing U by ZU multiplies the bound by \(|Z|^2\) at fixed normalization across the k interval. It does not identify the continuum stress operator, or bound its complete positive-frequency mass.

## 3. Why this does not settle the requested physical point or the entire source

A volume-uniform integrated bound cannot determine the value on a prescribed spatial coupling. Here is a test of that limitation **within the same linear-in-k transfer pencil algebra**, not a violation for Wilson. On one two-level cell take positive \(W=I+\sigma_z\), an interior \(k_0\), and choose \(K=c\,e^{k_0W/2}e^{-h(2I+\epsilon\sigma_x)}e^{k_0W/2}\), with \(c>0\) small enough to be a contraction (even uniformly for \(0<\epsilon\le1\)). At \(k_0\) the eigenbasis is the \(\sigma_x\) basis, \(U\) has off-diagonal modulus one, and the positive frequency is \(2\epsilon\); the scalar c cancels from all Gibbs probabilities. Then \(q_{k_0}=\tanh(Nh\epsilon)/(2\epsilon)\). In the cold order \(Nh\epsilon\ge1\), even the centering correction's inverse-fifth weight grows as a positive constant times \(k_0^2h^4/\epsilon\) for fixed h and diminishing \(\epsilon\), while the averaged bound still holds. Tensoring independent cells explains why a mere volume-independent heat trace assumption cannot repair the inference. The exact same averaging proof would also apply to bounded multipliers for ungapped positive transfer models: by construction this pays no Maxwell-specific suppression or hidden spectral tail. No conditioning assumptions, relative small Wilson loops, or exceptional-field exclusions were used.

Next objective remains a quantitative **interacting** bound on the retained signed derivative under the actual physical isotropic path, not another susceptibility normalization or extrapolation from this averaged centering debit. Keep the correlated exterior powers, source calibration, common thermal energies and exact degeneracies in that comparison.

[Reproducible fixture](verify-wilson-native-placement-susceptibility-2026-12-19.mjs): 13,755 exact integer assertions for the complete cyclic forward/backward sum and the finite-state pressure double derivative, including the equal-time and normalization terms. Analytical argument above supplies the actual compact transfer comparison.

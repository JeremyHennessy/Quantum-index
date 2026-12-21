# Positive two-leg fixed-block estimate for the original signed Wilson stress

December 21 UTC · Track A C/D1 · actual compact continuous-time Wilson Hamiltonian. The cut simulation no longer needs a potentially negative single-leg readout. Filtering both legs gives a positive certificate with half the previous local evolution time, a squared boundary debit at a quiet block signal, and exact rejection of cut-stationary components even when the *original* reduced state is not stationary under the cut dynamics. This is a stronger control of the localization error, not an interacting bound on the remaining interior.

## Square the filter before cutting the dynamics

Use the full signed local \(J_0\), the original Gauss Gibbs \(\rho_B\) and the cut \(H_R\) from the [fixed-block derivation](2026-12-21-wilson-full-stress-fixed-block-purified-readout.md). Keep the same odd commutator response test \(h_\eta(\omega)=(\omega/\eta)\operatorname{sinc}(\omega/(4m\eta))^{2m}\), \(m\ge5\). Its previous even midpoint companion has the exact factorization
\[
 f_\eta(\omega)=(\omega/\eta)h_\eta(\omega)=g_\eta(\omega)^2,\qquad
 g_\eta(\omega)=(\omega/\eta)\operatorname{sinc}(\omega/(4m\eta))^m.
\]
The time kernel for \(g_\eta\) is, up to Fourier convention and a phase, \(1/\eta\) times the derivative of an \(m\)-fold convolution of uniform probability densities on \([-1/(4m\eta),1/(4m\eta)]\). It has support \(|t|\le1/(4\eta)\), integral zero and \(L^1\)-norm at most \(4m\): differentiate just one factor as a signed measure and convolve with the remaining probability densities. The previous one-leg \(f_\eta\) kernel required \(|t|\le1/(2\eta)\). This uses ordinary Fourier-localization methods, not a new general functional calculus (compare [Nachtergaele–Sims–Young, §5](https://arxiv.org/abs/1810.02428)).

Write \(G_H(J_0)\) and \(G_R(J_0)\) for application of this time filter to the original and cut Heisenberg dynamics, respectively. Use the midpoint norm \(\|A\|_{B,2}=\|\rho_B^{1/4}A\rho_B^{1/4}\|_{\mathrm{HS}}\). Both integrals exist in this norm by the original Gibbs moment and the finite-time cut error in the prior report; with the time-dependent unbounded electric squares one can first test on their common smooth core, and the integrated sandwiched difference extends in Hilbert–Schmidt norm. The exact spectral theorem in the *uncut* original thermal state gives
\[
 M_\eta=\|G_H(J_0)\|_{B,2}^2
 =\sum_{i,j}\sqrt{p_i p_j}\,f_\eta(E_i-E_j)| (J_0)_{ij}|^2 .
\]
No analogue of this equality is assumed for the cut as a sum with diagonal Gibbs weights. Set \(P_{\eta,R}=\|G_R(J_0)\|_{B,2}^2\), which is nonnegative **because both filtered legs are tested in the original state**. It is computed from the canonical two-copy reduction on the same block, by inserting \(G_R(J_0)\) and its conjugate in the copied link basis. All physical weights and both exterior halves are retained.

## Two-sided error in amplitude, then exact block-stationary subtraction

Let \(D_R(T)\) be the previous same-state midpoint norm bound on \(\tau_t J_0-\tau^R_tJ_0\) for \(|t|\le T\), including the unbounded electric-square debit. Integrate it against the \(g_\eta\) kernel and use the reverse triangle inequality:
\[
 \big|\sqrt{M_\eta}-\sqrt{P_{\eta,R}}\big|
 \le 4mD_R(1/(4\eta))=:e_{\eta,R}.
\]
This gives upper *and lower* enclosures on the exact uncut even shell. By the same exact low-difference KMS and high-difference tail split (\(B\eta\le1\)), the original positive local odd commutator shell obeys
\[
 d_\eta\le C B\eta\,(\sqrt{P_{\eta,R}}+e_{\eta,R})^2+
 C_m(1+\kappa)^2(B\eta)^{2m-1}.
\]
Combining this with the already-paid summed spatial exterior still gives the same volume-independent positive rest-shell bound with the causal ball factor \((1+L)^3\); \(R\) and \(L\) remain distinct. If the cut diagnostic is zero, the local localization debit now scales as \(B\eta e_{\eta,R}^2\), not \(B\eta(1+\kappa)D_R\). At a nonzero signal keep the exact \(2e_{\eta,R}\sqrt{P_{\eta,R}}\) cross term, not a claim of unconditional quadratic improvement. At fixed physical \(\eta=\ell\epsilon\), the minimum sufficient radius for this *local dynamics* error drops from \(v/(2\mu\epsilon)\) to \(v/(4\mu\epsilon)\) plus any fixed margin. There is no change to the spatial correlation radius or the original thermal period.

For any block operator \(C\) invariant under the cut dynamics and in the midpoint form domain, \(G_R(J_0+C)=G_R(J_0)\) exactly. One may in particular subtract a scalar, bounded spectral functions of the exact isolated block Hamiltonian, or the block Hamiltonian itself when its sandwiched form is finite (finite-regulator Gibbs fourth moments and the finite block suffice for the latter). This cancels them identically on **both** filtered legs, even in the original nonstationary block reduction. It does not assert that the actual \(J_0\) is approximated by a conserved operator, that its subtracted remainder is small, or that off-diagonal neutral transitions vanish. In particular it does not contradict the [original affine-energy obstruction](2026-12-21-wilson-affine-energy-commutator-debit.md); that obstruction concerned a global approximation of the actual source, not removal of constants under the cut filter.

## Falsification and admissible use

For a two-state block take the cut Hamiltonian diagonal with a nonzero energy difference \(\Delta\) such that \(g_\eta(\Delta)\ne0\), \(A=\sqrt{\rho_B}=\frac1{\sqrt7}\left(\begin{smallmatrix}2&1\\1&1\end{smallmatrix}\right)\), and \(J=\left(\begin{smallmatrix}-2&1\\1&0\end{smallmatrix}\right)\). The single-leg even readout is \(-2 f_\eta(\Delta)/7\); its positive part falsely reports zero if used without the independent localization error. The two-leg readout is \(+2 f_\eta(\Delta)/7\) and is unchanged by deleting the diagonal component. These are exact finite-matrix values, not a Wilson or massless model. Conversely, in a stationary gapless comparator the estimate with the whole system as the block is the exact uncut spectral filter: cutting the stationary sector cannot suppress arbitrarily soft nonzero transitions merely through this factorization. The method is compatible with Maxwell and logarithmically soft spectra and cannot itself provide the needed interacting improvement.

[Replay](verify-wilson-positive-two-leg-block-stress-2026-12-21.mjs): 5,081 exact matrix and explicitly labeled scalar smoke checks. The next decisive estimate is an interacting bound on the actual cut **nonstationary remainder** under the original two-copy Gibbs reduction, or a direct inside-cone cancellation. Neither the inverse-\(5/2\) moment nor any positive physical threshold follows here.

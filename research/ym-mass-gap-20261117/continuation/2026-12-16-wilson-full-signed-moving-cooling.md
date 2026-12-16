# The full moving signed Wilson source has a cooled momentum-average bound

December 16 UTC · Track A C/D1 · reviewed base f6d0dbdfbcaa65fd8d8dada3a28c26bc49e5bd73. Actual ordered-time compact SU(2) Wilson Hamiltonian at fixed spatial mesh in the already established strong-electric gapped phase. This extends the moving **magnetic component** estimate to the true signed electric-plus-magnetic source in the specified average, not to weak physical coupling.

**Result.** Let \(S_x\) be the complete real local signed cell of the original Wilson Hamiltonian: its kinetic coefficients have finite support and bounded absolute values in electric units, and its signed magnetic terms are those of the prescribed cell. Use \(S(k)=V^{-1/2}\sum_x e^{ikx}S_x\), the true Gibbs law at period \(B\), \(d_g=6(1-C_0g)>0\) from the existing exact dressing, and a fixed compact-frequency plateau inside the known lattice gap. For any shell \(I=[\eta,2\eta]\) inside this plateau and \(B\ge B_*\),
\[
 V^{-1}\sum_k\nu_{S,B,k}(I)\le C(1+B)^4e^{-d_gB},
\qquad
 V^{-1}\sum_k\mu_{S,B,k}(I)
 \le C(1+B)^4e^{-d_gB}\min(1,2B\eta).
\]
Here \(\nu\) is forward and \(\mu\) the positive commutator measure. The same forward estimate applies to every local spatial packet \(\sum_x f_x S_x\), with factor \((\sum_x|f_x|)^2\). The constants are uniform in spatial volume, \(B\), \(\eta\) and admitted \(g\le g_*\), in the existing fixed-spatial-regulator normalization. A term proportional to \(B^4\) is allowed in this result; no tighter cooling prefactor or genuine physical-scale estimate is implied.

## 1. Remove the high kinetic *mark* with an original-law probability bound

Start from the singly marked version of the [positive Wilson arc bound](2026-12-16-wilson-joint-positive-arc-tail.md) for the unmodified physical Gibbs trace. Write \(\ell\) for a link, \(j\) for its highest weight, and \(K_\ell(j)=j(j+2)/2\). For a threshold \(n\ge32(1+B)\), use \(m=\lfloor n/2\rfloor\), \(R=2(n-m+1)\ge n\), \(x_\ell\le4Bg\le n/8\) for \(g\le 1\). The bound in that note gives
\[
 \Pr_B(j\ge n)\le e^{x_\ell}\left[C e^{-Bn^2/40}+x_\ell^R/R!\right]\le C e^{-n/2}.
\]
Indeed \(m\ge n/3\), and, after inserting a spare Gaussian factor for the polynomial dimension, the series \(\sum_{j\ge m}(j+1)^2 e^{-Bj(j+2)/2}\) is at most \(C e^{-Bm^2/4}\) at \(B\ge1\). Also \(e^{x_\ell} x_\ell^R/R!\le \exp[n/8+R\log(e/8)]\), less than \(e^{-n/2}\). This is a one-link bound on the unchanged state and permits high electric labels in the rest of the system. It is not a comparison of electric labels with physical energies.

Truncate each \(K_\ell\) only in the **mark**, at \(N=\lceil64(1+B)\rceil\), by multiplying it by the spectral indicator \(j<N\). Call the resulting full signed local mark \(S_x^{<N}\), leaving its magnetic part intact. Summation of \(C(n+1)^4 e^{-n/2}\) over \(n\ge N\) gives
\[
 \|(S_x-S_x^{<N})\rho_B^{1/2}\|_2^2\le C e^{-N/4}\le C e^{-16B}.
\]
This follows termwise for each local kinetic tail and by a fixed stencil triangle inequality; it uses no commutation of \(\rho_B\) with \(K_\ell\), just the defining thermal expectation of the positive spectral square. All relevant unbounded local second moments are therefore finite. The physical Hamiltonian, Gibbs distribution, and later transition projections are not truncated.

## 2. Pay the bounded complete mark without an assumed finite-temperature vacuum fraction

For the bounded \(S_x^{<N}\), use the exact smooth even Bohr filter from the [endpoint cooling theorem](2026-12-16-wilson-endpoint-cooling-momentum-budget.md), equal to one on \(I\cup(-I)\) and supported below the already known ground gap, then subtract its vacuum scalar. The \(O(1+N^2)\) norm of the input is the only new scale. Original-frame locality bounds for bounded probes and the [quasi-local spectral flow](https://arxiv.org/abs/1102.0842) are linear in the input norm with fixed support. Thus, in the dressed frame, the exact filtered and centered operator \(F_x^{<N}\) kills the tensor vacuum and is a sum of radius-\(r\) terms bounded by \(C_j(1+N^2)(1+r)^{-j}\) for each fixed \(j\), each term locally double-compressed away from the product vacuum. This is the same vacuum partial compression as [exact dressing](2026-12-15-wilson-dressed-vacuum-cooling.md); it is not a thermal conditional expectation. The endpoint density estimate bounds the probability of a dressed local excitation by \(C(1+r)^3 e^{-d_gB}\). Minkowski in the dressed Gibbs Hilbert–Schmidt norm gives
\[
 \|F_x^{<N}\rho_{G,B}^{1/2}\|_2
 \le C(1+N^2)e^{-d_gB/2}.
\]
No global vacuum-dominance estimate or scaling-volume restriction is imposed. The filter preserves every positive pair entry of \(S_x^{<N}\) on \(I\), including high common thermal energies; centering changes only the zero-frequency entries. This particular argument cannot drop the known strong-electric gap hypothesis.

On \(I\) project the true transition matrix entries and use triangle inequality with the exact kinetic-tail bound. This gives \(\|\mathbf1_I S_x\|_{\nu,B}\le C(1+B)^2e^{-d_gB/2}\). Every true matrix element is included in this bound; no magnetic-only identification at \(k\ne0\) and no difference-frequency cutoff on the ambient heat trace were used.

## 3. Fourier normalization, limits and decisive remaining test

The spatial Fourier transform commutes with the linear projection onto the positive true pair weights. Apply Parseval to the Hilbert space of entries weighted by the original Gibbs \(p_i\):
\[
 \frac1V\sum_k \nu_{S,B,k}(I)=\frac1V\sum_x\|\mathbf1_I S_x\|_{\nu,B}^2 .
\]
Inversion or use of conjugate pairs gives the stated real-packet interpretation at complex momenta; the bound on each commutator summand uses \(p_i-p_j=p_i(1-e^{-B\omega})\). This is the full moving signed source **in the momentum average**, not an upper bound at each chosen \(k\); the old magnetic fixed-\(k\) and complete rest estimates stay distinct. Triangle inequality gives the announced \(\ell^1\) packet version, which costs volume on an individual normalized plane wave. At fixed \(B\), detailed balance is at best linear in \(\eta\) here, consistent with genuine low-energy thermal lines and gapless logarithmic multipliers where the separate gapped product-phase hypothesis is absent. This result does not exclude hidden states, establish a weak physical coupling gap, or address physical source renormalization, perimeter/rare amplification, fixed-period inverse-\(5/2\) summability, or the dense physical family.

The remaining concrete test is control of the complete moving kinetic response at **individual** momentum without introducing spatial volume or a cutoff-dependent gap, then a bridge outside the established strong-electric gapped regime. Do not trade the momentum-average result for pointwise control.

[Fixture](verify-wilson-full-signed-moving-cooling-2026-12-16.mjs): 233,939 independently assembled arithmetic checks of cutoff and exponent margins, Fourier normalization and detailed balance. Finite Fourier checks use floating-point tolerance; the proof uses exact Parseval. The actual interacting inputs are the original-law tail and known strong-electric quasi-local dressing; this is not external review.

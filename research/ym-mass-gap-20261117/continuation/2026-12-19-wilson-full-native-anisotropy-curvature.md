# A pointwise pressure-curvature bound for the complete native signed Wilson source
December 19 UTC · Track A C/D1 · actual compact isotropic or anisotropic finite-step transfer, a single unchanged period

This gives a pointwise upper bound on the genuine dissipative **inverse first** of the *complete* signed two-step mark in \(0<h\omega\le1\). The key is that coincident-step curvature cannot cancel the needed positive distinct-step response. The constants are uniform in volume and period; no claim is made that the pressure curvatures on the right are bounded at the physical scaling, or that this pays inverse fifth.

## 1. Curvature of an unchanged Wilson state

Fix the original spatial coupling \(k>0\), temporal coupling \(z>0\), period \(N\ge4\), volume \(V\) and clock \(h\). Let \(W\) be the spatial plaquette deficit sum. At the comparison point \(x=0\) use the same Gauss-space transfer as in the [exact boundary identity](2026-12-19-wilson-boundary-clock-subtraction.md), but choose the temporal convolution \(K(z)\) **without** its scalar probability normalizer. This scalar leaves all normalized weights and transition frequencies unchanged; its derivative changes only the stationary part of the mark. Use the path
\[
 T(x)=M(x)K(ze^x)M(x),\quad M(x)=e^{-k(1-x)W/2},\qquad
 p_{\rm an}(x)=\frac{\log\operatorname{Tr}T(x)^N}{NV}.
\]
The pressure convention is fixed: individual link kernels are \(e^{ze^x\cos\theta}\) with the normalized Haar measure but **not** divided by their integrals. Replacing \(p_{\rm an}\) by a pressure with an \(x\)-dependent normalization would incorrectly drop a known scalar curvature. Differentiation at zero is the original signed anisotropy derivative \(D=z\partial_z-k\partial_k\); no trajectory or period change is used to evaluate the source. Only the second derivative is taken along the indicated affine-spatial/log-temporal path.

On a single SU(2) link the unnormalized central coefficient on label \(m=1,2,\ldots\) is \(2I_m(ze^x)/(ze^x)\), from the Haar character recurrence. The [standard positive power series for \(I_m\)](https://dlmf.nist.gov/10.25.E2) makes the second derivative of its logarithm in \(x\) the variance of the index exponent under positive weights. The linear term \(-\log(ze^x)\) contributes no curvature. Products over links keep this log convexity, and restriction to Gauss invariants commutes with all kinetic derivatives. Thus \(K''\ge K'K^{-1}K'\) as a quadratic form, an actual Wilson-specific inequality, not an assumption about positive off-diagonal entries of source insertions.

Put \(A=kW/2\), \(R=MK'M\), \(S=MK''M\); primes mean \(x\) derivatives. On the original finite regulator the derivatives are smoothing and trace operations converge; \(K'^2/K\le K''\) bounds the possibly unbounded inverse form by the trace-class derivative \(K''\). Since \(M\) is bounded and invertible at the finite regulator, \(S\ge RT^{-1}R\) in the same form sense. Then \(T'=AT+TA+R\) and the true coincident-step curvature satisfies, in a \(T\) eigenbasis,
\[
 (T'')_{aa}
 \ge \sum_b\frac{|R_{ab}+2\lambda_b A_{ab}|^2}{\lambda_b}
     +2\sum_b(\lambda_a-\lambda_b)|A_{ab}|^2.
\]
Indeed the exact other terms are \(A^2T+2ATA+TA^2+2(AR+RA)\). The second sum is nonnegative **after** weighting with \(\lambda_a^{N-1}\) and summing over both orientations, because the pair coefficient is \((\lambda_a^{N-1}-\lambda_b^{N-1})(\lambda_a-\lambda_b)\ge0\). No sign is assumed for either orientation separately. The \(b=a\) square supplies \(|T'_{aa}|^2/\lambda_a\). Diagonalize \(T'\) within exact degeneracy blocks if needed. This pays the diagonal subtraction from the log-trace: the remaining diagonal terms are exactly bounded below by \(N\) times the variance of \(T'_{aa}/\lambda_a\), divided by \(V\).

## 2. Keep the original physical spectrum and the signed placement

Write \(\lambda_a=e^{-hE_a}\), \(w_a=\lambda_a^N/\operatorname{Tr}T^N\). The exact contribution to \(p_{\rm an}''\) from *two distinct* steps of a pair \(E_b>E_a\) is
\[
 \frac{2}{V\,\operatorname{Tr}T^N}
 \frac{\lambda_a^{N-1}-\lambda_b^{N-1}}{\lambda_a-\lambda_b}|T'_{ab}|^2 .
\]
This follows by summing the \(N-1\) original placements, no subdivision or period averaging. All terms are finite at fixed regulator and nonnegative. Define \(M_{ab}=(\lambda_a+\lambda_b)T'_{ab}/(2\sqrt V\,\lambda_a\lambda_b)\) and \(r=\lambda_b/\lambda_a=e^{-h\omega}\). The term above is \(2(w_a-w_b)|M_{ab}|^2 g_N(r)\), where
\[
 g_N(r)=\frac{4r^2}{(1+r)^2(1-r)}\frac{1-r^{N-1}}{1-r^N}
       \ \ge\ \frac{e^{-2}}{2h\omega}\qquad(0<h\omega\le1).
\]
For the last inequality use the geometric-sum ratio \(\ge(N-1)/N\), \(1-r\le h\omega\), and \(r^2\ge e^{-2}\). Hence \(q_M\le e^2 h p_{\rm an}''(0)\), with \(q_F=\sum_{0<h\omega\le1}(w_a-w_b)|F_{ab}|^2/\omega\).

The complete native normalized coefficient \(J_{ab}\), not the midpoint approximation, is \(M_{ab}-(k/2)(\cosh(h\omega)-1)U_{ab}\) with \(U=W/\sqrt{V}\). The [pointwise spatial susceptibility](2026-12-19-wilson-native-placement-susceptibility.md) gives \(q_U\le (h/2)\partial_k^2 p\) at the same fixed \(z,N,V\); the temporal scalar convention has no effect on that spatial derivative. On this band \(|\cosh(h\omega)-1|\le1\). Applying the triangle inequality to the **whole spectral vector** retains the two signed components and their possible cross term:
\[
 \boxed{\sqrt{q_J}\ \le\ e\sqrt{h\,p_{\rm an}''(0)}
                       +\frac{k}{2}\sqrt{\frac h2\,\partial_k^2p}.}
\]
A uniform upper bound on these curvatures at the physical source normalization is not supplied. The result does include arbitrarily small positive frequency differences, all common thermal energies and the exact equal-energy treatment, at the original integer period. It gives at most \(O(\eta)\) absolute weight on \((0,\eta]\) when the right side is paid, far short of a summable inverse-fifth shell. Maxwell, logarithmically soft spectra, coherent ordinary/exterior transport and hidden states remain live controls. The next step is to add a genuinely interacting small-frequency gain rather than more identities for the same inverse-first estimate. [Exact fixture](verify-wilson-full-native-anisotropy-curvature-2026-12-19.mjs) checks the ordered contact completion, static cancellation and distinct-slot kernel over rational inputs.

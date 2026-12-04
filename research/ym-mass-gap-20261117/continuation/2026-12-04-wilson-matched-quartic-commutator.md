# Exact matched two-step decomposition of the actual Wilson quartic source

December 4, 2026 UTC · Track A / C–D1 · reviewed base `15c3d15e0930dd11da4eb28c609825b7ff7c1ba1`.

Combining the spatial and temporal insertions *before* estimating either isolates an exact second time difference. Its selected squared physical spectral weight has four additional powers of physical frequency. This concerns one term of the actual interacting finite-page quartic packet, not the complete physically normalized native source.

## Setup and exact identity

On a finite spatial torus in the gauge-invariant SU(2) slice Hilbert space use the actual isotropic Wilson transfer up to its scalar temporal normalization,
$$
T=MKM,quad M=\exp(\beta S_{\rm all}/2),quad A=T/\Lambda,quad \Lambda=\|T\|.
$$
Here (S_{\rm all}) is the sum of spatial plaquette fundamental traces (x=\operatorname{Re}U), with the trace normalized to (x(1)=1). (K) is the product of the normalized one-link temporal convolutions. Let (f(x)=(1-x^2)^2); take real deterministic spatial plaquette coefficients (v_p) and temporal coefficients (w_e) (the same coefficients on both adjacent time intervals). Write (S_v=\sum_p v_px_p), (F_v=\sum_p v_pf(x_p)), and let (D_w) be the one-step temporal quartic insertion. The symmetric two-step packet is (P=4TF_vT+2\{D_w,T\}). The uniform all-one coefficients give [the original spatially summed symmetric quartic packet](2026-12-04-native-quartic-isotropic-vacuum-noncontact.md); weighted marks need not be the actual native scalar source.

Differentiate the Wilson transfer with each spatial coupling moved by (\epsilon v_p) and each normalized temporal coupling by (\epsilon w_e), at (\epsilon=0). Set (B=\dot T/\Lambda), (q_0=\mathbb E_{\beta}f(x)), (\gamma=\operatorname{Cov}_{\beta}(f,x)/\operatorname{Var}_{\beta}(x)) using the aligned one-edge kernel. On each temporal edge the exact quartic regression is the scalar, normalized coupling derivative, and residual from [the relative bound](2026-12-04-wilson-temporal-quartic-rank-free-thermal-bound.md). Thus
$$
D_w/\Lambda=q_0\Big(\sum_e w_e\Big)A+
\gamma\Big(B-\tfrac12\{S_v,A\}\Big)+E_w.
$$
This differentiates the finite-regulator Wilson coupling, not the physical clock or the continuum scaling. The cut algebra (\{\{S_v,A\},A\}=4AS_vA+[A,[A,S_v]]) gives
$$
 P/\Lambda^2=4A(F_v-\gamma S_v)A+2\gamma\{B,A\}
 -\gamma[A,[A,S_v]]+4q_0\Big(\sum_e w_e\Big)A^2+2\{E_w,A\}.
$$
Do not omit (B), equate it with a multiple of (A), or treat the remaining spatial predictor as a contact term. Normalizing the *differentiated* operator by its own top eigenvalue changes (B) only by a scalar multiple of (A), irrelevant in strictly positive Bohr windows. The explicit scalar term also drops there. For the uniform profile (B=\partial_\beta T/\Lambda).

## Physical frequency gain with the original period

Take an even period (N\ge4), with original partition (Z_N=\operatorname{Tr}A^N), physical spacing (a>0) and period (L=Na). Let (\lambda_i>0) denote the normalized transfer eigenvalues and (\omega=|a^{-1}\log(\lambda_i/\lambda_j)|). The correction (C=-\gamma[A,[A,S_v]]) has exact coefficient
$$
 C_{ij}=-4\gamma\lambda_i\lambda_j\sinh^2(a\omega/2)(S_v)_{ij}.
$$
An identity is invisible to this commutator, so center (S_v) in the original thermal law. The balanced gaps between two length-two packets are (N/2-2). For (0<\omega\le r), the selected squared spectral mass is at most
$$
16\gamma^2\sinh^4(ar/2)\,Z_N^{-1}\sum_{ij}
(\lambda_i\lambda_j)^{N/2}|(S_v-\langle S_v\rangle)_{ij}|^2
\le16\gamma^2\sinh^4(ar/2)\,\operatorname{Var}_{\beta,N}(S_v).
$$
The last inequality is AM–GM on the two endpoint heat weights, using self-adjointness, with the variance exactly the original one-slice thermal variance. No comparison to a truncated or independent-link probability law. The original marked action moment (\|1-x_p\|_2\le C/\beta) and triangle inequality give (\operatorname{Var}(S_v)\le C\beta^{-2}(\sum_p|v_p|)^2), without claiming spatial cancellation for an extensive sum. Together with (\gamma=O(\beta^{-1})) this bounds the mass by (C\beta^{-4}(ar)^4(\sum_p|v_p|)^2) for (ar\le1).

For the same compatible original-period lower-endpoint clock as the temporal estimate, the unbalanced-to-balanced weight ratio is (\exp[(N/2-2)a\omega]\le e^{c/2}) on (\omega\le c/L); equal positive blank pads only decrease the exponent. The nonnegative four-frequency kernel is bounded by (C L^7) on this shell under its stated coefficient envelope. Thus the **isolated double commutator** costs at most
$$
 C_c\,a^4 L^3 \beta^{-4}\Big(\sum_p|v_p|\Big)^2
$$
on that resolved soft shell, a factor ((a/L)^4) better than the rank-free temporal residual's corresponding absolute bound when the coefficient masses agree. Equivalently, at fixed (L) and bounded coefficient mass, a physical prefactor of order (a^{-2}) is paid for this term alone when (\beta\to\infty); this does not identify the actual native prefactor or its support growth.

## Falsification and decision

The four powers come entirely from a second time difference and therefore also occur in massless transfer models. They cannot be assigned to the derivative or to the mixed spatial term by adding their amplitudes or dropping their interference. The [aligned Maxwell mismatch](2026-12-04-maxwell-spatial-temporal-quartic-regression-mismatch.md) explicitly retains a common low-frequency quadratic contribution after separate regressions. The [actual finite-page isotropic noncontact test](2026-12-04-native-quartic-isotropic-vacuum-noncontact.md) also precludes declaring the whole packet a contact term. No new interacting bound on the complete retained neutral predictor, near-degenerate derivative, or weighted D1 sum is claimed. The next decisive step is to estimate those two terms *jointly* on the original period; an estimate of either alone does not show cancellation or control the actual normalized sum.

[Exact fixture](verify-wilson-matched-quartic-commutator.mjs) passed 7,200 BigInt assertions covering noncommuting block algebra, the spectral multiplier, balanced two-step exponents and heat-weight inequality. Separate internal mathematical review confirmed the normalized temporal derivative, factor of four, cutoff, original-period comparison and limitations. This is not external peer review.

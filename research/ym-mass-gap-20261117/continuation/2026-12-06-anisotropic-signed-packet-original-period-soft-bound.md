# Signed temporal Wilson packets: original-period soft bounds in the admitted anisotropic regime

December 6, 2026 UTC · Track A D1 · original-period all-common-energy control in the restricted anisotropic Wilson model. This extends the earlier spectral statement beyond slice multipliers, but not to the native isotropic four-dimensional limit.

## Hypotheses and exact signed trace

Keep all hypotheses and the actual periodic bridge law in the [December 4 anisotropic estimate](2026-12-04-wilson-periodic-bridge-holonomy-bohr.md): \(m=\lceil D(1+\beta_t)\rceil\), \(m\beta_s\le1/4096\), \(N=mL\) with L even at least four, actual retained closing holonomies and original physical transfer. The per-variable influence row bound is less than 1/2. The same temporal block index is assigned to a seed and its left endpoint; closure holonomies keep their actual local dependencies. The comparison input is the finite-scope bound from [Rebeschini–van Handel, §2.3](https://arxiv.org/abs/1308.4117). No decay is assumed for a doubled absolute-difference clock.

Take a real gauge-invariant path packet \(O=\sum_\alpha c_\alpha F_\alpha\) of exact \(h\) time steps with \(h<N/2\), whose **whole** insertion is symmetric under time reflection with the transfer half-weights. Terms need not individually be symmetric or positive. The list may include genuine temporal plaquettes and products, provided every dependency of its gauge-fixed mark is included in the counted blocked endpoints, seeds, and site holonomies if present. Marked supports must fit in the stated slab. The closure can be chosen in a blank block when the geometry admits this; if it is used its variables are included, not set to identity. The first and antipodal packets have identical operators by translation invariance of the actual periodic gauge-invariant law.

Let K be the inserted \(h\)-step operator on the physical space and \(A=T/\|T\|\), with \(Z_N={\rm Tr}\,A^N\). Scalar powers in the kernel are normalized with the same transfer. Center by the **actual** original-period mean to set \(K_C=K-\langle O\rangle_N A^h\). At antipodal starts, \(b=N/2-h\) steps separate each end from the next start. Time reflection gives \(K_C=K_C^\ast\), hence the antipodal covariance, with the sum taken after the signed insertion is formed, is
\[
{\cal C}_N=\frac{{\rm Tr}(A^b K_C A^b K_C)}{Z_N}
=\frac1{Z_N}\sum_{i,j}(\lambda_i\lambda_j)^b |(K_C)_{ij}|^2\ge0 .
\]
Connected centering is exact: \({\rm Tr}(A^{N-h}K)=Z_N\langle O\rangle_N\). For each pair oriented once with \(E_i<E_j\) and \(\omega=E_j-E_i\), the original lower-energy endpoint convention has mass \(w_{ij}=\lambda_i^{N-2h}|(K_C)_{ij}|^2/Z_N\). Its ratio to the balanced term is \((\lambda_i/\lambda_j)^b=e^{ab\omega}\). Thus the entire original soft mass on \(0<\omega\le\delta_0\), including arbitrary common endpoint energies, is at most \(e^{ab\delta_0}{\cal C}_N\). The diagonal is not needed in the soft mass, but it is not deleted from the nonnegative covariance upper bound.

## Source and moving cutoff are explicitly paid

For each term let \(s_\alpha\) count variables in its actual dependency set in the blocked model, let \(B_\alpha=\operatorname{osc}F_\alpha\), and let \(d_{\alpha\gamma}\) be the circular block distance between that set and the antipodal translate of term γ. Dobrushin comparison gives
\[
{\cal C}_N\le 2 \sum_{\alpha,\gamma}|c_\alpha c_\gamma|\,B_\alpha B_\gamma\,s_\alpha 2^{-d_{\alpha\gamma}} .
\]
This absolute estimate on the final covariance does not replace the whole signed source by a different mark or sum individual spectral densities. The influence proof pays the actual variable incidences. A coarser bound when all supports fit in the enlarged interval around the particular packet is \(2B^2 s_\ast\,2^{-d}\), where \(B=\sum_\alpha|c_\alpha|B_\alpha\), \(s_\ast=\max_\alpha s_\alpha\) and \(d=\max(0,L/2-\lceil h/m\rceil-2)\). Indeed a visited link bridge uses both blocked endpoints and its seed, and the closure can affect only its assigned end block. For arbitrary packet support one may instead use the exact \(d_{\alpha\gamma}\); the coarser distance does not apply to undisclosed nonlocal dependencies.

The truncated inverse-fifth sum on \(\epsilon\le\omega\le\delta_0\) is bounded by
\[
2 B^2 s_\ast\exp[5\log(1/\epsilon)+ab\delta_0-(\log 2)d].
\]
This allows a genuinely moving resolution. At fixed physical period \(aN\), if \(h/N\le\alpha_0<1/2,\ B^2s_\ast\) grows only polynomially in \(1/a\), and \(\beta_t=O(\log(1/a))\) in the authorized anisotropic regime, \(L\) beats \(\log(1/a)\). Every \(\epsilon=e^{-\kappa L}\) with \(5\kappa<(1/2-\alpha_0)\log 2\) gives vanishing truncated mass at fixed \(\delta_0>0\). For growing physical period or a wider window use the exact exponent, not this special criterion. The estimate neither bounds the remaining \(0<\omega<\epsilon\) at a fixed page nor supplies a uniform integrable inverse-moment majorant; the [true compact superclose-doublet comparison](2026-12-06-wilson-periodic-seam-inverse-moment-obstruction.md) explains why that distinction is essential. The present anisotropic estimate still requires small blocked magnetic oscillation; physical isotropic running does not meet it, and the actual native trace and its exterior covariance have not been bounded.

Separate internal referee checked the reflection and exact original-period powers, actual blocked dependency requirement, all-energy orientation and moving-cutoff accounting. [Fixture](verify-anisotropic-signed-packet-original-period-soft-bound.mjs) ran 220,623 finite trace and interval checks. The trace examples test signs and weights, not a measurement of Wilson covariance or independent external peer review.

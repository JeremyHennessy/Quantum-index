# The projected Wilson seam score separates dark noise and gauge-invariant frustration

**2026-11-30. Exact finite Wilson statements, including all seam strengths. No calibrated spatial response bound.**

Use the actual [seam force identity](2026-11-30-wilson-seam-six-loop-force-identity.md) and keep the algebra \(\mathcal B\) of all noncross links. Write \(A=\frac12\sum_x h_x\), \(J_x=(\lambda K_x-3h_x)/6\), and \(F(\lambda;\mathcal B)=\log\mathbb E_{\rm Haar}e^{\lambda A}\) with the noncross links fixed inside F. The actual law of those links in the larger identity is not fixed, but the conditional law of the fresh links is exactly this Haar tilt. In particular
\[
 \mathbb E[J_x\mid \text{all fields off }q_x]=0,\qquad
 \operatorname{Cov}\left(Y,\tfrac{\lambda}{6}\sum_x K_x\right)
 =\operatorname{Cov}\left(Y,\partial_\lambda F(\lambda;\mathcal B)\right).
\]
The exact projection also holds for bounded coefficients measurable in \(\mathcal B\), componentwise before summing J. Bounds on this canceled noise do not pay the physical right-hand side.

## Collective noise, for control variates only

On one site let \(\mathcal L_x=\Delta+\lambda\nabla h_x\cdot\nabla\) on S³. Then \(\mathcal L_xh_x=6J_x\), and one conditional integration by parts gives
\[
 \mathbb E[(6J_x)^2\mid{\rm rest}]=\mathbb E[(3+2\lambda h_x)K_x\mid{\rm rest}].
\]
The tilted one-coordinate second moment is at least the Haar value 1/4, since its folded density is reweighted by the increasing function cosh. Thus \(\mathbb E K_x\le27\); also \(\lambda\mathbb E K_x\le18\) by the conditional first Ward identity. With \(h_x\le6\), this gives \(\mathbb E[J_x^2\mid{\rm rest}]\le33/4\). Nonadjacent sites have zero conditional cross-covariance given \(\mathcal B\), because one term is measurable off the other's fresh link. Summing the adjacent Cauchy bounds on the degree-six graph gives
\[
 \mathbb E\!\left[\left(\sum_x w_x J_x\right)^2\middle|\mathcal B\right]\le
 \frac{231}{4}\sum_x w_x^2 .
\]
The graph has an explicit four-coloring: color \((x,s)\) by the normal axis index of s plus the parity of the integer anchor x, modulo four. Horizontal neighbors have reversed parity; vertical neighbors have distinct normal axes. For each color the conditional likelihood factors after fixing its complement. The previous one-link force exponential bound and \(|h_x|\le6\) imply a uniform bound on \(\mathbb E[e^{|J_x|/4}\mid{\rm rest}]\); for example \(e^{3/4}2^{3/2}\) suffices. Taylor expansion with conditional mean zero then gives \(\log\mathbb E[e^{tJ_x}\mid{\rm rest}]\le Ct^2\) for \(|t|\le1/8\), with C numerical. Multiply within a color and use Hölder across four colors to get the conditional collective log moment bound \(4Ct^2\sum_xw_x^2\) for \(|t|\le1/(32\max|w_x|)\). This concentration is for the **canceled** contribution, not for A or for the conditional effective score.

## An explicit all-background bracket for the remaining score

Let \(m\) be the number of fresh cross links (vertices of the incidence graph), and \(M=\max_q A(q)\) for fixed noncross fields. Since there are 3m bonds, \(0\le M\le3m\), with the lower bound from Haar mean zero. For \(\lambda\ge1\), put a product of independent spherical caps of angular radius \(r=\lambda^{-1/2}\) about a maximizing configuration. Each S³ cap has normalized volume \(v_r\ge8r^3/(3\pi^3)\), since \(v_r=(2/\pi)\int_0^r\sin^2 t\,dt\) and \(\sin t\ge2t/\pi\) on this range. Its uniform mean vector is \(c_r q_x^\star\) with \(c_r\ge\cos r\); thus the expected bond sum in the capped product is exactly \(c_r^2 M\). Jensen's inequality on these caps, \(1-c_r^2\le r^2\), and \(F(0)=0\) give
\[
 \lambda M-m\big(C_0+\tfrac32\log\lambda\big)\le F(\lambda)\le\lambda M,
 \qquad C_0=3+\log(3\pi^3/8).
\]
Convexity of F and \(\partial_\lambda F\le M\) therefore show
\[
 Q(\mathcal B)\le 3m-\partial_\lambda F(\lambda;\mathcal B)
 \le Q(\mathcal B)+m\,\frac{C_0+\tfrac32\log\lambda}{\lambda},
 \qquad Q=3m-M.
\]
This is an all-background average-per-link estimate at large λ for the **projected** energy loss, not just for the conditional Ward noise. Its error remains proportional to seam area.

The deterministic Q is a gauge-invariant two-sided matching problem:
\[
 Q=\min_q \frac12\sum_{i\to j}\|q_j-A_{ij}^{-1}q_i B_{ij}\|^2 .
\]
For each horizontal square C the net transport is left/right multiplication by the inner and exterior plaquette holonomies. Let \(\theta_{\rm in},\theta_{\rm out}\in[0,\pi]\) be their normalized-trace angles. The minimum over a unit quaternion of the closed transport displacement squared is \(2[1-\cos(\theta_{\rm in}-\theta_{\rm out})]\): conjugation rotates the imaginary unit direction and the maximum attainable scalar pairing aligns the two directions. By telescoping transport around the four bonds and Cauchy–Schwarz, this minimum is at most four times the sum of squared bond mismatches on C for any q. Each horizontal bond belongs to at most four such squares. Consequently
\[
 Q\ \ge\ \frac{1}{16}\sum_{\text{horizontal squares}}
       [1-\cos(\theta_{\rm in}-\theta_{\rm out})] .
\]
The bound makes some shape dependence of the projected score explicit, while allowing additional frustration invisible to this subset of loops. It does not control the covariance of Q with the remote marked ratio, or how the angular mismatches are correlated under the actual noncross law. In particular the upper entropy error is too large in physical area units to claim any cutoff-uniform period response. The next independent estimate must act directly on the projected effective score (or a quantitatively controlled approximation), not on the already invisible Ward compensation.

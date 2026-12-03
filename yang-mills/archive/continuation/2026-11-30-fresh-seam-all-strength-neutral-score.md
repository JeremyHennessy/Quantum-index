# The fresh Wilson seam score has an exact neutral, all-strength reduction

**2026-11-30. Applies to the actual embedded-cube Wilson path. Does not estimate its long-distance calibrated response.**

The [flat-background obstruction](2026-11-30-flat-seam-strong-coupling-transfer-current.md) acts on twists with frozen data. For the actual Wilson average the fresh seam derivative instead has a neutral local formulation at any strength. Use the same quaternion incidence graph and arbitrary inner/exterior Wilson action, keeping the old bank and the bulk couplings fixed while differentiating the new uniform strength \(\lambda>0\). Let Y be any bounded mark involving no new cross link, as is the actual signed projective trace test.

At a cross vertex x, condition on every field except q_x. The six neighbors, transported to q_x's quaternion coordinate, are unit vectors \(v_{x,1},\dots,v_{x,6}\), so the conditional law is the Haar sphere law tilted by \(\lambda q_x\cdot S_x\) where \(S_x=\sum_{j=1}^6v_{x,j}\). This remains true after the other Wilson links fluctuate, because no other plaquette contains q_x outside the fresh seam. Let \(s_x=|S_x|\) and \(D_x=6-s_x\). The conditional mean of the incident seam energy is \(s_x A(\lambda s_x)\), where \(A(z)\) is the tilted mean of one S³ coordinate at parameter z (equivalently \(I_2(z)/I_1(z)\)). Define the correction
\[
 R_x=\frac{3}{2\lambda}-s_x(1-A(\lambda s_x))
\]
with the well-defined value \(3/(2\lambda)\) at \(s_x=0\). All these scalar quantities are gauge invariant, since independent endpoint rotations apply the same orthogonal transformation to the v's at a given cross link. Each fresh face is counted at two vertices, and Y is measurable in each of the conditional laws used above. Therefore the exact normalized expectation derivative, including the normalization covariance, is
\[
 \frac{d}{d\lambda}\langle Y\rangle_\lambda
 = -\frac12\sum_x\mathrm{Cov}_\lambda(Y,D_x)
   +\frac12\sum_x\mathrm{Cov}_\lambda(Y,R_x).
\]
This is an identity under the actual law, not a frozen-background estimate or a moment estimate of a gauge-variant twist. Center-independent constants \(6-3/(2\lambda)\) cancel exactly. The frustration part can be written entirely through neighbor misalignment,
\[
 (6+s_x)D_x=36-s_x^2=\sum_{i<j}|v_{x,i}-v_{x,j}|^2 .
\]
It omits a fixed universal thermal contribution present even when the transported neighbors align.

## Uniform bounds for the one-site thermal remainder

The S³ one-coordinate base weight is proportional to \(\sqrt{1-t^2}\,dt\). Integration by parts for \((1-t^2)^{3/2}e^{zt}\) gives \(z(1-\langle t^2\rangle)=3A(z)\), hence \(A'=1-A^2-3A/z\). For \(z\ge3/2\), the lower barrier \(1-3/(2z)\) starts below A and its derivative is smaller than the ODE right side there (respectively \(3/(2z^2)\) and \(9/(4z^2)\)). For \(z\ge1\) the upper barrier \(1-3/(2z)+2/z^2\) starts above A; the derivative minus the right side is \(z^{-2}(13/4-4/z+4/z^2)>0\). Below the respective thresholds use \(0\le A\le1\). Thus
\[
 0\le R_x\le\min\left(\frac{3}{2\lambda},\frac{2}{\lambda^2s_x}\right)
\]
for \(s_x>0\), with the first bound valid also at zero. This uses no small seam expansion. Direct one-dimensional quadrature checked \(\lambda s_x(1-A(\lambda s_x))\) at z from 0 to 200, including z=200 giving about 1.49811556.

At the full uniform endpoint \(\lambda=\beta\), the actual ordinary hypercubic torus energy estimate in the [partition comparison](https://github.com/JeremyHennessy/Quantum-index/commit/9446dc5d86bfaf9128e2a0485d5687618333101b) gives the common one-plaquette mean deficit \(e_\beta=O(1/\beta)\) on the stated mesh/side regime. Pointwise \(D_x\le\sum_{e\ni x}(1-h_e)\), since \(q_x\cdot S_x\le s_x\), so \(\mathbb E D_x\le6e_\beta\) and \(\mathbb P(s_x<3)\le2e_\beta\). Split on \(s_x\ge3\) to obtain \(\mathbb E R_x\le2/(3\beta^2)+3e_\beta/\beta\), in particular \(O(\beta^{-2})\), and \(\mathbb E R_x^2=O(\beta^{-3})\) there. These are local size estimates only at the uniform endpoint, not mixing or control of the retuned heterogeneous interpolants. Also, the earlier [charged-twist calculation](https://github.com/JeremyHennessy/Quantum-index/commit/39047384bdebf7e37af193b797ac88795ff1ef99) should not be used to cancel D_x: it is gauge neutral.

The conditional decomposition narrows the required average to a two-packet covariance with a local gauge-neutral defect and a bounded thermal remainder. Local size does not bound either covariance relative to the separated raw calibration, particularly with \(\asymp(P/a)^3\) terms. The old-wrap derivative and bulk retuning are separate. The next useful test is to rewrite the pairwise transported-neighbor defect in actual closed loops and examine whether its Wilson-weighted **connected** response has cutoff cancellations. No claim of a period rate follows here.

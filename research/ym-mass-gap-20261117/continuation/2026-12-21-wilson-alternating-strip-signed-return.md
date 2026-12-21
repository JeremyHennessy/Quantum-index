# Alternating Wilson strip: slow without persistent small fields, with an exact paired-source cancellation

December 21 UTC · Track A A2/C/D1 · original isotropic Wilson transfer, exact conditional sign quotient. This distinguishes two hypotheses left open by the [three-slice occurrence estimate](2026-12-21-wilson-strip-resonance-anticoncentration.md).

## 1. Native alternating realization

Use its prescribed \(x\)-link strip of width \(2\le k\le L-2\) on a fixed even periodic time circle of \(N\ge4\) steps. Fix \(h_0>0\) and \(0<r<1\). Leave all temporal and all non-\(x\) spatial links at identity. On each slice the two cut boundaries can be changed independently by placing their inside \(x\)-link layers in one common diagonal SU(2) subgroup, all outside links being identity. Assign the two wall half-traces
\[
 r+(-1)^t h_0/(2\beta L^2),\qquad
 -r+(-1)^t h_0/(2\beta L^2).
\]
These define legitimate compact links for sufficiently large \(\beta\), via the angle \(\arccos\) of each trace, and leave the interior allowed. Thus the actual conditional fields are \(F_t=(-1)^t h_0\). Successive spatial slice configurations alternate between two fixed configurations, so the changing temporal plaquette traces are the same at each bond, by the evenness of the trace of the angle difference. Each of the two changing layers has angle differences \(O(\beta^{-1}L^{-2})\), so the original conditional \(J_t=J\) is positive and \(J=\beta |S|+O(\beta^{-1}L^{-2})\) for fixed \(h_0,r\). The period is unchanged, and \(q=e^{-2J}\) is defined from this actual \(J\), not an imposed longitudinal sign bond.

With half-site marks, the two neighboring conditional transfer kernels, stripped of their common \(e^J\), are \(A,A^\mathsf T\) with
\[
 A=\begin{pmatrix}1&q e^{h_0}\\q e^{-h_0}&1\end{pmatrix}.
\]
The two-step transfer \(B_2=AA^\mathsf T=cI+xX+zZ\) is positive and symmetric, where
\[
 c=1+q^2\cosh(2h_0),\quad x=2q\cosh h_0,\quad
 z=q^2\sinh(2h_0)=qx\sinh h_0,\quad D=\sqrt{x^2+z^2}.
\]
Its vacuum-relative log separation is \(2\operatorname{atanh}(D/c)\sim4q\cosh h_0\), and the conditional frequency is that quantity divided by **two original steps**, \(2a_t\). At fixed \(h_0\) it is soft although **no slice** has an exponentially small absolute \(F_t\). This disproves the persistence implication even in the actual neighborhood of Wilson strip histories at fixed regulator: one can retain \(|F_t|>h_0/2\) and a small two-step profile perturbation. Exact spectral statements here concern periodic repeated profiles; the nonperiodic neighborhood comparison is only continuity of finite-period traces, not a quenched spectral claim.

## 2. What survives the complete pair of bare source marks

A single magnetic site insertion \(h_0 Z\) on an even boundary of a block is bright, with off-diagonal magnitude \(|h_0|x/D\sim |h_0|\). It is not the complete uniform magnetic response; the odd site has the opposite coefficient. In the original trace, a magnetic scaling mark on the two-step block is \(h_0\partial_{h_0} B_2\): this includes one full odd site and one half even site at each boundary. A temporal scaling mark is \(J\partial_J B_2\) at fixed fields, plus the derivative of the stripped scalar factor \(e^{2J}\); the latter is a multiple of \(B_2\) and is stationary. These partial derivatives do not require changing the representative configuration, just the indicated couplings in the native action. Take \(\alpha,\gamma\in\{-1,1\}\) and the original paired midpoint observable
\[
 \mathcal M=B_2^{-1/2}(\alpha h_0\partial_{h_0} B_2+
               \gamma J\partial_J B_2)B_2^{-1/2}.
\]
For non-overlapping blocks it produces the original marked trace by multiplication of the neighboring half factors. If a same-step second derivative is wanted it must be accounted for separately as contact, not by replacing the mark with its square.

In the \(B_2\) eigenbasis the nonstationary numerator of a derivative equals \(-[x\, dz-z\,dx]/D\), up to the common eigenvector sign convention. Since \(z/x=q\sinh h_0\) and \(\det B_2=(1-q^2)^2\), the exact amplitude (up to that convention) is
\[
 \mathcal M_{+-}=
 -\,\frac{x^2 q}{D(1-q^2)}
       [\alpha h_0\cosh h_0-2\gamma J\sinh h_0].
\]
It has order \(Jq^2\) for either relative sign, rather than order \(1\) for the single site or order \(Jq\) on the [static imbalanced strip](2026-12-21-wilson-bright-near-neutral-orbit.md). In other words the leading signed response cancels even though ordinary transfer does not contract faster. At fixed original spacing and period the dissipative Gibbs difference is order \(q\) in the paired trace; dividing its line by \(\omega^5\) now costs only \(O((1+J)^2)\), rather than an exponential in \(J\). A site-only **paired** mark has bounded inverse-fifth contribution on this family. Exact \(J\), the original conditional trace normalization, and the unchanged time clock are essential to these statements.

The earlier positive wall-pressure estimate also applies to the event \(|F_t|\le 2h_0\) on any prescribed slice because the same cut action is at least \(\beta m-2h_0\) there. This pays the polynomial envelope on this **exact stationary alternating family**, since \(J\le\beta|S|\). It does not assert a polynomial inverse-moment bound for an open class of inhomogeneous profiles: neither the derivative cancellation nor the choice to observe only paired sources is stable under arbitrary correlated changes of the retained data.

## Decision

A transfer-based proof of the raw persistence hypothesis cannot work: this native soft model has no tiny fields. A source-sensitive mechanism *can* distinguish it, but establishing such cancellation beyond balanced paired profiles, including unpaired effects of the complete normalized source, is a different mathematical problem. The gauge-orbit conditional line is not an original physical Hamiltonian spectral line. No transfer of the bound to the full stress trace, near-degeneracy estimate, inverse-\(5/2\) conclusion, continuum limit or gap follows. This is the stop rule for the predetermined strip family; pivot toward a physically normalized ambient/source comparison unless a nonperiodic signed theorem can be proved.

[Internal replay](verify-wilson-alternating-strip-signed-return-2026-12-21.mjs): 54,000 exact determinant/commutator assertions and 1,584 floating-point amplitude/dispersion assertions; analytic Wilson embedding and original paired-trace comparison above are separate.

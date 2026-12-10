# A full nonlinear pinned Wilson line with neutral-source decay at arbitrary length

December 10 UTC · Track A C/D1 · base 3e2b0a7b40072cfdfa09b17b04d4bc0f00c88311.

**Result.** After the exact quarter-link Wilson elimination, a line of retained spatial links at consecutive time slices has four private stars per site and precisely one same-staple connecting star per bond. For the **unaltered compact** interaction, with its retained exterior pinned in a sufficiently small but genuinely nonflat thermal chart, the conditional covariance of two private-star thermal-normalized affine Wilson scores is bounded by \(C\rho^{|i-j|}\), uniformly in the length of the line and in the varying pinned exterior. Every \(\rho>3-2\sqrt2\) below 1 is admissible after tightening the chart and increasing \(\beta\). At the identity exterior, simultaneous conjugation makes the literal scores radial, and every \(\rho>(3-2\sqrt2)^2\) below 1 is admissible. This is an arbitrary-length conditional result; it does not control either the probability or the correlated means of the pinned exterior.

## 1. A line cut in the actual decimated Wilson law

Use the [exact retained marginal](2026-12-10-wilson-dense-anisotropy-score.md), not the approximating hybrid or a selective magnetic weakening. Choose consecutive interior retained links \(U_k=(k,0,0,0;1)\) on an even time page, with no wrap through the ends of the chosen line. The three spatial sides are at least four. Translation by two steps in time preserves the parity mask. For each \(U_k\), its two time plaquettes are selected at their time-like edge based at \((k,0,0,0)\) or \((k-1,0,0,0)\). Neighboring line links occur in the same staple of the connecting star, and with opposite orientation. All other affected stars are private. Explicitly, writing only spatial base and selected direction for the four private stars gives
\[
\begin{array}{c|cccc}
k\ {\rm even}&(1,0,0;2)&(1,-1,0;2)&(0,0,1;1)&(0,0,-1;1)\\
k\ {\rm odd}&(0,1,0;1)&(0,-1,0;1)&(1,0,0;3)&(1,0,-1;3).
\end{array}
\]
Substitution into the raw four-edge plaquette boundary verifies the list, in particular that every private star is at its own time and can touch no other line site. Only retained links outside the line are fixed: eliminated links remain integrated with their true heat-bath factors. The conditional Gibbs kernel on the line has onsite factor \(W_k(U)=\prod_{j=1}^4 z(\beta R_{k,j}(U))/z(6\beta)\) and bond factor \(\Phi_k(V,U)=z(\beta R_{k,k+1}(U,V))/z(6\beta)\). Frozen end links supply the two missing bond factors \(\Phi_0,\Phi_N\), evaluated at their fixed values. No independence is claimed between stars until conditioned on all the retained variables.

At the identity exterior set
\[
 w_\beta(U)=z\!\left(\beta\sqrt{26+10\Re U}\right)/z(6\beta).
\]
Then \(W_k=w_\beta^4\), \(\Phi_k(V,U)=w_\beta(VU^{-1})\), and the endpoint functions are \(h=w_\beta^3\). The scalar part of a private-star source \(f_k(U)=\beta E[W_{a,k}\mid U,\text{retained exterior}]\), where \(W_{a,k}=\sum_{r=1}^6 a_r(1-E_k\cdot v_r)\), is exactly radial here. Distinct private-star scores have zero underlying covariance **conditional on the whole line**, so their covariance given the exterior is the connected covariance of these retained means in the actual line law. This includes the quadratic contribution isolated in the [second-link obstruction](2026-12-10-wilson-second-link-neutral-connector.md), not just coordinate-linear marks.

## 2. Uniform weighted transfer comparison and flat scalar rate

In the chart \(U=\exp(u/\sqrt\beta)\) with \(|u|\le\pi\sqrt\beta\) absorb the square root Haar Jacobian into each kernel argument and into each endpoint function, on \(L^2(\mathbb R^3)\) by zero extension. Drop the common Haar prefactor by kernel/endpoint rescaling; all normalized covariances are unchanged. The exact nonconstant kernel is represented by \(\sqrt{W_{k+1}(V)}\,\Phi_k(V,U)\sqrt{W_k(U)}\) times the two Jacobian factors. Freeze every external retained raw link appearing in these stars at distance \(\le\epsilon/\sqrt\beta\) from identity in this fixed chart, allowing independent choices, noncommuting curvatures, and unrestricted variation along the line. Fixed outside links not entering the displayed factors are irrelevant. The limiting comparison at \(\epsilon=0\) is the Gaussian kernel
\[
 Q(v,u)=\exp[-(5/4)(|u|^2+|v|^2)+(5/6)u\cdot v].
\]
Indeed \(w_\beta(\exp(u/\sqrt\beta))\to\exp(-5|u|^2/12)\), and the connecting staple has leading imaginary coefficient \(v-u\) by the actual orientation. The endpoints tend to \(h_\infty=\exp(-5|u|^2/4)\).

For each private factor the [actual compact tail comparison](2026-12-10-wilson-second-link-neutral-connector.md#1-actual-compact-second-elimination) bounds \(z(\beta R)/z(6\beta)\le C_\epsilon e^{-c|u|^2}\): at \(U=I\) all staples are within \(O(\epsilon/\sqrt\beta)\) of identity, and one moving/fixed staple pair suffices in the squared-radius identity. For each bond use the exact bound \(0<\Phi_k\le1\). On bounded \(u,v\), expanding products of fixed finitely many quaternion factors shows the difference from the flat local quadratic action goes uniformly to zero as \(\epsilon\downarrow0,\ \beta\uparrow\infty\) (the scaled exterior coefficients and all their finite sums are \(O(\epsilon)\)). Integrating the Gaussian envelope proves simultaneous Hilbert–Schmidt closeness of every exact compact kernel to \(Q\), and norm closeness of endpoint functions to \(h_\infty\); locality makes these bounds independent of the number of factors along the line. No global likelihood comparison or restriction relating \(N\) to \(\beta\) is used. By the same score bound in the preceding note, \(|f_k|\le C(1+|u|^2)\) uniformly for bounded coefficients \(a\), so endpoint vectors multiplied by marks and kernels multiplied by a neighboring mark at either argument have bounded \(L^2\) or Hilbert–Schmidt norm, respectively.

Let \(\lambda_0>0\) be the top eigenvalue of \(Q\). The one-dimensional Mehler formula ([DLMF 18.18.28](https://dlmf.nist.gov/18.18.E28)), after scaling by the oscillator width, gives normalized eigenvalues \(r^m\) with \(r=3-2\sqrt2\): matching the quadratic coefficients yields \(2r/(1+r^2)=1/3\). Three coordinates give \(r^{m_1+m_2+m_3}\). The unit ground vector is proportional to \(\exp[-\gamma|u|^2]\), \(\gamma=5\sqrt2/6\). On the radial subspace the degree-one eigenfunctions are absent and degree two contains the first radial excitation, so the second singular ratio is \(r^2\). The exact flat compact kernel, its endpoint functions and all the literal private-star scores preserve that radial subspace. At varying nonflat exterior use the full space; no radial approximation for those marks is made.

## 3. Product and source-weighted bound with no depth loss

Let each exact compact kernel be divided by the same \(\lambda_0\), and absorb immaterial endpoint scalars. Call the resulting maps \(K_i\). Write \(G=Q/\lambda_0\) on the chosen (full or radial) Hilbert space, let \(\psi\) be its unit top vector, and set \(r_*=r\) or \(r^2\), respectively. For any sufficiently small \(\delta>0\), the chart and \(\beta\) bounds give \(\|K_i-G\|\le\delta\), all \(i\), also for adjoints. The endpoint vectors are in the cone
\[
 \mathcal C=\{t\psi+v:t>0,\ v\perp\psi,\ \|v\|\le t/2\}.
\]
For the Gaussian endpoint the squared overlap of the two normalized Gaussians of widths \(\alpha=5/4,\gamma\) is \([2\sqrt{\alpha\gamma}/(\alpha+\gamma)]^3>4/5\), implying strict cone membership, and then use norm convergence. If \(x=t\psi+v\in\mathcal C\), the new coefficient along \(\psi\) is at least \(a_\delta t\) with \(a_\delta=1-\delta\sqrt{5/4}\), while the perpendicular part is at most \((r_*/2+\delta\sqrt{5/4})t\). For small \(\delta\) the cone is preserved through any sequence and in either direction. Two cone vectors pair by at least \(3/4\) of the product of their coefficients. Applied to the unmarked left and right vectors \(A_0,B_0\) at sites \(i,j\), this bounds the positive normalization
\[
 Z=\langle A_0,K_{[i,j]}B_0\rangle\ \ge\ (3/4)a_\delta^{\,j-i}t_Lt_R .
\]
Use \(K_{[i,j]}\) in the orientation mapping the right vector to the left. Since the adjoints satisfy the same estimates no reversibility of the varying exterior is needed.

For marked vectors \(A=f_i A_0,B=f_j B_0\), their norms are \(\le C t_L,Ct_R\). Indeed an endpoint has that bound from the weighted endpoint estimate and its nonzero limiting coefficient. Otherwise multiply the last transfer by the mark, use its uniformly bounded weighted norm and the cone bound on the prior vector, then recover \(t_{\rm prior}\le t_{\rm current}/a_\delta\). The numerator of the covariance over \(Z^2\) is the determinant of the \(2\times2\) matrix of pairings with left vectors \(A_0,A\) and right vectors \(B_0,B\). Equivalently it is their exterior-square matrix element. For compact \(K_i\), the exterior-square norm is the product of its two largest singular values, as follows by taking wedges of its singular bases. By singular-value stability,
\[
 \|\wedge^2 K_i\|\le (1+\delta)(r_*+\delta).
\]
The product determinant bound divided by the lower bound for \(Z^2\) therefore gives \(C[(1+\delta)(r_*+\delta)/a_\delta^2]^{j-i}\). Pick \(\delta\) to make the bracket smaller than the stated \(\rho\). This is a bound on the **exact finite compact law**, through all lengths; the Gaussian is only a reference for the single-step inequalities. No conditional normalization that is wrong to a factor exponential in \(N\) was substituted.

The rate \(r^2\) is genuinely attained by the flat Gaussian stationary control: the joint coordinate covariance of the stationary chain is \(\sigma^2 r^{|i-j|}\), \(\sigma^2=3/(10\sqrt2)\), from inverting the diagonal-5 and off-diagonal \(-5/6\) precision (or the ground transform). A uniform private-star score has limit \(3/2+(5/12)|u|^2\), so the connected covariance in that control is \((3/64)r^{2|i-j|}\). This does not assert a uniform lower bound for the compact finite chain in an unrestricted \((N,\beta)\) joint limit.

## 4. What this settles and where to pivot

The [independent-input fixture](verify-wilson-pinned-line-neutral-decay.mjs) tests 2,774 exact raw-grid incidences through 64 links, and 99 numerical checks using an independent tridiagonal precision solve and positively integrated compact radial kernel. Its flat radial eigenvalue ratio at \(\beta=192\) is approximately 0.0295661 versus the Gaussian \(0.0294373\). These checks do not replace the operator proof and are not a separate referee.

Compared with the [compact rotated open ladder](2026-12-05-wilson-rotated-open-ladder-uniform-length.md) and [typical Gaussian rung histories](2026-12-05-wilson-typical-rung-history-gaussian-contraction.md), this does not claim a new general conditional-corridor technique. It identifies the actual connected line in the dense retained marginal and gives a finite-\(\beta\) weighted covariance bound for its unequal, noncommuting pinned environments, with exact scalar rate in the flat weak-coupling comparison. The earlier Gaussian scores and full ambient ensemble are not identified with this line.

This pays the **conditional connected** covariance of these literal thermal scores in an arbitrary-length nonflat pinned contour without a cumulative perturbation error. It does not pay the actual-law frequency of the required chart, the covariance of the conditional means, the literal-to-native normalization on both legs, or the ambient low physical band. A massless transverse Maxwell field conditioned on a similar fully pinned exterior also gives a short-ranged Gaussian line, with this flat quadratic mechanism and nonzero scalar propagation. It is therefore a negative control on equating pinned length contraction with mass generation, not evidence for the missing inverse-\(5/2\) moment. Broad coherent curvature and hidden neutral directions outside the chart are not excluded; no relative rare-event, perimeter or UV coincidence inference is made.

**Next decisive investigation:** use the determinant mechanism only if a connected family of nearby **unfixed** lines can retain the source and control its exterior-mean covariance, with a consequence absent in the massless control. If the method again needs exterior pinning to supply the gap in the reference transfer, pivot to actual averaged conditional means or physical low-band source weighting instead of proving longer pinned corridors.

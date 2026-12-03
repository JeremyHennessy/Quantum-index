# Stage-centered frames give a quadratic recursion without an unknown second frame derivative

2026-12-02 UTC. This is a recursion for the actual fixed finite-depth germ in a stage-wise conditional noise coupling. It separates the explicit quadratic kernels that still require depth-uniform estimates.

## An exact gauge choice in the admitted branch

At one step let \(F_x(z)\) be the selected frame at coarse site x and fine patch offset z, let \(w(z)\) be the exact roll probability, and let \(P_x(z)\) be the forward fine length-L connector for the coarse edge from x to y. The raw connector is \(F_x(z)P_x(z)F_y(z)^{-1}\). In the neighborhood of flat input, all tags give the admitted best branches, as in the [analytic germ proof](2026-12-02-multilevel-quadratic-noise-chaos.md). Define
\[
 M_x=\sum_z w(z)F_x(z),\qquad G_x=(M_x/|M_x|)^{-1},\qquad
 \widetilde F_x(z)=G_x F_x(z).
\]
The means are nonzero near flat input. Then \(\sum w\widetilde F_x=|M_x|\) is exactly positive real. The normalized quaternion mean on the bond transforms by \(Q_{xy}\mapsto G_xQ_{xy}G_y^{-1}\) because both unit multipliers are independent of z and preserve norms. This really is an output vertex gauge, not alteration of the predictor's kernel. The fresh positive-edge noise \(W_e\) transforms by conjugation at its tail, preserving its independent central conditional law. By gauge covariance of the next actual kernel this representation can be iterated: start from the reparameterized fine field at each stage, then make the new centering gauge before inserting fresh central noise. Each resulting actual field law agrees on gauge-invariant observables with the original at that \(t\), in the fixed finite geometry where the best branches are admitted. The same is true for scaled noises \(\exp(t Z)\) by their centrality. Based holonomies may be conjugated at their roots, so equality is claimed for traces and norms, not for the original fixed-noise vector germ.

If \(\log\widetilde F_x(z)=t f_x(z)+t^2 g_x(z)+O(t^3)\), the exact vanishing of the mean imaginary part implies \(\sum w f_x=0=\sum w g_x\), because the imaginary part and log of a near-identity unit quaternion agree through order two. In particular one need not compute second derivatives of frames to advance the link-log quadratic coefficients. The first frame derivative is explicit: let \(U_{ab}\) be the route-order mean of the first tangent sum from patch point a to b and \(s_a=n^{-1}\sum_b U_{ab}\). Reversing the route permutation gives \(U_{ba}=-U_{ab}\). The anchored first variation minimizes \(\sum_{a,b}|u_a+U_{ab}-u_b|^2\) in u with \(u_0=0\), so \(u_a=s_0-s_a\) by the complete-graph normal equations. Centering gives \(f_a=u_a-\sum_z w(z)u_z\). The paths and f coefficients in the formula below are thus completely prescribed linear forms, rather than a differentiated optimizer oracle.

## A recursion for linear and quadratic link coefficients

At a fine level write link logs \(tX+t^2Y+O(t^3)\). For a fixed offset z let \(T_z\) be the ordered path sum of the L fine tangents \(X_{z,a}\) and \(C_z=\tfrac12\sum_{a<b}[X_{z,a},X_{z,b}]\) its ordered BCH coefficient from two first-order inputs. Define A as the weighted mean forward path sum acting on a link field. The centered predictor has first coefficient \(AX\). Its second coefficient is \(AY+B(X)\), with
\[
 B(X)_{xy}=\sum_z w(z)\big(C_z+
            \tfrac12[f_x(z),T_z]-
            \tfrac12[f_x(z)+T_z,f_y(z)]\big).
\]
Indeed, expand the ordered product of centered frame, path and inverse centered frame. The linear and quadratic frame means vanish. Averaging unit quaternions and then normalizing changes no imaginary coefficient through degree two relative to the mean of the individual logs, since the raw mean has real part \(1+O(t^2)\). Multiplication by fresh left noise \(\exp(tZ)\) therefore gives
\[
 X'=AX+Z,\qquad Y'=AY+B(X)+\tfrac12[Z,AX].
\]
This exact second-order recursion in the new coupling identifies each quadratic insertion and its subsequent propagation by A. To recover the final plaquette's based log in this gauge, apply the signed perimeter sum to Y and add the ordered perimeter BCH of X. Do not omit that last term.

As a useful difference from the curvature-only expansion, the composed tangent *link* map is now just a weighted total-length straight segment: concatenate the L segments via mixed radices and convolve the dilated roll laws, exactly as for the [area map](2026-12-02-flat-composed-curvature-mixed-radix.md). For \(D=\prod L_j\) and final roll count J of the input prefix, the squared counting norm of this linear link coefficient is at most \(C/(D^2J^2)\) on embedded support. The longitudinal axis contributes at most \(CD/\sqrt J\) by the length-D segment identity; each of the three perpendicular axes contributes at most \(C/(D\sqrt J)\) by extracting one earlier uniform digit per stage before applying the last-stage residue-class formula. Thus earlier noise link tangents in this coupling can be estimated without summing uncontrolled gradients at every stage.

The formula leaves a concrete unresolved step: the weighted pair norm of the propagated \(B(X)\) insertions and their cancellation or combination with the local commutators. A bound on the isolated straight term, or on immediate-output mixed noise in the [rooted plaquette gauge](2026-12-02-rooted-plaquette-direct-inherited-mixed-bound.md), does not dispose of \(B(X)\). No uniform nonlinear remainder, typical nonflat estimate, source-weighted physical decay, or mass gap follows.

Internal independent review confirmed the branch covariance, quadratic signs, and composed link norm. The [germ fixture](2026-12-02-stage-centered-quaternion-germ-fixture.mjs) passed 192 quaternion checks using varied first and second frame coefficients; these check the algebra, not an input probability or compact-limit estimate.

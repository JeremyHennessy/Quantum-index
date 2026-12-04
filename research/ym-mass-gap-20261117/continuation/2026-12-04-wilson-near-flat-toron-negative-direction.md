# The near-flat unit-flux toron has a negative Wilson direction and a paid instability event

December 4, 2026 UTC · Track A / C–D1 · reviewed base `01848c9cd023b5e1a86c5886cef06ed38381ae21`. The central involution [paid a far-from-flat sector](2026-12-04-wilson-standard-law-negative-flux-block.md). This tests a different mechanism on the exact near-flat [Cartan toron witness](2026-12-04-native-scalar-cartesian-toron-matching-obstruction.md). The continuum negative charged polarization is the classical [Nielsen–Olesen instability](https://doi.org/10.1016/0550-3213%2878%2990377-2). The application here is an explicit compact-lattice negative direction and an exact same-law probability bound for its instability event. No novelty for the continuum instability and no assertion about typical neutral fields.

## Continuum direction with correct transitions

Use unit physical periods in all four directions. In a local chart set \(A_2=B x_1 I\), \(B=2\pi\), with the unit imaginary quaternion \(I\); other components vanish. Across \(x_1\mapsto x_1+1\) use transition \(g=e^{-Bx_2 I}\), periodic in \(x_2\). For the left-endpoint link convention \(U'_{xy}=g(x)U_{xy}g(y)^{-1}\), the connection changes by \(A'=\operatorname{Ad}_g A-(dg)g^{-1}\). The variation takes values in \(\operatorname{span}(J,K)\), identified with a complex line by \(iJ=K\), so \(\operatorname{ad}_I=2i\).

Choose the smooth theta sum
\[
 \psi(x_1,x_2)=\sum_{n\in\mathbb Z}
      e^{-B(x_1+n)^2}e^{2i B n x_2}.
\]
It is periodic in \(x_2\) and has the adjoint transition \(\psi(x_1+1,x_2)=e^{-2iBx_2}\psi(x_1,x_2)\). With \(D_2=\partial_2+2i Bx_1\), \(D_1=\partial_1\), differentiation term by term gives \((D_1-iD_2)\psi=0\). Take \(a_1=\psi,\ a_2=-i\psi,\ a_3=a_4=0\). The first curvature variation vanishes, while \([a_1,a_2]=-2|\psi|^2 I\). The only curvature of \(A+t a\) is therefore \((B-2t^2|\psi|^2)I\) in plane 12. In the Wilson action convention, its continuum action is
\[
 S_{\rm cont}(t)=S_{\rm cont}(0)-2B t^2\int|\psi|^2
                  +2t^4\int|\psi|^4 ,
\]
with a strictly negative second derivative for \(|t|\le t_0\) at a sufficiently small fixed \(t_0>0\). Fourier orthogonality in \(x_2\) gives \(\int|\psi|^2=\sqrt{\pi/(2B)}=1/2\), hence \(S_{\rm cont}''(0)=-4\pi\).

## Actual lattice move, uniform negative action Hessian, and probability

Let \(a_{\rm mesh}=1/L\). Use the exact periodic toron links \(U^0\) obtained from this Cartan transport, including the right transition factor on \(x_1\) seam links. On any lattice configuration define the **fixed** product Haar rotation
\[
 (R_t U)_j(x)=\exp[t a_{\rm mesh}a_j(x)]\,U_j(x).
\]
Only the direction field from the fixed toron chart appears in the exponential; it is not estimated from \(U\). At \(U^0\) it agrees to first link order with transport of \(A+t a\). In a seam chart the direction field at the left endpoint transforms by conjugation; multiplying there respects the transition factor. The link-order-two defect relative to smooth exact transport is a smooth coefficient times \(a_{\rm mesh}^2\); opposite edges in a face cancel that coefficient up to order \(a_{\rm mesh}^3\). Equivalently this follows by multiplying the four smooth local edge expansions. Thus each based plaquette has \(a_{\rm mesh}^2\) curvature \(F(A+t a)\) with \(O(a_{\rm mesh}^3)\) remainder uniformly in \(C^2\) of \(t\) on the fixed interval. For SU(2), the corresponding deficit is \(a_{\rm mesh}^4|F|^2/2+O(a_{\rm mesh}^5)\), in the same \(C^2\) sense. Summing over \(O(a_{\rm mesh}^{-4})\) faces proves \(S(R_tU^0)''=S_{\rm cont}''(t)+O(a_{\rm mesh})\).

Fix \(\kappa>0\) below the magnitude of this uniform negative bound for all fine meshes, and set
\[
 E_{a_{\rm mesh}}
   =\{U:\ \sup_{|t|\le t_0} S(R_tU)''<-\kappa\}.
\]
It is open and contains the exact toron at fine mesh. This is a fixed-coordinate contrast event, not a gauge-orbit-saturated set. It also contains a small sup-link neighborhood of the witness: changing every raw link by at most \(\eta\) changes a plaquette's second derivative by at most \(C a_{\rm mesh}^2\eta\), by the bounded product rule and two factors of the rotation generators (or one second derivative). Summation bounds the total change by \(C a_{\rm mesh}^{-2}\eta\), so a sufficiently small constant times \(a_{\rm mesh}^2\) suffices. No claim that a typical near-flat configuration lies in that tube is made.

For any \(U\in E_{a_{\rm mesh}}\), the symmetric second difference gives at least one sign with \(S(R_{\pm t_0}U)\le S(U)-\kappa t_0^2/2\), irrespective of the first derivative. Partition the event measurably between such signs (ties may be assigned to either). Each sign's map preserves Haar, and bound its image integral by the whole partition of the **unchanged isotropic Wilson law**. This proves
\[
 \mathbb P_\beta(E_{a_{\rm mesh}})\le
   2 e^{-\beta\kappa t_0^2/2}
\]
for any \(\beta>0\) at those meshes. One may fix variables untouched by both translations, but not arbitrary links on the chosen rotation support. A bounded source may be inserted at its actual sup-norm cost, or controlled separately by Hölder. Along logarithmic coupling the saving is polynomial in the mesh, with a coefficient from this action drop; it does not by itself pay arbitrary physical normalization.

## Disposition

This rules out treating the specific smooth stationary Cartan unit-flux witness as a stable Wilson minimum. It pays a precisely defined instability sector without proving a large-measure statement for near-flat fields. Unlike the remote covariance problem, it uses a deterministic non-Abelian descending direction that survives refinement. The remaining question is whether the actual source-weighted typical fields admit comparable controls, including exteriors. No complete physical scalar, weak-coupling infrared estimate or mass-gap conclusion.

The independent internal referee checked the theta transition, curvature sign, seam charts, Hessian scaling, and two Haar images. [Fixture](verify-wilson-near-flat-toron-negative-direction.mjs) passed 87 numerical seam and exact-product-derivative checks: the measured zero-time Hessian at \(L=8,12,24,48\) was approximately \(-12.1164,-12.3632,-12.5151,-12.5535\), tending toward the analytic \(-4\pi\). Finite numerics corroborate rather than prove the uniform analytic estimate. No external review.

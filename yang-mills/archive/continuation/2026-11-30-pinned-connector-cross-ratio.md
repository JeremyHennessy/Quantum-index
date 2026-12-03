# A geometric bound for the actual SU(2) fallback-tag edge cross ratio

**2026-11-30. Pointwise bound at fixed finer field, coarse observation, and selected tag pair. No probability estimate for weak edges under the fluctuating input.**

The [signed edge test](2026-11-30-pinned-fallback-edge-transmission.md) assigns probability \(1-e^{-|\log(a_e/b_e)|}\) to a possible connection. Worst-case price bounds give \(|\log(a_e/b_e)|\le4c\). The actual connector geometry yields a bound that is bilinear in the two endpoint frame changes whenever the four endpoint choices use a consistent branch. It also gives an explicit price for crossing predictor branches.

## Exact quantity and the all-fallback bound

At a fixed coarse output bond let \(F_0(i),F_1(i)\) be the frame values along the connector offsets i for its two candidate site tags at the start, and \(G_0(i),G_1(i)\) the corresponding values at the end; let \(P_i\) be the link transport along the stated connector path. By [Block.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L36-L55), the four unit-quaternion clouds are \(Q_{ab}(i)=F_a(i)P_iG_b(i)^{-1}\). Put \(\rho_F=\max_i|F_1(i)-F_0(i)|\), \(\rho_G=\max_i|G_1(i)-G_0(i)|\). The fixed probability weights \(w_i\) are the actual patch weights, independent of these tag choices. The observed output v is a unit quaternion and \(c=\beta_{m+1}\,\mathrm{penalty}\). Common noise constants cancel from the cross ratio.

For the fallback formula extend both endpoint frames by straight interpolation in real quaternion coordinates, and replace \(G^{-1}\) there by quaternion conjugate, which agrees at the four unit endpoints. This interpolation is an algebraic device, not a change in the block kernel or a use of its frame branch away from the four corners. Every interpolated F,G has norm at most one. If \(u(s,t,i)\) is the real dot product of v with its interpolated connector, then
\[
 |u_s|\le\rho_F,\qquad |u_t|\le\rho_G,\qquad |u_{st}|\le\rho_F\rho_G.
\]
For \(K_{\rm fb}(s,t)=\sum_i w_i e^{c u(s,t,i)}\), differentiation gives
\[
 \partial_s\partial_t\log K_{\rm fb}
  =cE[u_{st}]+c^2\operatorname{Cov}(u_s,u_t)
\]
under the normalized weights at that point. Integrating over the unit parameter square proves the log cross-ratio bound \((c+c^2)\rho_F\rho_G\) for the **four fallback likelihoods**. It equals the actual bound if the four native predictors all use fallback. Exact agreement of either endpoint frame pair makes the actual cross ratio one, irrespective of branches.

## A branch error that uses the actual connector cost

For each actual cloud let \(M_{ab}=\sum_i w_i Q_{ab}(i)\), \(\gamma_{ab}=1-|M_{ab}|\). The [pinned bond-cost definition](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L159-L183) specializes to \(1-u\cdot M_{ab}\) at candidate unit u. Whenever \(M_{ab}\ne0\) the unique minimizer is \(u_{ab}=M_{ab}/|M_{ab}|\), with minimum \(\gamma_{ab}\). If the cloud mean is zero, all u minimize; therefore the proved uniqueness on the best branch excludes that case. On the best branch the bond tag has no effect on the predicted quaternion, so the actual likelihood uses \(e^{c v\cdot u_{ab}}\); fallback uses the weighted exponential of its cloud.

At a best corner the ratio of fallback to best likelihood is \(E_w e^X\) with \(X=c\,v\cdot(Q_{ab}-u_{ab})\). Here \(|X|\le2c\), \(|E_wX|\le c\gamma_{ab}\), and \(E_w X^2\le 2c^2\gamma_{ab}\), since \(E_w|Q_{ab}-u_{ab}|^2=2\gamma_{ab}\). Jensen below and the Taylor upper bound with second derivative at most \(e^{2c}\) give
\[
 -c\gamma_{ab}\ \le\ \log E_w e^X\
       \le(c+c^2e^{2c})\gamma_{ab}.
\]
Thus for arbitrary actual branch choices among the four corners,
\[
 |\log(a_e/b_e)|\ \le\
 (c+c^2)\rho_F\rho_G
  +(c+c^2e^{2c})\sum_{\{a,b\ :\ \mathrm{best}\}}\gamma_{ab},
\]
also capped by \(4c\). Each best-corner \(\gamma_{ab}\) here is its actual cost, not an assumed numerical cutoff. The difference estimate charges the branch choice but does not differentiate through the discontinuous switch.

If all four use best and the **interpolated** means stay at norm at least \(\delta>0\), the normalized-mean formula applies as an algebraic interpolant. Its first derivative norm is at most \(\delta^{-1}\) and its second at most \(6\delta^{-2}\), by differentiating \(x/|x|\). This instead gives \(c(\delta^{-1}+6\delta^{-2})\rho_F\rho_G\). A sufficient check for the required norm bound is \(|M_{00}|-\rho_F-\rho_G\ge\delta\), by the triangle inequality on the same interpolation. Four nonzero corner means alone do not imply an interpolated lower norm.

Arithmetic exploration checked 2,400 fixed-seed quaternion-cloud examples at three c values; it included 1,514 all-fallback, 264 mixed, and 622 all-best corner selections at the chosen illustrative cutoffs. These checks test the formulas, not the distribution of actual Wilson cloud geometry. What remains is to bound these frame differences and costs under the **true** posterior, or to use a sign-sensitive estimate that does not need them small in a supremum. This does not control the separate fluctuating-input covariance or establish any physical decay rate.

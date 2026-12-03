# A volume-independent local holomorphic window for the full blocked trace score

**2026-11-30. Actual pinned Wilson history at fixed retained scale. A relative no-zero statement and exact local response formula, not a decay or uniform bound on the marked source norm.**

The [forced budget obstruction](2026-11-30-forced-score-finite-energy-no-go.md) rules out treating the signed covering sum as an arbitrary positive denominator with a finite-energy bound. The actual coarse likelihood has more structure than such a denominator: on any finite selected bond set its unmarked density has a uniform zero-free complex tube, directly from positive old-law and predictor weights. This gives a conditional formula for the derivative of the **full normalized actual score** without differentiating the flags or the predictor tag branches.

## Exact posterior formula in ambient quaternion coordinates

At the last retained step condition the coarse output outside a finite set D to W. Let X be the fine history and all final tags, \(Q_e(X)\) the predictor at e, and \(F(X)\) the actual normalized fine trace mark or packet. Given X the output noises are independent, by the [pinned block kernel](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L43-L72). In fundamental SU(2), the density in a physical unit quaternion \(v_e\) is a constant times \(\exp(c\,v_e\cdot Q_e)\), \(c=\beta_{m+1}\,\mathrm{penalty}\). Let \(\nu_W\) be the genuine posterior law of X given just W; the normalization of factors outside D is absorbed there. Use a bilinear dot product when analytically continuing selected output coordinates to \(z_e\in\mathbb C^4\):
\[
 Z_W(z)=\int\exp(c\textstyle\sum_{e\in D}z_e\cdot Q_e)\,d\nu_W,\quad
 M_W(z)=\int F(X)\exp(c\textstyle\sum_{e\in D}z_e\cdot Q_e)\,d\nu_W.
\]
These functions are entire in all finitely many coordinates at finite cutoff, since \(|Q_e|=1\) and F is integrable. Their real unit-quaternion ratio \(h_W=M_W/Z_W\) is exactly the physical coarse score. No complex-valued probability measure or continuation of the old predictor is used. For arbitrary real \(x\) in the ambient space the real tilted posterior \(\nu_{W,x}\) is well-defined, even though off the sphere it is only an algebraic tilt.

Let \(\delta=c\sum_e|\operatorname{Im}z_e|\) and \(x=\operatorname{Re}z\). Uniformly in W and the fine lattice,
\[
 \operatorname{Re}\tfrac{Z_W(z)}{Z_W(x)}
 =\int \cos(c\textstyle\sum_e\operatorname{Im}z_e\cdot Q_e)\,d\nu_{W,x}
 \ge\cos\delta\quad(\delta<\pi/2).
\]
The ratio therefore has a zero-free holomorphic tube with radius in the sum norm \(\pi/(2c)\). By the pinned positive coupling band one can choose a common radius at fixed m, independent of finer cutoff and period. The radius applies to the **actual positive likelihood denominator**, not separately to each rooted covering expression. Complexifying an actual link rotation can be done inside the same tube by its quaternion coordinate map.

In the same tube, putting \(h_W(x)=E_{W,x}F\) and using \(E_{W,x}(F-h_W(x))=0\) gives the relative estimate
\[
 |h_W(z)-h_W(x)|\le
 \frac{2\sin(\delta/2)}{\cos\delta}\,
 [E_{W,x}|F-h_W(x)|^2]^{1/2}.
\]
Only the weighted posterior fluctuation appears, not a volume-wide factor from inverse coarse density. This **does not** bound that fluctuation uniformly for the physically normalized fine mark or compare different distant regions.

## Local derivatives of the actual transported source

For a real perturbation \(u=(u_e)_{e\in D}\) let \(J_u(X)=\sum_e u_e\cdot Q_e(X)\). Differentiating the finite exact identity gives
\[
 \partial_u h_W(x)=c\,\operatorname{Cov}_{W,x}(F,J_u),\qquad
 \partial_v\partial_u h_W(x)=c^2\,\kappa_{W,x}(F,J_u,J_v).
\]
For the second formula the joint third cumulant is the expected product of the three individually centered variables. These are real output derivatives in fixed ambient perturbations; for a curved rotation there is the standard additional term from the second coordinate derivative. Every fixed additive counterterm on F cancels in the derivatives. The exact scalar factor of the [energy-direction formula](2026-11-30-pinned-scalar-terminal-projective-test.md) can be pulled out without assigning it a sign. These derivatives of the entire physical score do not imply differentiability of separately masked regular or forced summands. In particular apparent jumps in those pieces cannot be counted as independent contributions to the full score.

An exact two-component algebra test with baseline posterior masses \(1/3,2/3\), marks \(2,5\) and predictor direction \(+1,-1\) gives \(h=4\), derivative \(-4/3\); direct finite perturbation returned the same sign and value. An equal mixture of two antipodal predictors has complex partition factor \(\cosh(cz)\) along its axis and reaches a zero on the tube boundary \(|\operatorname{Im}z|=\pi/(2c)\). These check the generic no-zero geometry, not the existence of such a zero in the actual Wilson predictor law.

The useful remaining problem is the actual signed covariance in this posterior for distant supports, uniformly in the original physical normalization. One may now test it using bounded local likelihood statistics without differentiating masks, but neither analyticity nor boundedness of the perturbing statistic proves spatial screening. No forced-component decay or mass gap is claimed.

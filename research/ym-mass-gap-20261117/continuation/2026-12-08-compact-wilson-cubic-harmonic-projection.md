# Only the exterior harmonic mean carries the leading compact Wilson gradient commutator

December 8 UTC · C/D1. This refines the [compact gradient contact reduction](2026-12-08-compact-wilson-covariant-gradient-contact-reduction.md). A generic deterministic quartic bound has already failed. Under the original Wilson conditional law on a fixed cavity, there is a sharper *signed* description: the surviving thermal cubic is an explicit determinant of three exterior-induced harmonic curvatures. No averaging over the exterior is inserted.

## Exact ordered Wilson transports

Use the same shifts T_i, imaginary plaquette F_ij and wedge/contraction conventions. Fix distinct i,j,k, basepoint x and y=x−e_j. The two paths for [T_i,T_j^{-1}] have quaternion transports from x+e_i−e_j back to x given by A=U_i(x)U_j(y+e_i)^{-1} and B=U_j(y)^{-1}U_i(y). Hence Q=AB^{-1}=U_j(y)^{-1}P_ij(y)^{-1}U_j(y). In particular Im Q=−(T_j^{-1}F_ij)(x). With Z=(T_j^{-1}T_iF_jk)(x), the (i,j,k) contribution to the pointwise commutator pairing F·R_U F is F_ik(x)·(Ad_Q−I)Z.

For Q=(r,p), exact unit-quaternion algebra gives (Ad_Q−I)Z=2r(p×Z)+2p×(p×Z). Since 1−r=|Q−1|²/2 and |p|≤1, the substitution 2(p×Z) costs at most 3|Q−1|²|Z|. Thus, defining det(X,Y,Z)=X·(Y×Z), the actual compact commutator at x is
```
R(x) = -2 sum_(distinct i,j,k)
           det(F_ik(x), (T_j^(-1)F_ij)(x), (T_j^(-1)T_i F_jk)(x)) + E(x),
|E(x)| <= 3 sum_(distinct i,j,k) |P_ij(y)-1|² |F_ik(x)| |F_jk(y+e_i)|.
```
Indices i=j have zero commutator; k=i,j have zero antisymmetric component. No path is replaced by identity here and no site translation of the three input values is made. On compatible actual Wilson pages with the established bare moments, Hölder gives ||E||_p≤C_p β^{-2}. The cubic itself has ||R||_p≤C_p β^{-3/2}. This is the same tangent convention as the prior contact identity; in the spatially coherent three-color example its leading term is +96t^6.

## Fixed cavity: original Wilson expectation with retained forcing

Take a fixed H≥4 as in the [verified original-exterior Dirichlet chart](2026-12-02-actual-periodic-conditioned-wilson-gaussian-chart.md) and an x with the full stencil inside, with chart gauges chosen as there. Let ℋ be the original exterior of this cavity. On the chart's good boundary event, in the linear Gaussian comparison the three-color plaquette field W=√β(d_int A+b) has exact conditional mean h=√β(I−P)b, P the real orthogonal projection onto im d_int, and covariance P⊗I₃. This accounts for the boundary faces as well. Define
```
J_h(x)= -2 sum_(distinct i,j,k) det(h_ik(x), h_ij(x−e_j), h_jk(x+e_i−e_j)).
```
Set J_h=0 on the rare bad boundary event; no local configuration is assigned a zero observable. Then for each fixed finite p≥1 on the same pages,
```
|| E[β^(3/2) R(x) | ℋ] - J_h(x) ||_p <= C_(H,p) β^(-1/2).
```
The norm is over **actual** exteriors, not a supremum over forcing. Constants are independent of the ambient periodic size at this fixed cavity size.

Proof. Write t=√β times the maximum of the magnitudes of the free and fixed boundary logs in this chart, and B=√β times the maximum of the fixed boundary log magnitudes. For the comparison Gaussian E_G[(1+t)^m]≤C_(H,m)(1+B)^m by the fixed finite-dimensional covariance and affine mean estimates. On the good event all moments of B averaged over the **original** exterior law are bounded at fixed H by the boundary tree chord bound and original bare plaquette moments. On the chart of radius r=β^{-2/5}, the logarithm of the unnormalized density ratio (with the constant Haar factor removed) is bounded by C_H[β^{-1/2}t³+β^{-1}t²], and is uniformly o(1) there. This follows from the finite product expansion of each action plaquette and the Haar Jacobian. One may retain the displayed polynomial in the exponential-difference estimate, because its deterministic upper bound on the chart is o(1). For the chart-restricted normalizers, integrating that inequality gives their normalized difference bounded by C_H β^{-1/2}(1+B)^3 plus Gaussian tail. The ratio is bounded away from zero. The identical density comparison for a degree-three polynomial in W therefore costs at most C_H β^{-1/2}(1+B)^6 plus tails. All actual and Gaussian outside-chart terms for this fixed polynomial are exponentially small up to polynomial factors: use the earlier conditional actual and Gaussian tail bounds, bounded compact observed curvature, and Gaussian moments. This proves the weighted moment comparison without using total variation alone.

Each scaled compact curvature in the ordered product differs from the corresponding linear field W at its own shifted site by at most C_H β^{-1/2}t² on the chart, including the error from replacing the short transports by the linear chart frame. Each of the actual or linear scaled factors has magnitude at most C_H t there. Telescoping the product costs at most C_H β^{-1/2}t^4. The global remainder above costs O(β^{-1/2}) after scaling, also after conditional expectation by Jensen. On the rare bad boundary event the ambient L^p bound follows from the original higher L^{2p} moment of β^(3/2)R and the exponentially small boundary probability. This proves the claimed scale of the weighted comparison. In the conditional Gaussian determinant, all centered cubic terms vanish; every two-fluctuation term has a color contraction ε_abc δ_ab, ε_abc δ_ac or ε_abc δ_bc. They all vanish even if the site arguments have highly correlated fluctuations. Consequently the Gaussian expectation is exactly J_h. This last cancellation is stronger than an unconditional zero-mean assertion: it preserves all three forced means.

For G exterior measurable with finite L²,
```
Cov(β^(3/2)R(x),G) = Cov(J_h(x),G) + O_H(β^(-1/2)||G-EG||_2).
```
For two such cavities with no face meeting both sets of free links, condition on the exterior of their union: the Wilson action separates exactly into the two free-link blocks. The conditional means are those of their separate cavity problems since all incident boundary links are retained. Thus the original-law covariance of the two scaled compact commutators equals the covariance of the two harmonically forced determinants up to an absolute O_H(β^{-1/2}), using the L² comparison and bounded moments for both. This does not assert that the two determinants, or their exteriors, are independent.

## Nonvanishing and physical limits

A constant closed and co-closed linear two-form restricted to the cube can be induced by affine link logs with exterior values fixed. Co-closedness on every free edge is exact: opposite incident faces in each transverse direction occur in pairs, because such an edge has an interior endpoint. Thus if the boundary is taken from this field the Dirichlet mean of the scaled Gaussian curvatures is precisely that constant two-form. In compact language, setting the boundary links to the exponentials of the affine logs divided by √β produces these means to o(1), because at fixed H the boundary tree products linearize to the corresponding gauge transformation. Take f_12=e₃, f_13=−e₂, f_23=e₁ in color space and all other independent pairs zero. The six contributing triples each have determinant −1, giving J_h=12. This is a supported boundary test of the formula, not a lower bound on that event or its covariance in the ambient law. A one-color Maxwell or commuting field makes the determinant identically zero and therefore cannot verify the needed suppression in the compact theory. Zero mean in a flat chart and signed Gaussian pair cancellation do not dispose of the retained determinant.

Only the specified commutator has been projected, not the directional gradient term or the full native stress trace. The scale β^(3/2) here is thermal, not the physical normalization of the native source. The fixed windows shrink physically. In particular no scale-uniform covariance bound for the original harmonic determinants, inverse moment, or mass gap follows. The analytic target is now the covariance of the actual signed determinant exterior means, or a literal native-source identity that cancels them with the same normalization. For broader context see [Chatterjee's weak-coupling free-energy analysis](https://arxiv.org/abs/1602.01222); a free-energy expansion is not this retained exterior pairing.

Verification: 3,840 each of quaternion path/sign, global remainder, and local gauge-invariance checks; 61,440 integer Wick nodes with 120 distinct mean/covariance inputs; exact noncommuting co-closed boundary example. The chart comparison is an analytical estimate, not verified by simulating the ambient law. Separate mathematical review pending.

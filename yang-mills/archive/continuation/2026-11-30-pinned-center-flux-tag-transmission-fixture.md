# A center-flux configuration has definite transmission in the native tag edge

**2026-11-30. Exact configuration of the actual SU(2) frame/predictor formula. A deterministic obstruction, not a typical Wilson estimate.**

The [connector bound](2026-11-30-pinned-connector-cross-ratio.md) improves the worst-case estimate when the actual frames are close. To test whether native eligibility alone makes them close, consider the following center-valued field on a nonwrapping box containing the two endpoint patches and connecting paths. Only the local pattern is imposed, so no parity constraint on the full periodic torus is needed.

Set every fine link in direction 0 to I and set links in spatial directions \(j=1,2,3\) to
\[
 U_j(x)=(-1)^{\sum_{1\le i<j}x_i}I .
\]
Every elementary face in spatial directions has holonomy \(-I\), and those involving direction 0 are flat. The endpoint coarse sites are neighbors along axis 0, so their identical native input patches see the same formulas in local coordinates, and all connector transports between them are I. Write R for the native fine patch radius. The [native strict minimizing test](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L97-L155) fails at both endpoints if the actual frame cutoff \(t\le2\), by the central-face witness. All fallback tags are eligible if the actual axial factor is at least \(2/(3R)\). Indeed with \(n=2R+1\), the axial cost is at most \(2\cdot4(n-1)n^3\), while facesum is \(2\cdot3(n-1)^2n^2\); divide by \(n\) times facesum to get \(4/[3(n-1)]\). Use strict inequalities \(t<2\) and axial factor \(>2/(3R)\) for robustness to perturbations. These are explicit premises, not extracted numerical values of the selected pin.

## Two allowed choices and all four native predictors

At each endpoint choose the same pair of tags:
1. Basepoint \(e_3\) with spatial coordinate order \(1,2,3\).
2. Basepoint \(e_2\) with spatial coordinate order \(3,2,1\).

The position of axis 0 in each order is immaterial in this field. For tag based at r, the ascending path parity for r to x is \(\sum_{i<j} x_i(x_j-r_j)\), because all earlier coordinates have already been updated. For the descending path it is \(\sum_{i<j} r_i(x_j-r_j)\). Anchoring both frames at 0 removes the constant. With the specified r for each order, their relative frame value is
\[
 F_1(x)F_2(x)^{-1}
   =(-1)^{x_1x_2+x_1x_3+x_2x_3+x_1+x_2+x_3}I .
\]
The diagonal clouds are identically I by the identical endpoint frames. The two off-diagonal clouds are identically equal as functions of the offset x, taking the above signs. With the [actual J-fold block weight](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L49-L96), coordinate parities \(z_i=(-1)^{x_i}\) are independent and have common mean a with \(|a|=L^{-J}\). The off-diagonal sign polynomial is \((z_1z_2+z_1z_3+z_2z_3-1)/2\), as a direct table on the eight parities verifies. Thus its mean is \((3a^2-1)/2<0\) for the native odd \(L\ge3,J\ge4\).

At observed output \(v=I\), omit the common noise factor. The diagonal best likelihood is \(e^c\) since minimum cost is zero. If the off-diagonal cloud uses the minimizing predictor, its mean direction is \(-I\) and its likelihood is \(e^{-c}\). If it uses fallback, its likelihood is \(\cosh c+\frac12(3a^2-1)\sinh c\le\cosh c\). Therefore either native decision yields the explicit actual log cross ratio
\[
 \log(a_e/b_e)\ \ge\ 2(c-\log\cosh c)>0.
\]
Here \(a_e,b_e\) are the replicated edge factors and c is the actual positive noise strength. The estimate does not need a numerical predictor cutoff, and the lower bound persists on a small open neighborhood with the strict frame and eligibility margins: the diagonal predictor stays best; each of the two possible off-diagonal formulas is continuous nearby, and the estimate holds with a slightly smaller margin whichever branch is selected. For fixed retained scale and strict parameter premises this open cylinder has positive probability under the actual positive coarse-history law, including on the fine posterior at fixed V in the corresponding output neighborhood. This is a positivity statement, not a lower bound that remains useful for many arranged patches or arbitrary V.

Exact link-walk replay checked 729 offsets, including negative indices, and checked the parity-weight mean at nine pairs of L,J. The fixture shows that a uniform small-transmission claim cannot follow solely from allowing only eligible axial tags in rough patches, under the stated native bounds. Neither this positive local edge transmission nor even extensive fallback proves a lower bound on trace propagation. A useful next estimate has to weigh such edges under the actual posterior and control the separate fluctuating-input response. No change to cutoffs, kernel, or research phase is made.

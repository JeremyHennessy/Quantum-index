# The connected two-plaquette terms in compact energy matching

This extends [the one-plaquette nonlinear calculation](2026-12-01-single-plaquette-nonlinear-energy-mismatch.md) at zero spatial coupling and fixed temporal coupling. It identifies which terms are genuinely connected at second spatial order. It supplies neither an isotropic expansion nor a physical stress bound.

Let \(H\) be a finite sum of fundamental plaquette traces \(\chi_1\), so at zero spatial coupling \(K H=kH\), \(k=r_1^4\), where \(r_j=I_{j+1}(\beta)/I_1(\beta)\). For a nonconstant eigencomponent \(Y_\ell\) of \(H^2\) with kinetic eigenvalue \(\ell\), the previous second-order perturbation gives its coefficient times the same scalar formulas:
\[
D(k,\ell)=\frac{\ell-k^2}{2(1-k)^2(1-\ell)},\quad
p(k,\ell)=\frac{\ell-k^2}{1-k},
\]
\[
R(k,\ell)=-\frac{\beta}{2}\big[(1-\ell^2)\partial_\beta D-
   (\partial_\beta A)p(k+\ell)\big]+c_0p,\quad
A=\frac{1+k}{2(1-k)},\quad c_0=\frac{\beta k'(1+k)}{2k(1-k)}.
\]
Indeed all terms at order two use \(H^2\), \(K H^2\), or the action of the first derivative of \(P_\gamma\) on H. The source of each is projected onto the same kinetic eigenspace; after centering, the constant equation is separate. Thus a slice correction \(-\gamma^2 R(k,\ell)Y_\ell/\ell\) kills that endpoint component to this order.

## Disjoint and overlapping cases

If two plaquettes share no edge (even if they touch at a vertex), the product has eigenvalue \(\ell=k^2\) by the independent temporal link convolution. Then both D and p vanish identically as functions of \(\beta\), including their relevant derivatives, so the **cross coefficient** R is zero exactly for all \(\beta>0\). This is a linked cancellation in the vacuum endpoint correction, not independence of these plaquettes at nonzero spatial coupling.

If two distinct squares P and Q share one edge, write their traces as \(\operatorname{tr}(AU)\) and \(\operatorname{tr}(U^{-1}B)\) along the common link. The spin-zero projection on that link is
\[
\int\operatorname{tr}(AU)\operatorname{tr}(U^{-1}B)dU=\frac12\operatorname{tr}(AB).
\]
This is fundamental matrix orthogonality; \(\operatorname{tr}(AB)\) is the six-edge boundary-loop trace. Therefore the cross term \(2\chi_1(P)\chi_1(Q)\) in \(H^2\) decomposes into the perimeter trace \(Y_0=\operatorname{tr}(AB)\) with \(\ell_0=r_1^6\), and \(Y_2=2\chi_1(P)\chi_1(Q)-Y_0\) with \(\ell_2=r_1^6r_2\). This uses the \(1\otimes1=0\oplus2\) rule on the shared link, with independent defining-representation factors on the six others. Neither channel vanishes as a function (at identity their values are 2 and 6). For a planar pair the perimeter is a rectangle; a bent pair gives the same eigenvalue with a different six-edge boundary. The result can be isolated with exactly two spatial terms or by independent coupling tags, so it does not assume an unresolved sum over all orientations.

## The perimeter cannot be omitted

For small positive temporal \(\beta\), \(r_1=\beta/4(1-\beta^2/24+O(\beta^4))\), \(r_2=\beta^2/24(1-\beta^2/16+O(\beta^4))\). The expression for R has small-k and small-\(\ell\) leading term \(\beta\ell(2k'/k-\ell'/\ell)/4\) after the contributions from \(k^2\) cancel; the remainder has size \(O((\ell+k^2)(k+\ell))\) here because the logarithmic derivatives weighted by \(\beta\) are bounded. Thus
\[
R(k,\ell_0)/\ell_0=\tfrac12+O(\beta^2),\qquad
R(k,\ell_2)/\ell_2=-\beta^2/96+O(\beta^4).
\]
For the second ratio use \(2k'/k-\ell_2'/\ell_2=2r_1'/r_1-r_2'/r_2=-\beta/24+O(\beta^3)\). Both cross channels therefore require separate terms for sufficiently small temporal coupling, and the perimeter coefficient remains order one in the matched operator even though its observed endpoint amplitude tends to zero. They cannot be reproduced by only reweighting the single-plaquette first or second character.

The orthogonality contraction was independently checked in 64 exact quaternion cases with the eight signed coordinate axes on \(S^3\), which integrate this degree-two link polynomial exactly. Direct Bessel evaluation at seven couplings between 0.05 and 4 returned \(R(k,\ell_0)/\ell_0\) from 0.499896 to 0.248354, and exact zero residual when substituting \(\ell=k^2,\ \ell'=2kk'\). The rigorous nonzero claims near zero use the expansions, not those samples.

**Boundary of this branch.** This establishes second-order linked locality only in an anisotropic expansion at a fixed temporal cutoff. Higher orders can grow clusters and require inverse kinetic multipliers on those clusters, and the analytic radius may shrink as \(\beta\) grows; this calculation gives no uniform passage to \(\gamma=\beta\to\infty\). The Gaussian benchmark, scalar failure and first connected correction are now distinguished. Pivot back to a proof target for the actual isotropic model rather than counting more strong-coupling diagrams without a uniform locality mechanism.

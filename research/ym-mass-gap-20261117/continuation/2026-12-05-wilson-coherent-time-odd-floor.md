# Actual coherent Wilson profiles defeat uniform time-odd circulation cancellation

December 5, 2026 UTC · Track A C/D1 · base 447cb5383dc42d0af682dcc7df0d421e862b495a.

The [literal two-pulse energy result](2026-12-05-wilson-closed-seam-literal-energy.md) cancels the polynomial term in the time-odd crossing energy at prescribed flat side profiles. This fails on a coherent class of actual compact profiles, even though the change at **each** side edge tends to zero in thermal units. We compute the induced second covariance term from the retained common frame and show it cannot restore cancellation. This is a conditional countercontrol to a uniform mechanism, not an ambient statement.

## Normalized law with a collective increment

Use the same simple m-cycle, full pulses, original compact kinetic steps and period, and consider profiles \(a=b=0,\ \ell_e=u/\sqrt m,\ \rho_e=v/\sqrt m\) at every oriented edge, where u,v are fixed color vectors. In the actual side charts these are realizable by taking the initial side edges flat, with the time-one edges the prescribed transported matrices. This changes the time-one side circulations; there is no claim that the true side law concentrates on these histories. Let
\[
 W(H)=|u-\mathrm{Ad}_H v|^2,\quad d_e=(u-\mathrm{Ad}_H v)/\sqrt m.
\]
The whole profile difference d is in the constant-edge space P. In the [affine Gaussian kernel](2026-12-05-wilson-closed-seam-two-pulse.md) this puts mean zero on the first pulse z and mean d on the second pulse y, and gives the normalized root frame law \(d\omega(H)=Z^{-1}e^{-W(H)/2}\,dH\). The fluctuations conditional on H have exactly the covariance blocks of the flat case: writing \(G=(2I+AA^\ast)^{-1}\), the off-diagonal blocks at e≠f are \(s=-G_{ef}-1/(2m)\) at each same time and \(t=G_{ef}-1/(2m)\) between times. The affine shift changes the means without changing these covariances.

Use the literal centered-by-covariance time-odd energy \(S_e^-=X_e^0-X_e^1\), for nonclosing edges as in the previous batch. For the Gaussian computation, the conditional mean is \(-W/(2m)\) at every edge. The fourth moment rule ([Isserlis](https://academic.oup.com/biomet/article-abstract/12/1-2/134/193428)) gives the flat Wick part \(6G_{ef}/m\) and an added linear-in-fluctuations covariance \(sW/m\); there is no mixed linear contribution because the first pulse's mean is zero. Taking the actual tilted frame average and including—not discarding—the covariance of the conditional means yields
\[
 \operatorname{Cov}_G(S_e^-,S_f^-)
  =(6-\mathbb E_\omega W)\frac{G_{ef}}{m}
   +\frac{\tfrac14\operatorname{Var}_\omega W-\tfrac12\mathbb E_\omega W}{m^2}.
\]
The second term includes a positive quantity from correlated frame means. Its entire coefficient is nevertheless strictly negative for any fixed pair u,v not both zero. In particular if \(v=0\) it reduces to \(-|u|^2/2\) exactly.

For completeness put \(h=|u||v|\), \(B=|u|^2+|v|^2\). If \(h>0\), \(W=B-2h x\) for the adjoint-angle variable x; the tilted x density is proportional to \(e^{hx}\) on \([-1,1]\). Twice differentiating the elementary normalization \(2\sinh h/h\) gives \(\mathbb E W=B-2h\coth h+2\) and \(\operatorname{Var}W=4(1-h^2/\sinh^2h)\). Thus the coefficient is
\[
 -\tfrac12(B-2h)+
 \frac{h(1-e^{-2h})/2-h^2}{\sinh^2 h}<0,
\]
using \(B\ge2h\) and \(1-e^{-2h}<2h\). The h=0 case follows directly from constant W. This does not misuse nonnegativity of the spectral measure: it is a spatial cross-covariance of distinct energy probes under a specified side-history condition.

## Persistence in the compact cycle and limits

The [marked compact comparison](2026-12-05-wilson-closed-seam-literal-energy.md) applies unchanged to these profiles. The per-edge prescribed increments are bounded (in fact \(O(m^{-1/2})\)); each Gaussian conditional mark has bounded moments from the same covariance and bounded means, and the frame contribution is normalized with factor bounded below by \(e^{-(|u|+|v|)^2/2}\). This preserves the normalization comparison and the \(\beta\)-polynomial treatment of exceptional energies, with total error \(O(\beta^{-1/4}+\eta)\). At \(\operatorname{dist}(e,f)\ge m/4\), the massive scalar resolvent \(G_{ef}\) of the seam difference is exponentially small in edge count. For \(m\to\infty\), \(m\le\beta^{1/32}\), \(\eta=o(m^{-2})\), the actual compact odd covariance therefore equals the negative coefficient divided by \(m^2\) plus \(o(m^{-2})\). The observable is the true plaquette energy difference, not a formal derivative of the limiting kernel. The simple \(v=0\) case also allows a fixed nonzero chord log a on the first side, \(b=0\): now the two means on each edge are \(c=a/m\) and \(c+d\), and the same linear calculation gives \(-G_{ef}|2c+d|^2-|d|^2/(2m)\). The negative coefficient survives this mismatch as well.

An internal referee checked the normalized Wick formula, the coherent example and the original-period compact error. The [fixture](verify-wilson-coherent-time-odd-floor.mjs) checks 128 angular moments, 64 signs, and 1,344 covariance identities against direct quadrature. These checks are not peer review. The result falsifies a uniform time-odd cancellation across admitted coherent side histories. It neither measures their actual probability nor controls their contribution to the complete signed, physically normalized source. The calculation still has a Gaussian comparator. Pivot away from flat-profile symmetry as a standalone mechanism; an ambient source-weighted estimate or different interacting mechanism remains necessary for the inverse moment.

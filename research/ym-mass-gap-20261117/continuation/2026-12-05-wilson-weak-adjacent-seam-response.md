# The actual weak adjacent Wilson seam transmits a rank-one neutral response at quadratic strength

December 5, 2026 UTC · Track A C/D1 · base 2e22cf6719a003915118a78b9af361de00de852e. Keep both fully interacting interiors and the original temporal kinetics and period of the [exact two-pulse interface](2026-12-05-wilson-full-strength-two-pulse-neutral-seam.md). Restore a single seam face at two adjacent times with strength \(g\to\infty\), \(q=g/\beta\to0\). In the true coupled law all signed square-integrable bulk marks have a first connected term of rank one, of scale \(q^2\), plus a uniform \(O(q^3+\eta)\) residual. The retained staple scalars from the [preceding batch](2026-12-05-wilson-two-pulse-retained-staple-covariance.md) have a nonzero coefficient. This is a weak relative magnetic seam result, not physical bulk propagation or a fixed full-strength interface estimate.

## Exact compact kernel and coupled label distribution

Use thermal energies \(x=\beta(1-\operatorname{Re}L)\) and \(y=\beta(1-\operatorname{Re}R)\) of the adjacent interior temporal rectangles. Let \(d_n=n+1\), \(r_n(u)=I_{n+1}(u)/I_1(u)\), and \(f_n(x)=\chi_n(L)/d_n\); define \(a_n=n(n+2)/3\). Normalize the exact opened radial kernel by its value at x=y=0, which does not change any tilted probability. Then the prior character calculation gives
\[
 K(x,y)=\mathbb E_{\pi}[f_n(x)f_n(y)],\qquad
 \pi(n)=\frac{d_n^2 r_n(g)^2 r_n(\beta)^2}
              {\sum_{j\ge0}d_j^2 r_j(g)^2 r_j(\beta)^2}.
\]
It is positive and at most one. The relative comparison to the original normalized two-pulse side law costs \(\eta=O(\epsilon_{N-1}+m\epsilon_N)\) as before, with no factor \(e^{2g}\). The side laws in the opened product remain fully interacting before this tilt.

The character is the average of \(\cos(m\theta)\) over \(m=-n,-n+2,\ldots,n\), with mean \(m^2=a_n\) and \(x/\beta=1-\cos\theta\). Taylor plus \(\theta^2=2(1-\cos\theta)+O((1-\cos\theta)^2)\) on \([0,\pi]\) proves the global estimates
\[
 |f_n-1|\le C(n+1)^2x/\beta,\qquad
 f_n=1-a_nx/\beta+R_n(x),\quad |R_n(x)|\le C(n+1)^4x^2/\beta^2 .
\]
For the label control use the [Bessel recurrence and integrals](https://dlmf.nist.gov/10.29): \(I_j/I_{j+2}\ge1+2(j+1)/g\) from \(I_j-I_{j+2}=2(j+1)I_{j+1}/g\) and \(I_{j+1}\ge I_{j+2}\). The latter follows as well from \(I_{\nu+1}/I_\nu\) being the tilted mean of t∈[-1,1] in the integral of \(g^{-\nu}I_\nu(g)\). Multiplying along the parity ladder and lower-bounding the sum of logs gives \(r_n(g)\le C\exp[-c\min(n^2/g,n)]\) for \(g\ge1\). Specifically for n≤g the log terms are bounded below by a fixed multiple of j/g; for n≥g the final fixed fraction of indices has logs bounded below by a positive constant, adjusting finitely many low values.

For \(n/\sqrt g\to u\), the [integer Bessel integral](https://dlmf.nist.gov/10.32.E3) and the change \(\theta=v/\sqrt g\) give \(r_n(g)\to e^{-u^2/2}\) by Gaussian domination, uniformly in bounded u. Also \(r_n(\beta)\to1\) there (same integral, \(n/\sqrt\beta=O(\sqrt q)\)). The parity bound dominates all rescaled moments in the Riemann sums. In particular \(\mathbb E_\pi(n+1)^{2j}\le C_j g^j\), and under \(\pi\), \(n/\sqrt g\) converges in all polynomial moments to density proportional to \(u^2e^{-u^2}\) on the positive axis. Its squared radius has mean and variance \(3/2\). Consequently
\[
 \frac{\operatorname{Var}_\pi(a_n)}{g^2}\longrightarrow \frac16 .
\]

## Connected normalization and a rank-one leading response

Let \(A(x)=\mathbb E_\pi f_n(x)=K(x,0)>0\), and \(\Gamma(x,y)=\operatorname{Cov}_\pi(f_n(x),f_n(y))\), so \(K=A(x)A(y)+\Gamma\) exactly. Uniform original side moments give \(\|A-1\|_2\le C q\). The linear pieces of the Taylor estimates give
\[
 \Gamma=\zeta xy+O_{L^2(\mu_L\otimes\mu_R)}(q^3),\qquad
 \zeta=\operatorname{Var}_\pi(a_n)/\beta^2 .
\]
Each mixed Taylor term costs \(q^3\) from the sixth label moment and the product \(xy^2+x^2y\); the double remainder costs \(q^4\) with the eighth moment and \(x^2y^2\). Thus the estimate uses original-law thermal moments, not a cap for each exterior.

Take real signed F and G on the respective entire sides. Center each under its rank-one tilted marginal \(A(x)\mu_L/\mathbb E_{\mu_L}A\) or \(A(y)\mu_R/\mathbb E_{\mu_R}A\). The rank-one part of the kernel then has zero connected covariance and zero linear term with both marks centered. Its two marginal normalizers are \(1+O(q)\), and the remaining kernel has norm \(O(q^2)\); thus the joint normalizer is \(1+O(q)\). Replacing the rank-one-centered marks by base-centered marks in the leading coefficient costs \(O(q^3)\) by Cauchy–Schwarz and the \(O(q)\) marginal tilt. The product of residual mean shifts costs only \(O(q^4)\). A relative original-period error \(O(\eta)\) contributes \(O(\eta)\|F\|_{2,L}\|G\|_{2,R}\) to the connected covariance, since \(K\le1\) and the joint normalization is bounded below. This proves
\[
 \operatorname{Cov}_{\rm actual}(F,G)
 =\zeta\,\operatorname{Cov}_{L}(F,x)\operatorname{Cov}_{R}(G,y)
  +O(q^3+\eta)\|F\|_{2,L}\|G\|_{2,R},
 \qquad \zeta\sim q^2/6 .
\]
There is no change to the physical transfer clock. In particular if either baseline scalar response vanishes, the transmitted covariance is \(O(q^3+\eta)\) even for moving supported marks.

## The retained scalar has a real leading response

The previous \(\ell\) nonconcentration proof gives \(\operatorname{Var}_{L}\ell\ge c\) in the unmodified side law as well, without tilting. Setting s=0 in the [actual conditional bath formula](2026-12-05-wilson-damped-boundary-staple-response.md) gives \(\mathbb E[x\mid\mathcal E]=3/(2d)+\ell/d+O_{L^2}(\beta^{-1})\) using its same cap and uniform moments. Thus \(\operatorname{Cov}_{L}(\ell,x)\ge c'\), and similarly on the right. The true two-pulse covariance of the exterior-only \(\ell\)'s is bounded above and below by positive multiples of \(q^2\) whenever \(\eta=o(q^2)\). No claim of an asymptotically universal side response is made.

This isolates the quantity which must decay for a remote complete source: its original bulk covariance with the boundary thermal deficit, or with the retained predictor when the source avoids the temporal link. A near-rank-one weak connector supplies no decay of either bulk response. Extrapolating the weak coefficient to \(g=\beta\), replacing many shared boundaries by independent channels, or assigning this positive local signal to the full signed physical stress trace would be invalid. The missing inverse moment remains unpaid.

Independent internal referee checked the all-label Bessel domination, normalized covariance expansion and retained mark response. [Numerical checks](verify-wilson-weak-adjacent-seam-response.mjs): 65,448 Taylor checks, 646 label-tail checks, 178 scaled Bessel checks, and five variance estimates tending toward \(1/6\). These corroborate the derivation; they are not a physical or external-review claim.

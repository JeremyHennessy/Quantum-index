# Actual Wilson full-link innovations have an unguarded physical energy bound

**2026-12-02 | Research only | Parent 1b5fbfcef067627dcfd0bafdc8ad7f5da108f2f2.** This replaces the capped, good-exterior comparison for coherent rotor groups by a different uniform argument for the **full individual link variables**, including their radial and angular parts. It removes the exceptional-event sum entirely at polynomial cost in \(\beta\). It does not control the conditional means or identify a general signed transfer matrix with a multiplication probe.

## A global two-link channel bound, even at weak staples

For arbitrary vectors \(|S|,|B|\le5\) consider the actual conditional two-spin density on two unit quaternions,
\[
 d\gamma(x,y)\ \propto\ e^{\beta(S\cdot x+B\cdot y+x\cdot y)}\,dH(x)dH(y).
\]
We prove for every \(f(x)\) in the corresponding \(L^2\) marginal
\[
   \operatorname{Var}_\gamma f \le C(1+\beta)^4
                       E_\gamma\operatorname{Var}(f\mid y),
\]
with no lower bound on the external staples and no assumption on their mutual orientation.

The \(y\) marginal depends only on its projection \(z\) onto \(\operatorname{span}(S,B)\), of dimension \(k\le2\). Projected Haar has density proportional to \((1-|z|^2)^{(2-k)/2}\) on its unit ball, and the additional log weight is
\[
 \psi(z)=\beta B\cdot z+\log Z\!\left(\beta\sqrt{1+|S|^2+2S\cdot z}\right),
 \qquad Z(u)=2I_1(u)/u.
\]
This log weight is concave. Indeed, \(d\log Z/du=I_2(u)/I_1(u)=r_1(u)\), and its derivative with respect to the squared argument is \(r_1(u)/(2u)\), decreasing in \(u\). To see the latter fact directly, the [positive Bessel series](https://dlmf.nist.gov/10.25.E2) gives \(r_\nu(u)/u=\tfrac12 E_u[(K+\nu+1)^{-1}]\), with \(K\) having probabilities proportional to \((u^2/4)^k/(k!\,\Gamma(k+\nu+1))\). Increasing \(u\) tilts towards larger \(K\), proving monotonicity including the finite limit at zero. The squared argument is affine in \(z\). Also \(\psi\) is Lipschitz with constant \(C(1+\beta^2)\) by the same bounded ratio, even when \(S+y=0\). The case \(k=0\) is uniform Haar and needs no projection argument.

## Lifting a log-concave disk estimate to the real sphere

For \(\mu(dz)\propto e^{\psi(z)}(1-|z|^2)^{(2-k)/2}dz\), choose \(\delta=c/(1+\beta^2)\), \(\lambda=1-\delta\). The variance of \(g(z)\) is at most twice the variance of \(g(\lambda z)\) plus twice the mean squared difference. The pushed law on \(|z|\le\lambda\) is log-concave, has fixed bounded diameter, and its density there is at most \(C\) times the original density (inward Haar factor, bounded Jacobian and \(|\psi(z)-\psi(\lambda z)|=O(1)\)). The [diameter Poincaré inequality for log-concave densities](https://arxiv.org/abs/1207.0680) applied to this pushed law bounds the variance term by
\[
 C\delta^{-1} E_\mu[(1-|z|^2)|\nabla g|^2].
\]
For the difference, on each radial ray use weighted Cauchy–Schwarz between \(\lambda r\) and \(r\) with weight \(1-s^2\). Its inverse-weight integral is at most \(C\log(1+C\delta/(1-r))\). Reverse the radial order of integration: for a given \(s\), \(r\in[s,\min(1,s/\lambda)]\); the density \(e^{\psi(r\omega)}(1-r^2)^{(2-k)/2}r^{k-1}\) there is at most \(C\) times its value at \(s\) (the exponent on the boundary factor is nonnegative). Integrating the logarithm over an interval of length \(O(\delta)\) gives \(C\delta\), uniformly up to the rim. Therefore the difference term is bounded by \(C\delta E_\mu[(1-|z|^2)|\nabla g|^2]\).

Given \(z\) the orthogonal fiber is a uniform sphere of radius \(\sqrt{1-|z|^2}\) and dimension \(3-k\ge1\), with its usual Poincaré bound. The fixed-angular-coordinate lift \(z\mapsto(z,\sqrt{1-|z|^2}\,\omega)\) has derivative norm at most \((1-|z|^2)^{-1/2}\). Conditional Jensen, the weighted projected estimate and fiber variance therefore show
\[
 \operatorname{Var}_{\gamma_y} G \le C(1+\beta^2)E_{\gamma_y}|\nabla_{S^3}G|^2.
\]
For \(G(y)=E[f(x)\mid y]\), its derivative is the covariance with the actual score \(\beta x\cdot \dot y\). With \(|x|=1\), Cauchy–Schwarz gives \(|\nabla G|^2\le\beta^2\operatorname{Var}(f|y)\) by taking the supremum over unit tangent \(\dot y\). Total variance proves the two-link comparison. Prove first for smooth functions and pass by \(L^2\) approximation. Nothing in this proof restricts the pair to typical caps or takes an ambient Gaussian limit.

## True packed-link transfer consequence

Use the actual four-slice path around successive central slices \(U_0,U_1\), freeze the exterior endpoints, temporal connectors and inactive spatial links \(H\), and leave the same packing of independent **individual** spatial link variables free in each central slice. No spatial plaquette contains two active slots. In the frozen temporal frame the conditional law is exactly a product of the preceding pairs, even at rare or vanishing staples. The mean-zero maximal correlation is at most \(\sqrt{1-c(1+\beta)^{-4}}\) for each factor. Tensorization gives that same bound for arbitrary functions of the entire active \(U_0\) family tested against all active \(U_1\) variables: split the tensor product into constant and mean-zero factors. In particular the prefactor has no count loss.

In the actual stationary physical ground-state transfer, let \(K\) be normalized to have top value one, \(I\) the usual isometric embedding \(\psi\mapsto (\psi/\Omega)(U_0)\), and \(B_{\rm inn}=(1-E_H)I\). Predict using the same ground-transformed function on \(U_1\). This gives the exact form inequality
\[
 B_{\rm inn}^*B_{\rm inn}\le C(1+\beta)^4(1-K).
\]
There is **no rare term or exterior guard**. At physical energy \(\le E\) the squared innovation is at most \(C a(1+\beta)^4 E\|\psi\|^2\) for the full packed-link variables (radial and angular), not only shared coherent rotations. Conversely, for any paid path source \(J\) centered conditionally on \(H\), the dual form controls the inverse physical-energy moment of its vector \(I^*J\) by \(Ca(1+\beta)^4\|J\|^2\), with zero-energy part absent. This uses \(1-e^{-aE}\le aE\); it does not identify the normalized trace with such a centered source.

On the same actual finite periodic Wilson page the predictor is a multiplication function \(F(U_1)\) instead, and
\[
 \|(1-E_H)F(U_0)\|^2 \le C(1+\beta)^4 D_P(F).
\]
The [true periodic difference formula](2026-12-02-actual-periodic-coherent-innovation-difference-form.md) makes \(D_P(F)\) the matrix form with weight \(2w_{ij}(1-e^{-ad})(1-e^{-(P-a)d})/(1+e^{-Pd})\) on the transition difference \(d\), at all common absolute thermal energies. It yields a corresponding dual quotient bound on the multiplication-probe image, not on all balanced Hilbert–Schmidt sources. The result here removes both its capped exceptional budget and its coherent-orbit restriction for the specified actual packing.

## Limits

The result suppresses the actual simultaneous local packed innovations in a physical low band even though individual radial endpoint changes can be large. It still leaves the conditional exterior means and any change of the unmarked links. Iterating across different packings would require quantitative control of the retained law, not just independent products under different fixed exteriors. The native complete scalar word is not a multiplication function or known centered on this exterior; no fixed-distance trace upper, D1, or mass-gap conclusion. The estimate can hold in a massless comparator and is not evidence against hidden neutral states.

Independent internal review checked the full-field logarithmic concavity, weighted sphere lifting, conditional derivative and true-law tensorization. [2,041 arithmetic checks](2026-12-02-verify-unguarded-packed-link-innovation.mjs) test the Bessel ratio and radial integral controls.

# Typical Wilson link sensitivity defeats the independent-redraw TV row test

December 18, 2026 UTC · Track A C/D1. In the native isotropic four-dimensional periodic SU(2) Wilson ensemble with every side at least four, consider adjacent links \(e,f\) in one common plaquette. Sample the exterior \(B=U_{\{e,f\}^c}\) under the original Wilson measure; conditional on \(B\) draw \(f,f'\) independently from their **true** single marginal under the two-link law. Define
\[
  I_{ef}(\beta)=\mathbb E_B\mathbb E_{f,f'\mid B}
    d_{\rm TV}\!\left(\mu_\beta(e\mid B,f),\mu_\beta(e\mid B,f')\right).
\]
This is a particular annealed influence, not a claim that independent redraw is an optimal coupling. Uniformly in the box and chosen neighboring pair,
\[
  I_{ef}(\beta)\longrightarrow
  \mathbb E[2\Phi(\chi_3/\sqrt{70})-1]\ \ge\
       \frac2\pi\arctan(1/\sqrt{70}).
\]
Consequently \(\liminf_{\beta\to\infty}\sum_{f\sim e}I_{ef}(\beta)\ge
18(2/\pi)\arctan(1/\sqrt{70})>1\). Avoiding the [extreme exterior witness](2026-12-18-wilson-single-link-influence-obstruction.md) by this direct equilibrium average does not yield a subcritical one-link TV row.

## Typical exteriors, uniformly without assuming all links small

Write the action deficiency \(W=\sum_p(1-u_p)\), \(u_p=\Re\operatorname{tr} U_p/2\), and \(Z(t)=\int e^{-tW}\) under product probability Haar. Let \(M\) be the number of sites; there are \(4M\) links. On the product of group caps of geodesic radius \(t^{-1/2}\) about identity, the metric triangle inequality puts each plaquette within \(4t^{-1/2}\) of identity; hence \(W\le CM/t\). Each cap has Haar mass at least \(ct^{-3/2}\) for \(t\ge1\). Thus \(\log Z(t)\ge-CM\log(2t)\) and \(\log Z(t)\le0\). Convexity gives
\[
 \mathbb E_\beta W=-(\log Z)'(\beta)\le 2[\log Z(\beta/2)-\log Z(\beta)]/\beta
 \le CM\log(2\beta)/\beta .
\]
Spatial/time translations act transitively in each fixed plaquette orientation even on rectangular tori; positivity pays each orientation separately by dividing the full sum by \(M\). For any fixed adjacent pair, every one of the eleven relevant plaquettes therefore has trace at least \(1-\delta\) with joint probability \(1-O(\log(2\beta)/(\beta\delta))\). No global near-flat gauge, independent plaquette hypothesis or growing-region bound was used.

Identify the group with \(S^3\) in \(\mathbb R^4\). Exactly conditional on the exterior, the density of the two link quaternions is proportional to
\[
 \exp\{\beta(a\cdot u+b\cdot v+u\cdot Rv)\},
 \qquad |a|,|b|\le5,\ R\in O(4).
\]
The five unshared plaquettes per link give its field; the common plaquette's left/right unit multiplications and possible conjugations are orthogonal, and there is just one shared plaquette. Rotate \(v\) by \(R\), so the interaction is \(u\cdot v\) and the second field is rotated with \(v\). TV is invariant under this change of integration variables. If the above eleven-plaquette event holds for the current sample, the realized \(u,v\) satisfy \(a\cdot u,b\cdot v\ge5(1-\delta)\), \(u\cdot v\ge1-\delta\) in the rotated variables. Thus \(|a/5-u|,|b/5-v|\le\sqrt{2\delta}\) and \(|u-v|\le\sqrt{2\delta}\). The exterior-measurable consequence is that \(a,b\) are within \(O(\sqrt\delta)\) of a common length-five vector, uniformly after joint orthogonal rotation. With \(\delta=\beta^{-1/3}\) this holds except on probability \(o(1)\). The argument does not condition on the good plaquettes to define the two-link law.

## Native two-link Laplace comparison and TV of two product lifts

At the limiting aligned fields \(a=b=5p\) the unique maximum is \((p,p)\); the upper bound \(5+5+1\) is saturated only there. In orthonormal local tangent frames chosen with common limiting axes, the negative Hessian is
\[
 Q=\begin{pmatrix}6&-1\\-1&6\end{pmatrix}\otimes I_3.
\]
Indeed the field contributes \(5/2\) times each square and the common plaquette contributes \(|x-y|^2/2\). Near alignment, a uniformly small chart around the limiting maximum remains strictly concave, has a unique interior maximum by the implicit function theorem, and has a uniform energy deficit outside that chart by compactness. Center at the **actual** maximizer, not at \(p\): exterior offsets need not be \(o(\beta^{-1/2})\). In radius-scaled tangent coordinates \(x,y\) (multiply original local displacements by \(\sqrt\beta\)), Taylor's formula on bounded scaled balls gives the convergent quadratic density and bounded Haar Jacobians. Inside the fixed chart a uniform negative Hessian bounds the scaled density by \(C e^{-c(|x|^2+|y|^2)}\); outside that chart the fixed energy debit divided by the local \(\beta^{-3}\) normalization is exponentially small. This proves TV convergence to \(N(0,Q^{-1})\) on every aligned parameter sequence, hence uniform over the shrinking good sets. For formal comparison use a measurable bijective chart on each factor off one Haar-null antipodal point, coinciding to first order with the local chart. Chart centers, frames and rotations may depend on the exterior because conditional TV is coordinate-invariant. Haar on \(S^3\) is invariant also under orthogonal maps of either determinant.

For each fixed exterior the inner average defining \(I_{ef}\) equals the TV distance of the two laws on \((x,y,y')\) with densities \(p(x,y)p_Y(y')\) and \(p(x,y')p_Y(y)\). This follows by Fubini since the two \(Y\) coordinates have identical product marginal. Marginalization and product preserve TV convergence (product errors add), so no conditional-density convergence at moving exceptional \(y\) is needed. On the bad exterior set the average is bounded by one. This proves passage to the stated Gaussian average uniformly, without substituting a Gaussian law into the conditioned exterior distribution.

In the Gaussian, \(X\mid Y\sim N(Y/6,I_3/6)\) by completing the square, and \(Y-Y'\sim N(0,12 I_3/35)\) by inverting \(Q\). The common-variance half-space likelihood test gives \(2\Phi(\lVert Y-Y'\rVert/(2\sqrt6))-1\). The displayed expectation follows. Keeping a single tangent coordinate gives the lower bound: for independent standard normals \(N_1,N_2\), the probability \(\mathbb P(|N_2|\le |N_1|/\sqrt{70})\) is the angular fraction \((2/\pi)\arctan(1/\sqrt{70})\). To check the strict 18-row comparison without decimals, use \(\sqrt{70}<9\), \(\arctan(1/9)>242/2187\), and \(\pi<22/7\). The eighteen neighbors are the distinct shared-plaquette links proved in the preceding report.

## Limits, and literature comparison

[Chatterjee's weak-coupling free-energy paper, Theorem 2.1 and its proof setup](https://arxiv.org/abs/1602.01222), uses the local Gaussian mechanism to control \(U(N)\) free energy; do not claim originality for concentration near plaquette minima or Gaussian approximation. This calculation concerns a different observable: an exact limiting **equilibrium-redraw conditional TV** in the original finite-step compact SU(2) lattice, uniform before taking any box limit. Originality of this observable's calculation is not claimed. A two-link exterior-conditioned Gaussian is not a physical dispersion relation. The nonzero row arises already in a strictly positive, finite-dimensional Gaussian and so cannot discriminate gapped and gapless propagation. In particular the Maxwell and hidden-neutral controls are not evaded. The result does not exclude signed energy-norm cancellation, improved blocks, adaptive couplings, or conditional means whose covariance can be bounded by a genuinely non-Abelian argument. It rules out this particular attempt to repair failure of worst-boundary contraction by ordinary averaging. After the two failures, pivot away from absolute one-link TV to source-specific signed propagation (including retained exterior means, not just conditional fluctuations).

[Exact algebra fixture](verify-wilson-typical-link-influence-2026-12-18.mjs): 513 checks of the Hessian and rational row obstruction. No Monte Carlo, empirical estimate, continuum inference or manuscript revision.

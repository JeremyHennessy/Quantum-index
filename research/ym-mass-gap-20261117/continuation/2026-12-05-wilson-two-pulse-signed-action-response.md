# A centered signed scalar sees the collective Wilson loop fluctuation

December 5, 2026 UTC · Track A C/D1 · base 829be13189bb38269b862435643adc6e4982919c.

The [two-pulse periodic slab calculation](2026-12-05-wilson-two-pulse-rotor-boundary.md) retains the temporal return and its fluctuating holonomy. In the same actual compact geometry, the signed whole-slab spatial-minus-temporal Wilson action has a nonzero connected pairing with the square of the collective loop increment. In the iterated weak-coupling then growing-disk limit, the covariance is \(-3(1-1/\sqrt2)\). This rules out cancellation of this pairing by simply centering the signed bare scalar. It does not establish anything about the complete native stress trace at separated points.

## Observable and exact response

Let \(H_s,H_k\) be the sums of \(h(U_p)=1-\frac12\operatorname{ReTr}U_p\) over the two spatial slices and the two temporal pulses respectively. All weights are original Wilson weights with couplings \(\beta s,\beta k\); the measured law is isotropic at \(s=k=1\). In the family \(s=1+\delta,\ k=1-\delta\), define \(Q_\beta=\beta(H_s-H_k)\), and \(Y_\beta=(\beta/m)\|\log(W_1W_0^{-1})\|^2\), using the actual first root connector as before. The derivative of the **normalized** compact expectation is exactly \(\partial_\delta E_\delta Y_\beta=-\operatorname{Cov}_\delta(Y_\beta,Q_\beta)\). No differentiation of a counterfactual fixed exterior is involved. For each fixed rectangle and \(\delta\) near zero, the normal-chart argument gives convergence of the mixed moments themselves: near the flat manifold \(Y_\beta\) and \(Q_\beta\) grow at most quadratically in the scaled log coordinates, and outside a fixed tube the polynomial bounds in \(\beta\) are dominated by the action's strictly positive minimum there. Thus convergence of the covariance does not require interchanging a derivative with a merely pointwise compact limit. The gauge chart and Lie algebra normalization are as in the [previous calculation](2026-12-05-wilson-two-pulse-rotor-boundary.md); for general background on this method see [Chatterjee](https://arxiv.org/abs/1602.01222).

## Conditional response and the rotor score

Write \(\alpha=s/k\), and \(t=1-\cos\theta\) for the adjoint angle of the retained rotor. For each Dirichlet face eigenvalue \(\ell\), the conditional Gaussian quadratic form is
\[
 s(|a_0|^2+|a_1|^2)+k\ell^{-1}(|a_1-a_0|^2+|R a_1-a_0|^2).
\]
Schur inversion as before gives perpendicular difference variance
\[
 f_t(\ell)=\frac{2\ell}{k}\frac{\alpha\ell+t}{\alpha\ell(\alpha\ell+4)+2t};
\]
the axial variance is \(f_0\). With normalized weights \(w_\ell=|\langle \mathbf1,v_\ell\rangle|^2/m\) (summing over an orthonormal eigenbasis), the conditional expectation of \(Y\) is \(F_\delta(t)=\sum_\ell w_\ell(f_0+2f_t)\). Here \(\sum w_\ell=g/m\) and \(\sum w_\ell\ell=1\). Let \(F_\delta^0=3\sum w_\ell f_0\). Both \(|F_\delta-F_\delta^0|\) and \(|\partial_\delta(F_\delta-F_\delta^0)|\) are at most \(Cgt/m\) near zero. Indeed the multiplier difference is
\[
 f_t-f_0=\frac{2\ell t(\alpha\ell+2)}
 {k(\alpha\ell+4)\{\alpha\ell(\alpha\ell+4)+2t\}},
\]
which is \(O(t)\); for \(t>0\) its logarithmic derivative is bounded uniformly, using the positive factors and \(|\alpha'|/\alpha+|k'|/k\le C\).

The transverse determinant gives the rotor density proportional to \(\exp(-U_\delta)\), where \(U_\delta=\sum_\ell\log(1+2t/[\alpha\ell(\alpha\ell+4)])\). Factors independent of the rotor cancel. Uniformly near zero, \(U_\delta\ge cgt\) and \(|\partial_\delta U_\delta|\le C U_\delta\), the latter by differentiating each term and using \(x/(1+x)\le\log(1+x)\). The Haar normalizer is at least \(c g^{-9/2}\) by the same \(t\le g^{-3}\) neighborhood argument as before. Consequently the rotor probability of \(U_\delta>x\) is at most \(C g^{9/2}e^{-x}\), and \(E[U_\delta^2]\le C(1+\log g)^2\). Differentiating the **Gaussian** normalized rotor integral on this fixed box,
\[
 \partial_\delta E_\delta F_\delta= E_\delta[\partial_\delta F_\delta]-
 \operatorname{Cov}_\delta(F_\delta,\partial_\delta U_\delta).
\]
The first term differs from \(\partial_\delta F_\delta^0\) by at most \(C E U_\delta/m\). The covariance, after subtracting the rotor-constant \(F_\delta^0\), is at most \(C E[U_\delta^2]/m\). Both errors vanish since \(m\ge4\sqrt g\). The covariance term is a genuine change of the law of the retained variable, not permission to discard arbitrary exterior means. Here the rotor density and explicit response supply a budget. The [fixture](verify-wilson-two-pulse-signed-action-response.mjs) checks the differentiated formula against finite differences in 36 mode-and-Haar quadratures; the rotor covariance is nonzero in all tested cases.

## Central limit and scope

At the rotor center \(f_0(\ell)=2\ell/(s\ell+4k)\). For the central sum per color the ghost argument now uses \(q+q^{-1}=2+4k/s\) and yields
\[
 V_\delta=\frac{2}{s}\frac{q}{1-q}
          =\frac{1}{k+\sqrt{k(k+s)}}.
\]
For each fixed \(\delta\) near zero the perimeter errors from corners and opposite sides vanish as both sides grow. The finite central sums have uniformly bounded second \(\delta\) derivatives because each second multiplier derivative is at most \(C\ell\) and \(\sum w_\ell\ell=1\). Thus their first derivatives converge at zero: compare each derivative to a fixed small symmetric difference, take the rectangle limit, then shrink that difference. Along \(s+k=2\), \(V'_0=1-1/\sqrt2\). Three colors and the negative Gibbs response sign give the stated covariance. A separate internal referee checked both the rotor weighting and the limiting derivative.

The response is for a signed **whole-slab bare** scalar and a loop mark sharing its support, not a physically normalized native stress insertion or a contact-free two-point measurement. The Gaussian Maxwell comparator already has the same central response with its untwisted temporal holonomy, so this is not evidence of mass generation. The exact normalization and rotor-score budget supply a useful comparison mechanism but pay neither fixed physical distance nor D1. A further cycle should ask whether an actual native scalar pairing is noncontact and survives its normalization, rather than collecting more bulk response coefficients.

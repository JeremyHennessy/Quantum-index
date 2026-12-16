# Signed Wilson source decay in the full open one-plaquette tube

2026-12-16 UTC · Track A / C · original isotropic compact SU(2) weights throughout, spatially one square wide. This is a propagation estimate, not a four-dimensional physical-scale bound.

**Result.** On the stationary infinite tube obtained by sending both open ends to infinity, let \(M_j\) be beta times the four side deficits in step \(j\), minus half the spatial deficit on each of its two slices. Put \(\rho=3-2\sqrt2\). For every \(r\in(\rho^2,1)\), there are constants \(C_r,\beta_r\) such that
\[
 0\le \operatorname{Cov}_\beta(M_0,M_\ell)\le C_r r^{\ell-1}
 \quad(\ell\ge1,\ \beta\ge\beta_r).
\]
At each fixed \(\ell\ge1\) its weak-coupling limit is
\[
 \frac{3(1+\rho)^4}{64}\rho^{2(\ell-1)}.
\]
It includes the shared-boundary contribution identified for two open cubes. It uses no projection onto a declared small-field event and does not discard the nonflat configurations in this geometry.

## 1. Exact compact reduction and marked transfer

Use temporal gauge on the open longitudinal chains of links (four disjoint trees), leaving Haar on each horizontal square edge. Set \(D(U)=1-\Re U\), \(f=\exp(-\beta D)\), and \(\psi=f/\int f\,dU\). Normalizing the four side factors changes only an overall scalar. Given the four old square links \(A_i\), the new links are \(h_i A_i\), with iid central increments \(h_i\) of density \(\psi\) before weighting the new spatial plaquette. Writing \(P_i=A_1\cdots A_{i-1}\), the new square holonomy equals \((\prod_i P_i h_iP_i^{-1})W\), where \(W=\prod_i A_i\). This preserves both independence and each deficit. In particular it gives the exact induced Markov kernel on square holonomies *before applying spatial weights*. The new spatial weight depends only on the new holonomy, so iteration is exact for cylinder observables in these holonomies and for the indicated bulk mark. Open boundaries induce the usual endpoint factors \(\sqrt f\) after the symmetric split.

On the conjugation-invariant subspace of Haar \(L^2(\mathrm{SU}(2))\), the symmetric step \(T\) has kernel
\[
  \sqrt{f(W)f(V)}\, \psi^{*4}(VW^{-1}).
\]
The symmetric insertion \(B\) has this same form with the convolution replaced by
\[
  4(\beta D\psi)*\psi^{*3}
  -\tfrac12\beta(D(W)+D(V))\,\psi^{*4}
\]
at \(VW^{-1}\). This is the actual full signed one-step mark, not only a spatial slice surrogate; central convolution commutes and all kernels here are invariant under inversion. \(T\) is compact, positivity improving as an integral kernel, and positive semidefinite as an operator: convolution by \(\psi\) is self-adjoint and its fourth power is nonnegative. This is a direct tube reduction, with the general positive lattice transfer framework credited to [Osterwalder–Seiler](https://www.sciencedirect.com/science/article/pii/0003491678900398). No general gauge transfer was replaced by its auxiliary update spectrum.

## 2. Global norm control and weak-coupling scaling

Write \(W=\exp(x/\sqrt\beta)\), with quaternion angle \(|x|/\sqrt\beta<\pi\); the omitted antipode has zero Haar measure. Transfer the kernel to Lebesgue measure using the square roots of the Haar Jacobians and extend it by zero to \(\mathbb R^3\). This preserves the radial subspace and its nonzero spectrum. The Jacobian is \(c\beta^{-3/2}(\sin\theta/\theta)^2\), \(c=1/(2\pi^2)\). Globally \(c_0\theta^2\le D(\theta)\le\theta^2/2\); hence \(\int f\asymp\beta^{-3/2}\), \(\|\psi\|_\infty+\|\beta D\psi\|_\infty=O(\beta^{3/2})\), and \(\|\beta D\psi\|_1=O(1)\). Young's inequality gives \(O(\beta^{3/2})\) for both convolutions above. The Jacobians cancel this power. The transformed kernels are thus bounded by \(C(1+|x|^2+|y|^2)e^{-c'(|x|^2+|y|^2)}\), including the complement of any local ball. This is a square-integrable uniform bound, even for the signed insertion.

For fixed \(x,y\), the convolution scaling follows by writing the first three group increments as \(\exp(z_i/\sqrt\beta)\); their scaled density is dominated by \(Ce^{-c\sum_i|z_i|^2}\). The fourth is determined by the endpoint. Its density divided by \(\beta^{3/2}\), also with a deficit insertion, is uniformly bounded. Quaternion multiplication at fixed \(z_i,x,y\) reduces to addition at leading order, and the scaled fourth vector tends to \(y-x-\sum_i z_i\). Dominated convergence yields the Gaussian convolution of four independent unit-covariance increments, including its marked version. Conditional on their sum \(y-x\), the expectation of half their sum of squares is \(9/2+|y-x|^2/8\). The limiting kernels in Hilbert–Schmidt norm are therefore
\[
 T_\infty(x,y)=(8\pi)^{-3/2}\exp[-(|x|^2+|y|^2)/4-|x-y|^2/8],\qquad
 B_\infty=T_\infty\big[9/2+|x-y|^2/8-(|x|^2+|y|^2)/4\big].
\]
No length-dependent product of small errors is taken.

## 3. Stationary covariance with the complete signed mark

The positive top eigenfunction of \(T_\infty\) is proportional to \(e^{-\sqrt2|x|^2/4}\) by Gaussian integration. Its ground-state transform is a stationary Gaussian autoregression \(y=\rho x+\zeta\), with scalar stationary variance \(1/\sqrt2\) and independent Gaussian innovation. Hermite degrees diagonalize it with eigenvalues \(\rho^k\) (compare the Gaussian exponential generating function); radial functions have no odd levels, and the centered radial quadratic realizes \(\rho^2\). Thus the radial first-to-top eigenvalue ratio tends to \(\rho^2\) for \(T_\beta\), by norm convergence and the isolated simple top eigenvalue. Its normalized positive eigenvectors \(\phi\) converge in norm, and the top eigenvalues \(\lambda\) stay bounded below. The open-end boundary vectors are positive, so stationary bulk cylinder expectations follow by rank-one convergence for each fixed \(\beta\). On this state the exact covariance is
\[
 \lambda^{-2}\langle P_{\perp}B\phi,\,(T/\lambda)^{\ell-1}P_{\perp}B\phi\rangle,
\]
which has the asserted sign and bound by the genuine compact transfer. Norm convergence also passes this formula to the limit for fixed lag. In the Gaussian limit the conditional mean of the signed insertion given one endpoint is a constant minus \((1+\rho)^2|x|^2/8\). Since \(\operatorname{Var}|x|^2=3\), this computes the exact limiting covariance above.

**Independent check.** The fixture reconstructs the quaternion transition and preservation of side deficits in 768 independent old/new squares. It also inverts the original effective open Gaussian chain by a tridiagonal solve and checks Wick contractions at 12 lags without using the eigenfunction calculation. This is an internal check.

**Limits and decision.** The longitudinal estimate is uniform in lag and in sufficiently large beta for the *unchanged one-plaquette tube*. Its transverse support shrinks to zero on refinement. The Gaussian comparator has the same leading contraction. A tube inserted in the full model has lateral exterior couplings and the derivation of independent central increments no longer applies. Nothing here bounds that exterior, the calibrated four-dimensional stress response, the inverse-5/2 moment or a common physical gap. The useful next decision is whether an exterior-conditioned comparison can control the missing source contribution without removing transverse modes, not improving the numerical tube constant.
